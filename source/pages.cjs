const {projects,school,lab,lg,naver,papers,skills,intro,contacts,chartReview,url,pr,stats}=require('./content.cjs')
const pad=n=>String(n).padStart(2,'0')
const slides=[]
const img=([file,caption])=>`<img data-media="${file}" alt="${caption}">`
const figure=(s,caption=s[1])=>`<figure>${img(s)}<figcaption>${caption}</figcaption></figure>`
const block=(title,body)=>`<div><h3>${title}</h3><p>${body}</p></div>`
const title=(label,h)=>`<div><div class="eyebrow">${label}</div><h1>${h}</h1></div>`
const grid=(left,right,columns='1fr 1fr',cls='')=>`<div class="grid grow center ${cls}" style="grid-template-columns:${columns}">${left}${right}</div>`
const stack=(...blocks)=>`<div class="stack">${blocks.join('')}</div>`
const three=arr=>`<div class="three">${arr.map(([a,b],i)=>`<div class="rule"><span class="seq">0${i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`
const table=(rows,code=false)=>`<table class="data">${rows.map(([a,b])=>`<tr><th class="${code?'code':''}">${a}</th><td>${b}</td></tr>`).join('')}</table>`
const link=(name,href)=>[name,href]
const pull=(name,repo,n)=>[name+' #'+n,pr(repo,n)]
const page=(section,body,refs=[],dark=false,style='')=>slides.push({section,body,refs,dark,style})
const [map,moduta,sporty,pet,fridge]=projects
function start(p,left,cap,refs){
 const i=projects.indexOf(p)+1
 const media=i>3?`<figure><div class="phones">${p.shots.map(img).join('')}</div><figcaption>${cap}</figcaption></figure>`:figure(p.shots[0],cap)
 const heading=`<div class="row">${title('PROJECT  0'+i+'   /   '+p.team+'　 '+p.period,p.title)}
 <div class="role">개인 담당<br><strong>${p.role}</strong></div></div>`
 page('PROJECT  0'+i,heading+grid(left,media,'435px 1fr'),refs,true,'titlepage')
 if(slides.length!==p.page)throw Error('목차 페이지 번호 확인 / '+p.title)
}
const projectHeading=p=>'0'+(projects.indexOf(p)+1)+'   /   '+p.title
page('DECEMBER 2026',`<div class="row">
<h1>PORT<br>FOLIO.</h1>
<div><h2>나유성</h2><h3>Na Yusung<br>Full-Stack Developer</h3></div></div>
<p>${intro.join('<br>')}</p>`,
 [...contacts,link('프로젝트 목차','#p02')],true,'cover')
const indexEntries=projects.map((p,i)=>[p.title,['개인 풀스택','인프라 파트장, 관리자 웹','AWS 배포와 요청 추적','백엔드 전반','팀장과 레시피 API'][i],p.page])
indexEntries.push(['연구와 리더십','CC Lab과 학생회',17])
page('PROFILE',title('PROFILE   /   신입 풀스택 개발자','나유성  /  Na Yusung')+`<div class="toc grow">
<div class="stack bio">
<div><h3>${school}</h3><p>${lab}<br>2025.06 ~ 2026.12</p></div>
<div><h3>${lg}</h3><p>2027년 1월 수료 예정</p></div>
<div><h3 style="font-size:20px">${naver}</h3></div>
<div class="rule"><h3>프로젝트에 적용한 기술</h3>
${skills.map(([area,list])=>`<p class="expertise"><strong>${area}</strong>　${list}</p>`).join('')}</div></div>
<div class="stack" style="gap:0"><h2>프로젝트 목차</h2>
${indexEntries.map(([name,role,n])=>`<a href="#p${pad(n)}"><b>${name}</b><span>${role}</span><span class="indexnum">${pad(n)} →</span></a>`).join('')}</div></div>`,
 [link('GitHub 프로필',url.user),link('대표 프로젝트 코드',url.map)])
start(map,stack(
 '<p class="lead">구역 경계와 인가 날짜를<br>한 지도에서 확인합니다.</p>',
 '<p>아버지의 재개발 컨설팅 업무를 보며 위치와 사업 이력을 따로 찾는 불편을 알게 됐습니다. 공공데이터 수집부터 조회 API와 지도까지 혼자 구현했습니다.</p>',
 `<div><div class="numbers">${stats.map(([n,l])=>`<span><b>${n}</b>${l}</span>`).join('')}</div><p style="margin-top:12px" class="small">2026-03-19 MySQL 백업 복원 기준</p></div>`
),'React와 Kakao Maps로 표시한 성수 검색 결과와 구역 경계',
 [link('프로젝트 저장소',url.map),link('지도 시연 영상 / 27초',url.mapVideo),link('로컬 검증 기록',url.mapCheck)])
page(projectHeading(map),title('DATA MATCHING','같은 이름의 구역이 둘이라면 어느 쪽에 연결할까?')+
 `<div class="stack grow between">
 ${three([['서로 다른 자료 수집','GeoJSON에서 구역 경계와 중심 좌표를 구했습니다. 정비사업 정보몽땅에서 Jsoup으로 사업장과 단계 이력을 수집했습니다.'],
 ['중복 후보 보류','‘제3구역’과 ‘3구역’을 같은 표기로 바꿨습니다. 완전 일치 후보가 여럿이거나 부분 일치 1위와 2위의 차이가 15점 미만이면 연결을 보류합니다.'],
 ['조회 조건 분리','Spring Boot와 JPA로 사업장이 연결된 구역만 조회했습니다. 대응하는 구역이 없는 사업장 측 고유 ID 6개는 목록에서 제외했습니다.']])}
 <div><h3 style="margin-bottom:14px">복원한 MySQL에서 확인한 API 응답</h3>
 ${table([['GET /api/areas?page=0&size=20','HTTP 200　 총 440개 구역, 22페이지'],['GET /api/areas/search?q=성수','HTTP 200　 5건 반환, 화면에는 단계 정보가 있는 4건 표시'],['GET /api/areas/678/detail','HTTP 200　 제3구역 경계, 현재 단계와 날짜가 있는 이력 2건']],true)}</div></div>`,
 [link('공간 데이터 가공',url.mapGeo),link('매칭 로직',url.mapMatch),link('상세 조회 API',url.mapApi)])
page(projectHeading(map),title('REACT   /   KAKAO MAPS','구역을 선택하면 지도와 타임라인이 함께 바뀝니다')+
 grid(figure(map.shots[1],'성수전략정비구역 제3구역 / 타임라인 상단 1~9단계'),stack(
 block('선택한 구역만 상세 조회','React에서 구역 ID로 상세 API를 호출하고 지도 경계와 상세 패널을 동시에 갱신했습니다.'),
 '<div class="rule"><h3>14개 기준 단계, 실제 이력 2건</h3><p>2009.10.27　추진위원회 승인<br>2019.02.27　조합설립인가</p></div>',
 '<p>확인된 날짜만 채웠습니다. 제2구역으로 바꿨을 때는 기존 날짜가 사라지고 새 구역의 이력이 보이는지 확인했습니다.</p>'
 ),'704px 1fr'),[link('지도 컴포넌트',url.mapReact),link('타임라인 화면',url.mapTimeline),link('시연 영상',url.mapVideo)],true)
page(projectHeading(map),title('SEARCH STATES','검색 결과가 없을 때와 요청이 실패했을 때')+
 grid(figure(map.shots[2],'<b>이력이 없는 단계</b>마지막 14단계까지 스크롤해 기록이 없는 단계에 날짜가 표시되지 않는지 확인했습니다.'),
 figure(map.shots[3],'<b>검색 결과가 없는 경우</b>빈 결과를 받으면 이전 상세와 경계 강조를 해제합니다. 요청 실패는 별도 오류로 안내합니다.'),'1fr 1fr','tiles')+
 '<p class="small">2026.11.21 로컬 검증　연결 복구 후 재검색과 재선택을 확인했습니다. 프론트엔드 lint와 빌드, 백엔드 빌드와 H2 환경 테스트 2건도 통과했습니다.</p>',
 [link('검색 예외 처리',url.mapSearch),link('검증 기록과 원본 화면',url.mapCheck)])
start(moduta,stack(
 '<p class="lead">AI 수요 예측 기반<br>공공자전거 통합 운영 플랫폼</p>',
 '<p>LG CNS AM INSPIRE CAMP 최종 프로젝트입니다. 대여소별 자전거 쏠림을 예측하고 중앙과 지자체가 지역별 운영 상태를 확인하도록 기획했습니다.</p>',
 '<div class="rule"><h3>내가 맡은 범위</h3><p>중앙과 지자체의 배포 구조를 설계하고 Terraform 코드, 관리자 웹 목업과 Docker 실행 검증을 구현했습니다.</p></div>',
 '<p class="small">백엔드 연동, AWS 배포와 부하 테스트는 예정 단계입니다.</p>'
),'Next.js 관리자 웹 / 서울과 대전의 상태를 비교하는 목업 화면',
 [link('인프라 저장소',url.infra),link('관리자 웹 저장소',url.admin),pull('관리자 웹 목업','admin',7),pull('Helm 차트와 검증','infra',4)])
page(projectHeading(moduta),title('AWS   /   TERRAFORM　　　 2026.12.21 기준','서울의 대여 서비스만 업데이트할 수 있는 배포 구조')+
 grid(stack(`<div class="arch"><div class="row"><h3>공유 EKS 클러스터</h3><span class="muted">설계안</span></div>
 <div class="three"><div>중앙<small>공통 서비스</small></div><div>서울<small>지역별 버전</small></div><div>대전<small>지역별 버전</small></div></div>
 <p>지자체별 네임스페이스를 나누고 Kustomize에서 서울의 이미지 태그만 바꾸는 구조입니다. Git에서 변경을 승인한 뒤 Argo CD로 동기화하도록 설계했습니다.</p></div>`,
 block('AWS 예상 비용 / 세전 206.04 USD','통합 35시간과 부하 16시간을 가정했습니다. EC2와 EBS 35.45 USD에 공통 자원 170.59 USD를 더한 견적입니다.')),
 stack(block('Terraform 코드 병합','Sandbox와 Demo의 상태 파일과 리전을 분리했습니다. VPC, IAM, EKS, ECR, 모델용 S3, PostgreSQL과 Redis를 모듈로 구성했습니다.'),
 block('검토 중인 코드와 로컬 검증','Kafka 전용 EC2와 암호화 EBS를 추가한 PR #13 기준으로 Terraform 209건과 Python 35건이 통과했습니다.'),
 block('다음 검증','AWS 자원 생성과 실제 배포 후 지자체별 변경 범위, 부하에 따른 확장과 비용을 확인할 예정입니다.')),
 '1fr 1fr','compact'),[pull('GitOps 배포 전략','infra',5),pull('AWS 아키텍처 및 비용 산정','infra',8),pull('IAM 및 EKS 구성','infra',10),pull('PostgreSQL 및 Redis 구성','infra',12),pull('Kafka 인프라 구성','infra',13)])
page(projectHeading(moduta),title('NEXT.JS   /   REACT   /   TYPESCRIPT','조회 조건에 맞춰 응답 시간 차트를 수정했습니다')+
 grid(figure(moduta.shots[1],'Figma 시안 기반 트래픽 화면 / 최근 1시간, 전체 서비스, 목업 데이터'),
 stack(block('코드 리뷰에서 확인한 문제',chartReview),
 block('Playwright 검사 12건 통과','15분과 1시간, 전체와 결제의 네 조합을 확인했습니다. 데스크톱과 모바일에서 장애 상세 이동, 뒤로가기와 새로고침도 검사했습니다.'),
 block('Docker 실행 검증 자동화','GitHub Actions에서 이미지를 빌드하고 컨테이너를 띄운 뒤 첫 화면의 HTTP 200 응답을 검사했습니다.')),
 '644px 1fr','compact'),[pull('Docker CI','admin',6),pull('운영진 모니터링','admin',8),link('필터 수정과 회귀 테스트',url.adminFix)])

start(sporty,stack(
 '<p class="lead">운동할 사람과 장소를 찾고<br>원하는 매치에 참가합니다.</p>',
 '<p>팀은 자연어 검색, 시설 조회, 보증금 처리와 대기자 자동 승급을 연결했습니다. 취소로 자리가 나면 대기자에게 알림이 갑니다.</p>',
 '<div class="rule"><h3>내가 맡은 범위</h3><p>Docker Compose와 Kafka 실행 환경을 구성하고 AWS에 Kubernetes로 배포했습니다. 서비스 이미지 경량화와 요청 추적도 맡았습니다.</p></div>'
),'팀 서비스 시연 / 운동, 시간, 지역을 문장으로 검색하는 화면',
 [link('팀 서비스 시연 / 1분 33초',url.sportVideo),link('장애 복구 시연 / 2분 20초',url.recovery),link('백엔드 저장소',url.sporty)])
page(projectHeading(sporty),title('DEPLOYMENT   /   AWS EC2','애플리케이션을 다시 배치해도 데이터는 유지되도록')+
 grid(figure(sporty.shots[1],'팀 발표자료 15쪽 / 전체 EC2 4대 중 Kubernetes 노드는 3대'),
 stack(block('Kubernetes 노드 3대','제어 노드 1대와 워커 2대로 클러스터를 구성했습니다. Gateway의 요청 포트와 상태 점검 포트를 분리했습니다.'),
 block('데이터와 메시징용 EC2 1대','Pod 재배치의 영향을 줄이기 위해 MariaDB와 Kafka, Redis 등을 별도 서버의 Docker Compose에서 실행했습니다.'),
 block('배포 후 확인','애플리케이션 Pod 14개가 실행 중이었고, Gateway를 거친 업무 서비스 5개의 상태 점검 요청이 모두 HTTP 200을 반환했습니다.')),
 '692px 1fr','compact'),[pull('Zipkin 실행 환경','sporty',39),pull('Discovery 배포','sporty',71),pull('배포 명세','sporty',112),link('팀 복구 영상',url.recovery)])
page(projectHeading(sporty),title('CONTAINERS   /   TRACING','Gateway 이미지를 줄이고 서비스 간 요청을 추적했습니다')+
 grid(stack(`<div><div class="big">25.9%</div><h3>Gateway 이미지 크기 감소</h3></div>
 <div><strong>변경 전　150.5 MiB</strong><div class="bar"></div><strong>변경 후　111.5 MiB</strong><div class="bar after" style="width:74.09%"></div><div class="small">linux/amd64 기준</div></div>`,
 '<p>7개 서비스에 Alpine 기반 JRE를 적용하고 상태 점검용 curl을 유지했습니다. 변경 후 로컬에서 컨테이너 15개가 모두 정상 상태임을 확인했습니다.</p>'),
 stack(block('6개 서비스의 요청 추적','Micrometer Tracing과 Zipkin을 연동했습니다. 매치 조회에서 Gateway, Match, User 호출이 같은 Trace ID로 이어지는지 확인했습니다.'),
 figure(sporty.shots[2],'별도 시설 조회 사례 / Gateway와 Facility 사이의 HTTP 호출'),
 '<div class="rule"><h3>알림 시각의 9시간 차이 해결</h3><p>Spring과 MariaDB의 시간대를 Asia/Seoul로 통일했습니다. 알림 생성과 읽음 시각을 DB 저장값과 대조했고 알림 서비스 테스트 47건이 통과했습니다.</p></div>'),
 '445px 1fr','compact'),[pull('이미지 경량화','sporty',109),pull('분산 요청 추적','sporty',81),pull('시간대 검증','sporty',89)])
start(pet,stack(
 '<p class="lead">사료 라벨에서 반려동물별로<br>피할 성분을 찾습니다.</p>',
 '<p>같은 사료도 반려동물마다 비교할 성분이 다릅니다. 사용자가 OCR로 읽은 문구를 고치고 확정한 뒤 성분을 검색하도록 설계했습니다.</p>',
 '<div class="rule"><h3>백엔드 전반 개발</h3><p>Spring Boot에서 OCR 결과 처리와 RAG 서버 호출을 연결했습니다. 회피 성분 관리, 맞춤 분석과 결과에 대한 후속 질문 API를 구현했습니다.</p></div>'
),'팀 서비스 화면 / 라벨 촬영, 분석 요약, 성분별 상세 결과',
 [link('백엔드 저장소',url.pet),pull('회피 성분 관리','pet',1),pull('Python 원료 추출','rag',2),link('상담 연동',url.petChat)])
page(projectHeading(pet),title('SPRING BOOT   /   POSTGRESQL','‘옥수수전분’을 ‘옥수수’로 잘못 세지 않도록')+
 grid(stack(block('원료명을 어디서 나눌까?','Python으로 제조원과 소비기한 문구를 걸러내고 괄호 안 쉼표는 남겼습니다. 서버에서는 공백과 하이픈을 지우고 영문을 소문자로 통일한 뒤 전체 이름을 비교했습니다.'),
 block('분석 서비스 테스트 사례','‘닭-고기’, ‘계 란’, ‘옥수수’ 중 등록한 닭고기와 계란만 일치했습니다. 별도 사례에서 옥수수전분은 옥수수와 일치하지 않았습니다.')),
 `<div class="panel stack"><h3>앱에서 바로 읽는 분석 응답</h3>
 <p>기존 RAG 결과를 JSON 문자열로 저장한 기록도 조회 시 같은 객체로 변환했습니다.</p>
 ${table([['totalIngredientCount','전체 성분 수'],['matchedCount','일치한 성분 수'],['matchedIngredients','일치한 목록'],['ingredientResults','일치, 불일치, 판단 불가']],true)}</div>`,
 '495px 1fr','compact')+
 '<p class="small rule">2026.07.29 백엔드 테스트 50건 통과 / 분석 서비스 10건 포함. 다른 회원의 반려동물 접근과 RAG 호출 실패도 검사했습니다.</p>',
 [link('맞춤 분석 커밋',url.petMatch),link('응답 객체',url.petDto),link('분석 서비스',url.petService),link('테스트 코드',url.petTest)])
start(fridge,stack(
 '<p class="lead">먼저 먹어야 할 재료를 골라<br>오늘 만들 요리를 찾습니다.</p>',
 '<p>냉장고에 있는 재료의 소비기한을 관리하고 선택한 재료로 레시피를 추천하는 서비스입니다. 팀장으로 역할을 나누고 화면과 API의 연동 일정을 조율했습니다.</p>',
 '<div class="rule"><h3>같은 두부를 두 번 샀다면</h3><p>이름만으로는 어느 두부를 골랐는지 알 수 없습니다. 프론트엔드 팀과 구매 건별 ID 목록을 보내기로 정하고 Spring Boot에서 소유자와 기한을 확인했습니다.</p></div>'
),'팀 서비스 화면 / 식재료 등록, 보유 목록, 두부조림 추천과 조리 순서',
 [link('서버 저장소',url.fridge),pull('레시피 API','fridge',6),pull('구매 건별 추천','fridge',7),link('요청 검증 테스트',url.request)])
page(projectHeading(fridge),title('RECIPE API   /   JUNIT   /   MOCKITO','소비기한 당일과 다음 날을 어떻게 구분할까?')+
 grid(stack(block('기준일을 고정한 테스트','현재 날짜를 Clock으로 주입해 실행일과 관계없이 같은 결과가 나오도록 했습니다. JUnit과 Mockito로 요청 검증과 레시피 조회도 검사했습니다.'),
 table([['기한 경과','만료 처리 후 추천에서 제외'],['당일 ~ 5일 전','임박 처리, 당일 6점부터 5일 전 1점까지 부여'],['6일 이상 남음','일반 식재료로 분류']])),
 stack(block('선택한 재료를 기준으로 추천','요청한 ingredientIds와 로그인한 사용자의 식재료를 대조했습니다. OpenAI Responses API에 구조화된 출력을 요청하고 선택하지 않은 보유 재료를 사용한 추천은 걸러냈습니다.'),
 block('외부 호출이 실패할 때','기존 DB에서 소비기한이 가까운 재료를 우선해 최대 세 가지를 추천합니다. 같은 응답 형식을 유지해 화면에서 두 경로를 동일하게 처리할 수 있습니다.')),
 '1fr 1fr')+
 '<p class="small rule">PR #7에서 서버 테스트 163건 통과. 이후 PR #8에서는 실제 OpenAI 호출, 추천 화면 표시와 빌드 및 테스트 통과를 별도로 확인했습니다.</p>',
 [link('소비기한 테스트',url.expiry),pull('추천과 테스트','fridge',7),pull('OpenAI 연동','fridge',8),link('연동 커밋',url.recipeAI)])
page('RESEARCH',title('CC LAB   /   2025.06 ~ 2026.12','한국통신학회 학술대회 논문 3편 제1저자')+
 `<div class="papers grow">${papers.map(r=>`<div class="paper"><a href="${r.href}">${r.date}　${r.id}</a><div><h3>${r.title}</h3><p>${r.desc}</p></div></div>`).join('')}</div>`,
 [link('서울 정비구역 지도 구현 코드',url.map)],true)
page('LEADERSHIP',title('학생회 2025.01 ~ 2025.12   /   팀 프로젝트 2026.09','학생회에서 의견을 모으고 개발팀에서 역할을 나눴습니다')+
 grid(stack(block('의료IT공학과 학생회 부학회장','‘마음의 소통함’을 직접 기획하고 운영했습니다. 학생들이 남긴 건의를 학생회 소통부와 검토하고 해결 방법을 논의했습니다.'),
 '<p>학과 행사와 예산을 관리하고 부서별 업무를 조율했습니다. 구성원 간 갈등 조정과 대외 협력도 맡았습니다.</p>'),
 stack(block('냉장고를 부탁해 / 6인 팀장','개발이 처음인 팀원에게 해 보고 싶은 분야를 먼저 물었습니다. 로그인과 회원가입 화면을 맡을 수 있도록 역할을 조율했습니다.'),
 '<p>추천 화면을 연결할 때는 프론트엔드 팀과 같은 이름의 재료를 고르는 상황을 짚어 보고 구매 건별 ID로 요청 규격을 정했습니다.</p>'),
 '1fr 1fr')+
 '<div class="end row"><b>Na Yusung</b><p>나유성 / Full-Stack Developer</p></div>',
 contacts)
module.exports=slides.map(({section,body,refs,dark,style},i)=>`
<section class="page ${dark?'dark':''}" id="p${pad(i+1)}">
<header><a href="#p01">NA YUSUNG</a><span>FULL-STACK PORTFOLIO</span><span>${section}</span></header>
<main class="${style}">${body}</main>
<footer><div class="refs">${refs.map(([text,u])=>`<a href="${u}">${text}</a>`).join('')}</div>
<div class="pager">${i>1?'<a href="#p02">목차로</a>':''}<b>${pad(i+1)} / ${slides.length}</b></div></footer></section>`).join('\n')
