# 냉장고를 부탁해 | 팀장, 레시피 API 개발

2026.09 / 6인 팀

보유한 식재료의 소비기한을 관리하고 선택한 재료로 만들 수 있는 요리를 추천하는 웹 서비스입니다.

**내 역할**  역할과 일정을 조율하고 프론트엔드 팀과 구매 건별 ID로 요청 형식을 정했습니다. 소비기한 정책, 레시피 API와 OpenAI 연동을 구현했습니다.

Java, Spring Boot, JPA, MariaDB, OpenAI API, JUnit, Mockito

## 같은 두부를 두 번 샀다면

이름으로 추천을 요청하면 기한이 다른 두부 중 사용자가 고른 구매분을 알 수 없습니다. 프론트엔드 팀과 식재료 ID 목록인 ingredientIds를 보내기로 정했습니다.

빈 목록과 잘못된 ID를 검사한 뒤 로그인한 사용자의 식재료와 요청 ID를 대조합니다. 기한이 지난 항목은 추천에서 뺍니다. 팀장으로 팀원의 희망 분야에 맞춰 역할을 나누고 화면과 API의 연동 일정을 조율했습니다.

## 날짜가 바뀌어도 같은 기한 판정

현재 날짜를 Clock으로 주입해 JUnit 테스트의 기준일을 고정했습니다. Mockito로 저장소 응답을 분리하고 레시피 상세와 조리 순서 조회, 잘못된 요청을 검사했습니다.

| 소비기한까지 남은 일수 | 처리 |
| --- | --- |
| 0일 미만 | 만료로 분류하고 추천에서 제외 |
| 0일부터 5일까지 | 임박으로 분류하고 DB 추천에 당일 6점부터 5일 전 1점까지 부여 |
| 6일 이상 | 일반 재료로 분류 |

## 추천을 받지 못할 때도 같은 응답 형식

OpenAI Responses API에 구조화된 출력을 요청하고 선택하지 않은 보유 식재료가 포함된 추천은 걸러냈습니다. 호출이 실패하면 기존 DB에서 최대 세 가지를 골라 같은 응답 형식으로 제공합니다.

PR #7 시점의 서버 테스트 163건이 통과했습니다. 이후 PR #8에서 실제 OpenAI 호출과 추천 화면 표시, 빌드와 테스트를 별도로 확인했습니다.

## 팀 서비스 구현 화면

<img src="../docs/media/fridge-add.png" alt="구매한 식재료 등록" width="28%">
<img src="../docs/media/fridge-list.png" alt="식재료별 남은 기한" width="28%">
<img src="../docs/media/fridge-recipe.png" alt="선택한 재료로 추천한 조리 순서" width="28%">

## 코드와 PR

[서버 저장소](https://github.com/amInspireCamp6th-miniProject/server) / [소비기한 테스트](https://github.com/amInspireCamp6th-miniProject/server/blob/develop/src/test/java/com/example/server/ingredient/domain/ExpirationPolicyTest.java) / [입력 검증](https://github.com/amInspireCamp6th-miniProject/server/blob/develop/src/test/java/com/example/server/recipe/dto/RecipeRecommendationRequestTest.java) / [OpenAI 연동 커밋](https://github.com/amInspireCamp6th-miniProject/server/commit/3f98c591c408c006734bb5702aa49a8cd696b400)

### 레시피 API

[#6  레시피 상세와 기한 정책](https://github.com/amInspireCamp6th-miniProject/server/pull/6) / [#7  구매 건별 추천](https://github.com/amInspireCamp6th-miniProject/server/pull/7) / [#8  OpenAI 연동](https://github.com/amInspireCamp6th-miniProject/server/pull/8) / [#9  실행 포트 설정](https://github.com/amInspireCamp6th-miniProject/server/pull/9)
