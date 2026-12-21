<img src="assets/profile-header.svg" width="100%" alt="Na Yusung | Full-Stack Developer">

# 나유성 | Full-Stack Developer

일상에서 발견한 불편함을 직접 서비스로 구현하는 풀스택 개발자 나유성입니다.<br>
React를 활용한 웹 개발부터 Spring Boot 기반 서버 개발, AWS 인프라 구축과 배포까지 경험했습니다.

[yusung052077@gmail.com](mailto:yusung052077@gmail.com) / [GitHub](https://github.com/yusung0520) / [웹 포트폴리오](https://yusung0520.github.io/yusung0520/) / [포트폴리오 PDF](https://yusung0520.github.io/yusung0520/Na_Yusung_Fullstack_Portfolio.pdf)

[서울 정비구역 지도 시연 / 27초](https://yusung0520.github.io/yusung0520/redevelopment.html#demo)　 [Sporty 팀 시연 / 1분 33초](https://yusung0520.github.io/yusung0520/sporty.html#demo)

## 프로젝트

| 프로젝트와 역할 | 해결한 문제와 사용 기술 | 구현 근거 |
| --- | --- | --- |
| **[서울 정비구역 지도](https://yusung0520.github.io/yusung0520/redevelopment.html)**<br>개인 프로젝트 / 2026.03 개발 / 2026.11 개선<br>풀스택 개발 | **재개발 구역 검색과 인가 이력 조회**<br>같은 이름의 구역을 잘못 연결하지 않도록 중복 후보의 자동 매칭을 보류했습니다. 2026-03-19 백업 기준 저장 구역 2,302개 중 사업장과 연결된 조회 대상은 440개이며 단계 이력은 1,869건입니다.<br>React, Spring Boot, MySQL | [구현 기록](projects/redevelopment-verification.md) / [매칭 코드](https://github.com/yusung0520/real-estate-redevelopment-platform/blob/main/backend/Real_estate_backend/src/main/java/com/yusung/realestateapi/backend/integration/cleanup/application/CleanupCafeAreaAutoMatchService.java) / [조회 API](https://github.com/yusung0520/real-estate-redevelopment-platform/blob/main/backend/Real_estate_backend/src/main/java/com/yusung/realestateapi/backend/area/application/AreaQueryService.java) |
| **[모두타](https://yusung0520.github.io/yusung0520/moduta.html)**<br>9인 팀 / 2026.11 ~ 진행 중<br>클라우드 인프라 파트장, CI/CD, 관리자 웹 | **AI 수요 예측 기반 공공자전거 통합 운영**<br>지역별 배포 구조를 설계하고 Sandbox와 Demo를 분리했습니다. 코드 리뷰를 바탕으로 관리자 웹의 응답 시간 차트를 수정했고 목업 브라우저 검사 12건을 통과했습니다.<br>Terraform, Next.js, GitHub Actions | [구현 기록](projects/moduta.md) / [인프라 #9](https://github.com/MoDuTa/infra/pull/9) / [관리자 웹 #8](https://github.com/MoDuTa/admin-web/pull/8) |
| **[Sporty](https://yusung0520.github.io/yusung0520/sporty.html)**<br>8인 팀 / 2026.10.30 ~ 11.05<br>인프라 구축과 배포 | **생활체육 매치 검색과 참가**<br>7개 서비스 이미지를 경량화해 Gateway를 150.5 MiB에서 111.5 MiB로 25.9% 줄였습니다. 6개 서비스에 요청 추적을 적용하고 알림 시각의 9시간 차이를 해결했습니다.<br>AWS, Kubernetes, Kafka, Zipkin | [구현 기록](projects/sporty.md) / [경량화 #109](https://github.com/batontouch-sporty/backend/pull/109) / [분산 추적 #81](https://github.com/batontouch-sporty/backend/pull/81) |
| **[PetCheck](https://yusung0520.github.io/yusung0520/petcheck.html)**<br>5인 팀 / 2026.07<br>백엔드 전반 개발 | **반려동물별 사료 성분 비교**<br>OCR 결과를 RAG 서버에 연결하고 원료명 전체를 비교해 ‘옥수수전분’이 ‘옥수수’로 집계되지 않도록 했습니다.<br>Spring Boot, PostgreSQL, FastAPI | [구현 기록](projects/petcheck.md) / [분석 테스트](https://github.com/PetCheckTeam/PetCheck-BackEnd/blob/main/src/test/java/com/petcheck/server/domain/analysis/service/AnalysisServiceTest.java) / [원료 추출 #2](https://github.com/PetCheckTeam/Petcheck-RAG/pull/2) |
| **[냉장고를 부탁해](https://yusung0520.github.io/yusung0520/fridge.html)**<br>6인 팀 / 2026.09<br>팀장, 레시피 API 개발 | **소비기한 관리와 레시피 추천**<br>동일한 식재료를 구매 건별 ID로 구분했습니다. OpenAI 호출 실패 시 기존 DB에서 레시피를 추천합니다.<br>Spring Boot, JUnit, OpenAI API | [구현 기록](projects/fridge.md) / [기한 정책](https://github.com/amInspireCamp6th-miniProject/server/blob/develop/src/test/java/com/example/server/ingredient/domain/ExpirationPolicyTest.java) / [추천 API #8](https://github.com/amInspireCamp6th-miniProject/server/pull/8) |

모두타는 LG CNS AM INSPIRE CAMP 최종 프로젝트입니다. 지자체별 GitOps 배포는 설계 단계이며, [Kafka 전용 EC2 코드](https://github.com/MoDuTa/infra/pull/13)는 2026.12.21 기준 검토 중입니다. 관리자 웹 백엔드 연동, AWS 배포와 부하 테스트는 예정입니다.

## 기술과 적용 경험

| 분야 | 기술 | 적용 사례 |
| --- | --- | --- |
| Frontend | React, JavaScript, TypeScript, Next.js | 서울 정비구역 지도와 모두타 관리자 웹 목업 |
| Backend | Java, Spring Boot, Spring Data JPA, Python, FastAPI | 서울 지도와 냉장고의 REST API, PetCheck 원료 추출 및 상담 |
| Database | MySQL, MariaDB, PostgreSQL, Redis | 서울 지도와 PetCheck 데이터 저장, Sporty의 Redis 실행 환경 |
| Cloud & Infrastructure | AWS, Docker, Kubernetes, Terraform, Linux | Sporty 배포, 모두타 인프라 코드와 로컬 검사 |
| DevOps | Git, GitHub, GitHub Actions | 모두타 협업 규칙 정리와 Docker 실행 검증 자동화 |
| Messaging & Monitoring | Kafka, Micrometer Tracing, Zipkin | Sporty 메시징 환경과 HTTP 요청 추적 |
| AI | ResNet50, RAG, OCR, OpenAI API, Streamlit | 피부 이미지 분류 연구, PetCheck 성분 분석, 레시피 추천 |

## 연구와 교육

순천향대학교 의료IT공학과 / 컴퓨터네트워크 연구실(CC Lab) 학부연구생 (2025.06 ~ 2026.12)

- LG CNS AM INSPIRE CAMP 6기 / 2027년 1월 수료 예정
- NAVER Cloud Academy 소버린 AI Literacy 과정 / PetCheck 백엔드와 RAG 서버 개발

한국통신학회 학술대회 논문 3편의 제1저자입니다.

- **[전이학습 기반 ResNet50을 활용한 피부질환 이미지 분류 및 분석 시스템 구현](https://conf.kics.or.kr/2026f/program?q=%EB%82%98%EC%9C%A0%EC%84%B1)** / 2026 추계 20A-P-38
- **[재개발·재건축 구역 정보와 중개인 연계를 결합한 부동산 플랫폼 설계 및 구현](https://conf.kics.or.kr/2026s/program?q=%EB%82%98%EC%9C%A0%EC%84%B1)** / 2026 하계 36A-P-35
- **[사용자 물품 보호를 위한 블루투스 기반 실시간 거리 감지 및 경고 시스템](https://conf.kics.or.kr/2025f/program?q=%EB%82%98%EC%9C%A0%EC%84%B1)** / 2025 추계 24B-P-2

<details>
<summary>연구 결과와 협업 경험</summary>

- 세 종류의 피부 이미지를 분류하도록 ResNet50을 미세 조정하고 웹에서 결과를 보여줬습니다. 독립 테스트 이미지 264장 중 257장을 정확히 분류했습니다. 연구 데이터셋 기준 정확도는 97.35%입니다.
- 구역 경계를 지도용 폴리곤으로 변환하고 정비사업 정보와 연결했습니다. 사용자가 구역을 선택하면 진행 단계와 중개사 브리핑을 함께 확인하도록 설계했습니다.
- Android 앱과 Arduino를 연결해 여러 물품의 블루투스 신호 세기(RSSI)를 추적했습니다. 신호가 임계값 아래로 떨어지면 화면이 꺼져 있어도 진동과 푸시 알림으로 이탈을 알립니다.

### 협업 경험

2025.01 ~ 2025.12 / 의료IT공학과 학생회 부학회장으로 행사 기획과 예산 관리를 맡고, 부서별 업무를 조율했습니다. ‘마음의 소통함’을 직접 기획하고 운영해 학생들의 건의를 소통부와 논의했습니다. 구성원 간 갈등을 조정하고 외부 협력도 담당했습니다.

### 연구실의 다른 프로젝트

- AI 기반 개인화 도서 추천 서비스에서 사용자 입력과 추천 API를 연결하고, 표정 분석 결과를 독서 구간별 흥미도 변화로 시각화했습니다.
- HopeGrip 비대면 재활 서비스에서 React로 측정 데이터를 시각화하고 환자와 의료진 화면을 개발했습니다.

</details>
