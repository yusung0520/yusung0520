# Sporty — 생활체육 매칭 서비스

2026.10.30 ~ 11.05 / 8인 팀 / 인프라 구축과 배포

함께 운동할 사람과 장소를 찾고, 매치를 직접 개설하거나 참가하는 8인 팀 프로젝트입니다. 자연어 기반 AI 검색, 시설 조회, 참가와 보증금 처리, 대기자 자동 승급과 알림을 하나의 흐름으로 연결했습니다.

![Sporty 자연어 매치 검색 화면](../docs/media/sporty-service.webp)

## 서비스가 제공하는 기능

| 흐름 | 사용자에게 제공하는 기능 |
| --- | --- |
| 찾기 | 운동, 시간, 지역, 실력 조건을 자연어로 검색하고 시설 정보를 확인 |
| 만들고 참가하기 | AI로 매치 생성 항목을 채우고 참가 신청 및 보증금 내역 확인 |
| 기다리기 | 정원이 찬 매치에 대기 등록, 취소 발생 시 자동 승급 및 알림 |

[팀 서비스 시연 / 1분 33초](https://raw.githubusercontent.com/yusung0520/yusung0520/main/docs/media/sporty-service-demo.mp4)

영상은 팀이 함께 구현한 서비스 결과입니다. AI, 매칭, 회원, 알림 등 업무 기능은 각 담당자가 구현했으며, 아래는 제가 맡은 작업입니다.

## 내 역할과 배포 범위

팀 발표자료 6쪽에 기록된 제 역할은 Docker Compose와 Kafka 환경 구성, AWS와 Kubernetes 배포입니다.

- **실행 환경과 배포**  애플리케이션과 데이터 저장소를 분리하고 배포 후 상태를 점검했습니다.
- **컨테이너 경량화**  7개 서비스의 실행 이미지를 줄였습니다. Gateway의 경우 150.5 MiB에서 111.5 MiB로 25.9% 줄었고, 변경한 이미지로 실행해 HTTP 200 응답을 확인했습니다.
- **분산 요청 추적**  Gateway, User, Match, Facility, AI, Notification의 6개 서비스에 Micrometer Tracing과 Zipkin을 연동했습니다. 매치 조회 시 Gateway에서 Match를 거쳐 User로 이어지는 호출이 같은 Trace ID로 연결되는지 확인했습니다.
- **시간대 수정**  알림 생성 및 읽음 시각과 DB 저장값을 대조해 9시간 차이를 해결했습니다.

## 배포 구성

![팀 발표자료 15쪽의 AWS 배포 구성](../docs/media/sporty-deployment.png)

Master 1대와 Worker 2대의 Kubernetes 클러스터에서 애플리케이션을 실행하고, 별도 인프라 EC2 1대에서 DB, Kafka, Redis, RabbitMQ와 모니터링을 운영했습니다. 전체 EC2는 **4대**, Kubernetes 노드는 **3대**입니다.

배포 후 애플리케이션 Pod 14개가 실행 중이었고, Gateway를 경유한 업무 서비스 5개의 상태 확인 요청이 모두 HTTP 200을 반환했습니다. 팀 발표자료 15쪽에 배포 구성이, 38쪽에 Kubernetes와 Compose를 함께 사용한 이유가 기록돼 있습니다. 배포 CI와 모니터링 구현 등은 팀의 역할 분담에 따라 진행했습니다.

## 요청 추적 근거

![Zipkin 시설 조회 요청 추적 호출 구간](../docs/media/sporty-zipkin-facility.jpeg)

이 캡처는 **Gateway → Facility**의 `GET /api/services` 요청입니다. 서비스 2개, span 3개가 표시되며 브라우저 주소와 상세 태그는 제외했습니다. 57.312 ms는 단일 trace의 측정값이며 평균 성능이나 개선율이 아닙니다.

Gateway → Match → User 요청 확인 기록은 [PR #81](https://github.com/batontouch-sporty/backend/pull/81)에 있습니다. 이 시설 조회 캡처와는 다른 요청입니다.

## 팀 장애 복구 시연

[장애, 복구 시연 / 2분 20초](https://raw.githubusercontent.com/yusung0520/yusung0520/main/docs/media/sporty-recovery-demo.mp4)

시설 서비스 중단 시 조회와 생성의 동작 차이, 알림 서비스 재시작 후 메시지 처리, 탈퇴 거절과 보상 처리, 권한과 상태 검증을 보여줍니다. 영상 속 모니터링, Saga, 업무 로직은 각 담당자의 구현이며, 제 기여는 인프라 환경과 배포, 요청 추적 및 설정 검증입니다.

## 이미지를 줄여도 상태 확인은 그대로

7개 서비스의 Java 실행 환경을 Alpine 기반 JRE로 바꾸고 상태 점검에 쓰는 curl을 유지했습니다. 같은 linux/amd64 조건에서 Gateway 이미지 크기가 150.5 MiB에서 111.5 MiB로 25.9% 줄었습니다.

변경 후 로컬에서 컨테이너 15개가 정상 상태인지 확인하고 Gateway를 통해 업무 서비스 5개에 요청을 보냈습니다. 이 수치는 로컬 Compose 검증 결과입니다.

## 오후 2시 18분의 알림이 오전 5시 18분으로 보인 이유

Spring 서비스와 MariaDB가 사용하는 시간대를 비교하고 Asia/Seoul로 통일했습니다. 알림 생성 요청 시각과 읽음 처리 시각을 DB 저장값과 대조했습니다. 알림 서비스 테스트 47건도 통과했습니다.

## 관련 코드와 변경 이력

- [서비스 시연](https://raw.githubusercontent.com/yusung0520/yusung0520/main/docs/media/sporty-service-demo.mp4)
- [장애 복구 시연](https://raw.githubusercontent.com/yusung0520/yusung0520/main/docs/media/sporty-recovery-demo.mp4)
- [#39  Zipkin 실행 환경](https://github.com/batontouch-sporty/backend/pull/39)
- [#71  Discovery 배포 설정](https://github.com/batontouch-sporty/backend/pull/71)
- [#81  분산 추적](https://github.com/batontouch-sporty/backend/pull/81)
- [#89  알림 시간대](https://github.com/batontouch-sporty/backend/pull/89)
- [#109  이미지 경량화](https://github.com/batontouch-sporty/backend/pull/109)
- [#112  Kubernetes 배포 명세](https://github.com/batontouch-sporty/backend/pull/112)
