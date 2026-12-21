# 나유성 | 풀스택 개발 포트폴리오

2026.12.21 기준, 정적 웹사이트와 18쪽 제출용 PDF입니다. [공통 정보](../source/content.cjs)와 [PDF 원본](../source/pages.cjs)을 수정하고 다시 생성할 수 있습니다.

## 웹사이트 확인

[공개 사이트](https://yusung0520.github.io/yusung0520/) 또는 [홈](index.html)에서 시작합니다. 저장소 루트에서 다음 명령으로 로컬 서버를 열 수도 있습니다.

```sh
python3 -m http.server 8000 --bind localhost --directory docs
```

| 페이지 | 포함한 자료 |
| --- | --- |
| [서울 정비구역 지도](redevelopment.html) | 2026-03-19 백업 복원, 11월 21일 검증. 27초 실행 영상과 검색, 상세, 타임라인, 빈 결과 화면 |
| [모두타](moduta.html) | 관리자 웹 PR #8 최종 커밋의 운영 개요, 트래픽, 헬스체크 화면. 모든 수치는 목업 데이터 |
| [Sporty](sporty.html) | 1분 33초 팀 시연, 2분 20초 장애 복구 영상, 배포 구성, 주소와 상세 태그를 제외한 Zipkin 호출 경로 |
| [PetCheck](petcheck.html) | 팀 발표자료 8쪽에서 추출한 라벨 등록, 분석 요약과 상세 화면 |
| [냉장고를 부탁해](fridge.html) | 팀 발표자료의 식재료 등록과 목록, 조리 순서 화면 |

영상은 재생 컨트롤 또는 다운로드 링크를 사용합니다. 이미지를 선택하면 확대 창이 열립니다. 원본 보기를 선택하거나 Esc로 닫을 수 있습니다.

## 원본 편집과 재생성

1. [프로젝트 정보](../source/content.cjs)에서 기간, 역할, 수치, 기술, 논문, 링크, 이미지 경로를 관리합니다. 구현 과정은 [상세 본문](../source/cases.cjs)에 있습니다.
2. [사이트 템플릿](../source/site.cjs)은 프로필 README, 웹 페이지 6개, 모두타 및 냉장고 프로젝트 기록을 덮어씁니다. 서울 지도, Sporty, PetCheck의 상세 Markdown은 별도 편집합니다. 웹 스타일과 이미지 뷰어는 이 폴더의 CSS와 JS를 수정합니다.
3. [PDF 편집 원본](../source/pages.cjs)의 페이지별 문구와 [인쇄 스타일](../source/print.css)을 수정합니다. 프로젝트 순서나 분량이 바뀌면 공통 정보의 시작 쪽 번호도 맞춥니다.
4. 저장소 루트에서 아래 명령을 사용합니다. 기본 실행 환경은 macOS, Chrome, Node.js 26입니다. 한글은 Apple SD Gothic Neo를 사용합니다. 다른 폰트 환경에서는 줄바꿈을 다시 확인하세요.

```sh
npm --prefix source install
npm --prefix source run build
```

PDF만 다시 만들 때는 [생성 스크립트](../source/pdf.cjs)만 실행합니다. 로컬 이미지가 모두 로드되는지, 목차 번호와 대상이 맞는지, 페이지 경계를 벗어나는지 검사한 후 [제출용 PDF](Na_Yusung_Fullstack_Portfolio.pdf)를 갱신합니다. 별도의 웹 서버나 계정 정보는 필요하지 않습니다.

## 출력 후 확인

```sh
mkdir -p ../preview
pdftoppm -png -scale-to 1440 docs/Na_Yusung_Fullstack_Portfolio.pdf ../preview/page
pdfinfo docs/Na_Yusung_Fullstack_Portfolio.pdf
```

모든 페이지의 한글, 이미지, 여백을 확인하고 2쪽 목차, 하단 목차 복귀, 코드와 영상 링크를 검사합니다. PDF의 영상 링크는 기존 공개 저장소의 재생 파일을 가리킵니다. 브라우저 설정에 따라 파일이 다운로드될 수 있습니다.
