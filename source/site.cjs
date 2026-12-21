// node source/site.cjs regenerates the public static HTML and the profile.
const {writeFileSync}=require('node:fs')
const {projects,papers,school,lab,lg,naver,skills,leadership,intro,contacts,website,pdf,url,pr,pullLinks,stats}=require('./content.cjs')
const cases=require('./cases.cjs')
const contactBar = (compact=false) => `<div class="contact">${contacts.map(([label,href],i)=>`<a href="${href}">${compact?[label,'GitHub','웹 포트폴리오'][i]:label}</a>`).join('')}</div>`
const pad=n=>String(n).padStart(2,'0')
const links=items=>items.map(([t,u])=>`<a href="${u}">${t}<span aria-hidden="true"> ↗</span></a>`).join('\n')
const img=([src,alt])=>`<img src="media/${src}" alt="${alt}" loading="lazy">`
const phones=p=>['petcheck','fridge'].includes(p.id)
const preview=p=>`<div class="preview ${phones(p)?'phones':''}">${(phones(p)?p.shots:[p.shots[0]]).map(img).join('')}</div>`
const gallery=(items,cls='')=>`<div class="gallery ${cls}">${items.map(shot=>`<figure><a class="zoom" href="media/${shot[0]}" aria-label="${shot[1]} 확대">${img(shot)}</a><figcaption>${shot[1]}</figcaption></figure>`).join('\n')}</div>`
function video(name,poster,title,desc){
 return `<section class="demo" id="${name}"><div><h2>${title}</h2><p>${desc}</p></div>
 <video playsinline controls preload="metadata" src="media/${name}-demo.mp4" poster="media/${poster}" aria-label="${title}"></video>
 <a download href="media/${name}-demo.mp4">영상 다운로드</a></section>`
}
function table(rows){
 return `<table>${rows.map(([name,desc],i)=>i?`<tr><th scope="row">${name}</th><td>${desc}</td></tr>`:`<thead><tr><th>${name}</th><th>${desc}</th></tr></thead>`).join('\n')}</table>`
}
function layout(id,title,desc,body){
 const doc=`<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b0b0b">
<meta name="description" content="${desc}">
<title>${title} | 나유성</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230b0b0b'/%3E%3Cpath d='M7 26V6h4l10 13V6h4v20h-4L11 13v13Z' fill='white'/%3E%3C/svg%3E">
<link rel="stylesheet" href="portfolio.css">
<script src="media.js" defer></script>
</head>
<body>
<a class="skip" href="#main">본문으로</a>
<header class="top">
<a class="brand" href="index.html">Na Yusung</a>
<nav aria-label="주 메뉴">
<a href="index.html#work">프로젝트</a><a href="index.html#about">소개</a>
<a href="${pdf}" download>PDF 다운로드</a><a href="${url.user}">GitHub ↗</a>
</nav></header>
<main id="main">${body}</main>
<footer><a href="index.html">나유성 / Full-Stack Developer</a>${contactBar(true)}<a href="#main">맨 위로 ↑</a></footer>
</body></html>`
 writeFileSync('docs/'+id+'.html',doc+'\n')
}
layout('index','신입 풀스택 개발자 포트폴리오',intro.join(' '),`
<section class="cover">
<div class="mast">
<h1 aria-label="Portfolio"><span>PORT</span><span>FOLIO.</span></h1>
<div class="identity"><h2>나유성</h2><strong>Full-Stack Developer</strong><p>신입 풀스택 개발자</p><span>DECEMBER 2026</span></div>
</div>
<div class="deck"><div><p>${intro.join('<br>')}</p>${contactBar()}</div><a href="#work">프로젝트 보기 ↓</a></div>
</section>
<span id="projects"></span>
<section id="work" class="block">
<div class="sectiontitle"><h2>Selected work.</h2><span>01 — 05</span></div>
${projects.map((p,i)=>`<a class="project" href="${p.id}.html">
<div class="card"><div class="kicker">${pad(i+1)} / ${p.team} <span>${p.period}</span></div>
<h3>${p.title}</h3><strong>${p.role}</strong>
<p>${p.service}</p><p>${p.result}</p><span class="open">구현 과정 보기 ↗</span></div>
${preview(p)}</a>`).join('\n')}
</section>
<section id="about" class="block">
<div class="sectiontitle"><h2>Profile.</h2><span>NA YUSUNG</span></div>
<div class="split"><div><h3>${school}</h3><p>${lab}<br>2025.06 ~ 2026.12</p></div>
<div><h3>${lg}</h3><p>2027년 1월 수료 예정</p><h3>${naver}</h3><p>PetCheck 백엔드와 RAG 서버 개발</p></div></div>
<div class="skills">${skills.map(([area,list,d])=>`<div><b>${area.replaceAll("&","&amp;")}</b><strong>${list}</strong><span>${d}</span></div>`).join('\n')}</div>
</section>
<section class="block" id="research">
<div class="sectiontitle"><h2>Research.</h2><span>한국통신학회 학술대회 논문 3편 제1저자</span></div>
${papers.map(r=>`<div class="split"><a href="${r.href}">${r.date} / ${r.id} ↗</a><div><h3>${r.title}</h3><p>${r.desc}</p></div></div>`).join('\n')}
<div class="split"><div><h3>학생회 부학회장</h3><p>2025.01 ~ 2025.12</p></div><p>${leadership}</p></div>
</section>`)
function media(p) {
 const [first,...rest]=p.shots
 if(p.id==='redevelopment')return video('redevelopment',first[0],'성수 검색부터 이력 확인까지 / 27초','2026-03-19 백업을 복원한 로컬 실행 영상입니다. 제3구역을 선택하고 타임라인을 끝까지 내립니다.')
 if(p.id==='sporty')return video('sporty-service',first[0],'팀 서비스 시연 / 1분 33초','조건에 맞는 매치를 찾고 참가합니다. 정원 초과 시 대기자가 취소 자리를 이어받는 과정도 담았습니다.')
 if(p.id==='moduta')return gallery([first],'wide')
 return `<section class="demo"><h2>팀 서비스 화면</h2>${gallery(p.shots,'mobile')}</section>`
}
projects.forEach((p,i)=>{
 const next=projects[i+1]
 const extra={
   redevelopment:{0:`<section class="demo" id="screens"><h2>검색과 선택 상태</h2>${gallery(p.shots)}</section>`},
   moduta:{1:gallery(p.shots.slice(1))},
   sporty:{0:gallery([p.shots[1]],'wide'),2:gallery([p.shots[2]],'wide'),3:video('sporty-recovery','sporty-recovery.webp','팀 장애 복구 시연 / 2분 20초','시설 서비스 중단, 알림 복구, 탈퇴 보상과 권한 검증을 담았습니다. 모니터링과 업무 로직은 팀원들이 구현했습니다.')}
 }
 const parts=cases[p.id].map(([h,paras,rows],n)=>`<section class="split"><h2>${h}</h2><div>${paras.map(t=>`<p>${t}</p>`).join('\n')}${rows?table(rows):''}</div></section>${extra[p.id]?.[n]||''}`)
 layout(p.id,p.title,p.service,`
<article class="detail">
<a class="return" href="index.html#work">← 전체 프로젝트</a>
<div class="kicker">PROJECT ${pad(i+1)} / ${p.team} <span>${p.period}</span></div>
<h1>${p.title}</h1>
<div class="lead"><div><h2>서비스</h2><p>${p.service}</p></div>
<div><h2>내 역할 / ${p.role}</h2><p>${p.work}</p></div></div>
<div class="tech">${p.stack}</div>
<div class="summary">${p.id==='redevelopment'?`<div class="stats">${stats.map(([n,l])=>`<div><strong>${n}</strong>${l}</div>`).join('')}</div>2026-03-19 백업 복원 기준`:p.result}</div>
<div id="demo">${media(p)}</div>
${parts.join('\n')}
<section class="split" id="links"><h2>코드와 검증 기록</h2><div>
<div class="links">${links(p.links)}</div>
${(p.prs||[]).map(([repo,title])=>`<h3>${title} PR</h3><div class="links">${links(pullLinks(repo))}</div>`).join('\n')}
</div></section>
<a class="next" href="${next?next.id+'.html':'index.html#work'}"><span>${next?'다음 프로젝트':'목록으로'}</span><b>${next?.title||'전체 프로젝트'} →</b></a>
</article>`)
})
const md=items=>items.map(([t,u])=>`[${t}](${u})`).join(' / ')
for(const p of [projects[1],projects[4]]){
 const content=cases[p.id].map(([t,paras,rows])=>`## ${t}\n\n${paras.join('\n\n')}${rows?'\n\n'+rows.map((r,i)=>'| '+r.join(' | ')+' |'+(i?'':'\n| --- | --- |')).join('\n'):''}`).join('\n\n')
 const gallery=p.shots.map(([src,alt])=>`<img src="../docs/media/${src}" alt="${alt}" width="${phones(p)?'28':'95'}%">`).join('\n')
 writeFileSync('projects/'+p.notes+'.md',`# ${p.title} | ${p.role}

${p.period} / ${p.team}

${p.service}

**내 역할**  ${p.work}

${p.stack}

${content}

## ${phones(p)?'팀 서비스 구현 화면':'관리자 웹 목업 화면'}

${gallery}

## 코드와 PR

${md(p.links)}

${p.prs.map(([k,t])=>'### '+t+'\n\n'+md(pullLinks(k))).join('\n\n')}
`)
}
const highlights = [
  ['재개발 구역 검색과 인가 이력 조회','React, Spring Boot, MySQL','같은 이름의 구역을 잘못 연결하지 않도록 중복 후보의 자동 매칭을 보류했습니다. 2026-03-19 백업 기준 저장 구역 2,302개 중 사업장과 연결된 조회 대상은 440개이며 단계 이력은 1,869건입니다.',[['매칭 코드',url.mapMatch],['조회 API',url.mapApi]]],
  ['AI 수요 예측 기반 공공자전거 통합 운영','Terraform, Next.js, GitHub Actions','지역별 배포 구조를 설계하고 Sandbox와 Demo를 분리했습니다. 코드 리뷰를 바탕으로 관리자 웹의 응답 시간 차트를 수정했고 목업 브라우저 검사 12건을 통과했습니다.',[['인프라 #9',pr('infra',9)],['관리자 웹 #8',pr('admin',8)]]],
  ['생활체육 매치 검색과 참가','AWS, Kubernetes, Kafka, Zipkin','7개 서비스 이미지를 경량화해 Gateway를 150.5 MiB에서 111.5 MiB로 25.9% 줄였습니다. 6개 서비스에 요청 추적을 적용하고 알림 시각의 9시간 차이를 해결했습니다.',[['경량화 #109',pr('sporty',109)],['분산 추적 #81',pr('sporty',81)]]],
  ['반려동물별 사료 성분 비교','Spring Boot, PostgreSQL, FastAPI','OCR 결과를 RAG 서버에 연결하고 원료명 전체를 비교해 ‘옥수수전분’이 ‘옥수수’로 집계되지 않도록 했습니다.',[['분석 테스트',url.petTest],['원료 추출 #2',pr('rag',2)]]],
  ['소비기한 관리와 레시피 추천','Spring Boot, JUnit, OpenAI API','동일한 식재료를 구매 건별 ID로 구분했습니다. OpenAI 호출 실패 시 기존 DB에서 레시피를 추천합니다.',[['기한 정책',url.expiry],['추천 API #8',pr('fridge',8)]]]
]
writeFileSync('README.md',`<img src="assets/profile-header.svg" width="100%" alt="Na Yusung | Full-Stack Developer">

# 나유성 | Full-Stack Developer

${intro.join('<br>\n')}

${md([[contacts[0][0],contacts[0][1]],['GitHub',url.user],['웹 포트폴리오',website],['포트폴리오 PDF',website+pdf]])}

[서울 정비구역 지도 시연 / 27초](${website}redevelopment.html#demo)　 [Sporty 팀 시연 / 1분 33초](${website}sporty.html#demo)

## 프로젝트

| 프로젝트와 역할 | 해결한 문제와 사용 기술 | 구현 근거 |
| --- | --- | --- |
${projects.map((p,i)=>{
 const [service,tech,work,refs]=highlights[i]
 return `| **[${p.title}](${website}${p.id}.html)**<br>${p.team} / ${p.period}<br>${p.role} | **${service}**<br>${work}<br>${tech} | ${md([['구현 기록','projects/'+p.notes+'.md'],...refs])} |`
}).join('\n')}

모두타는 LG CNS AM INSPIRE CAMP 최종 프로젝트입니다. 지자체별 GitOps 배포는 설계 단계이며, [Kafka 전용 EC2 코드](${pr('infra',13)})는 2026.12.21 기준 검토 중입니다. 관리자 웹 백엔드 연동, AWS 배포와 부하 테스트는 예정입니다.

## 기술과 적용 경험

| 분야 | 기술 | 적용 사례 |
| --- | --- | --- |
${skills.map(r=>'| '+r.join(' | ')+' |').join('\n')}

## 연구와 교육

${school} / ${lab} (2025.06 ~ 2026.12)

- ${lg} / 2027년 1월 수료 예정
- ${naver} / PetCheck 백엔드와 RAG 서버 개발

한국통신학회 학술대회 논문 3편의 제1저자입니다.

${papers.map(r=>`- **[${r.title}](${r.href})** / ${r.date} ${r.id}`).join('\n')}

<details>
<summary>연구 결과와 협업 경험</summary>

${papers.map(r=>`- ${r.desc}`).join('\n')}

### 협업 경험

2025.01 ~ 2025.12 / ${leadership}

### 연구실의 다른 프로젝트

- AI 기반 개인화 도서 추천 서비스에서 사용자 입력과 추천 API를 연결하고, 표정 분석 결과를 독서 구간별 흥미도 변화로 시각화했습니다.
- HopeGrip 비대면 재활 서비스에서 React로 측정 데이터를 시각화하고 환자와 의료진 화면을 개발했습니다.

</details>
`)
