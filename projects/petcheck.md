# PetCheck | 백엔드 개발

2026.07 / 5인 팀 / 백엔드 전반 개발

앱에서 사료 라벨을 올리면 OCR 텍스트를 확인하고, 반려동물의 회피 성분과 일치하는 항목을 조회할 수 있습니다. 이 문서는 그 흐름을 지원하는 Spring Boot API와 응답 구조를 설명합니다. 앱에서 등록한 반려동물과 제품 이미지를 기준으로 분석을 만들고, 사용자가 OCR 내용을 확인한 뒤 성분 검색을 요청합니다.

## 내가 맡은 일

팀에서 **백엔드 전반을 담당했습니다.** OCR 결과 처리, RAG 서버 연동과 회피 성분 비교를 구현했습니다. 분석 결과에 대한 후속 질문과 반려동물 등록 정보를 활용한 일반 상담도 연결했습니다.

## 분석 요청의 흐름

1. 앱이 이미지 파일과 분석 정보를 multipart 요청으로 보냅니다. 백엔드는 로그인한 사용자 기준으로 분석을 생성하고 OCR을 시작합니다.
2. 사용자가 추출된 문구를 확인하거나 고친 뒤 분석을 확정합니다. 백엔드는 RAG 서비스의 `/api/v1/rag/search`로 성분 검색을 요청합니다.
3. 검색된 성분을 반려동물의 회피 성분과 대조합니다. 분석 상세 조회는 OCR 텍스트와 분석 결과를 별도의 필드로 반환합니다.

| 요청 | 역할 |
| --- | --- |
| `POST /api/v1/analyses` | `data` 및 `image` 파트로 분석 생성 |
| `PUT /api/v1/analyses/{analysisId}/ocr` | OCR 텍스트 수정 |
| `POST /api/v1/analyses/{analysisId}/confirm` | 수정된 내용을 기준으로 분석 확정 |
| `GET /api/v1/analyses/{analysisId}` | 상태, OCR 결과, 맞춤 분석 결과 조회 |
| `POST /api/v1/analyses/{analysisId}/retry` | 분석 재시도 |

[분석 컨트롤러](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/main/java/com/petcheck/server/domain/analysis/controller/AnalysisController.java) / [RAG 호출](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/main/java/com/petcheck/server/domain/analysis/client/RagClient.java)

## 결과를 문자열 대신 객체로 전달하는 이유

분석 상세 응답의 `aiAnalysisResult`는 전체 성분 수(`totalIngredientCount`), 회피 성분과 일치한 수(`matchedCount`), 일치 목록(`matchedIngredients`)과 성분별 결과(`ingredientResults`)를 갖는 객체입니다. 클라이언트는 JSON 문자열을 다시 해석할 필요 없이 필요한 항목을 읽을 수 있습니다. 성분별 결과는 `MATCHED`, `NOT_MATCHED`, `UNKNOWN`을 구분합니다.

DB에는 결과를 JSON 형태로 보관하고, 상세 조회에서 응답 객체로 복원합니다. 이전 RAG 응답 형태로 저장된 결과도 조회 경로에서 변환합니다. [응답 DTO](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/main/java/com/petcheck/server/domain/analysis/dto/PersonalizedAnalysisResult.java) / [분석 서비스](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/main/java/com/petcheck/server/domain/analysis/service/AnalysisService.java)

## 코드와 테스트

- [분석 서비스 테스트](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/test/java/com/petcheck/server/domain/analysis/service/AnalysisServiceTest.java)
- [RAG 클라이언트 테스트](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/test/java/com/petcheck/server/domain/analysis/client/RagClientTest.java)
- Java 17, Spring Boot, Spring Data JPA, PostgreSQL. 테스트는 Gradle wrapper로 실행합니다(`./gradlew test`).

## 팀 서비스 화면

<img src="../docs/media/petcheck-upload.png" alt="사료 라벨 등록" width="28%">
<img src="../docs/media/petcheck-summary.jpg" alt="성분 분석 요약" width="28%">
<img src="../docs/media/petcheck-detail.jpg" alt="성분별 상세 결과" width="28%">

## 라벨을 읽은 뒤 사용자가 먼저 확인합니다

사진에서 인식한 원료명이 틀리면 비교 결과도 달라집니다. 앱에서 사용자가 OCR 문구를 수정하고 확정한 뒤 Spring Boot가 RAG 서버에 검색을 요청하도록 연결했습니다.

Python으로 원료 목록 뒤의 제조원과 소비기한 문구를 걸러냈습니다. 괄호 안 쉼표는 남겨 복합 원료가 중간에서 갈라지지 않게 했습니다.

## ‘옥수수전분’을 ‘옥수수’로 잘못 세지 않기

반려동물 소유자를 확인하고, 반려동물과 회피 성분의 조합에 유일성 제약을 걸어 중복 등록을 막았습니다. 이름에서 공백과 하이픈을 지우고 영문을 소문자로 바꾼 뒤 전체 이름을 비교합니다.

테스트에서 ‘닭-고기’, ‘계 란’, ‘옥수수’ 세 건 중 앞의 두 건만 등록한 회피 성분과 일치했습니다. 별도 테스트에서 ‘옥수수전분’은 ‘옥수수’와 일치하지 않았습니다.

## 판단할 수 없는 경우를 따로 검사했습니다

검색 결과의 필드가 비어 있으면 UNKNOWN을 돌려줍니다. 다른 회원의 반려동물 접근과 RAG 호출 실패도 테스트했습니다. 2026.07.29 백엔드 테스트 기록에서 전체 50건이 통과했으며 이 중 분석 서비스 검사가 10건입니다.

## 관련 코드와 변경 이력

- [맞춤 분석 커밋](https://github.com/PetCheckTeam/PetCheck-BackEnd/commit/a2373943c56b99f3b949bb6967a2d203bbdf722f)
- [상담 연동 커밋](https://github.com/PetCheckTeam/PetCheck-BackEnd/commit/ddb844c6445f2784ad41f5cd0548b62fb7e79f92)
- [#1  회피 성분 관리](https://github.com/PetCheckTeam/PetCheck-BackEnd/pull/1)
- [#2  브랜치 병합](https://github.com/PetCheckTeam/PetCheck-BackEnd/pull/2)
- [RAG #2  원료명 추출](https://github.com/PetCheckTeam/Petcheck-RAG/pull/2)
- [RAG #4  분석 결과 상담](https://github.com/PetCheckTeam/Petcheck-RAG/pull/4)
- [RAG #5  일반 상담](https://github.com/PetCheckTeam/Petcheck-RAG/pull/5)
