// Shared project facts, screenshots and public evidence for HTML, Markdown and PDF.
const user = 'https://github.com/yusung0520'
const repos = {
  map: user+'/real-estate-redevelopment-platform',
  infra: 'https://github.com/MoDuTa/infra',
  admin: 'https://github.com/MoDuTa/admin-web',
  sporty: 'https://github.com/batontouch-sporty/backend',
  pet: 'https://github.com/PetCheckTeam/PetCheck-BackEnd',
  rag: 'https://github.com/PetCheckTeam/Petcheck-RAG',
  fridge: 'https://github.com/amInspireCamp6th-miniProject/server'
}
const backend = repos.map+'/blob/main/backend/Real_estate_backend/src/main/java/com/yusung/realestateapi/backend/'
const pet = repos.pet+'/blob/main/src/'
const fridge = repos.fridge+'/blob/develop/src/test/java/com/example/server/'
const video = name => `https://raw.githubusercontent.com/yusung0520/yusung0520/main/docs/media/${name}-demo.mp4`
const pr = (repo,n) => repos[repo]+'/pull/'+n
const url = {
  ...repos, user, mapVideo:video('redevelopment'), sportVideo:video('sporty-service'), recovery:video('sporty-recovery'),
  mapCheck:user+'/yusung0520/blob/main/projects/redevelopment-verification.md',
  mapMatch:backend+'integration/cleanup/application/CleanupCafeAreaAutoMatchService.java',
  mapApi:backend+'area/application/AreaQueryService.java',
  mapGeo:backend+'area/application/AreaV3ImportService.java',
  mapReact:repos.map+'/blob/main/frontend/src/components/KakaoMap.jsx',
  mapSearch:repos.map+'/blob/main/frontend/src/App.jsx',
  mapTimeline:repos.map+'/blob/main/frontend/src/pages/AreaDetailPage.jsx',
  adminFix:repos.admin+'/commit/eeba8af5aa3f0f52f67b14ea34d23ce892f4880e',
  kafkaFix:repos.infra+'/commit/0c18ec9ff93fb5988a6b812105e0f7b35c6835e4',
  petTest:pet+'test/java/com/petcheck/server/domain/analysis/service/AnalysisServiceTest.java',
  petService:pet+'main/java/com/petcheck/server/domain/analysis/service/AnalysisService.java',
  petDto:pet+'main/java/com/petcheck/server/domain/analysis/dto/PersonalizedAnalysisResult.java',
  petChat:repos.pet+'/commit/ddb844c6445f2784ad41f5cd0548b62fb7e79f92',
  petMatch:repos.pet+'/commit/a2373943c56b99f3b949bb6967a2d203bbdf722f',
  expiry:fridge+'ingredient/domain/ExpirationPolicyTest.java',
  request:fridge+'recipe/dto/RecipeRecommendationRequestTest.java',
  recipeAI:repos.fridge+'/commit/3f98c591c408c006734bb5702aa49a8cd696b400'
}
const pulls = {
  infra: {4:'관리자 웹 Helm 차트',5:'GitOps 운영 기준',6:'인프라 디렉터리',7:'브랜치 충돌 해결',8:'아키텍처와 비용',9:'환경 분리와 VPC',10:'IAM과 EKS',11:'ECR과 S3',12:'PostgreSQL과 Redis',13:'Kafka 전용 EC2 검토 중'},
  admin: {6:'Docker 실행 검증',7:'관리자 웹 목업',8:'운영진 모니터링',9:'협업 규칙과 충돌 해결'},
  sporty: {39:'Zipkin 실행 환경',71:'Discovery 배포 설정',81:'분산 추적',89:'알림 시간대',109:'이미지 경량화',112:'Kubernetes 배포 명세'},
  pet: {1:'회피 성분 관리',2:'브랜치 병합'},
  rag: {2:'원료명 추출',4:'분석 결과 상담',5:'일반 상담'},
  fridge: {6:'레시피 상세와 기한 정책',7:'구매 건별 추천',8:'OpenAI 연동',9:'실행 포트 설정'}
}
const pullLinks = repo => Object.entries(pulls[repo]).map(([n,t])=>[`#${n}  ${t}`,pr(repo,n)])
const pdf = 'Na_Yusung_Fullstack_Portfolio.pdf'
const intro = [
  '일상에서 발견한 불편함을 직접 서비스로 구현하는 풀스택 개발자 나유성입니다.',
  'React를 활용한 웹 개발부터 Spring Boot 기반 서버 개발, AWS 인프라 구축과 배포까지 경험했습니다.'
]
const email = 'yusung052077@gmail.com'
const website = 'https://yusung0520.github.io/yusung0520/'
const contacts = [[email, 'mailto:'+email], ['github.com/yusung0520', user], [website.slice(8,-1), website]]
const chartReview = '팀원의 코드 리뷰를 계기로 조회 기간과 서비스를 변경해도 응답 시간 차트에 같은 표본이 표시되는 문제를 확인했습니다. 조회 조건별로 표본을 분리하고 차트와 최댓값이 동일한 데이터를 사용하도록 수정했습니다.'
const school = '순천향대학교 의료IT공학과'
const lab = '컴퓨터네트워크 연구실(CC Lab) 학부연구생'
const lg = 'LG CNS AM INSPIRE CAMP 6기'
const naver = 'NAVER Cloud Academy 소버린 AI Literacy 과정'
const skills = [
  ['Frontend','React, JavaScript, TypeScript, Next.js','서울 정비구역 지도와 모두타 관리자 웹 목업'],
  ['Backend','Java, Spring Boot, Spring Data JPA, Python, FastAPI','서울 지도와 냉장고의 REST API, PetCheck 원료 추출 및 상담'],
  ['Database','MySQL, MariaDB, PostgreSQL, Redis','서울 지도와 PetCheck 데이터 저장, Sporty의 Redis 실행 환경'],
  ['Cloud & Infrastructure','AWS, Docker, Kubernetes, Terraform, Linux','Sporty 배포, 모두타 인프라 코드와 로컬 검사'],
  ['DevOps','Git, GitHub, GitHub Actions','모두타 협업 규칙 정리와 Docker 실행 검증 자동화'],
  ['Messaging & Monitoring','Kafka, Micrometer Tracing, Zipkin','Sporty 메시징 환경과 HTTP 요청 추적'],
  ['AI','ResNet50, RAG, OCR, OpenAI API, Streamlit','피부 이미지 분류 연구, PetCheck 성분 분석, 레시피 추천']
]
// Preserve the published titles verbatim.
const papers = [
  ['2026 추계','20A-P-38','전이학습 기반 ResNet50을 활용한 피부질환 이미지 분류 및 분석 시스템 구현',
   '세 종류의 피부 이미지를 분류하도록 ResNet50을 미세 조정하고 웹에서 결과를 보여줬습니다. 독립 테스트 이미지 264장 중 257장을 정확히 분류했습니다. 연구 데이터셋 기준 정확도는 97.35%입니다.','2026f'],
  ['2026 하계','36A-P-35','재개발·재건축 구역 정보와 중개인 연계를 결합한 부동산 플랫폼 설계 및 구현',
   '구역 경계를 지도용 폴리곤으로 변환하고 정비사업 정보와 연결했습니다. 사용자가 구역을 선택하면 진행 단계와 중개사 브리핑을 함께 확인하도록 설계했습니다.','2026s'],
  ['2025 추계','24B-P-2','사용자 물품 보호를 위한 블루투스 기반 실시간 거리 감지 및 경고 시스템',
   'Android 앱과 Arduino를 연결해 여러 물품의 블루투스 신호 세기(RSSI)를 추적했습니다. 신호가 임계값 아래로 떨어지면 화면이 꺼져 있어도 진동과 푸시 알림으로 이탈을 알립니다.','2025f']
].map(([date,id,title,desc,key])=>({date,id,title,desc,href:`https://conf.kics.or.kr/${key}/program?q=%EB%82%98%EC%9C%A0%EC%84%B1`}))
const leadership = '의료IT공학과 학생회 부학회장으로 행사 기획과 예산 관리를 맡고, 부서별 업무를 조율했습니다. ‘마음의 소통함’을 직접 기획하고 운영해 학생들의 건의를 소통부와 논의했습니다. 구성원 간 갈등을 조정하고 외부 협력도 담당했습니다.'
const stats = [['2,302','저장 구역'],['440','사업장 연결 조회 대상'],['1,869','사업 단계 이력']]
const projects = [
  {
    id:'redevelopment', title:'서울 정비구역 지도', team:'개인 프로젝트', period:'2026.03 개발 / 2026.11 개선', role:'풀스택 개발', page:3,
    stack:'Java, Spring Boot, JPA, MySQL, React, JavaScript, Kakao Maps',
    service:'서울의 재개발과 재건축 구역을 검색하고, 지도에서 경계와 인가 이력을 함께 확인하는 서비스입니다.',
    work:'공공데이터 수집부터 MySQL 모델링, Spring Boot 조회 API와 React 지도까지 혼자 구현했습니다.',
    result:'2026-03-19 백업의 저장 구역 2,302개 중 사업장과 연결된 440개를 목록에서 조회했습니다. 저장된 사업 단계 이력은 1,869건입니다.',
    shots:[['redevelopment-search.webp','성수 검색 결과 4개와 구역 경계'],['redevelopment-detail.webp','제3구역의 두 인가 날짜와 현재 단계'],['redevelopment-timeline.webp','날짜가 없는 단계와 14단계 하단'],['redevelopment-empty.webp','빈 검색 결과와 선택 해제']],
    notes:'redevelopment-verification', links:[['저장소',url.map],['경계 가공',url.mapGeo],['이름 매칭',url.mapMatch],['상세 API',url.mapApi],['지도',url.mapReact],['타임라인',url.mapTimeline],['검색 예외',url.mapSearch],['검증 기록',url.mapCheck]]
  },{
    id:'moduta', title:'모두타', team:'9인 팀',period:'2026.11 ~ 진행 중',role:'클라우드 인프라 파트장, CI/CD, 관리자 웹', page:7,
    stack:'AWS, Terraform, Docker, Kubernetes, GitHub Actions, Next.js, React, TypeScript',
    service:'AI 수요 예측 기반 공공자전거 통합 운영 플랫폼입니다. 대여소별 자전거 쏠림을 예측하고 중앙과 지자체가 지역별 재고와 서비스 상태를 관리하도록 기획했습니다.',
    work:'중앙과 지자체의 배포 구조를 설계하고 Terraform 코드를 작성했습니다. 관리자 웹 목업을 만들고 Docker 실행 검증을 자동화했습니다.',
    result:'목업 화면의 브라우저 검사 12건을 통과했습니다. 실제 백엔드 연동, AWS 배포와 부하 테스트는 예정 단계입니다.',
    shots:[['moduta-overview.png','운영 개요와 도시별 상태 / 목업'],['moduta-traffic.png','기간과 서비스별 트래픽 / 목업'],['moduta-health.png','서울과 대전의 헬스체크 / 목업']],
    notes:'moduta', links:[['인프라 저장소',url.infra],['관리자 웹 저장소',url.admin],['필터 수정 커밋',url.adminFix],['최초 검사 기록',url.admin+'/blob/eeba8af5aa3f0f52f67b14ea34d23ce892f4880e/docs/qa/platform-official/response-time-review.md'],['저장 장치 검사 커밋',url.kafkaFix]], prs:[['infra','인프라'],['admin','관리자 웹']]
  },{
    id:'sporty',title:'Sporty',team:'8인 팀',period:'2026.10.30 ~ 11.05',role:'인프라 구축과 배포',page:10,
    stack:'AWS EC2, Linux, Docker Compose, Kubernetes, Kafka, Micrometer Tracing, Zipkin',
    service:'운동할 사람과 장소를 찾아 매치에 참가하는 생활체육 서비스입니다. 팀은 자연어 검색, 보증금 처리, 대기자 승급과 알림을 구현했습니다.',
    work:'Docker Compose와 Kafka 실행 환경을 구성하고 AWS에 Kubernetes로 배포했습니다. 7개 서비스 이미지를 줄이고 6개 서비스에 분산 추적을 적용했습니다.',
    result:'Gateway 이미지를 150.5 MiB에서 111.5 MiB로 25.9% 줄였습니다. 알림 시각이 9시간 어긋나던 문제도 해결했습니다.',
    shots:[['sporty-service.webp','팀 서비스 시연의 자연어 매치 검색'],['sporty-deployment.png','팀 발표자료 15쪽의 AWS 배포 구성'],['sporty-zipkin-facility.jpeg','Zipkin의 Gateway에서 Facility로 이어지는 시설 조회 요청']],
    notes:'sporty',links:[['백엔드 저장소',url.sporty],['서비스 시연',url.sportVideo],['장애 복구 시연',url.recovery]],prs:[['sporty','백엔드']]
  },{
    id:'petcheck',title:'PetCheck',team:'5인 팀',period:'2026.07',role:'백엔드 전반 개발',page:13,
    stack:'Java, Spring Boot, JPA, PostgreSQL, CLOVA OCR, Python, FastAPI, RAG',
    service:'사료 라벨을 촬영하면 반려동물별로 피해야 할 성분이 들어 있는지 비교하는 서비스입니다.',
    work:'Spring Boot에서 OCR 결과 처리와 RAG 서버 연동을 맡았습니다. 회피 성분 관리, 반려동물별 판정과 후속 질문 API를 구현했습니다.',
    result:'분석 서비스 테스트 10건에서 이름 표기 차이, 부분 일치, 다른 사용자의 접근과 RAG 호출 실패를 검사했습니다.',
    shots:[['petcheck-upload.png','사료 라벨 등록'],['petcheck-summary.jpg','성분 분석 요약'],['petcheck-detail.jpg','성분별 상세 결과']],
    notes:'petcheck', links:[['백엔드 저장소',url.pet],['분석 서비스',url.petService],['응답 DTO',url.petDto],['서비스 테스트',url.petTest],['맞춤 분석 커밋',url.petMatch],['상담 연동 커밋',url.petChat]],prs:[['pet','백엔드'],['rag','RAG 서버']]
  },{
    id:'fridge',title:'냉장고를 부탁해',team:'6인 팀',period:'2026.09',role:'팀장, 레시피 API 개발',page:15,
    stack:'Java, Spring Boot, JPA, MariaDB, OpenAI API, JUnit, Mockito',
    service:'보유한 식재료의 소비기한을 관리하고 선택한 재료로 만들 수 있는 요리를 추천하는 웹 서비스입니다.',
    work:'역할과 일정을 조율하고 프론트엔드 팀과 구매 건별 ID로 요청 형식을 정했습니다. 소비기한 정책, 레시피 API와 OpenAI 연동을 구현했습니다.',
    result:'소비기한 당일과 만료 경계를 테스트했습니다. OpenAI 요청이 실패해도 저장된 레시피로 추천을 이어가도록 구현했습니다.',
    shots:[['fridge-add.png','구매한 식재료 등록'],['fridge-list.png','식재료별 남은 기한'],['fridge-recipe.png','선택한 재료로 추천한 조리 순서']],
    notes:'fridge',links:[['서버 저장소',url.fridge],['소비기한 테스트',url.expiry],['입력 검증',url.request],['OpenAI 연동 커밋',url.recipeAI]],prs:[['fridge','레시피 API']]
  }
]
module.exports={projects,papers,skills,school,lab,lg,naver,leadership,intro,contacts,website,chartReview,pdf,url,pr,pullLinks,stats}
