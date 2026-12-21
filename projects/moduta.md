# 모두타 | 클라우드 인프라 파트장, CI/CD, 관리자 웹

2026.11 ~ 진행 중 / 9인 팀

AI 수요 예측 기반 공공자전거 통합 운영 플랫폼입니다. 대여소별 자전거 쏠림을 예측하고 중앙과 지자체가 지역별 재고와 서비스 상태를 관리하도록 기획했습니다.

**내 역할**  중앙과 지자체의 배포 구조를 설계하고 Terraform 코드를 작성했습니다. 관리자 웹 목업을 만들고 Docker 실행 검증을 자동화했습니다.

AWS, Terraform, Docker, Kubernetes, GitHub Actions, Next.js, React, TypeScript

## 서울만 업데이트하려면 무엇을 나눠야 할까?

LG CNS AM INSPIRE CAMP 최종 프로젝트입니다. 중앙과 서울, 대전이 하나의 EKS 클러스터를 공유하면서도 각 지자체의 서비스 버전을 따로 바꿀 수 있어야 했습니다.

네임스페이스로 배포 대상을 구분하고 Kustomize 공통 설정 위에 지자체별 설정을 두는 구조를 설계했습니다. 예를 들어 서울 대여 서비스의 이미지 태그만 바꿉니다. Git에서 변경을 검토하고 Argo CD로 동기화하거나 이전 버전으로 복구하는 절차를 정했습니다. 이 배포 절차는 설계 단계입니다.

## 실습 변경이 시연 환경에 섞이지 않도록

Terraform으로 Sandbox와 Demo의 상태 파일과 리전을 분리했습니다. 두 가용 영역에 공개, 애플리케이션, 데이터용 서브넷을 나누고 필요한 자원을 모듈별로 선택하도록 구성했습니다.

통합 시험 35시간과 부하 시험 16시간을 가정했습니다. EC2와 EBS 35.45 USD, 공통 자원 170.59 USD를 합산한 세전 예상 비용은 206.04 USD입니다. 실제 청구액은 배포 후 확인할 수 있습니다.

| 단계 | 2026.12.21 기준 |
| --- | --- |
| 설계 완료 | 중앙과 지자체의 배포 단위, GitOps 승인과 복구 절차, AWS 비용 산정 |
| 코드 병합 | VPC, IAM, EKS, ECR, 모델 저장용 S3, PostgreSQL, Redis |
| 코드 검토 중 | Kafka 전용 EC2와 암호화 EBS 구성 / 인프라 PR #13 |
| 로컬 검증 | PR #13 기준 Terraform 209건과 Python 35건 통과 |
| 예정 | AWS 자원 생성, 실제 배포, 부하 테스트와 비용 확인 |

## 필터가 달라져도 같은 선을 그리던 차트

Figma 시안을 바탕으로 Next.js와 TypeScript로 운영 개요, 장애 이력, 도시별 헬스체크 화면을 만들었습니다. 운영 개요에서 장애를 선택하면 상세 기록으로 이어집니다.

팀원의 코드 리뷰를 계기로 조회 기간과 서비스를 변경해도 응답 시간 차트에 같은 표본이 표시되는 문제를 확인했습니다. 조회 조건별로 표본을 분리하고 차트와 최댓값이 동일한 데이터를 사용하도록 수정했습니다. 15분과 1시간, 전체와 결제의 네 조합을 확인했습니다.

2026년 12월 11일 첫 브라우저 검사는 로컬 서버를 시작할 권한이 없어 실행 전에 중단됐습니다. 팀 저장소에는 이 첫 시도가 기록돼 있습니다. 같은 날 Mac에서 재실행한 개인 기록은 12건 실행, 12건 통과입니다.

12월 21일에는 PR #8의 최종 커밋 eeba8af를 별도 복사본에서 다시 검증했습니다. Playwright 검사 12건이 모두 통과했습니다. 1440px, 1280px, 390px에서 화면 이동, 필터 조합, 새로고침과 뒤로가기를 확인했습니다. 장애와 지표는 모두 목업 데이터입니다.

## 빌드가 끝난 뒤 컨테이너도 실행합니다

GitHub Actions에서 관리자 웹 Docker 이미지를 빌드하고 컨테이너를 실행해 첫 화면의 HTTP 200 응답까지 검사합니다. 인프라 저장소에는 관리자 웹 Helm 차트와 검증 절차를 추가했습니다.

두 저장소의 main과 develop에 서로 다르게 반영된 협업 규칙을 정리했습니다. 충돌을 재현하고 병합 이력을 보존해 다음 모의 병합에서 같은 충돌이 남지 않는지 확인했습니다.

## 관리자 웹 목업 화면

<img src="../docs/media/moduta-overview.png" alt="운영 개요와 도시별 상태 / 목업" width="95%">
<img src="../docs/media/moduta-traffic.png" alt="기간과 서비스별 트래픽 / 목업" width="95%">
<img src="../docs/media/moduta-health.png" alt="서울과 대전의 헬스체크 / 목업" width="95%">

## 코드와 PR

[인프라 저장소](https://github.com/MoDuTa/infra) / [관리자 웹 저장소](https://github.com/MoDuTa/admin-web) / [필터 수정 커밋](https://github.com/MoDuTa/admin-web/commit/eeba8af5aa3f0f52f67b14ea34d23ce892f4880e) / [최초 검사 기록](https://github.com/MoDuTa/admin-web/blob/eeba8af5aa3f0f52f67b14ea34d23ce892f4880e/docs/qa/platform-official/response-time-review.md) / [저장 장치 검사 커밋](https://github.com/MoDuTa/infra/commit/0c18ec9ff93fb5988a6b812105e0f7b35c6835e4)

### 인프라

[#4  관리자 웹 Helm 차트](https://github.com/MoDuTa/infra/pull/4) / [#5  GitOps 운영 기준](https://github.com/MoDuTa/infra/pull/5) / [#6  인프라 디렉터리](https://github.com/MoDuTa/infra/pull/6) / [#7  브랜치 충돌 해결](https://github.com/MoDuTa/infra/pull/7) / [#8  아키텍처와 비용](https://github.com/MoDuTa/infra/pull/8) / [#9  환경 분리와 VPC](https://github.com/MoDuTa/infra/pull/9) / [#10  IAM과 EKS](https://github.com/MoDuTa/infra/pull/10) / [#11  ECR과 S3](https://github.com/MoDuTa/infra/pull/11) / [#12  PostgreSQL과 Redis](https://github.com/MoDuTa/infra/pull/12) / [#13  Kafka 전용 EC2 검토 중](https://github.com/MoDuTa/infra/pull/13)

### 관리자 웹

[#6  Docker 실행 검증](https://github.com/MoDuTa/admin-web/pull/6) / [#7  관리자 웹 목업](https://github.com/MoDuTa/admin-web/pull/7) / [#8  운영진 모니터링](https://github.com/MoDuTa/admin-web/pull/8) / [#9  협업 규칙과 충돌 해결](https://github.com/MoDuTa/admin-web/pull/9)
