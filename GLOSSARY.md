---
schema_version: "1.0.0"
title: "UX/UI 동적 용어집 360 — AI 프롬프트 엔트로피 최소화 SSOT"
updated_at: "2026-12-25"
total_terms: 360
as_is_to_be_count: 286
domains:
  - key: layout
    ko: "레이아웃·공간 시스템"
    count: 30
    description: "8pt 그리드, 근접성, 종횡비, CLS 방지, 반응형 공간 구조"
  - key: hierarchy
    ko: "시각 계층·타이포그래피"
    count: 30
    description: "좌측 테두리 제거, 덜어내기, 크기·굵기·명도 3중 위계, 고정폭 숫자, 한글 줄바꿈"
  - key: surface
    ko: "색상·표면·깊이감"
    count: 30
    description: "의미 토큰, 60-30-10 배색, 표면 고도, 다크모드, 소프트 그림자·헤어라인"
  - key: navigation
    ko: "내비게이션·정보구조"
    count: 30
    description: "행 전체 클릭, 정보의 냄새, 점진적 공개, 패싯 필터링, 커맨드 팔레트"
  - key: forms
    ko: "폼·입력·검증"
    count: 30
    description: "인라인 검증, 상단 고정 라벨, 마스킹, 스마트 기본값, 인라인 콤보박스"
  - key: overlays
    ko: "모달·오버레이·피드백"
    count: 30
    description: "중첩 모달 금지, Undo 토스트, 팝오버, 사이드 드로어, 빈 상태, 장애 격리"
  - key: loading
    ko: "로딩·체감 속도"
    count: 30
    description: "단일 일치 스켈레톤, 낙관적 UI, 체감 지연, 스트리밍, SWR 캐싱"
  - key: motion
    ko: "마이크로인터랙션·모션"
    count: 30
    description: "스프링 물리, 이징 곡선, 100~300ms 예산, 모션 축소 설정, 촉각 피드백"
  - key: copy
    ko: "마이크로카피·UX 라이팅"
    count: 30
    description: "군더더기 삭제, 직설 명사 카피, 동사+목적어 CTA, 저엔트로피 프롬프트"
  - key: mobile
    ko: "모바일·터치 패턴"
    count: 30
    description: "하단 고정 바, 엄지 영역, 44px 터치 타겟, Safe Area, 100dvh, 바텀 시트"
  - key: a11y
    ko: "접근성·포용 설계"
    count: 30
    description: "포커스 링, ARIA Live, WCAG AA 대비, 시맨틱 랜드마크, 키보드 안전성"
  - key: psychology
    ko: "UX 법칙·인지심리·전환 전략"
    count: 30
    description: "피츠·힉·제이콥·밀러·테슬러 법칙, 도허티 임계값, 자이가르닉, 피크-엔드"
---

# UX/UI 동적 용어집 360 (SSOT)

> **Single Source of Truth (SSOT)**: 이 마크다운 파일은 웹페이지 카드 데이터(`src/data/glossary.json`, `public/data/glossary.json`)의 유일한 원본입니다.
> 다른 AI 세션에 이 파일 하나만 컨텍스트로 넘기거나, `npm run sync:ssot`로 손실 없이 JSON으로 변환할 수 있습니다.

## 01. 레이아웃·공간 시스템 (`layout`) — 30개

> 8pt 그리드, 근접성, 종횡비, CLS 방지, 반응형 공간 구조

### No Layout Shift (CLS) — 레이아웃 시프트 방지

```yaml
id: cls-layout-shift
domain: layout
subdomain: "Stability"
term: "No Layout Shift (CLS)"
ko: "레이아웃 시프트 방지"
has_as_is_to_be: true
visual_archetype: bespoke-layout-shift
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #7"
tags: ["CLS", "aspect-ratio", "안정성", "unslop", "레이아웃"]
related_ids: ["aspect-ratio-box", "one-skeleton", "perceived-latency"]
```

- **summary**: 비동기 이미지나 추가 섹션이 늦게 로드되며 아래 버튼과 텍스트를 밀어내는 누적 레이아웃 이동(CLS)을 차단하는 원칙입니다.
- **why**: 객실 메인 사진 아래에 추가 썸네일 스트립이 뒤늦게 끼어들어 결제 버튼을 밀어내면 사용자의 오클릭과 불신을 유발합니다.
- **as_is**: 추가 이미지 영역의 높이가 예약되지 않아 로드 완료 순간 하단 가격과 예약 버튼이 갑자기 아래로 밀림
- **to_be**: aspect-ratio와 고정 높이 슬롯으로 공간을 선점하거나 오버레이로 처리해 하단 CTA 위치가 1px도 흔들리지 않음
- **prompt**: Prevent Cumulative Layout Shift (CLS) by reserving explicit aspect-ratio and min-height slots for async media and secondary strips so bottom CTAs never jump.

### 8pt Grid System — 8pt 그리드 시스템

```yaml
id: 8pt-grid-system
domain: layout
subdomain: "Spacing"
term: "8pt Grid System"
ko: "8pt 그리드 시스템"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Material Design / Refactoring UI"
tags: ["spacing", "grid", "8px", "간격", "리듬"]
related_ids: ["optical-alignment", "proximity-grouping", "spacing-scale"]
```

- **summary**: 모든 여백, 패딩, 컴포넌트 크기를 8px(보조 4px) 배수로 통일해 시각적 리듬과 해상도 호환성을 확보하는 공간 체계입니다.
- **why**: 임의의 픽셀값(13px, 19px 등) 대신 8pt 배수를 지시하면 AI가 즉각적으로 정돈된 상용 앱 수준의 간격을 생성합니다.
- **as_is**: 카드 패딩 15px, 제목 하단 11px, 섹션 간격 27px처럼 규칙 없는 숫자가 섞여 어수선해 보임
- **to_be**: 내부 패딩 16px, 요소 간격 8px, 섹션 간격 32px 등 4/8pt 배수로 일관된 리듬 형성
- **prompt**: Enforce a strict 8pt spacing grid (4px micro-steps) for all padding, gaps, and section rhythms; avoid arbitrary pixel values.

### Law of Proximity Grouping — 근접성 기반 그룹핑

```yaml
id: proximity-grouping
domain: layout
subdomain: "Gestalt"
term: "Law of Proximity Grouping"
ko: "근접성 기반 그룹핑"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Gestalt Principles"
tags: ["gestalt", "whitespace", "grouping", "근접성", "여백"]
related_ids: ["critique-delete-more", "8pt-grid-system", "inner-outer-padding"]
```

- **summary**: 테두리나 박스 대신 요소 간 거리 차이만으로 관련 항목을 묶고 다른 그룹과 분리하는 레이아웃 원리입니다.
- **why**: 내부 간격을 좁히고 외부 간격을 넓히면 불필요한 경계선 없이도 정보 구조가 한눈에 읽힙니다.
- **as_is**: 라벨과 입력창 간격이 다음 항목과의 간격과 같아 어느 라벨이 어느 입력창에 속하는지 모호함
- **to_be**: 라벨-입력창 간격은 4px로 붙이고 필드 그룹 간 간격은 20px로 벌려 경계선 없이 명확히 구분
- **prompt**: Use Gestalt proximity instead of extra divider boxes: keep related label-value gaps tight (4–8px) and separate distinct groups with 20–24px spacing.

### Inner ≤ Outer Spacing Rule — 내부 ≤ 외부 여백 규칙

```yaml
id: inner-outer-padding
domain: layout
subdomain: "Spacing"
term: "Inner ≤ Outer Spacing Rule"
ko: "내부 ≤ 외부 여백 규칙"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Refactoring UI"
tags: ["padding", "margin", "container", "여백규칙", "카드"]
related_ids: ["proximity-grouping", "8pt-grid-system", "concentric-border-radius"]
```

- **summary**: 컨테이너 내부 요소 간 간격은 항상 컨테이너 외곽 패딩 및 외부 형제 컨테이너 간격보다 작거나 같아야 한다는 규칙입니다.
- **why**: 내부 간격이 바깥 여백보다 크면 카드가 시각적으로 해체되어 서로 다른 블록처럼 보입니다.
- **as_is**: 카드 내부 제목-본문 간격이 24px인데 카드 바깥 간격이 12px라 카드 경계가 무너져 보임
- **to_be**: 내부 요소 간격 8px, 카드 패딩 20px, 카드 간격 16~24px로 계층적 응집력 유지
- **prompt**: Maintain inner-to-outer spacing hierarchy: element gaps inside a card must be smaller than the card padding and outer grid gap.

### Concentric Border Radius — 동심원 모서리 반경

```yaml
id: concentric-border-radius
domain: layout
subdomain: "Geometry"
term: "Concentric Border Radius"
ko: "동심원 모서리 반경"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "Apple HIG / UI Geometry"
tags: ["border-radius", "geometry", "디테일", "모서리", "카드"]
related_ids: ["inner-outer-padding", "optical-alignment", "hairline-border"]
```

- **summary**: 중첩된 카드나 버튼의 모서리 둥글기를 '외부 반경 = 내부 반경 + 패딩' 공식으로 맞춰 시각적 어색함을 없애는 기법입니다.
- **why**: 안팎 모서리에 같은 radius를 쓰면 모서리 부분의 여백이 불균일하게 두꺼워져 아마추어 느낌을 줍니다.
- **as_is**: 외부 카드와 내부 이미지 모두 rounded-xl(12px)을 써서 모서리 간격이 찌그러져 보임
- **to_be**: 외부 카드 16px, 패딩 8px, 내부 이미지 8px로 동심원을 맞춰 매끄러운 곡률 구현
- **prompt**: Apply concentric border radii across nested containers using outerRadius = innerRadius + padding for optically smooth corners.

### Optical Alignment — 광학 정렬

```yaml
id: optical-alignment
domain: layout
subdomain: "Geometry"
term: "Optical Alignment"
ko: "광학 정렬"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Typography & Icon Design"
tags: ["alignment", "icon", "triangle", "광학보정", "정렬"]
related_ids: ["concentric-border-radius", "baseline-alignment", "8pt-grid-system"]
```

- **summary**: 수학적 중앙 정렬 대신 삼각형 재생 아이콘이나 둥근 글자의 시각적 무게중심에 맞춰 1~2px 미세 보정하는 기법입니다.
- **why**: 재생(▶) 아이콘을 원의 수학적 중앙에 두면 왼쪽으로 쏠려 보이므로 광학 보정이 완성도를 결정합니다.
- **as_is**: 원형 버튼 안에 ▶ 아이콘을 정확히 중앙 배치해 왼쪽으로 치우쳐 보임
- **to_be**: ▶ 아이콘을 오른쪽으로 2px 이동해 시각적 무게중심이 원의 정중앙에 놓이게 보정
- **prompt**: Apply optical alignment to asymmetric icons (e.g., nudge play triangles +2px right) and circular glyphs rather than relying purely on geometric centering.

### Aspect Ratio Container — 고정 종횡비 컨테이너

```yaml
id: aspect-ratio-box
domain: layout
subdomain: "Responsive"
term: "Aspect Ratio Container"
ko: "고정 종횡비 컨테이너"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: medium
source: "CSS Layout Spec"
tags: ["aspect-ratio", "media", "responsive", "종횡비", "썸네일"]
related_ids: ["cls-layout-shift", "bento-grid"]
```

- **summary**: 이미지·영상 컨테이너에 16:9, 4:3, 1:1 등 명시적 비율을 부여해 로딩 전후와 화면 크기 변화에서도 균일한 틀을 유지합니다.
- **why**: 원본 이미지 비율이 제각각인 피드에서 그리드가 들쭉날쭉 깨지는 현상을 원천 차단합니다.
- **as_is**: 이미지 원본 높이에 따라 카드 길이가 제각각 달라져 그리드 행 정렬이 붕괴됨
- **to_be**: 모든 썸네일에 aspect-[16/10]과 object-cover를 적용해 균일한 카드 그리드 유지
- **prompt**: Lock media containers to explicit aspect ratios (e.g., aspect-video or aspect-[4/3]) with object-cover so cards align evenly across breakpoints.

### Bento Grid Layout — 벤토 그리드 레이아웃

```yaml
id: bento-grid
domain: layout
subdomain: "Grid"
term: "Bento Grid Layout"
ko: "벤토 그리드 레이아웃"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Apple / Modern SaaS UI"
tags: ["bento", "dashboard", "modular", "그리드", "대시보드"]
related_ids: ["8pt-grid-system", "aspect-ratio-box", "visual-anchor"]
```

- **summary**: 도시락 칸처럼 서로 다른 중요도의 모듈을 비대칭 직사각형 셀로 조합해 핵심 지표와 보조 정보를 한 화면에 담는 레이아웃입니다.
- **why**: 단조로운 3열 균등 카드 대신 2×2 히어로 셀과 1×1 보조 셀을 섞으면 정보 우선순위가 즉각 드러납니다.
- **as_is**: 중요도가 다른 6개 지표를 모두 똑같은 크기의 1×1 카드로 나열해 무엇이 핵심인지 안 보임
- **to_be**: 핵심 KPI를 2칸 너비 히어로 셀로 키우고 보조 항목을 1칸 셀로 밀도 있게 조합
- **prompt**: Organize dashboard modules in a Bento Grid using asymmetric col-span/row-span cells so primary KPIs command larger visual territory.

### App Shell Architecture — 앱 셸 레이아웃

```yaml
id: holy-grail-app-shell
domain: layout
subdomain: "Architecture"
term: "App Shell Architecture"
ko: "앱 셸 레이아웃"
has_as_is_to_be: false
visual_archetype: arch-nav-structure
leverage: medium
source: "Web App Architecture"
tags: ["shell", "sidebar", "header", "구조", "레이아웃"]
related_ids: ["sticky-header", "collapsible-sidebar"]
```

- **summary**: 고정 상단 바, 좌측 내비게이션 레일, 독립 스크롤 메인 캔버스로 구성된 표준 웹 애플리케이션 뼈대입니다.
- **why**: 프레임은 고정하고 본문만 스크롤되도록 분리하면 사용자가 현재 위치를 잃지 않고 작업에 집중합니다.
- **as_is**: 전체 페이지가 통째로 스크롤되어 내비게이션과 필터가 화면 밖으로 사라짐
- **to_be**: 고정 App Shell 안에 독립 스크롤 본문 영역을 두어 내비게이션과 핵심 액션에 상시 접근 가능
- **prompt**: Build a persistent App Shell with fixed sidebar/top utility bar and an independent scrollable main viewport.

### Container Queries — 컨테이너 쿼리

```yaml
id: container-queries
domain: layout
subdomain: "Responsive"
term: "Container Queries"
ko: "컨테이너 쿼리"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: medium
source: "CSS Containment Level 3"
tags: ["responsive", "css", "component", "반응형", "컴포넌트"]
related_ids: ["bento-grid", "adaptive-density"]
```

- **summary**: 전체 뷰포트 너비가 아니라 컴포넌트가 놓인 부모 컨테이너의 너비에 따라 내부 배치를 바꾸는 반응형 기법입니다.
- **why**: 같은 카드 컴포넌트를 넓은 메인 영역에서는 가로형으로, 좁은 사이드바에서는 세로형으로 자동 적응시킬 수 있습니다.
- **as_is**: 뷰포트 기준 미디어 쿼리만 써서 데스크톱 사이드바에 들어간 카드가 좁게 찌그러짐
- **to_be**: @container 쿼리로 부모 폭이 320px 미만이면 세로 스택, 이상이면 가로 배치로 자동 전환
- **prompt**: Use CSS Container Queries (@container) so reusable cards adapt their internal layout based on parent slot width rather than viewport width.

### Constrained Max-Width Container — 최대 폭 제한 컨테이너

```yaml
id: max-content-width
domain: layout
subdomain: "Readability"
term: "Constrained Max-Width Container"
ko: "최대 폭 제한 컨테이너"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Responsive Web Design"
tags: ["max-width", "ultrawide", "readability", "최대폭", "가독성"]
related_ids: ["line-measure", "whitespace-breathing", "8pt-grid-system"]
```

- **summary**: 와이드 모니터에서 콘텐츠가 끝없이 늘어나는 것을 막기 위해 본문과 대시보드에 적절한 max-width(예: 1200px, 글은 68ch)를 거는 원칙입니다.
- **why**: 화면 좌우 끝까지 늘어진 텍스트와 표는 시선 이동 거리를 늘려 피로도와 오독률을 높입니다.
- **as_is**: 27인치 모니터에서 텍스트와 폼 입력창이 가로 1800px까지 길게 늘어나 읽기 힘듦
- **to_be**: 콘텐츠 컨테이너를 max-w-6xl(1152px), 아티클 본문을 max-w-prose(65ch)로 중앙 정렬
- **prompt**: Constrain page layouts to a centered max-width (max-w-6xl for apps, max-w-[65ch] for reading) so ultra-wide screens never stretch lines or form inputs.

### Sticky Contextual Header — 고정 맥락 헤더

```yaml
id: sticky-header
domain: layout
subdomain: "Scroll"
term: "Sticky Contextual Header"
ko: "고정 맥락 헤더"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Data-Heavy UI Patterns"
tags: ["sticky", "scroll", "table", "고정헤더", "스크롤"]
related_ids: ["sticky-bottom-sheet", "holy-grail-app-shell"]
```

- **summary**: 긴 목록이나 테이블을 스크롤할 때 컬럼 제목이나 필터 바를 상단에 고정해 현재 보고 있는 데이터의 맥락을 유지합니다.
- **why**: 수백 행의 표에서 아래로 내렸을 때 각 열이 무엇을 뜻하는지 잊어버리는 인지 부하를 없앱니다.
- **as_is**: 표를 20행만 내려도 컬럼 헤더가 사라져 숫자 열의 의미를 확인하러 다시 맨 위로 스크롤함
- **to_be**: position: sticky 헤더에 반투명 배경(backdrop-blur)과 하단 헤어라인을 적용해 상시 맥락 유지
- **prompt**: Make table headers and filter bars position: sticky with translucent backdrop-blur and a 1px bottom hairline so context persists during scroll.

### Active Whitespace (Macro & Micro) — 능동적 여백 설계

```yaml
id: whitespace-breathing
domain: layout
subdomain: "Spacing"
term: "Active Whitespace (Macro & Micro)"
ko: "능동적 여백 설계"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Swiss Grid / Refactoring UI"
tags: ["whitespace", "negative-space", "여백", "숨쉴공간", "미니멀"]
related_ids: ["critique-delete-more", "proximity-grouping", "adaptive-density"]
```

- **summary**: 여백을 '남은 빈 공간'이 아니라 시선을 유도하고 핵심 콘텐츠를 부각하는 능동적 디자인 요소로 배치하는 기법입니다.
- **why**: 화면을 빽빽하게 채우면 AI 슬롭처럼 답답해 보이며, 의도된 매크로 여백이 고급감과 스캔 속도를 높입니다.
- **as_is**: 모든 빈틈에 배지, 설명, 장식 박스를 채워 넣어 시선이 머물 곳이 없음
- **to_be**: 섹션 사이 48~64px 매크로 여백과 카드 내부 20~24px 마이크로 여백으로 시선 흐름 정돈
- **prompt**: Treat whitespace as an active layout element: increase section separation (48–64px) and card padding (20–24px) instead of filling empty space with decorative boxes.

### Intentional Information Density — 의도적 정보 밀도 조절

```yaml
id: adaptive-density
domain: layout
subdomain: "Density"
term: "Intentional Information Density"
ko: "의도적 정보 밀도 조절"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Linear / Enterprise UX"
tags: ["density", "compact", "comfortable", "정보밀도", "테이블"]
related_ids: ["whitespace-breathing", "progressive-disclosure"]
```

- **summary**: 마케팅·소비자 화면은 여유롭게, 전문가용 대시보드·테이블은 컴팩트하게 작업 목적에 맞춰 밀도를 설계(또는 토글 제공)합니다.
- **why**: 데이터 비교가 핵심인 화면에 과도한 여백을 주면 한눈에 비교가 안 되고, 반대로 랜딩 페이지가 빽빽하면 이탈합니다.
- **as_is**: 전문가용 로그 테이블에 카드당 120px 높이를 써서 한 화면에 3줄밖에 안 보임
- **to_be**: 컴팩트(36px)/보통(48px) 밀도 프리셋을 제공해 한 화면에 비교 가능한 정보량을 최적화
- **prompt**: Calibrate UI density to the user's task: use compact 36–40px rows for power-user data tables and generous spacing for consumer onboarding.

### Master-Detail Split View — 마스터-디테일 분할 뷰

```yaml
id: split-pane-master-detail
domain: layout
subdomain: "Architecture"
term: "Master-Detail Split View"
ko: "마스터-디테일 분할 뷰"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: high
source: "Apple HIG / Desktop UX"
tags: ["split-view", "master-detail", "이메일", "목록상세", "생산성"]
related_ids: ["holy-grail-app-shell", "nested-modals", "full-row-clickable"]
```

- **summary**: 좌측 목록(Master)에서 항목을 선택하면 페이지 이동 없이 우측 패널(Detail)에 즉시 상세 내용을 표시하는 분할 레이아웃입니다.
- **why**: 목록과 상세를 왕복하는 뒤로가기 피로를 없애고 수십 건의 항목을 빠르게 훑는 작업 효율을 극대화합니다.
- **as_is**: 항목을 누를 때마다 전체 페이지가 전환되어 다시 목록으로 돌아오면 스크롤 위치가 초기화됨
- **to_be**: 좌측 목록과 우측 상세를 나란히 배치해 클릭 한 번으로 문맥 유지하며 연속 탐색
- **prompt**: Use a Master-Detail split layout on desktop (list pane on left, live detail pane on right) so users can triage items without losing scroll context.

### F-Pattern & Z-Pattern Scanning — F·Z 패턴 시선 동선

```yaml
id: z-pattern-f-pattern
domain: layout
subdomain: "Eye Tracking"
term: "F-Pattern & Z-Pattern Scanning"
ko: "F·Z 패턴 시선 동선"
has_as_is_to_be: false
visual_archetype: arch-typography
leverage: medium
source: "Nielsen Norman Group"
tags: ["eye-tracking", "scanning", "시선흐름", "F패턴", "Z패턴"]
related_ids: ["above-the-fold", "scannability"]
```

- **summary**: 텍스트 중심 화면은 좌상단에서 F자로, 랜딩·비주얼 화면은 Z자로 훑는 사용자 시선 습관에 맞춰 핵심 요소를 배치하는 원리입니다.
- **why**: 중요 키워드를 좌측 정렬 첫 2단어에 두고 CTA를 Z의 끝점에 배치하면 시선 저항 없이 전환이 일어납니다.
- **as_is**: 핵심 수치와 행동 버튼이 시선 동선 밖 우하단 구석이나 중앙 잡음 속에 묻힘
- **to_be**: 좌상단 브랜드·핵심 제목, 좌측 스캔 축 정렬, 시선 종착점에 메인 CTA를 배치
- **prompt**: Align text-heavy pages to an F-pattern (front-loaded left-aligned headings) and landing heroes to a Z-pattern ending at the primary CTA.

### Above the Fold Prioritization — 첫 화면 핵심 가치 배치

```yaml
id: above-the-fold
domain: layout
subdomain: "Viewport"
term: "Above the Fold Prioritization"
ko: "첫 화면 핵심 가치 배치"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Web Usability"
tags: ["fold", "viewport", "hero", "첫화면", "전환"]
related_ids: ["z-pattern-f-pattern", "false-bottom-avoidance", "visual-anchor"]
```

- **summary**: 스크롤하기 전 첫 뷰포트 안에 서비스의 핵심 가치, 시각적 증거, 주요 행동을 모두 담아 3초 안에 이해시키는 원칙입니다.
- **why**: 거대한 장식 배너가 첫 화면을 다 차지하면 사용자는 무엇을 하는 서비스인지 알기 전에 이탈합니다.
- **as_is**: 과도하게 큰 일러스트와 장황한 인사말이 첫 화면을 덮어 핵심 기능과 CTA가 스크롤 아래로 밀림
- **to_be**: 핵심 헤드라인, 1줄 가치 제안, 메인 CTA, 실제 제품 미리보기를 첫 뷰포트 안에 압축 배치
- **prompt**: Prioritize above-the-fold real estate: show the core value proposition, primary CTA, and a concrete product preview within the initial viewport.

### Avoiding the False Bottom — 가짜 바닥(False Bottom) 방지

```yaml
id: false-bottom-avoidance
domain: layout
subdomain: "Scroll"
term: "Avoiding the False Bottom"
ko: "가짜 바닥(False Bottom) 방지"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: medium
source: "Nielsen Norman Group"
tags: ["scroll", "affordance", "fold", "가짜바닥", "스크롤유도"]
related_ids: ["above-the-fold", "peek-carousel", "signifier"]
```

- **summary**: 첫 화면 하단이 딱 떨어지게 끝나 페이지가 거기서 끝난 것처럼 착각하게 만드는 현상을 피하고 아래 콘텐츠 일부를 살짝 노출합니다.
- **why**: 다음 섹션의 머리 부분이 뷰포트 하단에 10~15% 걸치면 별도 화살표 없이도 자연스럽게 스크롤합니다.
- **as_is**: 히어로 섹션이 100vh에 딱 맞춰 닫혀 아래에 더 많은 콘텐츠가 있다는 사실을 사용자가 모름
- **to_be**: 히어로 높이를 82~88vh로 조정해 다음 섹션 카드의 상단이 살짝 보이게 설계
- **prompt**: Avoid a false bottom by sizing hero sections to ~85vh so the top edge of the next section peeks into view as a natural scroll cue.

### Peek-Through Horizontal Scroll — 다음 카드 미리보기(Peek)

```yaml
id: peek-carousel
domain: layout
subdomain: "Scroll"
term: "Peek-Through Horizontal Scroll"
ko: "다음 카드 미리보기(Peek)"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "Mobile UX Patterns"
tags: ["carousel", "horizontal", "mobile", "피크", "가로스크롤"]
related_ids: ["false-bottom-avoidance", "scroll-snap", "affordance"]
```

- **summary**: 가로 스크롤 목록에서 다음 카드의 앞부분 15~20%를 화면 우측 끝에 걸쳐 보이게 해 스와이프 가능성을 직관적으로 알립니다.
- **why**: 페이지네이션 점(dot)만 있으면 가로 스크롤을 놓치기 쉬우나, 잘린 다음 카드는 즉각적인 스와이프 행동유도성을 줍니다.
- **as_is**: 카드 1장이 화면 너비 100%를 차지해 옆으로 넘길 수 있는지 알기 어려움
- **to_be**: 카드 폭을 82%로 설정해 다음 카드가 우측에 살짝 걸치게 보여 자연스러운 스와이프 유도
- **prompt**: For horizontal card rails, size cards at ~82% viewport width so the next card peeks in from the right edge as a clear scroll signifier.

### CSS Scroll Snap — 스크롤 스냅 정렬

```yaml
id: scroll-snap
domain: layout
subdomain: "Scroll"
term: "CSS Scroll Snap"
ko: "스크롤 스냅 정렬"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: medium
source: "CSS Scroll Snap Module"
tags: ["scroll-snap", "carousel", "touch", "스냅", "모바일"]
related_ids: ["peek-carousel", "thumb-zone"]
```

- **summary**: 가로 캐러셀이나 온보딩 슬라이드를 스와이프했을 때 카드가 애매하게 반쯤 잘려 멈추지 않고 깔끔하게 정렬되어 안착하게 합니다.
- **why**: 네이티브 앱 같은 정교한 멈춤 감각을 CSS 몇 줄만으로 구현해 모바일 완성도를 높입니다.
- **as_is**: 스와이프를 멈추면 카드가 화면 중간에 반쯤 걸친 어정쩡한 위치에서 정지함
- **to_be**: scroll-snap-type: x mandatory와 snap-start를 적용해 항상 카드 경계에 깔끔하게 안착
- **prompt**: Apply CSS scroll-snap-type: x mandatory and scroll-snap-align: start to horizontal rails so swiped cards always settle cleanly.

### Geometric Spacing Scale — 기하급수적 간격 스케일

```yaml
id: spacing-scale
domain: layout
subdomain: "Design Tokens"
term: "Geometric Spacing Scale"
ko: "기하급수적 간격 스케일"
has_as_is_to_be: false
visual_archetype: arch-grid-spacing
leverage: medium
source: "Design Systems"
tags: ["tokens", "scale", "spacing", "토큰", "간격체계"]
related_ids: ["8pt-grid-system", "inner-outer-padding", "modular-type-scale"]
```

- **summary**: 4, 8, 12, 16, 24, 32, 48, 64px처럼 커질수록 보폭이 넓어지는 제한된 간격 토큰 집합만 사용해 의사결정 엔트로피를 줄입니다.
- **why**: 20px와 22px 같은 미세 차이는 눈으로 구분되지 않으므로, 뚜렷한 단계만 남기면 일관성이 급상승합니다.
- **as_is**: 10, 12, 14, 15, 18, 20px 등 너무 촘촘한 간격이 혼재되어 계층 구분이 불분명함
- **to_be**: 4/8/16/24/32/48/64px 제한 토큰만 사용해 소·중·대 간격 차이가 명확히 드러남
- **prompt**: Restrict all spacing to a discrete token scale (4, 8, 12, 16, 24, 32, 48, 64px) so visual hierarchy between gaps is unmistakable.

### Baseline Alignment — 베이스라인 정렬

```yaml
id: baseline-alignment
domain: layout
subdomain: "Alignment"
term: "Baseline Alignment"
ko: "베이스라인 정렬"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Editorial Typography"
tags: ["baseline", "typography", "kpi", "정렬", "숫자"]
related_ids: ["optical-alignment", "tabular-numerals"]
```

- **summary**: 크기가 다른 숫자(예: 42,800)와 단위(원 / /mo)를 나란히 둘 때 수직 중앙이 아니라 글자 밑선(baseline)을 맞춰 안정감을 줍니다.
- **why**: 큰 KPI 숫자와 작은 단위를 items-center로 정렬하면 단위가 공중에 붕 떠 보여 부자연스럽습니다.
- **as_is**: 큰 가격 숫자와 작은 'KRW/월' 텍스트가 수직 중앙 정렬되어 단위가 허공에 떠 보임
- **to_be**: items-baseline으로 숫자와 단위의 밑선을 일치시켜 인쇄물처럼 정교하게 정렬
- **prompt**: Use items-baseline when pairing large KPI figures with smaller units or suffixes (e.g., 42,800 + /mo) instead of items-center.

### CSS Subgrid Card Alignment — 서브그리드 카드 행 정렬

```yaml
id: subgrid-alignment
domain: layout
subdomain: "Grid"
term: "CSS Subgrid Card Alignment"
ko: "서브그리드 카드 행 정렬"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "CSS Grid Level 2"
tags: ["subgrid", "grid", "cards", "정렬", "가격표"]
related_ids: ["8pt-grid-system", "aspect-ratio-box", "bento-grid"]
```

- **summary**: 나란히 놓인 카드들의 제목 줄 수가 달라도 내부 제목·설명·버튼의 수평 라인이 정확히 일치하도록 부모 그리드 트랙을 상속합니다.
- **why**: 요금제 카드나 상품 카드에서 한 카드만 제목이 2줄이어서 하단 버튼 높이가 어긋나는 문제를 완벽히 해결합니다.
- **as_is**: 가운데 카드만 제목이 2줄이라 설명과 하단 CTA 버튼의 수평선이 카드마다 들쭉날쭉함
- **to_be**: grid-template-rows: subgrid로 모든 카드의 제목·설명·푸터 수평선을 완벽히 일직선 정렬
- **prompt**: Use CSS subgrid (or flex-1 spacer alignment) across multi-column card grids so headings, descriptions, and footer CTAs align horizontally even when text lengths vary.

### Single Focal Point (Visual Anchor) — 단일 시각적 앵커

```yaml
id: visual-anchor
domain: layout
subdomain: "Composition"
term: "Single Focal Point (Visual Anchor)"
ko: "단일 시각적 앵커"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Visual Design Fundamentals"
tags: ["focal-point", "anchor", "hierarchy", "초점", "구도"]
related_ids: ["above-the-fold", "critique-delete-more"]
```

- **summary**: 한 화면이나 카드 안에서 시선이 가장 먼저 꽂히는 지배적 요소(앵커)를 단 하나로 제한해 경쟁을 없애는 구도 원칙입니다.
- **why**: 모든 요소가 크기·색상으로 소리 지르면 결국 아무것도 강조되지 않습니다.
- **as_is**: 배지, 아이콘, 굵은 제목, 원색 버튼 3개가 동시에 시선을 끌어 어디부터 볼지 혼란스러움
- **to_be**: 핵심 수치 또는 메인 CTA 하나에만 강한 대비를 주고 나머지는 한 톤 낮춰 즉각적인 시선 착지 유도
- **prompt**: Establish a single unmistakable visual anchor per screen or card; demote competing elements in size and contrast.

### Fluid Sizing with clamp() — clamp() 유동 크기 조절

```yaml
id: fluid-typography-spacing
domain: layout
subdomain: "Responsive"
term: "Fluid Sizing with clamp()"
ko: "clamp() 유동 크기 조절"
has_as_is_to_be: false
visual_archetype: arch-typography
leverage: medium
source: "Modern CSS"
tags: ["clamp", "fluid", "responsive", "유동타이포", "CSS"]
related_ids: ["container-queries", "max-content-width", "modular-type-scale"]
```

- **summary**: 브레이크포인트마다 뚝뚝 끊기는 대신 CSS clamp(최소, 선호, 최대)로 모바일~데스크톱 사이 글자 크기와 여백을 부드럽게 보간합니다.
- **why**: 태블릿이나 중간 창 크기에서 제목이 갑자기 너무 커지거나 잘리는 현상을 줄여줍니다.
- **as_is**: 768px 브레이크포인트에서 제목이 24px에서 48px로 갑자기 튀어 중간 화면에서 줄바꿈이 깨짐
- **to_be**: font-size: clamp(1.5rem, 3vw, 2.75rem)로 모든 뷰포트 폭에서 자연스러운 비례 유지
- **prompt**: Use CSS clamp() for display headings and hero padding so proportions scale smoothly between mobile and desktop without awkward breakpoint jumps.

### Graceful Text & Overflow Containment — 오버플로·말줄임 방어 설계

```yaml
id: overflow-containment
domain: layout
subdomain: "Resilience"
term: "Graceful Text & Overflow Containment"
ko: "오버플로·말줄임 방어 설계"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Frontend Resilience"
tags: ["truncation", "ellipsis", "min-w-0", "말줄임", "방어설계"]
related_ids: ["subgrid-alignment", "graceful-degradation"]
```

- **summary**: 예상보다 긴 사용자 이름, URL, 번역 문구가 들어와도 레이아웃이 가로로 터지지 않도록 min-w-0, line-clamp, break-words를 적용합니다.
- **why**: 샘플 데이터에서는 예쁘던 UI가 실제 긴 데이터가 들어오는 순간 깨지는 실무 사고를 막습니다.
- **as_is**: 긴 이메일 주소나 프로젝트명이 들어오자 우측 버튼이 화면 밖으로 밀려나고 가로 스크롤 발생
- **to_be**: flex 자식 요소에 min-w-0과 truncate/line-clamp-2를 걸어 액션 버튼 자리를 안전하게 보존
- **prompt**: Bulletproof flex/grid rows against long strings using min-w-0, truncate or line-clamp-2, and shrink-0 on trailing action controls.

### Persistent Action Footer — 고정 액션 푸터

```yaml
id: sticky-footer-actions
domain: layout
subdomain: "Scroll"
term: "Persistent Action Footer"
ko: "고정 액션 푸터"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Enterprise Form UX"
tags: ["footer", "sticky", "modal", "고정푸터", "폼"]
related_ids: ["sticky-bottom-sheet", "sticky-header", "holy-grail-app-shell"]
```

- **summary**: 긴 설정 페이지나 모달에서 '저장/취소' 버튼을 본문 맨 아래가 아니라 하단에 고정해 언제든 즉시 완료할 수 있게 합니다.
- **why**: 한 항목만 수정했는데 저장 버튼을 누르려고 맨 아래까지 끝없이 스크롤하는 마찰을 제거합니다.
- **as_is**: 설정 1개만 바꿨는데 저장 버튼이 스크롤 맨 밑에 숨어 있어 변경을 저장하지 못하고 이탈
- **to_be**: 변경 감지 시 하단에 고정된 Save/Discard 바가 나타나 스크롤 위치와 무관하게 즉시 저장
- **prompt**: Pin Save/Cancel actions in a sticky footer bar inside long settings forms or modals so users never hunt for the submit button.

### Hairline Divider over Box Borders — 박스 대신 헤어라인 구분선

```yaml
id: divider-hairline
domain: layout
subdomain: "Separation"
term: "Hairline Divider over Box Borders"
ko: "박스 대신 헤어라인 구분선"
has_as_is_to_be: true
visual_archetype: bespoke-critique-delete
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #5"
tags: ["divider", "hairline", "unslop", "구분선", "미니멀"]
related_ids: ["critique-delete-more", "proximity-grouping", "no-colored-left-borders"]
```

- **summary**: 모든 통계나 목록 항목을 개별 테두리·그림자 박스로 감싸는 대신, 얇은 1px 저대비 구분선과 여백만으로 깔끔하게 나눕니다.
- **why**: 과도한 카드 박스 중첩(card-in-card)은 시각적 소음을 폭증시키며, 헤어라인 구분선은 훨씬 가볍고 세련됩니다.
- **as_is**: KPI 4개를 각각 두꺼운 테두리와 그림자가 있는 개별 박스로 감싸고 상단에 인사말까지 넣어 무거움
- **to_be**: 불필요한 인사말·그림자·외곽 박스를 걷어내고 얇은 세로 헤어라인과 여백만으로 통계 그룹핑
- **prompt**: Replace heavy bordered/shadowed stat boxes with a flat container separated by 1px low-contrast vertical hairlines and generous whitespace.

### Structural Breakpoint Adaptation — 구조적 브레이크포인트 전환

```yaml
id: responsive-breakpoint-shift
domain: layout
subdomain: "Responsive"
term: "Structural Breakpoint Adaptation"
ko: "구조적 브레이크포인트 전환"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: medium
source: "Responsive Patterns"
tags: ["responsive", "mobile", "table-to-card", "반응형", "구조전환"]
related_ids: ["container-queries", "sticky-bottom-sheet", "thumb-zone"]
```

- **summary**: 모바일에서 데스크톱 UI를 그대로 축소하지 않고, 표→카드 스택, 사이드바→하단 탭 바, 모달→바텀 시트로 구조를 바꿉니다.
- **why**: 단순 축소는 글자와 터치 영역을 망가뜨리지만, 구조 전환은 각 기기의 조작 맥락에 딱 맞는 경험을 줍니다.
- **as_is**: 모바일에서 7열 데이터 테이블이 좁게 찌그러져 가로 스크롤 없이는 읽을 수 없음
- **to_be**: 모바일 브레이크포인트에서 핵심 3개 필드를 강조한 카드 리스트로 구조를 전환
- **prompt**: Adapt layout structure across breakpoints rather than shrinking desktop UI: transform dense tables into stacked cards and sidebars into bottom nav on mobile.

### Consistent Outer Margin & Gutter — 외곽 마진·거터 비율 일관성

```yaml
id: grid-bleed-gutter
domain: layout
subdomain: "Grid"
term: "Consistent Outer Margin & Gutter"
ko: "외곽 마진·거터 비율 일관성"
has_as_is_to_be: false
visual_archetype: arch-grid-spacing
leverage: medium
source: "Editorial Grid Systems"
tags: ["gutter", "margin", "grid", "거터", "컬럼그리드"]
related_ids: ["8pt-grid-system", "inner-outer-padding", "max-content-width"]
```

- **summary**: 화면 양끝 외곽 마진(모바일 16~20px, 데스크톱 24~32px)과 컬럼 사이 거터를 일관되게 유지해 스크롤 내내 수직 축이 흔들리지 않게 합니다.
- **why**: 섹션마다 좌측 시작선이 4px씩 어긋나면 사용자는 이유를 설명 못 해도 '어설프다'고 느낍니다.
- **as_is**: 헤더, 히어로, 카드 섹션의 좌우 패딩이 제각각이라 수직 정렬 축이 지그재그로 흔들림
- **to_be**: 모든 섹션이 동일한 컨테이너 마진과 16/24px 거터를 공유해 칼 같은 좌우 정렬 축 형성
- **prompt**: Share a single outer container padding and consistent column gutter across header, hero, and body sections so vertical edges align cleanly.

## 02. 시각 계층·타이포그래피 (`hierarchy`) — 30개

> 좌측 테두리 제거, 덜어내기, 크기·굵기·명도 3중 위계, 고정폭 숫자, 한글 줄바꿈

### No Colored Left Borders — 좌측 원색 강조 테두리 제거

```yaml
id: no-colored-left-borders
domain: hierarchy
subdomain: "Visual Noise"
term: "No Colored Left Borders"
ko: "좌측 원색 강조 테두리 제거"
has_as_is_to_be: true
visual_archetype: bespoke-left-border
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #1"
tags: ["unslop", "visual-noise", "border", "좌측테두리", "계층"]
related_ids: ["critique-delete-more", "weight-contrast-hierarchy", "badges-for-exceptions"]
```

- **summary**: AI가 생성한 카드나 알림에 습관적으로 붙이는 굵은 원색 좌측 테두리(border-l-4)를 제거하고 글꼴 무게와 대비로 계층을 잡는 원칙입니다.
- **why**: 좌측 원색 바는 전형적인 'AI 슬롭' 신호이며 시각적 잡음을 늘릴 뿐 정보 전달에 기여하지 않습니다.
- **as_is**: 카드마다 파랑·초록·주황 4px 좌측 강조 테두리가 붙어 화면이 촌스럽고 산만함
- **to_be**: 원색 좌측 테두리를 없애고 깔끔한 중립 1px 테두리, 폰트 굵기(600 vs 400), 명도 대비로 계층 완성
- **prompt**: Remove decorative thick colored left borders (border-l-4) from cards and callouts; establish hierarchy using neutral hairlines, font weight, and text contrast.

### Critique It, Then Delete More — 비평 후 한 번 더 덜어내기

```yaml
id: critique-delete-more
domain: hierarchy
subdomain: "Reduction"
term: "Critique It, Then Delete More"
ko: "비평 후 한 번 더 덜어내기"
has_as_is_to_be: true
visual_archetype: bespoke-critique-delete
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #5"
tags: ["unslop", "minimalism", "reduction", "덜어내기", "대시보드"]
related_ids: ["divider-hairline", "delete-extra-text", "no-colored-left-borders"]
```

- **summary**: 초안을 만든 뒤 인사말, 장식 그림자, 중복 테두리, 불필요한 라벨을 과감히 삭제해 핵심 데이터만 남기는 편집 프로세스입니다.
- **why**: AI는 기본적으로 '친절해 보이는 장식'을 과잉 생성하므로, 두 번째 패스에서 의도적으로 덜어내야 프로덕트 품질이 올라갑니다.
- **as_is**: 'Welcome back, Alex!' 인사말과 묵직한 그림자·테두리 카드가 KPI 숫자를 가림
- **to_be**: 인사말·그림자·박스 테두리를 걷어내고 얇은 세로 구분선과 여백 위에 핵심 지표만 선명하게 노출
- **prompt**: Run a subtraction pass: delete redundant greeting banners, drop shadows, and nested card borders; rely on hairline dividers and whitespace.

### Size + Weight + Color Contrast Triad — 크기·굵기·명도 3중 계층

```yaml
id: weight-contrast-hierarchy
domain: hierarchy
subdomain: "Typography"
term: "Size + Weight + Color Contrast Triad"
ko: "크기·굵기·명도 3중 계층"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Refactoring UI"
tags: ["hierarchy", "typography", "contrast", "시각계층", "타이포"]
related_ids: ["no-colored-left-borders", "three-tier-text-contrast", "modular-type-scale"]
```

- **summary**: 제목·본문·메타데이터의 위계를 크기 하나에만 의존하지 않고, 폰트 굵기와 명도(slate-900 / 600 / 400)를 조합해 만드는 기법입니다.
- **why**: 크기 차이만 키우면 화면이 투박해지지만, 굵기와 명도를 함께 조절하면 작은 크기에서도 계층이 또렷합니다.
- **as_is**: 제목, 본문, 날짜가 모두 같은 검은색과 굵기로 크기만 조금 달라 위계가 밋밋함
- **to_be**: 제목(15px/600/slate-900), 본문(14px/400/slate-600), 메타(12px/500/slate-400)로 선명한 3단 위계
- **prompt**: Establish visual hierarchy with a triad of size, font-weight, and neutral color contrast (slate-900 primary, slate-600 secondary, slate-400 metadata) instead of size alone.

### Tabular Numerals (tnum) — 고정폭 숫자 (Tabular Figures)

```yaml
id: tabular-numerals
domain: hierarchy
subdomain: "Numbers"
term: "Tabular Numerals (tnum)"
ko: "고정폭 숫자 (Tabular Figures)"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "OpenType / Financial UI"
tags: ["tabular-nums", "numbers", "table", "금융UI", "숫자정렬"]
related_ids: ["right-aligned-numbers", "baseline-alignment"]
```

- **summary**: 모든 숫자(0~9)가 동일한 가로 폭을 차지하도록 font-variant-numeric: tabular-nums를 적용해 표와 실시간 카운터의 자릿수를 맞춥니다.
- **why**: 가변폭 숫자(1이 좁고 8이 넓음)를 쓰면 가격표 소수점이 어긋나고 타이머가 매초 좌우로 떨립니다.
- **as_is**: 1,111.00과 8,888.88의 가로 폭이 달라 표의 자릿수가 비뚤어지고 실시간 숫자가 흔들림
- **to_be**: tabular-nums 적용으로 모든 숫자가 칼같이 세로 정렬되고 실시간 카운터 떨림이 0이 됨
- **prompt**: Apply font-variant-numeric: tabular-nums (Tailwind tabular-nums) to all KPIs, prices, timestamps, and table numbers so digits align vertically without jitter.

### Right-Aligned Numeric Columns — 숫자 열 우측 정렬

```yaml
id: right-aligned-numbers
domain: hierarchy
subdomain: "Tables"
term: "Right-Aligned Numeric Columns"
ko: "숫자 열 우측 정렬"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Enterprise Data Design"
tags: ["table", "alignment", "numbers", "우측정렬", "테이블"]
related_ids: ["tabular-numerals", "scannability"]
```

- **summary**: 테이블에서 텍스트 열은 좌측 정렬, 금액·수량·비율 같은 숫자 열은 우측 정렬해 일의 자리와 소수점을 기준으로 크기를 즉시 비교합니다.
- **why**: 숫자를 좌측 정렬하면 950과 12,400의 자릿수 비교가 한눈에 안 되어 의사결정 속도가 떨어집니다.
- **as_is**: 금액 열이 좌측 정렬되어 4,200과 180,000의 크기 비교가 직관적으로 안 됨
- **to_be**: 숫자 열 헤더와 셀 모두 우측 정렬 + tabular-nums로 자릿수 크기 비교가 즉각적임
- **prompt**: Left-align text columns and right-align all numeric columns (with tabular-nums and matching right-aligned headers) for instant magnitude comparison.

### Optimal Line Length (Measure) — 최적 한 줄 글자 수 (Measure)

```yaml
id: line-measure
domain: hierarchy
subdomain: "Readability"
term: "Optimal Line Length (Measure)"
ko: "최적 한 줄 글자 수 (Measure)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Bringhurst — Elements of Typographic Style"
tags: ["measure", "ch", "readability", "줄길이", "가독성"]
related_ids: ["max-content-width", "line-height-ratio", "korean-word-break"]
```

- **summary**: 본문 한 줄의 길이를 영문 55~75자(한글 30~45자, 약 60~68ch)로 제한해 다음 줄로 시선이 넘어갈 때 길을 잃지 않게 합니다.
- **why**: 줄이 너무 길면 다음 줄 첫머리를 놓치고, 너무 짧으면 시선이 잦게 꺾여 읽기 리듬이 끊깁니다.
- **as_is**: 한 줄에 130자가 넘게 길게 이어져 다음 줄을 찾느라 눈이 피로함
- **to_be**: max-w-[65ch]로 한 줄 길이를 최적화해 편안하고 빠른 독서 리듬 확보
- **prompt**: Limit body copy line length (measure) to 60–68ch (approx. 35–45 Korean characters) to prevent eye fatigue when tracking to the next line.

### Korean Word-Break (keep-all) — 한글 어절 단위 줄바꿈 (keep-all)

```yaml
id: korean-word-break
domain: hierarchy
subdomain: "Korean Typography"
term: "Korean Word-Break (keep-all)"
ko: "한글 어절 단위 줄바꿈 (keep-all)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Korean Web Typography"
tags: ["korean", "keep-all", "word-break", "한글타이포", "줄바꿈"]
related_ids: ["text-wrap-balance", "line-measure", "overflow-containment"]
```

- **summary**: 한글 제목·버튼·카드 설명에 word-break: keep-all을 적용해 단어가 음절 중간에서 어색하게 잘리는 현상을 방지합니다.
- **why**: '프롬프트 엔트로피 최소화'가 '프롬프트 엔트로/피 최소화'로 끊기면 한국어 가독성과 신뢰도가 급격히 떨어집니다.
- **as_is**: 기본 break-normal로 인해 '인터랙티브'가 '인터랙/티브'처럼 단어 중간에서 잘림
- **to_be**: word-break: keep-all과 overflow-wrap: anywhere 조합으로 자연스러운 어절 단위 줄바꿈
- **prompt**: Apply word-break: keep-all (with overflow-wrap: break-word fallback) on Korean headings, buttons, and cards so words never split mid-syllable.

### Balanced Headline Wrapping — 균형 줄바꿈 (text-wrap: balance)

```yaml
id: text-wrap-balance
domain: hierarchy
subdomain: "Typography"
term: "Balanced Headline Wrapping"
ko: "균형 줄바꿈 (text-wrap: balance)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "CSS Text Level 4"
tags: ["text-wrap", "balance", "widow", "제목줄바꿈", "외톨이단어"]
related_ids: ["korean-word-break", "line-measure", "weight-contrast-hierarchy"]
```

- **summary**: 제목이나 중앙 정렬 문구 마지막 줄에 단어 하나만 덩그러니 남는 현상(widow)을 막기 위해 CSS text-wrap: balance를 적용합니다.
- **why**: 한 줄 CSS만으로 편집 디자이너가 수동 줄바꿈한 듯한 균형 잡힌 헤드라인을 자동 생성합니다.
- **as_is**: 첫 줄에 8단어가 몰리고 둘째 줄에 '허브.' 한 단어만 외롭게 떨어짐
- **to_be**: text-wrap: balance로 두 줄의 가로 폭이 시각적으로 균등하게 분배됨
- **prompt**: Apply text-wrap: balance to headings, hero subcopy, and centered card titles to eliminate awkward single-word orphan lines.

### Inverse Line-Height Scaling — 글자 크기 반비례 행간

```yaml
id: line-height-ratio
domain: hierarchy
subdomain: "Typography"
term: "Inverse Line-Height Scaling"
ko: "글자 크기 반비례 행간"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Typography Principles"
tags: ["line-height", "leading", "typography", "행간", "가독성"]
related_ids: ["letter-spacing-tracking", "modular-type-scale", "line-measure"]
```

- **summary**: 큰 제목일수록 행간을 좁게(1.1~1.25), 작은 본문일수록 행간을 넓게(1.5~1.7) 설정해 글줄의 응집력과 가독성을 동시에 잡습니다.
- **why**: 큰 제목에 1.6 행간을 쓰면 두 줄이 서로 다른 문장처럼 찢어져 보이고, 작은 본문에 1.2를 쓰면 답답하게 뭉칩니다.
- **as_is**: 40px 대형 제목에 1.6 행간을 써서 두 줄 사이가 너무 벌어지고, 14px 본문은 1.25로 빽빽함
- **to_be**: 대형 제목 leading-tight(1.15), 본문 leading-relaxed(1.6)로 반비례 행간 적용
- **prompt**: Scale line-height inversely with font size: tight leading (1.1–1.25) for large display headings and generous leading (1.5–1.65) for body copy.

### Optical Letter Spacing (Tracking) — 크기별 자간(Tracking) 보정

```yaml
id: letter-spacing-tracking
domain: hierarchy
subdomain: "Typography"
term: "Optical Letter Spacing (Tracking)"
ko: "크기별 자간(Tracking) 보정"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Typography Principles"
tags: ["tracking", "letter-spacing", "uppercase", "자간", "타이포"]
related_ids: ["line-height-ratio", "eyebrow-kicker", "weight-contrast-hierarchy"]
```

- **summary**: 큰 헤드라인은 자간을 살짝 좁히고(-0.02em), 작은 대문자 라벨(eyebrow)은 자간을 넓혀(+0.06em) 단단함과 판독성을 높입니다.
- **why**: 기본 자간 그대로 키운 큰 제목은 헐거워 보이고, 좁은 자간의 작은 대문자 라벨은 글자가 붙어 보입니다.
- **as_is**: 대형 제목의 글자 사이가 헐겁고, 11px 대문자 태그가 뭉쳐 읽기 어려움
- **to_be**: 제목 tracking-tight(-0.025em), 소형 대문자 라벨 tracking-wider(+0.08em)로 보정
- **prompt**: Tighten letter-spacing (-0.02em to -0.03em) on large display headings and loosen tracking (+0.06em to +0.1em) on small uppercase labels.

### Modular Type Scale — 모듈러 타이포그래피 스케일

```yaml
id: modular-type-scale
domain: hierarchy
subdomain: "Type System"
term: "Modular Type Scale"
ko: "모듈러 타이포그래피 스케일"
has_as_is_to_be: false
visual_archetype: arch-typography
leverage: medium
source: "Design Systems"
tags: ["type-scale", "ratio", "tokens", "폰트스케일", "일관성"]
related_ids: ["weight-contrast-hierarchy", "spacing-scale", "fluid-typography-spacing"]
```

- **summary**: 1.2(Minor Third)나 1.25(Major Third) 같은 수학적 비율로 5~6개 폰트 크기 단계만 정의해 임의 크기 남발을 막습니다.
- **why**: 13px, 14px, 15px, 16px, 17px가 뒤섞이면 계층이 흐려지지만, 제한된 스케일은 즉각적인 질서를 만듭니다.
- **as_is**: 페이지 곳곳에 13px, 15px, 17px, 19px 등 임의 크기가 혼재되어 체계가 없음
- **to_be**: 12 / 14 / 16 / 20 / 28 / 40px 등 6단계 고정 타입 스케일만 일관되게 사용
- **prompt**: Constrain typography to a 5–6 step modular type scale (e.g., 12, 14, 16, 20, 28, 40px) rather than inventing ad-hoc pixel sizes.

### Eyebrow / Kicker Label — 아이브로우(키커) 카테고리 라벨

```yaml
id: eyebrow-kicker
domain: hierarchy
subdomain: "Labeling"
term: "Eyebrow / Kicker Label"
ko: "아이브로우(키커) 카테고리 라벨"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Editorial UI"
tags: ["eyebrow", "kicker", "category", "라벨", "구조"]
related_ids: ["letter-spacing-tracking", "weight-contrast-hierarchy", "scannability"]
```

- **summary**: 메인 제목 바로 위에 작고 정제된 카테고리 라벨을 얹어 독자가 제목을 읽기 전에 맥락과 분류를 즉시 파악하게 합니다.
- **why**: 제목 안에 '[레이아웃] 8pt 그리드'처럼 대괄호를 넣는 것보다 훨씬 세련되고 스캔 속도가 빠릅니다.
- **as_is**: 제목 앞에 '[보안 공지] 서비스 점검 안내'처럼 대괄호가 붙어 제목이 길고 지저분함
- **to_be**: 제목 위에 11px uppercase·넓은 자간의 'SECURITY NOTICE' 아이브로우를 배치해 깔끔하게 분리
- **prompt**: Use a small, wide-tracked eyebrow label above the main heading for category/context instead of cramming bracketed prefixes into the title.

### Three-Tier Neutral Text Hierarchy — 3단계 중립 텍스트 명도 위계

```yaml
id: three-tier-text-contrast
domain: hierarchy
subdomain: "Color Hierarchy"
term: "Three-Tier Neutral Text Hierarchy"
ko: "3단계 중립 텍스트 명도 위계"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Design Systems"
tags: ["contrast", "neutral", "slate", "텍스트위계", "명도"]
related_ids: ["weight-contrast-hierarchy", "wcag-contrast-ratio", "tinted-neutrals"]
```

- **summary**: 본문 텍스트 색상을 Primary(최고 대비), Secondary(보조 설명), Muted(메타/타임스탬프) 3단계로 엄격히 나눠 정보 중요도를 표현합니다.
- **why**: 순수 검정(#000) 하나로 모든 텍스트를 찍어내면 피로하고 위계가 사라지며, 3단계 명도만으로도 화면이 정돈됩니다.
- **as_is**: 제목, 설명, 작성 시간, 부가 ID가 모두 #000000으로 출력되어 중요도 구분이 안 됨
- **to_be**: Primary(#0F172A), Secondary(#475569), Muted(#64748B) 3단 대비로 자연스러운 시선 우선순위 형성
- **prompt**: Limit text colors to a 3-tier neutral scale (Primary #0F172A, Secondary #475569, Muted #64748B) while keeping body copy WCAG AA compliant.

### Scannable Content Formatting — 스캔 가능성(Scannability) 최적화

```yaml
id: scannability
domain: hierarchy
subdomain: "Reading UX"
term: "Scannable Content Formatting"
ko: "스캔 가능성(Scannability) 최적화"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Nielsen Norman Group"
tags: ["scannability", "bullets", "bold-lead", "스캔", "가독성"]
related_ids: ["delete-extra-text", "z-pattern-f-pattern", "progressive-disclosure"]
```

- **summary**: 사용자는 웹 글을 정독하지 않고 훑어본다는 전제하에 짧은 문단, 굵은 앞머리(Bold Lead-in), 불릿, 소제목으로 핵심을 드러냅니다.
- **why**: 벽돌 같은 6줄짜리 문단은 읽히지 않고 건너뛰어지지만, 핵심어가 강조된 3개 불릿은 2초 만에 전달됩니다.
- **as_is**: 구분 없는 5줄짜리 장문 설명 안에 핵심 조건과 기한이 파묻혀 있음
- **to_be**: 핵심 키워드를 볼드 앞머리로 세운 3줄 불릿 리스트로 2초 스캔 완료
- **prompt**: Format explanatory UI copy for scannability: break walls of text into max 2-line chunks or concise bullets with bold lead-in keywords.

### Icon-to-Text Visual Weight Matching — 아이콘-텍스트 시각 무게 일치

```yaml
id: visual-weight-balance
domain: hierarchy
subdomain: "Composition"
term: "Icon-to-Text Visual Weight Matching"
ko: "아이콘-텍스트 시각 무게 일치"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Iconography Systems"
tags: ["icon", "stroke-width", "weight", "아이콘", "균형"]
related_ids: ["optical-alignment", "weight-contrast-hierarchy", "signifier"]
```

- **summary**: 텍스트 옆에 붙는 아이콘의 선 두께(stroke-width)와 크기·명도를 글꼴 굵기에 맞춰 한쪽이 과하게 튀지 않게 조절합니다.
- **why**: 얇은 본문 옆에 시커먼 솔리드 아이콘이 붙으면 아이콘만 둥둥 떠 보이고 글자가 묻힙니다.
- **as_is**: 14px 일반 텍스트 옆에 24px 굵은 검은 솔리드 아이콘이 놓여 균형이 무너짐
- **to_be**: 16px, stroke-width 1.75, slate-500 톤으로 텍스트와 시각적 무게를 자연스럽게 맞춤
- **prompt**: Match icon size (16–18px), stroke-width (1.5–1.75px), and slightly softer color tone to adjacent body text so icons support rather than overpower copy.

### Restrained Emphasis (1-Channel Rule) — 절제된 강조 (단일 채널 원칙)

```yaml
id: progressive-typography
domain: hierarchy
subdomain: "Emphasis"
term: "Restrained Emphasis (1-Channel Rule)"
ko: "절제된 강조 (단일 채널 원칙)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Editorial Design"
tags: ["emphasis", "bold", "restraint", "강조절제", "타이포"]
related_ids: ["visual-anchor", "badges-for-exceptions", "weight-contrast-hierarchy"]
```

- **summary**: 특정 요소를 강조할 때 크기·색상·밑줄·배경·이탤릭을 한꺼번에 다 쓰지 않고 1~2개 채널만 절제해 사용합니다.
- **why**: 빨간색+굵게+밑줄+노란 배경을 동시에 쓰면 스팸 배너처럼 보여 브랜드 신뢰가 하락합니다.
- **as_is**: 중요 문구에 빨간색, 볼드, 밑줄, 이탤릭, 느낌표를 전부 중복 적용해 저급해 보임
- **to_be**: 폰트 굵기(semibold) 또는 미묘한 틴트 배경 중 하나만 절제해 품격 있게 강조
- **prompt**: Use at most 1–2 emphasis channels (e.g., weight OR subtle tint) instead of stacking bold + red + underline + background highlight.

### KPI Hero & Delta Formatting — KPI 핵심 수치·증감 포맷팅

```yaml
id: kpi-hero-formatting
domain: hierarchy
subdomain: "Data Display"
term: "KPI Hero & Delta Formatting"
ko: "KPI 핵심 수치·증감 포맷팅"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Dashboard UX"
tags: ["kpi", "metric", "delta", "대시보드", "수치"]
related_ids: ["tabular-numerals", "baseline-alignment", "critique-delete-more"]
```

- **summary**: 대시보드 지표 카드에서 라벨은 작고 차분하게, 핵심 숫자는 크고 선명하게, 전기 대비 증감(Delta)은 방향 아이콘과 함께 간결히 배치합니다.
- **why**: 라벨이 숫자보다 크거나 증감 기준 기간이 빠지면 의사결정자가 숫자의 의미를 즉시 해석하지 못합니다.
- **as_is**: 카드 제목이 크고 숫자가 작으며 '+12%'가 전일 대비인지 전년 대비인지 기준이 없음
- **to_be**: 상단 작은 라벨, 중앙 대형 tabular-nums 수치, 하단 '▲ 12.4% vs 지난주'로 완결된 계층
- **prompt**: Format KPI cards with a muted small label on top, large tabular-nums figure as hero, and a compact directional delta with explicit comparison period.

### Smart Truncation & Middle Ellipsis — 스마트 말줄임 (중앙 생략)

```yaml
id: truncation-with-tooltip
domain: hierarchy
subdomain: "Overflow"
term: "Smart Truncation & Middle Ellipsis"
ko: "스마트 말줄임 (중앙 생략)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Developer & Web3 UI"
tags: ["truncation", "middle-ellipsis", "filename", "말줄임", "지갑주소"]
related_ids: ["overflow-containment", "scannability", "tooltip-timing"]
```

- **summary**: 파일명·지갑 주소·해시처럼 앞뒤가 모두 중요한 문자열은 끝부분이 아니라 가운데를 생략(0x71C...9A4F)해 식별성을 지킵니다.
- **why**: 파일 확장자(.pdf)나 지갑 끝 4자리가 잘려 나가면 서로 다른 항목을 구분할 수 없습니다.
- **as_is**: report_final_2026_v3_... 처럼 끝이 잘려 파일 확장자와 버전 구분이 불가능
- **to_be**: report_final...v3.pdf / 0x71C9...9A4F 처럼 중앙 생략으로 앞뒤 식별 정보 모두 보존
- **prompt**: Use middle-ellipsis truncation for file names, hashes, and wallet addresses so both the prefix and trailing extension/checksum remain visible.

### Monospace for Machine Identifiers — 식별자·코드 고정폭 폰트

```yaml
id: monospace-code-ids
domain: hierarchy
subdomain: "Typography"
term: "Monospace for Machine Identifiers"
ko: "식별자·코드 고정폭 폰트"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Developer Tool UX"
tags: ["monospace", "code", "id", "고정폭", "개발자UI"]
related_ids: ["tabular-numerals", "truncation-with-tooltip", "copy-to-clipboard"]
```

- **summary**: 주문번호, API 키, 단축키, CSS 속성 같은 기계적 식별자는 고정폭(font-mono)으로 구분해 일반 문장과 즉시 분리합니다.
- **why**: O와 0, l과 1의 혼동을 줄이고 복사·대조해야 하는 값임을 시각적으로 즉각 알려줍니다.
- **as_is**: 일반 본문 폰트 안에 API 키와 주문번호가 섞여 복사 대상이 한눈에 안 들어옴
- **to_be**: font-mono와 옅은 배경 칩으로 식별자를 구분하고 클릭 시 바로 복사 가능하게 구성
- **prompt**: Render IDs, API keys, keyboard shortcuts, and technical tokens in monospace (font-mono) with subtle surface chips to distinguish them from prose.

### De-emphasized Label, Highlighted Value — 라벨 약화 · 값 강조 원칙

```yaml
id: label-value-pairing
domain: hierarchy
subdomain: "Data Display"
term: "De-emphasized Label, Highlighted Value"
ko: "라벨 약화 · 값 강조 원칙"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Refactoring UI"
tags: ["label", "value", "key-value", "라벨약화", "데이터"]
related_ids: ["three-tier-text-contrast", "kpi-hero-formatting", "delete-extra-text"]
```

- **summary**: 상세 화면의 Key-Value 쌍에서 '이메일:', '상태:' 같은 라벨은 옅고 작게 낮추고 실제 데이터 값을 진하고 크게 강조합니다.
- **why**: 사용자가 찾는 것은 '이름'이라는 라벨이 아니라 실제 값이며, 라벨을 볼드로 쓰면 정작 데이터가 묻힙니다.
- **as_is**: '고객명:', '결제금액:' 라벨이 진한 볼드고 실제 데이터 값이 얇은 회색이라 주객이 전도됨
- **to_be**: 라벨은 12px slate-500으로 낮추고 실제 값을 14px font-medium slate-900으로 전면에 배치
- **prompt**: In key-value metadata views, de-emphasize labels (12px muted) and emphasize the actual values (14–15px medium/semibold dark) — or omit obvious labels altogether.

### High Data-Ink Ratio — 데이터-잉크 비율 극대화

```yaml
id: data-ink-ratio
domain: hierarchy
subdomain: "Data Viz"
term: "High Data-Ink Ratio"
ko: "데이터-잉크 비율 극대화"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Edward Tufte"
tags: ["tufte", "chart", "data-viz", "차트", "데이터잉크"]
related_ids: ["critique-delete-more", "divider-hairline", "direct-labeling"]
```

- **summary**: 차트와 테이블에서 배경 격자, 3D 효과, 두꺼운 축선 같은 비데이터 잉크를 지우고 실제 데이터를 표현하는 잉크 비중을 극대화합니다.
- **why**: 장식선(chartjunk)이 많을수록 추세와 이상치를 읽는 속도가 느려집니다.
- **as_is**: 짙은 격자선, 굵은 테두리, 불필요한 그라데이션과 중복 범례가 그래프 선을 가림
- **to_be**: 희미한 가로 기준선 3개와 깨끗한 데이터 라인, 끝점 직접 라벨만 남겨 추세가 즉각 보임
- **prompt**: Maximize Tufte's data-ink ratio in charts: remove heavy gridlines, chart borders, and 3D effects; keep only faint horizontal guides and clean data geometry.

### Direct Chart Labeling — 차트 직접 라벨링

```yaml
id: direct-labeling
domain: hierarchy
subdomain: "Data Viz"
term: "Direct Chart Labeling"
ko: "차트 직접 라벨링"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Storytelling with Data"
tags: ["chart", "legend", "labeling", "직접라벨", "시각화"]
related_ids: ["data-ink-ratio", "cognitive-load-reduction", "scannability"]
```

- **summary**: 차트 바깥의 범례(Legend)와 색상을 눈으로 왕복 대조하는 대신, 선 끝이나 막대 위에 시리즈 이름과 수치를 직접 붙입니다.
- **why**: 색상-범례 매핑에 드는 작업 기억 소모를 없애고 색각 이상 사용자도 쉽게 읽게 합니다.
- **as_is**: 하단 범례의 작은 색점 4개와 위쪽 그래프 선을 눈으로 계속 오가며 대조해야 함
- **to_be**: 각 선의 오른쪽 끝점에 이름과 최신 수치를 직접 배치해 한눈에 식별
- **prompt**: Prefer direct labeling at the end of chart lines or tops of bars over separate color legends to eliminate eye ping-pong.

### Sentence Case over Title/All Caps — 문장형 대소문자(Sentence Case) 원칙

```yaml
id: uppercase-restraint
domain: hierarchy
subdomain: "Readability"
term: "Sentence Case over Title/All Caps"
ko: "문장형 대소문자(Sentence Case) 원칙"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "Google Material / Apple HIG"
tags: ["sentence-case", "copy", "readability", "대소문자", "버튼"]
related_ids: ["write-plain-copy", "letter-spacing-tracking", "scannability"]
```

- **summary**: 긴 제목·버튼·메뉴에서 ALL CAPS나 어색한 Title Case 대신 자연스러운 Sentence Case를 써서 단어 윤곽(word shape) 인식을 돕습니다.
- **why**: 전부 대문자로 쓰면 모든 글자가 네모 블록처럼 보여 읽기 속도가 10~15% 느려지고 소리 지르는 느낌을 줍니다.
- **as_is**: 'CREATE NEW WORKSPACE PROJECT NOW'처럼 전체 대문자 버튼이 공격적이고 읽기 느림
- **to_be**: 'Create new project'처럼 자연스러운 Sentence Case로 친근하고 빠른 스캔 지원
- **prompt**: Use natural sentence case for buttons, headings, and navigation labels; reserve uppercase strictly for short 1–2 word eyebrow tags.

### The Squint Test — 실눈 테스트 (시각 위계 검증)

```yaml
id: squint-test
domain: hierarchy
subdomain: "Evaluation"
term: "The Squint Test"
ko: "실눈 테스트 (시각 위계 검증)"
has_as_is_to_be: false
visual_archetype: arch-typography
leverage: medium
source: "UI Design Craft"
tags: ["squint-test", "hierarchy", "audit", "실눈테스트", "검증"]
related_ids: ["visual-anchor", "weight-contrast-hierarchy", "critique-delete-more"]
```

- **summary**: 화면을 흐리게(또는 실눈을 뜨고) 보았을 때도 가장 중요한 1순위 영역, 2순위 콘텐츠, 3순위 액션의 덩어리가 구분되는지 검증하는 기법입니다.
- **why**: 세부 글자를 지우고 덩어리만 봐도 우선순위가 보이면 시각 계층이 성공적으로 설계된 것입니다.
- **as_is**: 화면을 흐리게 보면 모든 요소가 비슷한 회색 덩어리로 뭉개져 핵심 CTA가 안 보임
- **to_be**: 흐리게 봐도 히어로 제목 → 핵심 콘텐츠 → 프라이머리 CTA의 3단 흐름이 선명하게 드러남
- **prompt**: Verify visual hierarchy with the Squint Test: even when blurred, the primary CTA, headline, and content groupings must remain clearly distinguishable.

### Figure-Ground Separation — 전경-배경 분리 (Figure-Ground)

```yaml
id: figure-ground-separation
domain: hierarchy
subdomain: "Gestalt"
term: "Figure-Ground Separation"
ko: "전경-배경 분리 (Figure-Ground)"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "Gestalt Psychology"
tags: ["gestalt", "figure-ground", "canvas", "전경배경", "표면"]
related_ids: ["surface-elevation-layers", "backdrop-scrim", "three-tier-text-contrast"]
```

- **summary**: 배경 캔버스(slate-50)와 그 위에 놓인 콘텐츠 카드(white)의 명도·표면 차이를 명확히 해 사용자가 집중할 대상을 즉시 분리합니다.
- **why**: 배경과 카드가 모두 같은 흰색이고 경계마저 희미하면 콘텐츠 영역이 흩어져 보입니다.
- **as_is**: 흰 배경 위에 희미한 테두리의 흰 카드들이 놓여 어디가 콘텐츠 영역인지 모호함
- **to_be**: 미세한 쿨그레이 캔버스(#F8FAFC) 위에 순백 카드(#FFFFFF)와 1px 경계로 선명한 전경 분리
- **prompt**: Create crisp figure-ground separation by pairing a subtly tinted app canvas (#F8FAFC) with crisp white content cards (#FFFFFF) and 1px hairline borders.

### Heading Top > Bottom Margin Rule — 소제목 상단 > 하단 여백 규칙

```yaml
id: whitespace-hierarchy
domain: hierarchy
subdomain: "Typography"
term: "Heading Top > Bottom Margin Rule"
ko: "소제목 상단 > 하단 여백 규칙"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Editorial Layout"
tags: ["heading", "margin", "proximity", "소제목여백", "가독성"]
related_ids: ["proximity-grouping", "inner-outer-padding", "scannability"]
```

- **summary**: 소제목은 이전 문단과 멀리 떨어지고(margin-top 24~32px), 자신이 소개하는 아래 문단과는 가깝게(margin-bottom 8~12px) 붙입니다.
- **why**: 상하 여백이 같으면 소제목이 위 문단에 속하는지 아래 문단에 속하는지 순간적으로 헷갈립니다.
- **as_is**: 소제목 위아래 여백이 모두 16px로 같아 어느 단락의 제목인지 시각적 소속감이 약함
- **to_be**: 위쪽 여백 32px, 아래쪽 여백 8px로 아래 본문과의 소속 관계를 즉각 명확화
- **prompt**: Give section headings significantly more top margin than bottom margin (e.g., mt-8 mb-2) so each heading visually attaches to the content below it.

### Badges Are For Exceptions — 배지는 예외 상태에만 사용

```yaml
id: badges-for-exceptions
domain: hierarchy
subdomain: "Signal-to-Noise"
term: "Badges Are For Exceptions"
ko: "배지는 예외 상태에만 사용"
has_as_is_to_be: true
visual_archetype: bespoke-exception-badges
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #6"
tags: ["unslop", "badge", "exception", "신호대잡음", "상태표시"]
related_ids: ["no-colored-left-borders", "semantic-color-tokens", "critique-delete-more"]
```

- **summary**: 정상 상태('Delivered', 'On time')마다 초록색 배지를 남발하는 대신 정상 배지를 아예 제거하고, 즉각 대응이 필요한 예외 상태('Delayed')에만 배지를 남겨 시선을 집중시킵니다.
- **why**: 모든 행에 알록달록한 배지가 붙으면 정작 긴급한 지연·오류 항목이 색상 바다에 파묻힙니다.
- **as_is**: 정상 배송·정시 도착 행마다 초록/파랑 솔리드 배지가 붙어 정작 'Delayed' 항목이 안 띔
- **to_be**: 정상 상태 배지를 완전히 제거하고 예외 상태인 'Delayed'에만 경고 배지를 남겨 0.2초 만에 포착
- **prompt**: Reserve status badges strictly for exceptions requiring attention (e.g., Delayed, Failed); remove badges on normal/nominal rows so anomalies pop immediately.

### Font Family Restraint (Max 2) — 서체 패밀리 절제 (최대 2종)

```yaml
id: font-pairing-restraint
domain: hierarchy
subdomain: "Type System"
term: "Font Family Restraint (Max 2)"
ko: "서체 패밀리 절제 (최대 2종)"
has_as_is_to_be: false
visual_archetype: arch-typography
leverage: medium
source: "Typography Craft"
tags: ["fonts", "pairing", "performance", "서체절제", "브랜딩"]
related_ids: ["modular-type-scale", "monospace-code-ids", "weight-contrast-hierarchy"]
```

- **summary**: UI 전체에서 본문용 산세리프 1종(예: Pretendard)과 필요시 코드/수치용 모노스페이스 1종만 사용해 시각적 통일성과 로딩 속도를 확보합니다.
- **why**: 3~4종 서체를 섞으면 산만해지고 웹폰트 다운로드 지연(FOUT/FOIT)만 커집니다.
- **as_is**: 제목, 소제목, 본문, 배지에 서로 다른 4가지 웹폰트를 섞어 어수선하고 로딩이 느림
- **to_be**: Pretendard Variable 1종 + 코드용 JetBrains Mono 1종으로 통일감과 빠른 렌더링 확보
- **prompt**: Limit typography to 1 primary variable sans-serif (e.g., Pretendard or Inter) plus 1 monospace font for code/IDs; achieve variety via weight and scale.

### Priority+ Content Visibility — 우선순위 기반 노출(Priority+)

```yaml
id: progressive-truncation-priority
domain: hierarchy
subdomain: "Responsive"
term: "Priority+ Content Visibility"
ko: "우선순위 기반 노출(Priority+)"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Brad Frost / Responsive Patterns"
tags: ["priority-plus", "responsive", "overflow", "우선순위", "반응형"]
related_ids: ["responsive-breakpoint-shift", "overflow-containment", "progressive-disclosure"]
```

- **summary**: 화면 폭이 좁아질 때 모든 메뉴나 컬럼을 햄버거 하나로 숨기지 않고, 최우선 항목은 계속 노출하고 나머지부터 '더보기'로 접습니다.
- **why**: 가장 자주 쓰는 2~3개 핵심 기능의 접근 클릭 수를 유지하면서 화면 깨짐을 방지합니다.
- **as_is**: 조금만 좁아져도 모든 탭이 한꺼번에 햄버거 메뉴 속으로 숨어 탐색 비용이 급증함
- **to_be**: 핵심 탭 3~4개는 상시 노출하고 공간을 넘는 하위 항목만 '더보기(…)' 드롭다운으로 수납
- **prompt**: Use the Priority+ pattern on narrow toolbars/navs: keep top-priority items visible and collapse only overflow items into a 'More' menu.

### Indentation & Vertical Rhythm — 들여쓰기와 수직 가이드라인

```yaml
id: hierarchy-by-alignment
domain: hierarchy
subdomain: "Structure"
term: "Indentation & Vertical Rhythm"
ko: "들여쓰기와 수직 가이드라인"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Information Architecture"
tags: ["tree", "indentation", "hierarchy", "들여쓰기", "트리구조"]
related_ids: ["proximity-grouping", "divider-hairline", "scannability"]
```

- **summary**: 중첩 댓글, 폴더 트리, 하위 메뉴에서 일정한 들여쓰기와 옅은 수직 가이드선을 함께 써서 부모-자식 깊이를 즉각 파악하게 합니다.
- **why**: 들여쓰기만 있으면 3단계 이상 깊어졌을 때 어느 부모에 속하는지 시선이 헷갈립니다.
- **as_is**: 하위 항목의 들여쓰기가 불규칙하고 연결선이 없어 계층 깊이를 추적하기 어려움
- **to_be**: 고정 16px 들여쓰기와 1px 옅은 수직 트리 가이드선으로 부모-자식 관계를 명확히 시각화
- **prompt**: For nested trees, comments, or sub-menus, combine consistent 16px indentation with faint 1px vertical guide rails to make hierarchy depth scannable.

## 03. 색상·표면·깊이감 (`surface`) — 30개

> 의미 토큰, 60-30-10 배색, 표면 고도, 다크모드, 소프트 그림자·헤어라인

### Semantic Color Tokens — 의미 기반 색상 토큰

```yaml
id: semantic-color-tokens
domain: surface
subdomain: "Color System"
term: "Semantic Color Tokens"
ko: "의미 기반 색상 토큰"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "W3C Design Tokens / Material 3"
tags: ["tokens", "color", "semantic", "디자인토큰", "색상체계"]
related_ids: ["60-30-10-color-rule", "tinted-neutrals", "dark-mode-elevation"]
```

- **summary**: blue-500, gray-200 같은 원시 색상명 대신 surface-canvas, text-primary, border-subtle, status-danger 같은 역할 이름으로 색상을 추상화합니다.
- **why**: 역할 토큰을 쓰면 다크모드 전환과 브랜드 리테마가 자동화되고 AI가 엉뚱한 원색을 찍어내는 실수가 사라집니다.
- **as_is**: 컴포넌트마다 #2563EB, #E5E7EB가 하드코딩되어 다크모드·상태 일관성이 무너짐
- **to_be**: surface-primary, text-muted, accent-primary, status-warning 등 의미 토큰으로 일관 적용
- **prompt**: Use semantic color tokens (surface-canvas, surface-card, text-primary, text-muted, border-subtle, status-danger) instead of raw hardcoded hex colors.

### 60-30-10 Color Ratio — 60-30-10 색상 배분 법칙

```yaml
id: 60-30-10-color-rule
domain: surface
subdomain: "Color Balance"
term: "60-30-10 Color Ratio"
ko: "60-30-10 색상 배분 법칙"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Color Theory / UI Craft"
tags: ["color-ratio", "accent", "balance", "배색비율", "절제"]
related_ids: ["semantic-color-tokens", "visual-anchor", "badges-for-exceptions"]
```

- **summary**: 화면의 60%는 중립 배경, 30%는 보조 표면/텍스트, 오직 10% 이하만 브랜드 액센트 색상으로 제한해 시선 피로를 막고 CTA를 돋보이게 합니다.
- **why**: 액센트 색상을 사방에 칠하면 정작 눌러야 할 프라이머리 버튼이 묻혀버립니다.
- **as_is**: 헤더, 카드 배경, 아이콘, 테두리 모두 강한 브랜드 원색을 써서 눈이 피로하고 CTA가 안 띔
- **to_be**: 중립 캔버스·카드 90% 위에 프라이머리 CTA와 활성 탭 10%만 선명한 액센트 컬러 배치
- **prompt**: Follow the 60-30-10 color balance: ~60% neutral canvas, ~30% secondary surfaces/text, and <=10% saturated accent reserved strictly for primary CTAs and active states.

### Tinted Neutrals (Avoiding Pure #000/#808080) — 미세 채도 중립색 (Tinted Neutrals)

```yaml
id: tinted-neutrals
domain: surface
subdomain: "Color Craft"
term: "Tinted Neutrals (Avoiding Pure #000/#808080)"
ko: "미세 채도 중립색 (Tinted Neutrals)"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Refactoring UI / Tailwind Slate"
tags: ["neutral", "slate", "tint", "무채색", "세련됨"]
related_ids: ["three-tier-text-contrast", "figure-ground-separation", "dark-mode-elevation"]
```

- **summary**: 무미건조한 순수 회색(#888)과 순수 검정(#000) 대신 브랜드 색조를 3~8% 섞은 쿨그레이(Slate)나 웜그레이(Stone)를 사용합니다.
- **why**: 미세한 색온도가 섞인 중립색은 브랜드 컬러와 조화롭게 어우러져 화면을 훨씬 고급스럽게 만듭니다.
- **as_is**: 차갑고 죽어 보이는 순수 회색(#808080)과 날카로운 순수 검정(#000)이 브랜드 색과 겉돎
- **to_be**: 푸른 기가 감도는 Slate(#0F172A, #475569, #F8FAFC) 계열로 자연스럽고 조화로운 표면 완성
- **prompt**: Use subtly tinted neutrals (e.g., Slate cool-grays or Stone warm-grays) instead of pure #000000 or flat #808080 for surfaces, borders, and body text.

### Layered Surface Elevation — 표면 고도(Elevation) 계층

```yaml
id: surface-elevation-layers
domain: surface
subdomain: "Elevation"
term: "Layered Surface Elevation"
ko: "표면 고도(Elevation) 계층"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "Material Design 3"
tags: ["elevation", "depth", "z-axis", "고도", "레이어"]
related_ids: ["figure-ground-separation", "soft-layered-shadows", "dark-mode-elevation"]
```

- **summary**: 캔버스(0) → 카드(1) → 드롭다운/팝오버(2) → 모달(3) 순으로 Z축 높이에 따라 배경 명도·테두리·그림자를 단계적으로 차별화합니다.
- **why**: 깊이감이 일관되면 사용자는 어떤 요소가 현재 화면 위에 떠서 조작을 기다리는지 직관적으로 이해합니다.
- **as_is**: 드롭다운 메뉴가 뒤의 카드와 배경색·테두리가 같아 경계가 뭉개지고 떠 보이지 않음
- **to_be**: 고도에 따라 배경 밝기와 미세 그림자·테두리를 단계화해 팝오버와 모달이 명확히 분리됨
- **prompt**: Define a 4-level elevation hierarchy (canvas, card, popover, modal) using graduated surface lightness, subtle hairlines, and soft shadows.

### Multi-Layered Ambient + Key Shadows — 다중 레이어 소프트 그림자

```yaml
id: soft-layered-shadows
domain: surface
subdomain: "Shadows"
term: "Multi-Layered Ambient + Key Shadows"
ko: "다중 레이어 소프트 그림자"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "Josh Comeau / CSS Shadows"
tags: ["shadow", "box-shadow", "ambient", "그림자", "입체감"]
related_ids: ["surface-elevation-layers", "hairline-border", "critique-delete-more"]
```

- **summary**: 칙칙한 단일 검정 그림자 대신, 가까운 키 그림자(작고 선명)와 먼 환경 그림자(넓고 투명)를 2~3겹 쌓아 자연광처럼 부드러운 입체감을 만듭니다.
- **why**: 기본 CSS `0 4px 10px rgba(0,0,0,0.25)`는 카드를 지저분하게 오염시키지만 다중 저불투명 그림자는 깨끗합니다.
- **as_is**: 어둡고 탁한 단일 box-shadow가 카드 주변을 회색 얼룩처럼 지저분하게 만듦
- **to_be**: 0 1px 2px(접촉) + 0 8px 24px(확산) 2중 저불투명 틴트 그림자로 매끄러운 부유감 구현
- **prompt**: Replace muddy single-layer shadows with subtle multi-layered shadows (a tight 1–2px contact shadow + a soft diffused ambient shadow at 4–8% opacity).

### Subtle 1px Hairline Borders — 저대비 1px 헤어라인 테두리

```yaml
id: hairline-border
domain: surface
subdomain: "Borders"
term: "Subtle 1px Hairline Borders"
ko: "저대비 1px 헤어라인 테두리"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "Linear / Vercel Design"
tags: ["border", "hairline", "subtle", "테두리", "경계선"]
related_ids: ["divider-hairline", "no-colored-left-borders", "concentric-border-radius"]
```

- **summary**: 카드의 경계를 진한 회색 2px 선 대신 6~10% 불투명도의 1px 헤어라인(예: border-slate-200/80)으로 처리해 경계는 유지하되 시각 소음을 없앱니다.
- **why**: 진한 테두리는 화면을 '감옥 창살'처럼 답답하게 만들지만, 헤어라인은 콘텐츠를 돋보이게 받쳐줍니다.
- **as_is**: 모든 카드와 입력창에 진한 #999 2px 테두리가 둘러져 화면이 딱딱하고 무거움
- **to_be**: 1px border-slate-200/80과 부드러운 배경 대비로 가볍고 정밀한 경계선 형성
- **prompt**: Use crisp 1px low-contrast hairline borders (e.g., slate-200/80 on light, white/10 on dark) instead of thick dark outlines.

### Lightness-Based Dark Mode Elevation — 다크모드 밝기 기반 고도 표현

```yaml
id: dark-mode-elevation
domain: surface
subdomain: "Dark Mode"
term: "Lightness-Based Dark Mode Elevation"
ko: "다크모드 밝기 기반 고도 표현"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Material Dark Theme"
tags: ["dark-mode", "elevation", "surface", "다크모드", "고도"]
related_ids: ["surface-elevation-layers", "desaturated-dark-accents", "semantic-color-tokens"]
```

- **summary**: 다크모드에서는 그림자가 잘 보이지 않으므로, 위로 올라올수록 표면 배경을 조금씩 더 밝게(예: #0B1120 → #131C31 → #1E293B) 표현합니다.
- **why**: 어두운 배경에 순수 검정 그림자만 쓰면 카드와 모달이 배경에 녹아들어 계층이 사라집니다.
- **as_is**: 다크모드에서 배경(#000)과 카드(#000)가 똑같이 어둡고 검정 그림자만 있어 경계가 안 보임
- **to_be**: 캔버스(#0B1120) < 카드(#111827) < 팝오버(#1E293B) + 상단 1px 하이라이트로 명확한 깊이감 구현
- **prompt**: In dark mode, express elevation with progressively lighter surfaces (e.g., #0B1120 canvas -> #111827 card -> #1E293B popover) plus subtle white/10 top borders rather than black shadows.

### Desaturated Accents in Dark Mode — 다크모드 채도 하향 보정

```yaml
id: desaturated-dark-accents
domain: surface
subdomain: "Dark Mode"
term: "Desaturated Accents in Dark Mode"
ko: "다크모드 채도 하향 보정"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: medium
source: "Material Design / Accessibility"
tags: ["dark-mode", "saturation", "halation", "다크모드", "채도"]
related_ids: ["dark-mode-elevation", "wcag-contrast-ratio", "semantic-color-tokens"]
```

- **summary**: 어두운 배경 위에서 고채도 원색(빨강·파랑)은 빛 번짐(Halation)으로 눈이 시리므로 다크모드에서는 채도를 낮추고 명도를 한 단계 높입니다.
- **why**: 라이트모드용 진한 #2563EB 파랑을 다크 배경에 그대로 쓰면 대비도 부족하고 글자가 떨려 보입니다.
- **as_is**: 어두운 배경 위에 고채도 원색 파랑·빨강 텍스트가 번져 보이고 가독성이 떨어짐
- **to_be**: 다크모드 전용 파스텔 톤(#60A5FA, #F87171)으로 채도를 낮추고 명도를 높여 편안한 가독성 확보
- **prompt**: Desaturate and lighten accent colors in dark mode (e.g., indigo-400 instead of indigo-600) to prevent optical vibration (halation) and maintain AA contrast.

### Functional Frosted Glass (Backdrop Blur) — 기능적 반투명 블러 표면

```yaml
id: translucent-backdrop-blur
domain: surface
subdomain: "Glassmorphism"
term: "Functional Frosted Glass (Backdrop Blur)"
ko: "기능적 반투명 블러 표면"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: medium
source: "Apple HIG / Vibrancy"
tags: ["backdrop-blur", "glass", "sticky", "반투명", "글래스"]
related_ids: ["sticky-header", "surface-elevation-layers", "wcag-contrast-ratio"]
```

- **summary**: 고정 헤더나 플로팅 툴바에 높은 불투명도(80~90%) + backdrop-filter: blur(12px)를 적용해 가독성을 지키면서 스크롤 연속성을 전달합니다.
- **why**: 투명도가 너무 높으면 아래 글자와 겹쳐 읽히지 않지만, 적절한 반투명 블러는 공간감을 살려줍니다.
- **as_is**: 불투명도 30% 유리 카드 아래로 본문 텍스트가 비쳐 헤더 글자가 읽히지 않음
- **to_be**: bg-white/85 + backdrop-blur-md + 1px 하단 경계로 선명한 가독성과 매끄러운 공간감 동시 확보
- **prompt**: Use functional frosted glass only on sticky headers/toolbars with high opacity (80–90%) plus backdrop-blur-md so underlying content never compromises legibility.

### Soft Tinted Pill over Solid Neon — 솔리드 원색 대신 소프트 틴트 배지

```yaml
id: soft-tinted-badges
domain: surface
subdomain: "Status UI"
term: "Soft Tinted Pill over Solid Neon"
ko: "솔리드 원색 대신 소프트 틴트 배지"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Refactoring UI / Linear"
tags: ["badge", "tint", "pill", "배지", "색상절제"]
related_ids: ["badges-for-exceptions", "60-30-10-color-rule", "semantic-color-tokens"]
```

- **summary**: 예외 상태나 카테고리 칩을 강조할 때 눈이 아픈 원색 배경+흰 글씨 대신, 옅은 파스텔 배경(bg-amber-50)+진한 동계열 글씨(text-amber-700)+미세 테두리를 씁니다.
- **why**: 소프트 틴트 배지는 메인 CTA 버튼과 시각적으로 경쟁하지 않으면서도 의미를 또렷하게 전달합니다.
- **as_is**: 원색 주황·초록 솔리드 배지가 사방에서 프라이머리 버튼보다 더 강하게 시선을 빼앗음
- **to_be**: bg-amber-50 text-amber-800 ring-1 ring-amber-200 조합으로 차분하고 정돈된 예외 강조
- **prompt**: Style exception badges and tags with soft tinted surfaces (e.g., bg-amber-50 text-amber-800 ring-1 ring-amber-200) instead of heavy solid neon pills.

### Color + Icon/Label Redundancy — 색상 단독 의존 금지 (아이콘·텍스트 병행)

```yaml
id: status-color-redundancy
domain: surface
subdomain: "Semantics"
term: "Color + Icon/Label Redundancy"
ko: "색상 단독 의존 금지 (아이콘·텍스트 병행)"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "WCAG 2.1 (1.4.1 Use of Color)"
tags: ["colorblind", "status", "icon", "색각이상", "접근성"]
related_ids: ["wcag-contrast-ratio", "badges-for-exceptions", "color-blind-safe-palette"]
```

- **summary**: 오류·성공·경고 상태를 빨강/초록 색상 점 하나로만 전달하지 않고, 반드시 형태가 다른 아이콘(✓, !, ✕)이나 짧은 텍스트 라벨을 함께 붙입니다.
- **why**: 적록 색각 이상 사용자나 흑백 출력·야외 반사 환경에서도 상태 오인을 0%로 만듭니다.
- **as_is**: 빨간 점과 초록 점만으로 서버 상태를 표시해 색맹 사용자가 정상/장애를 구분할 수 없음
- **to_be**: 색상 + 구별되는 도형 아이콘(체크/삼각경고/X) + 상태 텍스트를 병기해 누구나 즉시 판별
- **prompt**: Never communicate status by color alone: pair semantic colors with distinct icons (check, alert triangle, X) and concise text labels.

### Card-in-Card Nesting Limit (Max 2) — 카드 중첩 깊이 제한 (최대 2단계)

```yaml
id: surface-nesting-limit
domain: surface
subdomain: "Clarity"
term: "Card-in-Card Nesting Limit (Max 2)"
ko: "카드 중첩 깊이 제한 (최대 2단계)"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: high
source: "UI Anti-Patterns (Boxitis)"
tags: ["nesting", "cards", "boxitis", "박스병", "중첩제한"]
related_ids: ["critique-delete-more", "divider-hairline", "proximity-grouping"]
```

- **summary**: 박스 안에 박스, 그 안에 또 박스를 넣는 '박스병(Boxitis)'을 피하고 컨테이너 중첩을 최대 2단계로 제한합니다.
- **why**: 3중 이상 중첩된 카드는 패딩을 갉아먹어 본문 폭을 좁히고 화면을 복잡하게 만듭니다.
- **as_is**: 페이지 카드 > 섹션 카드 > 항목 카드 > 상태 카드까지 4중 테두리가 겹쳐 답답함
- **to_be**: 최외곽 카드 1겹 안에 옅은 배경 섹션이나 1px 구분선만 사용해 넓고 깨끗한 구조 유지
- **prompt**: Avoid 'boxitis' (cards nested inside cards inside cards): limit bordered containers to at most 2 levels and use whitespace or hairlines inside.

### Subtle Mesh vs Garish Gradients — 과잉 그라데이션 절제

```yaml
id: accent-gradient-restraint
domain: surface
subdomain: "Visual Craft"
term: "Subtle Mesh vs Garish Gradients"
ko: "과잉 그라데이션 절제"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Modern UI Craft"
tags: ["gradient", "unslop", "minimal", "그라데이션", "절제"]
related_ids: ["no-colored-left-borders", "60-30-10-color-rule", "tinted-neutrals"]
```

- **summary**: AI가 남발하는 보라-핑크-청록 네온 그라데이션 배경과 글자 그라데이션을 걷어내고, 단색 표면과 극도로 절제된 미세 조명만 사용합니다.
- **why**: 화려한 무지개 그라데이션은 2025~2026년 기준 '전형적인 AI 자동 생성 템플릿' 인상을 강하게 줍니다.
- **as_is**: 모든 버튼과 카드 헤더에 보라-분홍 네온 그라데이션과 글로우 효과가 도배됨
- **to_be**: 단정하고 신뢰감 있는 단색 표면(slate-900 / indigo-600)과 1px 미세 하이라이트로 정제
- **prompt**: Avoid garish purple-pink neon gradients and heavy glow effects; use crisp solid surfaces with restrained contrast for an authentic, unslopped look.

### Interactive Surface State Progression — 상태별 표면 명도 단계 (Default/Hover/Active)

```yaml
id: hover-surface-shift
domain: surface
subdomain: "Interactive States"
term: "Interactive Surface State Progression"
ko: "상태별 표면 명도 단계 (Default/Hover/Active)"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Material State Layers"
tags: ["hover", "active", "states", "상태피드백", "인터랙션"]
related_ids: ["full-row-clickable", "affordance", "focus-ring-visible"]
```

- **summary**: 클릭 가능한 요소에 Default → Hover(미세 배경 변화) → Active(살짝 눌림/진해짐) → Selected(액센트 틴트) 4단 표면 피드백을 일관되게 제공합니다.
- **why**: 마우스를 올렸을 때 아무 반응이 없으면 사용자는 그 요소가 클릭 가능한지 확신하지 못합니다.
- **as_is**: 버튼과 리스트 행에 hover·active 상태 변화가 없어 클릭 가능 여부와 눌림이 불분명함
- **to_be**: Hover 시 bg-slate-50/border-slate-300, Active 시 미세 scale(0.98), Selected 시 indigo-50 틴트 적용
- **prompt**: Define consistent interactive state layers (default, hover tint, active press, selected accent) on every clickable row, card, and button.

### Modal Backdrop Scrim — 모달 배경 스크림(Scrim) 처리

```yaml
id: backdrop-scrim
domain: surface
subdomain: "Overlays"
term: "Modal Backdrop Scrim"
ko: "모달 배경 스크림(Scrim) 처리"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Material Design"
tags: ["scrim", "backdrop", "modal", "스크림", "오버레이"]
related_ids: ["figure-ground-separation", "surface-elevation-layers", "nested-modals"]
```

- **summary**: 모달이나 드로어가 열릴 때 뒷배경을 반투명 어두운 막(bg-slate-900/40 + 미세 blur)으로 덮어 배경 조작을 차단하고 시선을 전경에 가둡니다.
- **why**: 스크림이 너무 옅으면 모달이 본문과 섞여 보이고, 너무 새까매면 현재 페이지 맥락이 단절됩니다.
- **as_is**: 스크림 없이 흰 모달만 떠서 뒤의 흰 카드들과 경계가 혼동됨
- **to_be**: bg-slate-900/45 + backdrop-blur-[2px] 스크림으로 맥락은 남기면서 전경 모달에 시선 집중
- **prompt**: Place modals and drawers over a balanced translucent scrim (bg-slate-900/45 with subtle backdrop-blur) to separate foreground tasks while preserving context.

### Top-Edge Specular Highlight — 상단 1px 미세 광원 하이라이트

```yaml
id: inner-highlight-bevel
domain: surface
subdomain: "Visual Craft"
term: "Top-Edge Specular Highlight"
ko: "상단 1px 미세 광원 하이라이트"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: medium
source: "Linear / Apple Tactile UI"
tags: ["highlight", "inset-shadow", "tactile", "광원", "촉각감"]
related_ids: ["soft-layered-shadows", "dark-mode-elevation", "hairline-border"]
```

- **summary**: 프라이머리 버튼이나 다크모드 카드 상단 안쪽에 1px 반투명 흰색 하이라이트(inset 0 1px 0 rgba(255,255,255,0.18))를 넣어 위에서 빛이 떨어지는 정밀한 촉각감을 줍니다.
- **why**: 눈에 띄지 않는 1px 광원 디테일이 평면 버튼과 '만지고 싶은 버튼'의 차이를 만듭니다.
- **as_is**: 완전히 납작한 단색 버튼이라 눌러보고 싶은 물리적 촉각감이 부족함
- **to_be**: 상단 1px inset 하이라이트와 미세 접촉 그림자로 정교하고 탄탄한 버튼 질감 완성
- **prompt**: Add a subtle top-edge inner highlight (inset 0 1px 0 rgba(255,255,255,0.18)) on primary buttons and elevated dark cards for crisp tactile depth.

### Color-Blind Safe Chart Palette — 색각 이상 안전 차트 팔레트

```yaml
id: color-blind-safe-palette
domain: surface
subdomain: "Data Viz"
term: "Color-Blind Safe Chart Palette"
ko: "색각 이상 안전 차트 팔레트"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Okabe-Ito / Viridis Palette"
tags: ["okabe-ito", "accessibility", "chart", "색각이상", "팔레트"]
related_ids: ["status-color-redundancy", "direct-labeling", "wcag-contrast-ratio"]
```

- **summary**: 차트 시리즈 색상에 빨강-초록 조합을 피하고 파랑-주황-청록-보라 등 명도와 색상이 모두 구별되는 팔레트(Okabe-Ito 등)를 적용합니다.
- **why**: 남성의 약 8%가 적록 색각 이상을 겪으므로 빨강-초록 라인 차트는 그대로 오독으로 이어집니다.
- **as_is**: 빨강과 초록 선을 겹쳐 그려 적록 색약 사용자에게 두 선이 똑같은 갈색으로 보임
- **to_be**: 파랑(#2563EB) + 주황(#EA580C) + 점선 패턴 조합으로 모든 시력 조건에서 완벽 구별
- **prompt**: Use a color-blind safe data palette (e.g., Blue #2563EB + Orange #EA580C + distinct dash/marker patterns) instead of red-vs-green chart encodings.

### Clear vs Ghosted Disabled States — 비활성(Disabled) 상태 가독성 균형

```yaml
id: disabled-state-clarity
domain: surface
subdomain: "States"
term: "Clear vs Ghosted Disabled States"
ko: "비활성(Disabled) 상태 가독성 균형"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: high
source: "Adam Silver / Form UX"
tags: ["disabled", "button", "tooltip", "비활성", "버튼상태"]
related_ids: ["hover-surface-shift", "inline-validation", "wcag-contrast-ratio"]
```

- **summary**: 버튼을 이유 없이 회색으로 죽여두어 사용자가 왜 안 눌리는지 헤매게 하기보다, 비활성 사유를 바로 옆에 안내하거나 클릭 시 오류 필드로 이동시킵니다.
- **why**: 침묵하는 Disabled 버튼은 폼 이탈의 주범 중 하나입니다.
- **as_is**: 제출 버튼이 희미한 회색으로 비활성화되어 있는데 어느 입력값이 빠져서 안 눌리는지 전혀 안 알려줌
- **to_be**: 누락 조건('필수 약관 동의 필요')을 버튼 옆에 명시하거나 클릭 시 미입력 필드로 자동 포커스·안내
- **prompt**: Avoid silent disabled submit buttons: either explain why the action is unavailable right beside it, or keep it clickable and highlight missing fields on click.

### Gradient Scrim Behind Image Text — 이미지 위 텍스트 보호용 그라데이션 스크림

```yaml
id: image-scrim-overlay
domain: surface
subdomain: "Media UI"
term: "Gradient Scrim Behind Image Text"
ko: "이미지 위 텍스트 보호용 그라데이션 스크림"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Apple HIG / Editorial UI"
tags: ["scrim", "image", "contrast", "이미지텍스트", "가독성"]
related_ids: ["wcag-contrast-ratio", "backdrop-scrim", "aspect-ratio-box"]
```

- **summary**: 사진 위에 흰색 제목을 올릴 때 사진의 밝은 영역과 겹쳐 글자가 사라지지 않도록 텍스트 아래에만 투명→어두움 그라데이션 스크림을 깝니다.
- **why**: 유저가 어떤 밝기의 사진을 업로드하더라도 제목 가독성(4.5:1 이상)이 항상 보장됩니다.
- **as_is**: 밝은 하늘 사진 위에 흰색 제목이 그대로 올라가 글자를 읽을 수 없음
- **to_be**: 하단 45%에 from-slate-950/75 via-slate-950/30 to-transparent 스크림을 깔아 선명한 대비 보장
- **prompt**: Always place a bottom-up dark gradient scrim (transparent to rgba(15,23,42,0.75)) behind text overlaid on dynamic photos to guarantee contrast.

### 4-Step Neutral Surface Ladder — 4단계 중립 표면 명도 사다리

```yaml
id: neutral-surface-steps
domain: surface
subdomain: "Surface System"
term: "4-Step Neutral Surface Ladder"
ko: "4단계 중립 표면 명도 사다리"
has_as_is_to_be: false
visual_archetype: arch-elevation-surface
leverage: medium
source: "Design Systems"
tags: ["surface", "canvas", "muted", "표면단계", "토큰"]
related_ids: ["figure-ground-separation", "tinted-neutrals", "semantic-color-tokens"]
```

- **summary**: 앱 배경(Canvas), 기본 카드(Surface), 보조 영역(Subtle/Sunken), 강조 호버(Hover) 4단계의 미세한 명도 사다리로 테두리 없이도 구역을 나눕니다.
- **why**: 선으로 긋지 않고 #F8FAFC → #FFFFFF → #F1F5F9 명도 차이만으로 구역을 나누면 화면이 훨씬 차분합니다.
- **as_is**: 모든 구역이 같은 #FFFFFF라 구역 구분을 위해 굵은 검정 테두리를 계속 추가함
- **to_be**: Canvas(#F8FAFC) · Card(#FFFFFF) · Sunken(#F1F5F9) · Hover(#E2E8F0/60) 4단 표면으로 자연 분리
- **prompt**: Use a 4-step neutral surface ladder (canvas, card, sunken well, hover) to delineate regions softly without relying on heavy lines.

### Reserved Destructive Red — 파괴적 액션 전용 레드 보존

```yaml
id: destructive-color-restraint
domain: surface
subdomain: "Safety"
term: "Reserved Destructive Red"
ko: "파괴적 액션 전용 레드 보존"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: high
source: "Apple HIG / Safety UX"
tags: ["destructive", "red", "safety", "삭제버튼", "안전설계"]
related_ids: ["semantic-color-tokens", "destructive-confirmation", "60-30-10-color-rule"]
```

- **summary**: 빨간색은 삭제·영구 취소·치명적 오류에만 엄격히 보존하고, 일반 장식이나 브랜드 보조색으로 남용하지 않습니다.
- **why**: 빨간색이 여기저기 장식으로 쓰이면 정작 위험한 '계정 삭제' 버튼의 경고 신호가 무뎌집니다.
- **as_is**: '새 알림', '프로모션', '저장', '삭제'에 모두 빨간색을 써서 위험 신호가 둔감해짐
- **to_be**: 일반 강조는 인디고/슬레이트로 처리하고 빨간색은 오직 영구 삭제·오류 경고에만 엄격히 제한
- **prompt**: Reserve red strictly for destructive actions and critical errors; never use red for decorative tags or neutral CTAs.

### Row Hover + Hairline over Heavy Zebra — 줄무늬 대신 호버 하이라이트 + 헤어라인

```yaml
id: zebra-striping-restraint
domain: surface
subdomain: "Tables"
term: "Row Hover + Hairline over Heavy Zebra"
ko: "줄무늬 대신 호버 하이라이트 + 헤어라인"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Data Table UX"
tags: ["table", "zebra", "hover", "테이블", "가독성"]
related_ids: ["hairline-border", "hover-surface-shift"]
```

- **summary**: 교차 줄무늬(Zebra Striping)로 표를 얼룩덜룩하게 만들기보다, 1px 옅은 행 구분선과 마우스 호버 시 행 전체 하이라이트로 시선 추적을 돕습니다.
- **why**: 강한 줄무늬는 표가 복잡해 보이게 하며, 호버 하이라이트는 사용자가 실제로 읽는 행만 선명히 비춥니다.
- **as_is**: 진한 회색-흰색 줄무늬가 반복되어 표가 어지럽고 선택된 행이 눈에 안 띔
- **to_be**: 깨끗한 흰 배경 + 1px border-slate-100 + hover:bg-slate-50/80으로 깔끔한 시선 추적 지원
- **prompt**: Prefer clean white table rows with 1px subtle dividers and hover row highlighting over heavy alternating zebra stripes.

### Deterministic Initials Avatar Fallback — 결정적 이니셜 아바타 폴백

```yaml
id: avatar-fallback-initials
domain: surface
subdomain: "Identity"
term: "Deterministic Initials Avatar Fallback"
ko: "결정적 이니셜 아바타 폴백"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: medium
source: "Collaboration App UX"
tags: ["avatar", "fallback", "initials", "아바타", "폴백"]
related_ids: ["graceful-degradation", "soft-tinted-badges", "empty-state"]
```

- **summary**: 프로필 사진이 없거나 깨졌을 때 똑같은 회색 사람 실루엣 대신, 이름 이니셜과 결정적 파스텔 배경색을 자동 생성해 사용자를 즉시 구별합니다.
- **why**: 댓글 목록이 전부 똑같은 회색 실루엣이면 누가 누구인지 스캔이 불가능합니다.
- **as_is**: 사진 미등록 사용자 5명이 모두 동일한 회색 기본 아이콘이라 발화자 구분이 안 됨
- **to_be**: 이름 해시 기반 파스텔 톤 + 2글자 이니셜(JY, MK)로 이미지 없이도 즉각적인 식별성 제공
- **prompt**: Provide deterministic tinted-pastel initials avatars as fallback when profile photos are missing or fail to load.

### Soft Focus Ring Halo on Inputs — 입력창 소프트 포커스 링

```yaml
id: subtle-focus-glow
domain: surface
subdomain: "Inputs"
term: "Soft Focus Ring Halo on Inputs"
ko: "입력창 소프트 포커스 링"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Tailwind / Modern Forms"
tags: ["focus", "ring", "input", "포커스", "입력창"]
related_ids: ["focus-ring-visible", "hairline-border", "inline-validation"]
```

- **summary**: 활성 입력창에 굵은 2px 검정 테두리 대신 1px 액센트 테두리 + 3px 반투명 외곽 링(ring-indigo-500/20)을 적용해 부드럽고 명확한 포커스를 표시합니다.
- **why**: 레이아웃 시프트 없이 현재 타이핑 중인 입력칸을 가장 세련되게 알려줍니다.
- **as_is**: 포커스 시 border가 1px에서 3px로 커져 입력창이 미세하게 덜컹거리거나 기본 파란 선이 투박함
- **to_be**: border-indigo-500 + ring-4 ring-indigo-500/15로 1px 흔들림 없이 선명한 포커스 표시
- **prompt**: Style active text inputs with a 1px accent border plus a 3–4px soft translucent ring (ring-indigo-500/15) so focus is unmistakable without border-width jump.

### Low-Contrast Neutral Skeleton Tone — 저대비 중립 스켈레톤 톤

```yaml
id: skeleton-shimmer-tone
domain: surface
subdomain: "Loading Surface"
term: "Low-Contrast Neutral Skeleton Tone"
ko: "저대비 중립 스켈레톤 톤"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Loading UX"
tags: ["skeleton", "shimmer", "loading", "스켈레톤", "표면"]
related_ids: ["one-skeleton", "perceived-latency", "reduced-motion"]
```

- **summary**: 스켈레톤 블록을 진한 회색으로 칠해 화면을 무겁게 만들지 않고, slate-200/70~slate-100 사이의 부드러운 저대비 톤과 완만한 시머(shimmer)를 씁니다.
- **why**: 어두운 스켈레톤 블록은 오류나 깨진 박스처럼 보이며 깜빡임이 눈을 피로하게 만듭니다.
- **as_is**: 진한 회색(#94A3B8) 블록이 빠르게 번쩍여 시각적 피로가 크고 무거움
- **to_be**: 부드러운 slate-200/70 톤과 느린 1.8초 수평 시머로 가볍고 쾌적한 로딩감 전달
- **prompt**: Use soft low-contrast neutral fills (slate-200/70) with a gentle 1.6–2s shimmer wave for skeleton loaders so loading states feel calm.

### Selected Card Ring & Tint — 선택 카드 링 + 미세 틴트 표시

```yaml
id: accent-border-top-selection
domain: surface
subdomain: "Selection"
term: "Selected Card Ring & Tint"
ko: "선택 카드 링 + 미세 틴트 표시"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Checkout & Plan Selection UX"
tags: ["selected", "radio-card", "ring", "선택상태", "요금제"]
related_ids: ["hover-surface-shift", "no-colored-left-borders", "soft-tinted-badges"]
```

- **summary**: 요금제나 배송 옵션 카드가 선택되었을 때, 단순 체크박스만 바꾸지 않고 카드 전체에 2px 액센트 링 + 3% 배경 틴트 + 우상단 체크 아이콘을 함께 표시합니다.
- **why**: 사용자가 현재 자신이 무엇을 골랐는지 0.1초 만에 확신할 수 있어 오결제를 줄입니다.
- **as_is**: 작은 라디오 버튼 점 하나만 채워져 어느 요금제가 선택됐는지 한눈에 안 들어옴
- **to_be**: ring-2 ring-indigo-600 + bg-indigo-50/40 + 우상단 체크 배지로 선택 상태를 즉각 시각화
- **prompt**: Highlight selected option cards with a 2px accent ring, subtle 4% surface tint, and a clear check indicator rather than relying solely on a tiny radio dot.

### Subtle Spatial Canvas Pattern — 공간감 보조 미세 캔버스 패턴

```yaml
id: subtle-dot-grid-canvas
domain: surface
subdomain: "Canvas"
term: "Subtle Spatial Canvas Pattern"
ko: "공간감 보조 미세 캔버스 패턴"
has_as_is_to_be: false
visual_archetype: arch-elevation-surface
leverage: medium
source: "Figma / Spatial Tools"
tags: ["canvas", "dot-grid", "workspace", "도트그리드", "캔버스"]
related_ids: ["figure-ground-separation", "neutral-surface-steps", "surface-elevation-layers"]
```

- **summary**: 그래픽 프리뷰나 노드 에디터, 화이트보드 영역에 4~6% 불투명도의 미세 도트 그리드를 깔아 '인터랙티브 작업 공간'임을 은은하게 암시합니다.
- **why**: 정적인 텍스트 카드와 직접 만져볼 수 있는 데모·캔버스 영역을 시각적으로 즉시 분리해 줍니다.
- **as_is**: 인터랙티브 데모 영역이 일반 본문과 같은 단색 배경이라 조작 가능한 무대인지 구분이 약함
- **to_be**: 미세한 도트 그리드(slate-300/40)가 깔린 프리뷰 스테이지로 데모 영역을 명확히 차별화
- **prompt**: Differentiate interactive preview stages or spatial canvases from static prose with a very faint dot-grid surface pattern (<=8% contrast).

### Scroll-Triggered Header Shadow — 스크롤 감지 헤더 그림자 전환

```yaml
id: elevation-on-scroll
domain: surface
subdomain: "Scroll Feedback"
term: "Scroll-Triggered Header Shadow"
ko: "스크롤 감지 헤더 그림자 전환"
has_as_is_to_be: true
visual_archetype: arch-elevation-surface
leverage: medium
source: "Material / iOS Scroll Edge"
tags: ["scroll", "shadow", "header", "스크롤피드백", "헤더"]
related_ids: ["sticky-header", "soft-layered-shadows", "surface-elevation-layers"]
```

- **summary**: 페이지 최상단(scrollY === 0)에서는 헤더가 본문과 매끄럽게 이어지다가, 스크롤이 시작되는 순간에만 하단 경계선과 미세 그림자가 나타납니다.
- **why**: 정지 상태의 불필요한 선을 줄이면서 스크롤 중에는 콘텐츠가 헤더 밑으로 들어간다는 깊이감을 줍니다.
- **as_is**: 최상단에서도 헤더 밑에 짙은 그림자가 깔려 히어로 영역을 어색하게 잘라냄
- **to_be**: scrollY === 0일 때는 플랫하게 융합, 스크롤 시 1px 경계와 미세 그림자가 부드럽게 전환
- **prompt**: Keep sticky headers flat at scrollY === 0 and transition in a subtle 1px bottom hairline + soft shadow only once the user begins scrolling.

### Quiet Chrome, Vivid Content — 조용한 프레임, 생생한 콘텐츠

```yaml
id: muted-chrome-vivid-content
domain: surface
subdomain: "Visual Focus"
term: "Quiet Chrome, Vivid Content"
ko: "조용한 프레임, 생생한 콘텐츠"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "Apple HIG / Linear"
tags: ["chrome", "content-first", "restraint", "프레임절제", "콘텐츠중심"]
related_ids: ["60-30-10-color-rule", "tinted-neutrals", "critique-delete-more"]
```

- **summary**: 사이드바, 툴바, 탭 같은 앱의 껍데기(Chrome)는 무채색으로 조용히 물러나고, 사용자가 만든 콘텐츠와 데이터만 색상을 갖게 설계합니다.
- **why**: 프레임이 화려하면 사용자가 하루 종일 바라봐야 하는 핵심 작업물과 시각적으로 충돌합니다.
- **as_is**: 진한 남색 사이드바와 알록달록한 상단 툴바가 정작 중앙의 차트와 콘텐츠보다 시선을 더 끔
- **to_be**: 사이드바와 툴바를 차분한 중립 톤으로 낮춰 중앙 데이터와 인터랙션이 온전히 주인공이 되게 구성
- **prompt**: Keep navigation chrome (sidebars, toolbars, tabs) quiet and neutral so user content, charts, and primary actions own the visual spotlight.

### Unified Border-Radius Personality — 일관된 모서리 곡률 성격 토큰

```yaml
id: surface-consistency-radius
domain: surface
subdomain: "Tokens"
term: "Unified Border-Radius Personality"
ko: "일관된 모서리 곡률 성격 토큰"
has_as_is_to_be: false
visual_archetype: arch-elevation-surface
leverage: medium
source: "Design Systems"
tags: ["radius", "tokens", "brand", "곡률일관성", "시스템"]
related_ids: ["concentric-border-radius", "spacing-scale", "semantic-color-tokens"]
```

- **summary**: 브랜드 성격에 맞춰 Sharp(2~4px), Balanced(8~12px), Friendly(16~24px) 중 하나의 곡률 체계를 정하고 버튼·입력창·카드·모달에 일관 적용합니다.
- **why**: 버튼은 둥근 알약형인데 입력창은 직각이고 카드는 20px 둥글면 시스템이 이어 붙인 것처럼 보입니다.
- **as_is**: 직각 입력창, 알약형 버튼, 24px 둥근 카드가 한 화면에 섞여 통일감이 깨짐
- **to_be**: sm(6px) · md(10px) · lg(16px) 일관된 곡률 토큰으로 전 컴포넌트의 형태 언어를 통일
- **prompt**: Standardize border-radius tokens across inputs, buttons, cards, and modals (e.g., 6/10/16px) so all components speak one cohesive geometric language.

## 04. 내비게이션·정보구조 (`navigation`) — 30개

> 행 전체 클릭, 정보의 냄새, 점진적 공개, 패싯 필터링, 커맨드 팔레트

### Make The Full Row Clickable — 행 전체 클릭 타겟화

```yaml
id: full-row-clickable
domain: navigation
subdomain: "Affordance"
term: "Make The Full Row Clickable"
ko: "행 전체 클릭 타겟화"
has_as_is_to_be: true
visual_archetype: bespoke-full-row-click
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #8"
tags: ["unslop", "touch-target", "chevron", "행전체클릭", "Fitts"]
related_ids: ["fitts-law", "affordance", "hover-surface-shift"]
```

- **summary**: 리스트 행 오른쪽 끝에 작은 'View' 버튼을 두는 대신, 행 전체를 클릭·터치 타겟으로 넓히고 호버 상태와 우측 셰브론(>)으로 이동 어포던스를 줍니다.
- **why**: 피츠의 법칙에 따라 타겟 면적이 10배 이상 넓어져 마우스·모바일 엄지 조작 속도와 정확도가 극대화됩니다.
- **as_is**: 행 오른쪽 끝의 작은 'View' 텍스트 버튼을 조준해 눌러야만 상세 화면으로 이동 가능
- **to_be**: 작은 버튼을 없애고 행 전체에 hover 배경 + 우측 셰브론(>)을 부여해 어디를 눌러도 즉시 이동
- **prompt**: Make entire list rows clickable with a subtle hover fill and trailing chevron (>) affordance instead of forcing users to aim at a tiny 'View' button.

### Information Scent — 정보의 냄새 (Information Scent)

```yaml
id: information-scent
domain: navigation
subdomain: "IA"
term: "Information Scent"
ko: "정보의 냄새 (Information Scent)"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: high
source: "Peter Pirolli / Nielsen Norman Group"
tags: ["scent", "IA", "navigation", "정보향기", "라벨링"]
related_ids: ["write-plain-copy", "breadcrumb-trail", "faceted-filtering"]
```

- **summary**: 링크·탭·카드를 클릭하기 전에 그 너머에 내가 찾는 정보가 있을지 직관적으로 예측하게 해 주는 명확한 단서(구체적 라벨, 카운트, 미리보기)입니다.
- **why**: 정보의 냄새가 약하면 사용자는 여기저기 눌러보는 '포고 스틱(Pogo-sticking)'을 반복하다 이탈합니다.
- **as_is**: '리소스', '도구', '기타' 같은 모호한 메뉴명 때문에 원하는 기능이 어디 있는지 눌러봐야 앎
- **to_be**: 'API 키 (3)', '결제 내역 · 인보이스', '웹훅 로그'처럼 구체적 명사와 카운트로 즉각 예측 가능
- **prompt**: Strengthen Information Scent in navigation: replace vague buckets ('Resources', 'More') with specific labels, item counts, and concise sub-descriptions.

### Progressive Disclosure — 점진적 공개 (Progressive Disclosure)

```yaml
id: progressive-disclosure
domain: navigation
subdomain: "Complexity"
term: "Progressive Disclosure"
ko: "점진적 공개 (Progressive Disclosure)"
has_as_is_to_be: true
visual_archetype: bespoke-progressive-disclosure
leverage: high
source: "Nielsen Norman Group"
tags: ["complexity", "advanced", "accordion", "점진적공개", "인지부하"]
related_ids: ["hicks-law", "teslers-law", "cognitive-load-reduction"]
```

- **summary**: 초기 화면에는 80% 사용자가 쓰는 핵심 옵션만 노출하고, 고급·드문 설정은 '고급 설정' 아코디언이나 2차 단계로 접어 두는 정보 설계 전략입니다.
- **why**: 파워유저 기능은 그대로 유지하면서도 초보자가 20개 옵션 앞에서 압도되는 인지 부하를 劇적으로 낮춥니다.
- **as_is**: 첫 화면에 기본 설정과 드문 고급 파라미터 14개가 한꺼번에 펼쳐져 무엇을 건드려야 할지 막막함
- **to_be**: 핵심 3개 설정만 바로 보여주고 나머지 11개는 '고급 옵션 펼치기'로 깔끔하게 수납
- **prompt**: Apply Progressive Disclosure: surface the essential 20% controls immediately and tuck rare/advanced parameters behind a clean expandable section.

### Command Palette (Cmd+K) — 커맨드 팔레트 (Cmd+K)

```yaml
id: command-palette
domain: navigation
subdomain: "Power User"
term: "Command Palette (Cmd+K)"
ko: "커맨드 팔레트 (Cmd+K)"
has_as_is_to_be: false
visual_archetype: arch-search-filter
leverage: high
source: "Linear / Raycast / VS Code"
tags: ["cmd-k", "keyboard", "search", "커맨드팔레트", "단축키"]
related_ids: ["keyboard-shortcuts-discoverable", "instant-search-filtering", "fuzzy-search"]
```

- **summary**: 어디서든 Cmd/Ctrl+K로 열어 검색·페이지 이동·액션 실행을 키보드만으로 1초 안에 끝내는 전역 명령 인터페이스입니다.
- **why**: 깊은 메뉴 트리를 마우스로 4번 클릭하는 대신 동사/명사 몇 글자 입력으로 즉시 점프할 수 있습니다.
- **as_is**: 특정 설정이나 항목을 찾으려면 3단계 메뉴를 매번 마우스로 펼쳐 찾아가야 함
- **to_be**: Cmd+K 모달에서 키워드 입력 → 방향키 선택 → Enter로 모든 이동과 명령을 즉시 실행
- **prompt**: Add a Cmd/Ctrl+K Command Palette with fuzzy search across pages, terms, and quick actions, navigable fully via Arrow keys and Enter.

### Location Breadcrumbs — 계층형 브레드크럼 (경로 표시)

```yaml
id: breadcrumb-trail
domain: navigation
subdomain: "Wayfinding"
term: "Location Breadcrumbs"
ko: "계층형 브레드크럼 (경로 표시)"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Web Wayfinding"
tags: ["breadcrumbs", "wayfinding", "hierarchy", "경로표시", "내비게이션"]
related_ids: ["information-scent", "active-nav-indicator", "back-navigation-context"]
```

- **summary**: 3단계 이상 깊은 계층 구조에서 '홈 > 워크스페이스 > 결제 설정'처럼 현재 위치와 상위 복귀 경로를 상단에 간결히 표시합니다.
- **why**: 직접 링크로 들어온 사용자도 자신이 전체 구조의 어디에 있는지 1초 만에 파악하고 상위로 이동합니다.
- **as_is**: 상세 화면에 제목만 덩그러니 있어 상위 카테고리로 돌아가려면 브라우저 뒤로가기에만 의존
- **to_be**: 상단에 '도메인 > 하위 분류 > 현재 항목' 브레드크럼을 제공해 원클릭 상위 이동 지원
- **prompt**: Display a clean location breadcrumb trail on pages nested 3+ levels deep so users always know their hierarchy context and can jump up in one click.

### Unmistakable Active State Indicator — 현재 위치 활성 표시 명확화

```yaml
id: active-nav-indicator
domain: navigation
subdomain: "Wayfinding"
term: "Unmistakable Active State Indicator"
ko: "현재 위치 활성 표시 명확화"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: high
source: "Wayfinding UX"
tags: ["active-state", "tabs", "sidebar", "현재위치", "탭"]
related_ids: ["breadcrumb-trail", "hover-surface-shift", "signifier"]
```

- **summary**: 현재 선택된 탭이나 사이드바 항목을 배경 틴트 + 굵은 폰트 + 액센트 밑줄/필(pill)로 명확히 구분해 '내가 지금 어디 있는지' 즉시 알립니다.
- **why**: 활성 탭과 비활성 탭의 차이가 미세하면 사용자는 방금 누른 탭이 바뀌었는지조차 헷갈립니다.
- **as_is**: 선택된 탭과 비선택 탭의 글자색 차이가 미미해 현재 어느 탭을 보고 있는지 불분명함
- **to_be**: 활성 탭에 선명한 배경 필/하단 2px 인디케이터 + semibold + 진한 색상을 적용해 즉각 식별
- **prompt**: Make the active navigation item unmistakable using a combination of font weight, accent tint/pill or 2px underline indicator, and aria-current='page'.

### Faceted Multi-Attribute Filtering — 다중 속성 패싯 필터링

```yaml
id: faceted-filtering
domain: navigation
subdomain: "Search & Filter"
term: "Faceted Multi-Attribute Filtering"
ko: "다중 속성 패싯 필터링"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "E-commerce & Catalog UX"
tags: ["filter", "facets", "chips", "패싯필터", "탐색"]
related_ids: ["active-filter-chips", "instant-search-filtering", "zero-results-recovery"]
```

- **summary**: 카테고리·상태·태그 등 여러 속성을 조합해 수백 개의 항목을 실시간으로 좁히고, 각 옵션 옆에 남은 결과 건수를 미리 보여주는 탐색 패턴입니다.
- **why**: 결과가 0건인 막다른 조합을 누르기 전에 개수로 미리 알려주어 헛클릭을 방지합니다.
- **as_is**: 단일 드롭다운만 있어 조건을 조합할 수 없고, 필터를 걸어야만 결과가 0건임을 알게 됨
- **to_be**: 도메인 탭 + AS-IS/TO-BE 토글 + 검색어를 조합하며 각 필터 옆에 실시간 건수 배지 표시
- **prompt**: Provide composable faceted filters (category, toggle flags, search) with live result counts on each facet to prevent dead-end zero-result clicks.

### Removable Active Filter Chips + Reset — 적용된 필터 칩 및 일괄 초기화

```yaml
id: active-filter-chips
domain: navigation
subdomain: "Search & Filter"
term: "Removable Active Filter Chips + Reset"
ko: "적용된 필터 칩 및 일괄 초기화"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Baymard Institute"
tags: ["chips", "filter", "reset", "필터칩", "초기화"]
related_ids: ["faceted-filtering", "zero-results-recovery", "user-control-freedom"]
```

- **summary**: 현재 적용 중인 필터 조건을 결과 상단에 개별 삭제(×) 가능한 칩으로 모아 보여주고, 한 번에 지우는 '필터 초기화' 버튼을 제공합니다.
- **why**: 어떤 필터가 걸려 있는지 잊어버려 '왜 항목이 다 사라졌지?'라고 당황하는 문제를 없앱니다.
- **as_is**: 필터 패널을 닫으면 현재 무엇이 필터링 중인지 보이지 않아 데이터가 누락된 줄 착각함
- **to_be**: 결과 상단에 [레이아웃 ×] [AS-IS 비교만 ×] [초기화] 칩 바를 노출해 즉시 확인·해제
- **prompt**: Display currently applied filters as dismissible chips above the results list with a one-click 'Clear all filters' action.

### Instant As-You-Type Filtering — 실시간 즉시 검색 필터링

```yaml
id: instant-search-filtering
domain: navigation
subdomain: "Search & Filter"
term: "Instant As-You-Type Filtering"
ko: "실시간 즉시 검색 필터링"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Search UX"
tags: ["search", "instant", "debounce", "실시간검색", "응답성"]
related_ids: ["doherty-threshold", "faceted-filtering", "zero-results-recovery"]
```

- **summary**: 검색어를 입력하고 별도 '검색' 버튼을 누를 필요 없이 타이핑과 동시에(로컬 즉시 또는 150ms 디바운스) 결과를 실시간 갱신하고 검색어 지우기(×)를 제공합니다.
- **why**: 매번 Enter나 버튼을 누르는 마찰을 없애고 사용자가 오타나 키워드 범위를 즉시 수정할 수 있게 합니다.
- **as_is**: 검색어를 치고 오른쪽 돋보기 버튼을 눌러야만 결과가 바뀌고, 지우려면 백스페이스를 계속 눌러야 함
- **to_be**: 타이핑 즉시 실시간 필터링 + 건수 갱신 + 입력창 우측 원클릭 클리어(×) 버튼 제공
- **prompt**: Implement instant as-you-type search filtering (zero submit button friction) with live match count and an inline clear (×) button.

### Constructive Zero-Results State — 검색 결과 없음(Zero-Result) 복구 안내

```yaml
id: zero-results-recovery
domain: navigation
subdomain: "Search & Filter"
term: "Constructive Zero-Results State"
ko: "검색 결과 없음(Zero-Result) 복구 안내"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: high
source: "Baymard Institute"
tags: ["zero-results", "search", "empty-state", "검색실패", "복구"]
related_ids: ["empty-state", "active-filter-chips", "instant-search-filtering"]
```

- **summary**: '결과 없음' 한 줄로 막다른 골목을 만드는 대신, 현재 걸린 필터 해제 버튼이나 추천 키워드 칩을 제시해 탐색을 이어가게 합니다.
- **why**: 막다른 화면은 즉시 이탈로 이어지지만, 원클릭 복구 버튼은 사용자를 다시 탐색 흐름으로 돌려놓습니다.
- **as_is**: 빈 흰 화면 중앙에 '검색 결과가 없습니다.' 텍스트만 덩그러니 출력됨
- **to_be**: 검색어·필터 완화 제안, '필터 모두 초기화' CTA, 인기 키워드 추천 칩을 함께 제공
- **prompt**: Turn zero-result search screens into recovery paths: explain which filters are active, offer a one-click 'Reset filters' button, and suggest popular queries.

### URL-Synchronized Filter & Tab State — URL 쿼리 상태 동기화

```yaml
id: url-state-sync
domain: navigation
subdomain: "Statefulness"
term: "URL-Synchronized Filter & Tab State"
ko: "URL 쿼리 상태 동기화"
has_as_is_to_be: false
visual_archetype: arch-nav-structure
leverage: medium
source: "Web Platform Best Practices"
tags: ["url", "deep-link", "shareable", "딥링크", "상태보존"]
related_ids: ["back-navigation-context", "faceted-filtering", "active-nav-indicator"]
```

- **summary**: 선택한 도메인 탭, 검색어, 필터 상태를 URL 쿼리(?domain=layout&q=cls)에 반영해 새로고침·뒤로가기·링크 공유 시 동일한 화면이 그대로 복원되게 합니다.
- **why**: 특정 용어나 필터 결과를 동료에게 링크로 공유하거나 새로고침했을 때 처음 화면으로 초기화되는 짜증을 막습니다.
- **as_is**: 필터를 걸고 상세를 본 뒤 뒤로가기나 새로고침을 누르면 전체 상태가 리셋됨
- **to_be**: URL 파라미터에 탭·검색·모달 ID를 동기화해 새로고침과 링크 공유 시 정확한 상태 복원
- **prompt**: Sync active tab, search query, and filter state to URL search params so refreshes, Back navigation, and shared links preserve the exact view.

### Scroll & Filter Position Restoration — 뒤로가기 스크롤 위치 복원

```yaml
id: back-navigation-context
domain: navigation
subdomain: "Wayfinding"
term: "Scroll & Filter Position Restoration"
ko: "뒤로가기 스크롤 위치 복원"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Baymard / List UX"
tags: ["scroll-restoration", "back", "list", "스크롤복원", "탐색"]
related_ids: ["split-pane-master-detail", "url-state-sync", "breadcrumb-trail"]
```

- **summary**: 목록에서 35번째 카드를 열어본 뒤 돌아왔을 때 맨 위로 튕기지 않고 정확히 35번째 카드 위치와 필터 상태를 유지합니다.
- **why**: 매번 스크롤을 다시 내려야 하는 목록은 탐색 피로를 폭증시킵니다.
- **as_is**: 카드 상세를 닫거나 뒤로가기하면 목록 최상단으로 초기화되어 보던 위치를 잃어버림
- **to_be**: 모달/사이드드로어 오버레이 또는 스크롤 위치 복원으로 원래 보던 카드 자리를 그대로 유지
- **prompt**: Preserve the user's exact scroll offset and active filters when returning from an item detail view (or open details in a non-nested modal/drawer).

### Flat Tab Bar over Deep Hamburger — 숨긴 햄버거 대신 노출형 탭 바

```yaml
id: hub-and-spoke-vs-tabs
domain: navigation
subdomain: "IA"
term: "Flat Tab Bar over Deep Hamburger"
ko: "숨긴 햄버거 대신 노출형 탭 바"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: high
source: "Luke Wroblewski — Obvious Always Wins"
tags: ["tabs", "hamburger", "discoverability", "탭바", "발견성"]
related_ids: ["bottom-tab-bar", "information-scent"]
```

- **summary**: 핵심 3~5개 최상위 섹션을 햄버거 메뉴 뒤에 숨기지 않고 항상 보이는 탭 바나 가로 스크롤 필로 노출해 발견성과 전환 빈도를 높입니다.
- **why**: '눈에서 멀어지면 마음에서도 멀어진다(Out of sight, out of mind)' — 햄버거 안에 숨긴 메뉴는 클릭률이 절반 이하로 떨어집니다.
- **as_is**: 모든 카테고리가 좌상단 햄버거 아이콘 뒤에 숨어 있어 사용자가 전체 구조를 파악하지 못함
- **to_be**: 핵심 카테고리를 상단 가로 스크롤 탭(또는 모바일 하단 4~5탭)으로 상시 노출
- **prompt**: Expose top-level categories directly in a visible tab bar or scrollable pill strip instead of hiding primary navigation behind a hamburger drawer.

### Collapsible Rail Sidebar — 접이식 아이콘 레일 사이드바

```yaml
id: collapsible-sidebar
domain: navigation
subdomain: "Workspace"
term: "Collapsible Rail Sidebar"
ko: "접이식 아이콘 레일 사이드바"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Desktop SaaS UX"
tags: ["sidebar", "rail", "workspace", "사이드바", "접이식"]
related_ids: ["holy-grail-app-shell", "tooltip-timing", "active-nav-indicator"]
```

- **summary**: 넓은 화면에서는 아이콘+라벨 사이드바로, 좁은 화면이나 집중 모드에서는 56px 아이콘 레일(+호버 툴팁)로 접어 작업 캔버스를 최대화합니다.
- **why**: 항상 260px을 차지하는 고정 사이드바는 노트북 화면에서 실제 데이터 표 영역을 좁힙니다.
- **as_is**: 고정 280px 사이드바가 13인치 화면의 1/4을 차지해 메인 콘텐츠가 좁아짐
- **to_be**: 토글 버튼으로 56px 아이콘 레일로 접고 펼칠 수 있어 집중 시 작업 공간을 200px 확보
- **prompt**: Make workspace sidebars collapsible to a compact 56px icon rail (with hover tooltips) so users can reclaim horizontal canvas space on laptops.

### Scrollspy Table of Contents — 스크롤 연동 목차 (Scrollspy TOC)

```yaml
id: sticky-toc-scrollspy
domain: navigation
subdomain: "Long-Form"
term: "Scrollspy Table of Contents"
ko: "스크롤 연동 목차 (Scrollspy TOC)"
has_as_is_to_be: false
visual_archetype: arch-nav-structure
leverage: medium
source: "Documentation UX"
tags: ["toc", "scrollspy", "docs", "목차", "문서탐색"]
related_ids: ["active-nav-indicator", "sticky-header", "breadcrumb-trail"]
```

- **summary**: 긴 문서나 가이드 우측에 고정 목차를 두고 현재 읽고 있는 섹션을 실시간 하이라이트해 전체 길이 파악과 섹션 점프를 돕습니다.
- **why**: 긴 리포트나 기술 문서에서 현재 읽는 위치와 남은 분량을 한눈에 가늠하게 해 줍니다.
- **as_is**: 긴 문서에 목차가 없어 원하는 섹션을 찾으려면 끝없이 스크롤하며 눈으로 뒤져야 함
- **to_be**: 우측 고정 TOC가 현재 뷰포트 섹션을 자동 하이라이트하고 클릭 시 부드럽게 해당 섹션으로 이동
- **prompt**: Add a sticky right-hand Table of Contents with IntersectionObserver scrollspy on long documentation pages for instant orientation and jumping.

### Explicit 'Load More' over Endless Scroll — 무한 스크롤 대신 '더 보기' 청크 로딩

```yaml
id: chunked-pagination-loadmore
domain: navigation
subdomain: "Large Lists"
term: "Explicit 'Load More' over Endless Scroll"
ko: "무한 스크롤 대신 '더 보기' 청크 로딩"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Baymard Institute"
tags: ["pagination", "load-more", "footer", "더보기", "페이지네이션"]
related_ids: ["back-navigation-context", "user-control-freedom", "perceived-latency"]
```

- **summary**: 푸터 접근을 막고 DOM을 무겁게 만드는 무한 스크롤 대신, 24~36개씩 보여주고 '더 보기 (남은 N개)' 버튼과 진행 바를 제공합니다.
- **why**: 사용자가 목록의 전체 크기와 현재 진행률을 통제할 수 있고 모바일 렌더링 속도도 빠릅니다.
- **as_is**: 360개 카드를 한 번에 DOM에 쏟아부어 모바일이 버벅이거나 무한 스크롤로 푸터를 못 누름
- **to_be**: 초기 24개 렌더링 + '24 / 360 표시 중 · 24개 더 보기' 버튼으로 빠른 속도와 통제감 확보
- **prompt**: Render large catalogs in chunks (e.g., 24 items) with an explicit 'Load more (X remaining)' button and progress count instead of dumping all DOM nodes at once.

### Action Placement Near Object — 대상 인접 액션 배치

```yaml
id: contextual-action-placement
domain: navigation
subdomain: "Actions"
term: "Action Placement Near Object"
ko: "대상 인접 액션 배치"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Interaction Design"
tags: ["proximity", "actions", "toolbar", "인접배치", "동선"]
related_ids: ["fitts-law", "proximity-grouping", "full-row-clickable"]
```

- **summary**: 복사·편집·삭제 같은 액션은 화면 구석 전역 툴바가 아니라 해당 카드나 텍스트 바로 옆에 배치해 마우스 이동 거리와 대상 혼동을 줄입니다.
- **why**: 조작할 대상과 버튼이 멀수록 '이게 어느 항목에 적용되는 버튼이지?'라는 불안이 생깁니다.
- **as_is**: 항목을 체크한 뒤 화면 맨 위 우측 툴바까지 마우스를 길게 이동해 복사 버튼을 눌러야 함
- **to_be**: 각 카드 하단 프롬프트 박스 우측 상단에 '복사' 버튼을 바로 붙여 0.3초 만에 실행
- **prompt**: Place object-specific actions (copy, edit, toggle) directly adjacent to the target object rather than in a distant global toolbar.

### Discoverable Keyboard Shortcut Hints — 발견 가능한 단축키 힌트 (Kbd Badge)

```yaml
id: keyboard-shortcuts-discoverable
domain: navigation
subdomain: "Power User"
term: "Discoverable Keyboard Shortcut Hints"
ko: "발견 가능한 단축키 힌트 (Kbd Badge)"
has_as_is_to_be: false
visual_archetype: arch-search-filter
leverage: medium
source: "Linear / Notion UX"
tags: ["kbd", "shortcuts", "power-user", "단축키", "생산성"]
related_ids: ["command-palette", "monospace-code-ids", "tooltip-timing"]
```

- **summary**: 검색창 안의 `/`·`⌘K` 배지나 버튼 툴팁 옆의 단축키 표기(`<kbd>`)로 사용자가 자연스럽게 단축키를 학습하게 돕습니다.
- **why**: 매뉴얼에 숨겨진 단축키는 아무도 못 외우지만, UI 요소 옆에 붙은 작은 `<kbd>` 배지는 저절로 익혀집니다.
- **as_is**: 단축키가 구현되어 있지만 UI 어디에도 표시가 없어 사용자가 존재를 모름
- **to_be**: 검색창 우측에 `/` 배지, 모달 닫기에 `ESC` 힌트를 은은하게 표시해 자연스러운 숙련 유도
- **prompt**: Surface keyboard shortcuts inline using subtle <kbd> badges inside search inputs ('/' or '⌘K') and action tooltips so power-user habits form naturally.

### Forgiving Multi-Field & Bilingual Search — 한·영 통합 관대한 검색 매칭

```yaml
id: fuzzy-search
domain: navigation
subdomain: "Search"
term: "Forgiving Multi-Field & Bilingual Search"
ko: "한·영 통합 관대한 검색 매칭"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Search UX / Postel's Law"
tags: ["search", "bilingual", "fuzzy", "한영검색", "관용성"]
related_ids: ["instant-search-filtering", "zero-results-recovery", "postels-law"]
```

- **summary**: 영문 원어, 한국어 번역, 약어(CLS, CTA, IA), 태그, 설명 본문까지 한 번에 검색되도록 해 사용자가 정확한 철자를 몰라도 원하는 항목을 찾게 합니다.
- **why**: 한국 실무자는 '스켈레톤', 'skeleton', '로딩'을 섞어 검색하므로 단일 필드 일치 검색은 실패율이 높습니다.
- **as_is**: 정확한 영문 제목과 일치해야만 검색되어 '레이아웃 밀림'이나 'cls'로 치면 결과 0건
- **to_be**: 영문명·한국어명·태그·요약·프롬프트 전체를 대소문자 무시로 통합 매칭
- **prompt**: Make search forgiving by matching across English terms, Korean labels, abbreviations, tags, and summaries with case-insensitive partial matching.

### Contextual Related-Item Cross-Linking — 연관 항목 교차 링크 탐색

```yaml
id: contextual-related-links
domain: navigation
subdomain: "Discovery"
term: "Contextual Related-Item Cross-Linking"
ko: "연관 항목 교차 링크 탐색"
has_as_is_to_be: false
visual_archetype: arch-nav-structure
leverage: medium
source: "Knowledge Base UX"
tags: ["cross-link", "related", "discovery", "연관탐색", "지식그래프"]
related_ids: ["information-scent", "breadcrumb-trail", "url-state-sync"]
```

- **summary**: 상세 모달이나 페이지 하단에 연관 개념 2~3개를 클릭 가능한 칩으로 연결해 하나의 개념에서 인접 패턴으로 지식 탐색이 이어지게 합니다.
- **why**: 단절된 사전이 아니라 '레이아웃 시프트 → 스켈레톤 UI → 체감 지연'처럼 연쇄 학습 흐름을 만듭니다.
- **as_is**: 상세 설명을 읽고 나면 닫기 외에 다음으로 볼 연관 개념으로 이어지는 동선이 없음
- **to_be**: 상세 하단에 related_ids 기반 연관 용어 칩을 제공해 클릭 한 번으로 즉시 점프
- **prompt**: Include clickable 'Related terms' chips at the bottom of detail views so users can traverse connected concepts without returning to search.

### Always-Available Escape Hatch — 명확한 탈출구 (ESC / 배경 클릭 / 닫기)

```yaml
id: clear-exit-escapes
domain: navigation
subdomain: "Control"
term: "Always-Available Escape Hatch"
ko: "명확한 탈출구 (ESC / 배경 클릭 / 닫기)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Nielsen Heuristic #3"
tags: ["escape", "close", "control", "탈출구", "사용자통제"]
related_ids: ["user-control-freedom", "nested-modals", "keyboard-trap-prevention"]
```

- **summary**: 모든 모달, 드로어, 필터, 마법사 단계에는 우상단 닫기(×), ESC 키, 배경 클릭 등 직관적이고 안전한 빠져나오기 경로를 보장합니다.
- **why**: 어디서 나갈지 안 보이는 화면은 사용자에게 갇힌 느낌과 불안을 줍니다.
- **as_is**: 모달에 X 버튼이 없고 ESC도 안 먹혀서 강제로 선택을 완료해야만 빠져나올 수 있음
- **to_be**: 우상단 X 버튼, ESC 키, 배경 클릭 3가지 표준 탈출구를 일관되게 제공
- **prompt**: Guarantee clear escape hatches on every overlay and flow: visible close (×) button, Escape key handler, and safe backdrop dismiss.

### Chunked Navigation Grouping (5±2) — 내비게이션 청킹 그룹화

```yaml
id: grouped-navigation-categories
domain: navigation
subdomain: "IA"
term: "Chunked Navigation Grouping (5±2)"
ko: "내비게이션 청킹 그룹화"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: high
source: "Information Architecture"
tags: ["chunking", "ia", "sidebar", "그룹화", "밀러의법칙"]
related_ids: ["millers-law", "hicks-law", "information-scent"]
```

- **summary**: 12~20개의 메뉴를 평면으로 쭉 나열하지 않고, 3~4개의 의미적 그룹과 작은 섹션 라벨로 묶어 스캔 속도를 높입니다.
- **why**: 인간의 작업 기억은 한 번에 5~7개 덩어리만 빠르게 훑을 수 있습니다.
- **as_is**: 사이드바에 16개 메뉴가 구분 없이 일렬로 나열되어 원하는 항목을 매번 위아래로 훑어야 함
- **to_be**: 3~4개 의미 그룹(구조·시각·인터랙션·심리)으로 청킹해 목표 탐색 시간을 절반으로 단축
- **prompt**: Chunk long navigation lists (>7 items) into labeled semantic groups of 3–5 items to align with working-memory limits.

### Sticky Search & Filter Control Bar — 고정 검색·필터 컨트롤 바

```yaml
id: sticky-filter-bar
domain: navigation
subdomain: "Catalog UX"
term: "Sticky Search & Filter Control Bar"
ko: "고정 검색·필터 컨트롤 바"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Catalog & Directory UX"
tags: ["sticky", "filter-bar", "catalog", "고정필터", "탐색"]
related_ids: ["sticky-header", "faceted-filtering", "instant-search-filtering"]
```

- **summary**: 수백 개 카드를 스크롤하는 도중에도 검색창, 도메인 탭, 글로벌 AS-IS/TO-BE 스위치가 상단에 깔끔하게 고정되어 즉시 전환할 수 있습니다.
- **why**: 카드를 50개쯤 내려보다가 다른 키워드를 검색하려고 맨 위까지 다시 스크롤하는 불편을 없앱니다.
- **as_is**: 검색창과 필터가 페이지 맨 위에만 고정되어 스크롤 중에는 필터를 바꿀 수 없음
- **to_be**: 컴팩트한 1~2줄 스티키 컨트롤 바로 어디서든 즉시 검색·탭 전환·전역 비교 토글 가능
- **prompt**: Keep the search input, key filter toggles, and global view switch in a compact sticky toolbar so users can pivot without scrolling back to top.

### Segmented Control for Mutual Exclusion — 상호 배타 뷰 전환용 세그먼트 컨트롤

```yaml
id: segmented-control-switching
domain: navigation
subdomain: "Controls"
term: "Segmented Control for Mutual Exclusion"
ko: "상호 배타 뷰 전환용 세그먼트 컨트롤"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Apple HIG"
tags: ["segmented-control", "toggle", "view-switch", "세그먼트", "전환"]
related_ids: ["active-nav-indicator", "hicks-law", "affordance"]
```

- **summary**: AS-IS / TO-BE, 일간 / 주간 / 월간처럼 2~4개의 상호 배타적 모드를 전환할 때 드롭다운 대신 한눈에 보이고 원클릭으로 전환되는 세그먼트 컨트롤을 씁니다.
- **why**: 드롭다운은 열기+선택 2클릭이 들고 다른 선택지가 숨어 있지만, 세그먼트 컨트롤은 1클릭이고 모든 옵션이 보입니다.
- **as_is**: '보기 모드' 드롭다운을 눌러야 AS-IS와 TO-BE를 바꿀 수 있어 비교 전환이 번거로움
- **to_be**: 슬라이딩 필 형태의 [AS-IS | TO-BE] 세그먼트 컨트롤로 원클릭 즉각 비교
- **prompt**: Use an inline segmented control instead of a dropdown for 2–4 mutually exclusive modes (e.g., AS-IS / TO-BE, List / Grid) for zero-friction one-click toggling.

### Copyable Section Anchor Link — 섹션 딥링크 복사 아이콘

```yaml
id: deep-link-anchor-copy
domain: navigation
subdomain: "Sharing"
term: "Copyable Section Anchor Link"
ko: "섹션 딥링크 복사 아이콘"
has_as_is_to_be: false
visual_archetype: arch-nav-structure
leverage: medium
source: "Documentation UX"
tags: ["anchor", "deep-link", "share", "앵커링크", "공유"]
related_ids: ["url-state-sync", "copy-to-clipboard", "contextual-action-placement"]
```

- **summary**: 용어 카드나 문서 섹션 제목에 링크 복사 버튼을 두어 특정 항목으로 바로 열리는 URL을 동료나 다른 AI 세션에 넘길 수 있게 합니다.
- **why**: '그 페이지 중간쯤에 있는 거' 대신 정확한 항목 URL을 1초 만에 공유할 수 있습니다.
- **as_is**: 특정 용어를 공유하려면 메인 주소만 보내고 검색어를 따로 알려줘야 함
- **to_be**: 각 항목의 고유 ID 기반 딥링크를 원클릭 복사해 열면 해당 항목이 바로 표시됨
- **prompt**: Support copyable deep-link URLs (#term-id or ?term=id) on glossary cards and doc sections so specific items can be shared directly.

### Value-First Default Ordering — 핵심 가치 우선 기본 정렬

```yaml
id: sort-default-smart
domain: navigation
subdomain: "Catalog UX"
term: "Value-First Default Ordering"
ko: "핵심 가치 우선 기본 정렬"
has_as_is_to_be: false
visual_archetype: arch-search-filter
leverage: medium
source: "Product Merchandising UX"
tags: ["sorting", "default", "curation", "기본정렬", "큐레이션"]
related_ids: ["above-the-fold", "default-effect", "faceted-filtering"]
```

- **summary**: 카탈로그나 용어집의 기본 정렬을 무의미한 알파벳순(A–Z) 대신 파급력이 가장 높은 핵심 항목(High Leverage / Flagship) 우선으로 배치합니다.
- **why**: 첫 화면에 들어왔을 때 가장 임팩트 있는 대표 사례를 먼저 만나야 서비스의 가치를 즉각 체감합니다.
- **as_is**: 알파벳순 기본 정렬 때문에 첫 화면이 덜 중요한 마이너 항목들로 채워짐
- **to_be**: 추천순(핵심 레버리지·비교 데모 우선)을 기본으로 두고 필요시 이름순·도메인순 전환 지원
- **prompt**: Default catalog sorting to highest-leverage/flagship items rather than alphabetical order so first-time visitors immediately see the strongest examples.

### Quick-Start Search Suggestion Chips — 원클릭 추천 검색어 칩

```yaml
id: empty-search-suggestions
domain: navigation
subdomain: "Search"
term: "Quick-Start Search Suggestion Chips"
ko: "원클릭 추천 검색어 칩"
has_as_is_to_be: false
visual_archetype: arch-search-filter
leverage: medium
source: "Search Discovery UX"
tags: ["suggestions", "chips", "onboarding", "추천검색어", "탐색"]
related_ids: ["recognition-over-recall", "instant-search-filtering", "zero-results-recovery"]
```

- **summary**: 빈 검색창만 덩그러니 두지 않고 'unslop', 'CLS', '스켈레톤', '모달', '피츠' 같은 인기 키워드 칩을 제시해 첫 탐색 장벽을 낮춥니다.
- **why**: 무엇을 검색해야 할지 모르는 첫 방문자에게 '회상(Recall)' 대신 '재인(Recognition)'의 진입점을 줍니다.
- **as_is**: 빈 검색 입력창만 있어 처음 온 사용자가 어떤 키워드가 들어 있는지 감을 못 잡음
- **to_be**: 검색창 아래 4~6개 대표 키워드 칩을 배치해 클릭 한 번으로 즉시 탐색 경험 시작
- **prompt**: Place 4–6 clickable quick-filter keyword chips near the search input so new users can explore via recognition instead of blank-box recall.

### Linear Stepper with Clickable Past Steps — 진행 단계 스테퍼 (이전 단계 이동)

```yaml
id: stepper-progress-nav
domain: navigation
subdomain: "Multi-Step Flows"
term: "Linear Stepper with Clickable Past Steps"
ko: "진행 단계 스테퍼 (이전 단계 이동)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Checkout & Onboarding UX"
tags: ["stepper", "wizard", "checkout", "단계표시", "마법사"]
related_ids: ["zeigarnik-effect", "multi-step-form", "breadcrumb-trail"]
```

- **summary**: 3~5단계 입력 흐름에서 전체 단계 수, 현재 위치, 완료된 단계를 스테퍼로 보여주고 이미 마친 단계는 클릭해 바로 수정할 수 있게 합니다.
- **why**: 끝이 언제 나올지 모르는 폼은 이탈률이 높고, 완료 단계를 클릭해 수정할 수 있으면 불안이 줄어듭니다.
- **as_is**: 현재 몇 번째 단계인지, 앞으로 몇 단계가 남았는지 알 수 없고 수정하려면 뒤로가기만 반복
- **to_be**: 1. 정보 ✓ → 2. 옵션(현재) → 3. 확인 스테퍼로 남은 분량을 명시하고 완료 단계 원클릭 수정 지원
- **prompt**: Use a linear progress stepper for 3–5 step flows showing total steps, current step, and clickable completed steps for easy revision.

### Single Primary Path per Destination — 중복 내비게이션 경로 정리

```yaml
id: navigation-redundancy-trim
domain: navigation
subdomain: "Clarity"
term: "Single Primary Path per Destination"
ko: "중복 내비게이션 경로 정리"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Information Architecture"
tags: ["ia", "cleanup", "dedup", "중복제거", "정보구조"]
related_ids: ["hicks-law", "critique-delete-more", "grouped-navigation-categories"]
```

- **summary**: 같은 기능으로 가는 링크가 상단 헤더, 사이드바, 본문 배너에 3중으로 중복 배치되어 혼란을 주는 구조를 정리해 단일 명확한 경로를 둡니다.
- **why**: 같은 목적지를 다른 이름으로 3군데에 두면 사용자는 서로 다른 기능인 줄 알고 인지 부하를 겪습니다.
- **as_is**: '설정', '환경설정', '계정 관리'가 헤더·사이드바·드롭다운에 제각각 중복 배치됨
- **to_be**: 단일 위치에 일관된 이름('설정')으로 통합해 학습 비용과 시각 소음을 줄임
- **prompt**: Eliminate redundant navigation links pointing to the same destination under different labels; maintain one predictable home per feature.

### Threshold-Triggered Back-to-Top — 스크롤 임계점 기반 맨 위로 버튼

```yaml
id: scroll-to-top-floating
domain: navigation
subdomain: "Long-Form"
term: "Threshold-Triggered Back-to-Top"
ko: "스크롤 임계점 기반 맨 위로 버튼"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "Long-Page UX"
tags: ["scroll", "back-to-top", "utility", "맨위로", "탐색"]
related_ids: ["sticky-filter-bar", "chunked-pagination-loadmore", "thumb-zone"]
```

- **summary**: 긴 카탈로그를 2뷰포트 이상 내려갔을 때만 우하단에 작고 단정한 '맨 위로(↑)' 버튼을 부드럽게 띄워 복귀 수고를 덜어줍니다.
- **why**: 상단에 있을 때는 화면을 가리지 않고, 깊이 내려갔을 때만 필요 시점에 정확히 나타납니다.
- **as_is**: 페이지 맨 위에서도 맨 위로 버튼이 떠 있거나, 100개 카드를 내린 뒤 손가락으로 계속 올려야 함
- **to_be**: scrollY > 600px일 때만 우하단에 반투명 원형 ↑ 버튼이 나타나 원클릭으로 부드럽게 최상단 이동
- **prompt**: Show a subtle floating Back-to-Top button only after scrolling past ~600px, tucked cleanly in the bottom-right corner without obstructing content.

## 05. 폼·입력·검증 (`forms`) — 30개

> 인라인 검증, 상단 고정 라벨, 마스킹, 스마트 기본값, 인라인 콤보박스

### Reward Early, Punish Late Validation — 인라인 검증 (보상은 빠르게, 오류는 늦게)

```yaml
id: inline-validation
domain: forms
subdomain: "Validation"
term: "Reward Early, Punish Late Validation"
ko: "인라인 검증 (보상은 빠르게, 오류는 늦게)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Luke Wroblewski / Form Design Patterns"
tags: ["validation", "inline", "onBlur", "인라인검증", "폼UX"]
related_ids: ["constructive-error-message", "error-summary-anchor", "disabled-state-clarity"]
```

- **summary**: 타이핑 도중 첫 글자부터 빨간 에러를 띄우지 않고 필드 이탈(onBlur) 시 오류를 알리며, 일단 오류가 뜬 뒤에는 올바르게 고치는 순간 즉시(onChange) 초록 확인으로 보상합니다.
- **why**: 이메일 첫 글자 'a'를 치자마자 '유효한 이메일이 아닙니다'라고 혼내면 사용자가 스트레스를 받습니다.
- **as_is**: 이메일을 치기 시작하자마자 빨간 오류 메시지가 깜빡여 사용자를 재촉하고 짜증 나게 함
- **to_be**: 입력 중에는 조용히 기다리고 onBlur에서 오류 안내, 수정 완료 즉시 초록 체크로 빠른 보상
- **prompt**: Implement 'Reward early, punish late' inline validation: validate errors on blur (not on the first keystroke), then clear errors immediately on change once valid.

### Persistent Top-Aligned Labels — 상단 고정 라벨 (Placeholder 대체 금지)

```yaml
id: top-aligned-labels
domain: forms
subdomain: "Labels"
term: "Persistent Top-Aligned Labels"
ko: "상단 고정 라벨 (Placeholder 대체 금지)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Nielsen Norman Group / Baymard"
tags: ["label", "placeholder", "form", "상단라벨", "입력폼"]
related_ids: ["placeholder-as-example", "proximity-grouping", "wcag-form-labels"]
```

- **summary**: 입력칸 내부 placeholder로 라벨을 대신하지 않고 항상 입력칸 바로 위에 고정 라벨을 두어, 입력 후에도 어떤 항목인지 잊지 않게 합니다.
- **why**: placeholder를 라벨로 쓰면 글자를 치는 순간 라벨이 사라져 입력값을 검토할 때 작업 기억을 소모합니다.
- **as_is**: 라벨 없이 입력창 안의 placeholder에만 '사업자등록번호'가 적혀 있어 입력 후 검토가 불가능함
- **to_be**: 입력창 바로 위에 고정 라벨을 배치하고 placeholder에는 '000-00-00000' 예시 형식만 제공
- **prompt**: Always place persistent top-aligned <label> elements above form inputs; never rely on disappearing placeholders as the sole label.

### Format Example in Placeholder — 입력 형식 예시용 플레이스홀더

```yaml
id: placeholder-as-example
domain: forms
subdomain: "Labels"
term: "Format Example in Placeholder"
ko: "입력 형식 예시용 플레이스홀더"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Form UX Best Practices"
tags: ["placeholder", "example", "format", "예시", "폼"]
related_ids: ["top-aligned-labels", "input-masking", "delete-extra-text"]
```

- **summary**: 라벨의 말을 그대로 반복('이메일을 입력하세요')하는 대신, 실제 기대 형식을 보여주는 짧은 예시('name@company.com')를 옅은 톤으로 넣습니다.
- **why**: 중복 텍스트를 없애고 사용자가 하이픈·국가번호·형식 여부를 묻지 않고 바로 맞게 입력하게 돕습니다.
- **as_is**: 라벨이 '이메일'인데 입력창 안에도 '이메일을 입력해 주세요'라고 같은 말을 반복함
- **to_be**: 라벨은 '이메일', placeholder는 'alex@company.com'으로 기대 포맷을 즉각 암시
- **prompt**: Use placeholders for concrete format examples (e.g., 'alex@company.com') rather than repeating the label text.

### Auto-Formatting & Input Masking — 자동 포맷팅·입력 마스킹

```yaml
id: input-masking
domain: forms
subdomain: "Input Assistance"
term: "Auto-Formatting & Input Masking"
ko: "자동 포맷팅·입력 마스킹"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Baymard Checkout UX"
tags: ["masking", "card-number", "phone", "자동포맷", "관용입력"]
related_ids: ["postels-law", "appropriate-input-types", "inline-validation"]
```

- **summary**: 전화번호·카드번호·금액을 입력할 때 사용자가 공백이나 하이픈을 어떻게 쳐도 자동으로 4자리씩 끊어주거나 콤마를 붙여 오타를 방지합니다.
- **why**: '하이픈(-) 없이 숫자만 입력하세요'라며 사용자를 혼내는 대신 시스템이 알아서 정규화하는 것이 정석입니다.
- **as_is**: '010-1234-5678'을 입력했더니 '하이픈 없이 입력하라'며 빨간 에러로 거절함
- **to_be**: 숫자만 쳐도 010-1234-5678로 자동 그룹핑되고 하이픈 붙여넣기도 유연하게 수용
- **prompt**: Auto-format structured inputs (phone, credit card, currency) as the user types and accept pasted values with spaces or hyphens gracefully.

### Smart Defaults & Pre-Filled Values — 스마트 기본값 (Smart Defaults)

```yaml
id: smart-defaults
domain: forms
subdomain: "Friction Reduction"
term: "Smart Defaults & Pre-Filled Values"
ko: "스마트 기본값 (Smart Defaults)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Luke Wroblewski"
tags: ["defaults", "friction", "pre-fill", "기본값", "전환"]
related_ids: ["default-effect", "progressive-disclosure", "hicks-law"]
```

- **summary**: 국가·시간대·통화·가장 흔한 옵션처럼 80% 이상 사용자가 고를 값을 미리 선택해 두어 불필요한 입력·선택 횟수를 최소화합니다.
- **why**: 폼의 입력 필드가 1개 줄거나 미리 채워질 때마다 완료율이 눈에 띄게 상승합니다.
- **as_is**: 한국 사용자가 매번 200개 국가 드롭다운을 열어 '대한민국'을 찾아야 함
- **to_be**: 로케일 기반으로 '대한민국 (+82)'과 'KRW'를 기본 선택해 두고 필요시에만 변경 가능하게 구성
- **prompt**: Pre-populate forms with smart defaults (locale country, timezone, most common plan) so 80% of users can confirm instead of typing from scratch.

### Single-Column Vertical Form Flow — 단일 열 수직 폼 흐름

```yaml
id: single-column-form
domain: forms
subdomain: "Layout"
term: "Single-Column Vertical Form Flow"
ko: "단일 열 수직 폼 흐름"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Baymard / CXL Eye-Tracking"
tags: ["single-column", "form", "eye-tracking", "단일열", "폼레이아웃"]
related_ids: ["z-pattern-f-pattern", "top-aligned-labels", "multi-step-form"]
```

- **summary**: 다단 2~3열 폼은 시선이 지그재그로 흔들리고 필드를 건너뛰기 쉬우므로, 밀접한 한 쌍(예: 유효기간+CVC)만 제외하고 단일 세로 열로 배치합니다.
- **why**: 위에서 아래로 일직선으로 내려오는 시선 동선은 완료 속도가 빠르고 누락 오류를 크게 줄입니다.
- **as_is**: 2열로 흩어진 8개 입력창 때문에 사용자가 오른쪽 열을 놓치거나 탭 순서가 엉킴
- **to_be**: 단일 열 수직 스택(max-w-md)으로 일직선 입력 흐름을 만들고 연관 쌍(MM/YY + CVC)만 같은 줄 배치
- **prompt**: Lay out forms in a single vertical column (max-w-md), grouping side-by-side only tightly coupled micro-fields like expiry date and CVC.

### Mark Optional Fields Instead of Required * — 필수(*) 대신 선택(Optional)만 표시

```yaml
id: mark-optional-not-required
domain: forms
subdomain: "Visual Noise"
term: "Mark Optional Fields Instead of Required *"
ko: "필수(*) 대신 선택(Optional)만 표시"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Nielsen Norman Group"
tags: ["optional", "required", "asterisk", "선택표시", "시각잡음"]
related_ids: ["delete-extra-text", "critique-delete-more", "top-aligned-labels"]
```

- **summary**: 대부분의 필드가 필수인 폼에서 모든 라벨마다 빨간 별표(*)를 도배하는 대신, 소수의 비필수 필드에만 '(선택)'을 부드럽게 표기합니다.
- **why**: 빨간 별표 10개가 화면을 위협적으로 채우는 대신, 건너뛰어도 되는 필드만 깔끔하게 눈에 띕니다.
- **as_is**: 8개 필드 중 7개에 빨간 별표(*)가 붙어 화면이 경고처럼 보이고 어수선함
- **to_be**: 필수 표시는 생략하고 유일한 비필수 항목 1개에만 옅은 '(선택)' 텍스트를 병기
- **prompt**: When most form fields are required, omit red asterisks and label only the few optional fields with a muted '(선택)' / '(Optional)' tag.

### Multi-Step Form Chunking — 다단계 폼 청킹 (Wizard)

```yaml
id: multi-step-form
domain: forms
subdomain: "Chunking"
term: "Multi-Step Form Chunking"
ko: "다단계 폼 청킹 (Wizard)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Conversion Rate Optimization"
tags: ["multi-step", "wizard", "conversion", "단계분할", "전환율"]
related_ids: ["stepper-progress-nav", "progressive-disclosure", "zeigarnik-effect"]
```

- **summary**: 15개 이상 입력항목이 필요한 가입·결제 폼을 한 페이지에 다 쏟아내지 않고, 3~4개씩 의미 단위로 쪼개어 심리적 진입 장벽을 낮춥니다.
- **why**: 긴 스크롤 폼을 보는 순간 포기하지만, 첫 단계에 2~3개 쉬운 질문만 있으면 시작 후 완료까지 이어집니다.
- **as_is**: 한 페이지에 18개 입력칸이 끝없이 펼쳐져 보자마자 압도되어 이탈
- **to_be**: 1단계 기본 정보(3개) → 2단계 상세 설정(3개) → 3단계 확인으로 쪼개어 완주율 상승
- **prompt**: Break long forms (>8 fields) into 3–4 logical steps with a clear progress stepper so each screen feels light and achievable.

### Show/Hide Password Toggle + Live Checklist — 비밀번호 보기 토글 + 실시간 규칙 체크리스트

```yaml
id: password-visibility-toggle
domain: forms
subdomain: "Security UX"
term: "Show/Hide Password Toggle + Live Checklist"
ko: "비밀번호 보기 토글 + 실시간 규칙 체크리스트"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Nielsen Norman Group"
tags: ["password", "show-hide", "checklist", "비밀번호", "오타방지"]
related_ids: ["inline-validation", "user-control-freedom", "appropriate-input-types"]
```

- **summary**: 비밀번호 확인(2번 입력) 대신 눈 아이콘(보기/숨기기) 토글을 제공하고, 8자 이상·숫자 포함 같은 규칙을 입력 전에 미리 실시간 체크리스트로 보여줍니다.
- **why**: 제출 버튼을 누른 뒤에야 '특수문자가 빠졌습니다'라고 알려주는 것은 최악의 마찰입니다.
- **as_is**: 규칙 안내 없이 비밀번호를 2번 입력하게 하고 제출 후 '대문자 1개 이상 필요' 에러 발생
- **to_be**: 단일 비밀번호 입력창 + 보기 토글 + 입력과 동시에 초록 체크로 바뀌는 3개 규칙 표시
- **prompt**: Include an accessible Show/Hide password toggle and a live inline requirement checklist instead of surprising users with rules after submission.

### Semantic Input Types & inputmode — 목적별 입력 타입·모바일 키패드 최적화

```yaml
id: appropriate-input-types
domain: forms
subdomain: "Mobile & HTML"
term: "Semantic Input Types & inputmode"
ko: "목적별 입력 타입·모바일 키패드 최적화"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: high
source: "Web Platform / Mobile Form UX"
tags: ["inputmode", "keyboard", "mobile", "키패드", "HTML5"]
related_ids: ["input-masking", "autocomplete-attributes", "otp-input-ux"]
```

- **summary**: 숫자·전화·이메일·인증번호 입력에 `type='email'`, `inputmode='numeric'`, `inputmode='decimal'`을 지정해 모바일에서 최적의 키패드가 바로 뜨게 합니다.
- **why**: 인증번호 6자리를 치는데 일반 문자 키보드가 뜨면 숫자 전환을 매번 눌러야 해 오타가 늘어납니다.
- **as_is**: OTP·금액 입력창이 기본 type='text'라 모바일에서 한글/영문 키보드가 뜸
- **to_be**: inputmode='numeric'·type='email' 지정으로 1초 만에 숫자 패드나 @ 키가 포함된 키보드 호출
- **prompt**: Always set semantic HTML input types and inputmode ('numeric', 'decimal', 'email', 'tel') so mobile devices open the optimal soft keyboard.

### Standardized Autofill & Autocomplete — 브라우저 자동완성 속성(autocomplete) 지원

```yaml
id: autocomplete-attributes
domain: forms
subdomain: "Autofill"
term: "Standardized Autofill & Autocomplete"
ko: "브라우저 자동완성 속성(autocomplete) 지원"
has_as_is_to_be: false
visual_archetype: arch-form-input
leverage: medium
source: "WHATWG HTML / WCAG 1.3.5"
tags: ["autocomplete", "autofill", "checkout", "자동완성", "결제"]
related_ids: ["appropriate-input-types", "otp-input-ux", "smart-defaults"]
```

- **summary**: 이름·이메일·주소·카드·원타임 코드에 표준 `autocomplete` 속성(`email`, `one-time-code`, `cc-number`)을 부여해 브라우저·OS 자동완성이 작동하게 합니다.
- **why**: 모바일에서 타이핑 40타를 1탭 자동완성으로 줄여주며 접근성 기준(WCAG 1.3.5)도 충족합니다.
- **as_is**: autocomplete 속성이 누락되거나 'off'로 막혀 있어 사용자가 주소·카드·인증코드를 매번 직접 타이핑
- **to_be**: 표준 autocomplete 토큰 지정으로 SMS 인증번호와 저장된 주소가 원탭으로 자동 입력됨
- **prompt**: Add standard HTML autocomplete attributes (name, email, street-address, one-time-code, cc-number) to enable effortless browser/OS autofill.

### Visible Radios/Pills over Dropdown (≤5 Options) — 5개 이하 선택지는 드롭다운 대신 노출형 라디오/필

```yaml
id: radio-vs-dropdown
domain: forms
subdomain: "Selection Controls"
term: "Visible Radios/Pills over Dropdown (≤5 Options)"
ko: "5개 이하 선택지는 드롭다운 대신 노출형 라디오/필"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Luke Wroblewski / Baymard"
tags: ["radio", "dropdown", "pills", "선택컨트롤", "클릭절감"]
related_ids: ["segmented-control-switching", "hicks-law", "accent-border-top-selection"]
```

- **summary**: 선택지가 2~5개뿐일 때 드롭다운 안에 숨기지 말고 라디오 카드나 세그먼트 필로 펼쳐 보여 1클릭으로 비교·선택하게 합니다.
- **why**: 드롭다운은 열기-읽기-선택 2~3단계가 필요하지만, 노출형 필은 한눈에 전체 옵션을 보고 1탭으로 끝납니다.
- **as_is**: '배송 방식(일반/빠른/당일)' 3개 옵션을 드롭다운에 숨겨 눌러보기 전까지 옵션을 모름
- **to_be**: 3개의 선택 카드로 가격·소요시간과 함께 펼쳐 보여 한눈에 비교하고 1클릭 선택
- **prompt**: Use visible radio cards or segmented pills instead of a <select> dropdown whenever there are 5 or fewer options.

### Searchable Inline Combobox + Chips — 검색형 인라인 콤보박스 + 선택 칩

```yaml
id: inline-combobox-search
domain: forms
subdomain: "Selection Controls"
term: "Searchable Inline Combobox + Chips"
ko: "검색형 인라인 콤보박스 + 선택 칩"
has_as_is_to_be: true
visual_archetype: bespoke-nested-modals
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #3"
tags: ["combobox", "chips", "multi-select", "콤보박스", "다중선택"]
related_ids: ["nested-modals", "instant-search-filtering", "active-filter-chips"]
```

- **summary**: 참석자·태그·카테고리 다중 선택을 새 모달로 띄우지 않고, 현재 폼 안의 검색 가능한 인라인 콤보박스로 즉시 고르고 선택 항목은 삭제 가능한 칩으로 표시합니다.
- **why**: 컨텍스트 전환 없이 타이핑과 엔터만으로 여러 항목을 고속 추가·제거할 수 있습니다.
- **as_is**: 게스트 추가를 누르면 새 모달이 열리고, 그룹 생성을 누르면 또 모달이 쌓임
- **to_be**: 현재 모달 내부의 인라인 검색 콤보박스에서 즉시 검색·선택하고 상단에 칩(×)으로 누적
- **prompt**: Use a searchable inline combobox with removable selected chips for multi-select fields instead of spawning secondary picker modals.

### Toggle Switch (Instant) vs Checkbox (Submit) — 토글(즉시 반영) vs 체크박스(저장 후 반영) 구분

```yaml
id: toggle-vs-checkbox
domain: forms
subdomain: "Selection Controls"
term: "Toggle Switch (Instant) vs Checkbox (Submit)"
ko: "토글(즉시 반영) vs 체크박스(저장 후 반영) 구분"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Nielsen Norman Group"
tags: ["toggle", "switch", "checkbox", "토글", "체크박스"]
related_ids: ["optimistic-ui", "signifier", "jakobs-law"]
```

- **summary**: 토글 스위치는 전등 스위치처럼 누르는 즉시 시스템에 적용되는 설정에, 체크박스는 '저장' 버튼을 눌러야 확정되는 폼 항목이나 다중 선택에 사용합니다.
- **why**: 토글을 켰는데 아래 '저장' 버튼을 따로 눌러야 반영되면 사용자는 설정이 저장됐다고 착각하고 나갑니다.
- **as_is**: 설정을 토글 스위치로 만들어 놓고 하단 '변경사항 저장'을 안 누르면 원래대로 초기화됨
- **to_be**: 즉시 반영 설정(다크모드·알림)은 토글 스위치, 제출 필요한 동의·목록 선택은 체크박스로 엄격 구분
- **prompt**: Use toggle switches exclusively for settings that take effect immediately, and checkboxes for selections that require a Submit/Save confirmation.

### Minus/Plus Numeric Stepper — 증감 스테퍼 입력 (- / +)

```yaml
id: stepper-numeric-input
domain: forms
subdomain: "Numeric Input"
term: "Minus/Plus Numeric Stepper"
ko: "증감 스테퍼 입력 (- / +)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "E-commerce & Booking UX"
tags: ["stepper", "quantity", "counter", "수량조절", "터치"]
related_ids: ["fitts-law", "touch-target-44px", "appropriate-input-types"]
```

- **summary**: 인원수·수량처럼 1~10 사이의 작은 정수 조절에는 키보드 입력창이나 드롭다운 대신 큼직한 `-` / `+` 스테퍼 버튼을 제공합니다.
- **why**: 모바일에서 소프트 키보드를 띄우지 않고도 1탭으로 수량을 정확히 조절할 수 있습니다.
- **as_is**: 수량을 1에서 2로 바꾸려고 입력창을 눌러 키보드를 띄우고 백스페이스 후 2를 입력함
- **to_be**: 44px 터치 영역의 [ -  2  + ] 스테퍼로 키보드 없이 1탭 증감 (최소값 시 - 자동 비활성)
- **prompt**: Use a tactile [- value +] numeric stepper for small integer adjustments (guests, quantity) so users can change values in one tap without opening a keyboard.

### Paste-Friendly Auto-Advance OTP Input — 붙여넣기·자동이동 지원 OTP 입력

```yaml
id: otp-input-ux
domain: forms
subdomain: "Authentication"
term: "Paste-Friendly Auto-Advance OTP Input"
ko: "붙여넣기·자동이동 지원 OTP 입력"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Auth UX Best Practices"
tags: ["otp", "2fa", "paste", "인증번호", "자동이동"]
related_ids: ["autocomplete-attributes", "appropriate-input-types", "postels-law"]
```

- **summary**: 6자리 인증번호 입력 시 1칸 입력마다 자동 포커스 이동, 백스페이스 시 이전 칸 복귀, 6자리 통째로 붙여넣기(Paste) 및 마지막 자리 입력 시 자동 제출을 지원합니다.
- **why**: 6칸 분리 OTP에서 복사-붙여넣기가 첫 칸에만 들어가면 사용자는 엄청난 분노를 느낍니다.
- **as_is**: 6자리 코드를 복사해 붙여넣기했는데 첫 칸에 '4' 한 글자만 들어가고 나머지가 잘림
- **to_be**: onPaste로 6칸 자동 분배, 입력 시 자동 다음 칸 이동, 6자리 완성 시 즉시 검증 실행
- **prompt**: Build 6-digit OTP inputs with full paste-splitting, auto-advance on digit entry, Backspace jump-back, autocomplete='one-time-code', and auto-submit.

### Proportional Field Width Signifier — 기대 길이 비례 입력창 너비

```yaml
id: field-width-affordance
domain: forms
subdomain: "Signifiers"
term: "Proportional Field Width Signifier"
ko: "기대 길이 비례 입력창 너비"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Baymard / Luke Wroblewski"
tags: ["width", "affordance", "form", "입력창너비", "시그니파이어"]
related_ids: ["signifier", "single-column-form", "placeholder-as-example"]
```

- **summary**: 우편번호(5자리), CVC(3자리), 연도(4자리) 같은 짧은 값의 입력창은 전체 폭으로 늘리지 않고 기대 글자 수에 비례하는 폭으로 만들어 직관적 단서를 줍니다.
- **why**: 3자리 CVC 칸이 가로 500px이면 사용자가 '카드번호 전체를 치는 건가?' 하고 순간 망설입니다.
- **as_is**: CVC(3자리)와 우편번호 입력칸이 이메일 칸과 똑같이 가로 100%로 길게 늘어져 있음
- **to_be**: CVC는 w-24, 유효기간은 w-28, 이메일은 w-full처럼 기대 길이에 비례해 폭을 설계
- **prompt**: Size short structured inputs (ZIP, CVC, expiry, year) proportionally to their expected character count so field width acts as a visual signifier.

### Top Error Summary + Auto-Focus First Error — 오류 요약 배너 + 첫 오류 자동 스크롤·포커스

```yaml
id: error-summary-anchor
domain: forms
subdomain: "Error Handling"
term: "Top Error Summary + Auto-Focus First Error"
ko: "오류 요약 배너 + 첫 오류 자동 스크롤·포커스"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "GOV.UK Design System / W3C"
tags: ["error-summary", "focus", "form", "오류요약", "자동포커스"]
related_ids: ["inline-validation", "constructive-error-message", "aria-live-region"]
```

- **summary**: 긴 폼 제출 시 오류가 있으면 화면 위쪽에서 보이지 않는 오류를 방치하지 않고, 첫 번째 오류 필드로 부드럽게 스크롤·포커스하고 필요시 상단 요약 링크를 띄웁니다.
- **why**: 제출 버튼을 눌렀는데 화면 맨 위에 빨간 글씨가 숨어 있어 아무 일도 안 일어난 것처럼 보이는 버그를 막습니다.
- **as_is**: 긴 폼 하단에서 제출 클릭 시 상단 필드에 에러가 났지만 스크롤이 안 움직여 무반응처럼 보임
- **to_be**: 제출 실패 시 첫 오류 필드로 자동 스크롤 + 포커스 이동 + role='alert' 오류 요약 제공
- **prompt**: On failed form submission, automatically scroll to and focus the first invalid field, and announce an accessible error summary when multiple fields fail.

### Unsaved Changes Protection (Dirty Guard) — 미저장 변경사항 이탈 방지

```yaml
id: unsaved-changes-guard
domain: forms
subdomain: "Data Safety"
term: "Unsaved Changes Protection (Dirty Guard)"
ko: "미저장 변경사항 이탈 방지"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Enterprise Form UX"
tags: ["autosave", "dirty-state", "data-loss", "이탈방지", "임시저장"]
related_ids: ["sticky-footer-actions", "autosave-indicator", "user-control-freedom"]
```

- **summary**: 폼을 수정한 상태에서 실수로 탭을 닫거나 모달 배경을 눌렀을 때 작성 내용이 증발하지 않도록 '저장하지 않은 변경사항' 경고나 자동 임시저장을 둡니다.
- **why**: 10분 공들여 쓴 글이 모달 바깥 오클릭 한 번으로 날아가는 것은 가장 치명적인 신뢰 손실입니다.
- **as_is**: 긴 폼을 작성하다 모달 바깥을 실수로 클릭하자 확인 없이 닫혀 입력 내용이 전부 증발함
- **to_be**: dirty 상태 감지 시 배경 클릭 즉시 닫힘 방지 + '변경사항을 버리시겠습니까?' 확인 또는 자동 초안 저장
- **prompt**: Guard dirty forms against accidental data loss: disable silent backdrop-dismiss when modified and prompt before discarding unsaved edits (or autosave drafts).

### Reassuring Autosave Status Indicator — 안심 자동저장 상태 표시

```yaml
id: autosave-indicator
domain: forms
subdomain: "Data Safety"
term: "Reassuring Autosave Status Indicator"
ko: "안심 자동저장 상태 표시"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Google Docs / Notion UX"
tags: ["autosave", "status", "notion", "자동저장", "신뢰"]
related_ids: ["unsaved-changes-guard", "visibility-of-system-status", "optimistic-ui"]
```

- **summary**: 편집기나 설정에서 자동저장이 작동할 때 상단에 조용히 '저장 중… → 방금 저장됨 ✓' 상태를 보여주어 사용자가 저장 버튼을 찾지 않고 안심하게 합니다.
- **why**: 자동저장인데 표시가 없으면 사용자는 불안해서 Ctrl+S를 계속 누르거나 데이터가 날아갈까 걱정합니다.
- **as_is**: 자동저장 기능이 있지만 화면에 아무 표시가 없어 저장이 됐는지 안 됐는지 불안함
- **to_be**: 헤더 우측에 저대비 텍스트로 '저장 중…' → '✓ 14:22 저장됨' 상태를 조용히 갱신
- **prompt**: Surface a quiet, non-intrusive autosave status indicator ('Saving…' -> 'Saved just now ✓') in the editor header to reassure users without modals.

### Click-to-Edit Inline Field — 인라인 클릭 즉시 편집

```yaml
id: inline-edit-click
domain: forms
subdomain: "Direct Manipulation"
term: "Click-to-Edit Inline Field"
ko: "인라인 클릭 즉시 편집"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Notion / Linear UX"
tags: ["inline-edit", "direct-manipulation", "notion", "인라인편집", "효율"]
related_ids: ["nested-modals", "autosave-indicator", "hover-surface-shift"]
```

- **summary**: 제목이나 태그 하나를 고치기 위해 별도 '수정 페이지'나 모달로 이동하지 않고, 텍스트를 클릭하면 그 자리에서 바로 입력창으로 바뀌고 Enter/Blur로 저장합니다.
- **why**: 단순 오타 수정에 필요한 클릭 수와 페이지 전환 비용을 5단계에서 1단계로 압축합니다.
- **as_is**: 프로젝트 이름 한 글자를 고치려고 설정 > 일반 > 수정 버튼 > 저장의 4단계를 거쳐야 함
- **to_be**: 제목에 마우스를 올리면 미세 편집 배경이 나타나고 클릭 즉시 인라인 수정 후 Enter로 저장
- **prompt**: Allow quick single-field edits inline (click text -> input with Enter to save / Escape to cancel) instead of routing to a separate edit page.

### Threshold-Based Character Counter — 임계점 기반 글자 수 카운터

```yaml
id: character-counter-threshold
domain: forms
subdomain: "Constraints"
term: "Threshold-Based Character Counter"
ko: "임계점 기반 글자 수 카운터"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "X / Twitter & Form UX"
tags: ["counter", "maxlength", "constraint", "글자수", "피드백"]
related_ids: ["inline-validation", "delete-extra-text", "tabular-numerals"]
```

- **summary**: 글자 수 제한이 있는 입력창에서 한도를 넘기면 무조건 입력을 막아 자르는 대신, 남은 글자 수를 초과 표시(-12)로 허용해 사용자가 문장을 다듬을 여유를 줍니다.
- **why**: 붙여넣기한 문장이 끝에서 무자비하게 잘려나가면 사용자가 무엇을 지우고 편집할지 막막해집니다.
- **as_is**: maxlength로 입력이 딱 끊겨 붙여넣은 문장 끝부분이 소리 없이 잘려나감
- **to_be**: 한도의 75% 도달 시 카운터 노출, 초과 시 입력은 허용하되 빨간 '-14' 표시와 제출 가드로 편집 지원
- **prompt**: Avoid hard-truncating maxlength pastes: show a soft character counter as users approach the limit, and highlight overflow (-N) so they can edit smoothly.

### Quick Date Presets + Calendar — 자주 쓰는 기간 프리셋 + 달력

```yaml
id: date-range-presets
domain: forms
subdomain: "Date Pickers"
term: "Quick Date Presets + Calendar"
ko: "자주 쓰는 기간 프리셋 + 달력"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Analytics & SaaS UX"
tags: ["date-picker", "presets", "analytics", "기간선택", "프리셋"]
related_ids: ["smart-defaults", "hicks-law", "popover-over-modal"]
```

- **summary**: 날짜 범위 선택 시 매번 달력에서 시작일·종료일을 두 번 클릭하게 하지 않고 좌측에 '오늘 / 최근 7일 / 최근 30일 / 이번 달' 원클릭 프리셋을 제공합니다.
- **why**: 대시보드 기간 조회의 90%는 반복되는 표준 구간이므로 프리셋이 클릭 수를 1/4로 줄입니다.
- **as_is**: 최근 7일을 보려고 매번 달력을 열고 오늘에서 7일 전을 손으로 세어 두 번 클릭함
- **to_be**: 달력 팝오버 좌측에 '최근 7일 · 30일 · 90일 · 이번 분기' 원클릭 프리셋 레일 배치
- **prompt**: Pair date-range calendars with a quick-preset rail ('Last 7 days', 'Last 30 days', 'This month') for one-click selection of common intervals.

### Drag-Drop + Click + Clipboard Paste Upload — 드래그·클릭·붙여넣기 통합 파일 업로드

```yaml
id: file-dropzone-paste
domain: forms
subdomain: "Uploads"
term: "Drag-Drop + Click + Clipboard Paste Upload"
ko: "드래그·클릭·붙여넣기 통합 파일 업로드"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Modern Web App UX"
tags: ["upload", "dropzone", "paste", "파일업로드", "편의성"]
related_ids: ["visibility-of-system-status", "constructive-error-message", "affordance"]
```

- **summary**: 파일 업로드 영역에 드래그 앤 드롭, 클릭 탐색, Ctrl+V 스크린샷 붙여넣기를 모두 지원하고 허용 형식·최대 용량·업로드 진행률을 명확히 표시합니다.
- **why**: 스크린샷을 찍고 파일로 저장한 뒤 찾아 올리는 5단계를 Ctrl+V 한 번으로 끝낼 수 있습니다.
- **as_is**: 작은 '파일 선택' 버튼만 있고 허용 용량 안내가 없어 올린 뒤에야 '10MB 초과' 에러 발생
- **to_be**: 점선 드롭존(드래그 시 하이라이트) + Ctrl+V 붙여넣기 + 허용 확장자/최대 용량 사전 안내 + 진행 바
- **prompt**: Build file uploaders as generous dropzones supporting drag-and-drop, click, and Ctrl+V paste, with upfront file type/size limits and live upload progress.

### Inline Clear (×) Action on Filled Inputs — 입력값 원클릭 지우기(×) 버튼

```yaml
id: clearable-input-button
domain: forms
subdomain: "Micro-Controls"
term: "Inline Clear (×) Action on Filled Inputs"
ko: "입력값 원클릭 지우기(×) 버튼"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: medium
source: "Apple HIG / Search UX"
tags: ["clear-button", "search", "mobile", "지우기버튼", "입력"]
related_ids: ["instant-search-filtering", "touch-target-44px", "user-control-freedom"]
```

- **summary**: 검색창이나 필터 입력칸에 텍스트가 1글자 이상 들어있을 때만 우측 끝에 원클릭 지우기(×) 버튼을 띄워 백스페이스 연타를 없앱니다.
- **why**: 특히 모바일에서 긴 검색어를 지우려고 백스페이스를 꾹 누르는 불편을 1탭으로 해결합니다.
- **as_is**: 검색어를 바꾸려면 15글자를 백스페이스로 하나씩 지우거나 전체 선택 후 삭제해야 함
- **to_be**: 값이 있을 때만 우측에 × 버튼이 나타나 1탭으로 즉시 비우고 입력창 포커스를 유지
- **prompt**: Show an inline clear (×) button inside search and filter inputs whenever non-empty, returning focus to the input after clearing.

### Unmistakable Primary vs Secondary CTA — 프라이머리 vs 세컨더리 버튼 위계 분리

```yaml
id: primary-secondary-button-order
domain: forms
subdomain: "Buttons"
term: "Unmistakable Primary vs Secondary CTA"
ko: "프라이머리 vs 세컨더리 버튼 위계 분리"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: high
source: "Refactoring UI"
tags: ["cta", "buttons", "hierarchy", "버튼위계", "전환"]
related_ids: ["destructive-color-restraint", "60-30-10-color-rule", "visual-anchor"]
```

- **summary**: 한 영역에 솔리드 프라이머리 버튼은 최대 1개만 두고, 취소·보조 액션은 아웃라인(Secondary)이나 고스트(Tertiary) 스타일로 무게를 확실히 낮춥니다.
- **why**: '취소'와 '저장'이 똑같은 채움 버튼이면 오클릭 확률이 치솟고 결정 시간이 길어집니다.
- **as_is**: '취소', '임시저장', '제출' 3개 버튼이 모두 똑같은 크기의 진한 솔리드 버튼으로 나열됨
- **to_be**: 제출(솔리드 인디고), 임시저장(아웃라인), 취소(고스트 텍스트) 3단 무게로 즉각 구분
- **prompt**: Enforce strict button hierarchy: at most one solid primary CTA per group, with secondary actions as subtle outlines and cancel/tertiary actions as ghost links.

### Submit Loading Lock (Anti Double-Submit) — 중복 제출 방지 로딩 잠금

```yaml
id: prevent-double-submit
domain: forms
subdomain: "Resilience"
term: "Submit Loading Lock (Anti Double-Submit)"
ko: "중복 제출 방지 로딩 잠금"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: high
source: "Payment & Form Resilience"
tags: ["idempotency", "loading-button", "payment", "중복제출방지", "안정성"]
related_ids: ["visibility-of-system-status", "optimistic-ui", "cls-layout-shift"]
```

- **summary**: 결제·저장 버튼 클릭 즉시 버튼을 비활성화하고 버튼 너비가 흔들리지 않게 유지하면서 인라인 스피너 + 진행 문구('결제 처리 중…')를 표시합니다.
- **why**: 응답이 1초만 늦어도 사용자는 버튼을 2~3번 연타해 중복 결제나 중복 생성을 일으킵니다.
- **as_is**: 결제 버튼 클릭 후 아무 변화가 없어 사용자가 2번 더 눌러 중복 요청 발생
- **to_be**: 클릭 즉시 동일 너비 유지 상태로 스피너 + '처리 중…' 잠금, 완료/실패 시 명확한 피드백 복귀
- **prompt**: Lock submit buttons immediately on click with a width-preserving inline spinner and progress label ('Saving…') to prevent accidental double-submissions.

### Never Wipe User Input on Error — 오류 발생 시 사용자 입력값 보존

```yaml
id: preserve-form-on-error
domain: forms
subdomain: "Forgiveness"
term: "Never Wipe User Input on Error"
ko: "오류 발생 시 사용자 입력값 보존"
has_as_is_to_be: false
visual_archetype: arch-form-input
leverage: high
source: "Nielsen Usability Heuristics"
tags: ["forgiveness", "error", "state", "입력보존", "관용성"]
related_ids: ["error-summary-anchor", "inline-validation", "unsaved-changes-guard"]
```

- **summary**: 서버 검증이나 네트워크 오류로 제출이 실패했을 때 비밀번호 등 민감 필드를 제외한 모든 사용자 입력값을 그대로 유지해 재입력 고통을 막습니다.
- **why**: 필드 하나 틀렸다고 10개 입력칸을 전부 초기화하면 사용자는 즉시 사이트를 닫습니다.
- **as_is**: 휴대폰 번호 오타로 제출 실패하자 페이지가 새로고침되며 12개 입력값이 전부 비워짐
- **to_be**: 모든 입력값을 보존한 채 문제가 된 1개 필드만 붉게 강조하고 커서를 바로 이동
- **prompt**: Preserve all entered form values when submission or validation fails, highlighting only the specific field(s) that need correction.

### Contextual Conditional Field Reveal — 조건부 필드 동적 노출

```yaml
id: conditional-fields-reveal
domain: forms
subdomain: "Dynamic Forms"
term: "Contextual Conditional Field Reveal"
ko: "조건부 필드 동적 노출"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Form Design Patterns"
tags: ["conditional", "dynamic-form", "progressive", "조건부필드", "폼"]
related_ids: ["progressive-disclosure", "single-column-form", "cognitive-load-reduction"]
```

- **summary**: '법인 회원'이나 '다른 주소로 배송'을 선택했을 때만 사업자번호·배송지 입력칸이 부드럽게 펼쳐지도록 해 불필요한 필드를 숨깁니다.
- **why**: 해당하지도 않는 필드를 비활성 상태로 5개씩 깔아두면 폼이 실제보다 훨씬 길고 복잡해 보입니다.
- **as_is**: 개인 회원인데도 사업자등록번호·법인명 입력칸이 항상 노출되어 폼이 길고 혼란스러움
- **to_be**: '법인' 선택 시에만 관련 필드 2개가 부드럽게 슬라이드 다운되어 노출됨
- **prompt**: Reveal conditional form fields dynamically only when the triggering option is selected, keeping the default form lean and uncluttered.

### Dual Slider + Direct Numeric Input — 슬라이더 + 직접 숫자 입력 병행

```yaml
id: range-slider-with-inputs
domain: forms
subdomain: "Numeric Input"
term: "Dual Slider + Direct Numeric Input"
ko: "슬라이더 + 직접 숫자 입력 병행"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Nielsen Norman Group"
tags: ["slider", "range", "precision", "슬라이더", "정밀입력"]
related_ids: ["fitts-law", "stepper-numeric-input", "user-control-freedom"]
```

- **summary**: 가격 범위나 비율 조절에서 슬라이더만 두면 정확한 숫자(예: 150,000원)를 맞추기 어렵으므로, 옆에 직접 타이핑할 수 있는 숫자 입력칸을 함께 동기화합니다.
- **why**: 대략적 탐색은 슬라이더가 빠르고, 정확한 목표값 입력은 타이핑이 빠르므로 둘을 결합하면 최상입니다.
- **as_is**: 슬라이더만 있어서 150,000원을 맞추려다 148,500원과 152,000원 사이에서 손가락이 미끄러짐
- **to_be**: 슬라이더와 최소/최대 숫자 입력칸을 양방향 바인딩해 탐색과 정밀 입력 모두 완벽 지원
- **prompt**: Always pair range sliders with synchronized numeric input fields when users may need to enter an exact value.

## 06. 모달·오버레이·피드백 (`overlays`) — 30개

> 중첩 모달 금지, Undo 토스트, 팝오버, 사이드 드로어, 빈 상태, 장애 격리

### Never Nest Modals — 중첩 모달 금지 (Never Nest Modals)

```yaml
id: nested-modals
domain: overlays
subdomain: "Anti-Pattern"
term: "Never Nest Modals"
ko: "중첩 모달 금지 (Never Nest Modals)"
has_as_is_to_be: true
visual_archetype: bespoke-nested-modals
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #3"
tags: ["unslop", "modal", "anti-pattern", "중첩모달", "오버레이"]
related_ids: ["inline-combobox-search", "drawer-vs-modal", "clear-exit-escapes"]
```

- **summary**: 'New event' 모달 위에 'Add guests' → 'Create group' → 'Discard?'처럼 모달 위에 모달을 겹쳐 쌓는 안티 패턴을 금지하고 인라인 콤보박스·단계 전환으로 해결합니다.
- **why**: 모달이 2겹 이상 쌓이면 ESC·배경 클릭 동작이 예측 불가능해지고 사용자가 현재 작업 맥락을 완전히 잃습니다.
- **as_is**: New event 모달 위에 Add guests, Create group, Discard 모달이 4겹으로 겹쳐 쌓여 탈출이 혼란스러움
- **to_be**: 단일 모달 안에서 인라인 콤보박스와 선택 칩으로 참석자를 바로 추가해 모달 중첩을 0으로 유지
- **prompt**: Never stack modals on top of modals (no modal-in-modal); resolve sub-tasks inline with a combobox/chips or step transitions inside a single modal.

### Undo Toast over Confirmation Modal — 확인 모달 대신 실행 취소(Undo) 토스트

```yaml
id: undo-toast
domain: overlays
subdomain: "Feedback"
term: "Undo Toast over Confirmation Modal"
ko: "확인 모달 대신 실행 취소(Undo) 토스트"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Gmail / Aza Raskin"
tags: ["undo", "toast", "forgiveness", "실행취소", "토스트"]
related_ids: ["destructive-confirmation", "optimistic-ui", "user-control-freedom"]
```

- **summary**: 보관·목록 삭제처럼 되돌릴 수 있는 액션마다 '정말 삭제하시겠습니까?' 모달로 흐름을 끊지 않고, 즉시 실행한 뒤 5~8초간 '실행 취소(Undo)' 토스트를 띄웁니다.
- **why**: 사용자는 습관적으로 확인 모달의 '예'를 기계적으로 눌러버리지만, Undo 토스트는 작업 속도와 실수 복구를 둘 다 잡습니다.
- **as_is**: 항목 하나를 보관할 때마다 중앙 확인 모달이 떠서 10개 정리하는 데 20번 클릭해야 함
- **to_be**: 클릭 즉시 항목을 목록에서 제거하고 하단에 '항목 삭제됨 · [실행 취소]' 토스트를 6초간 제공
- **prompt**: For reversible deletions/archives, execute immediately and show a 5–8s Undo toast instead of interrupting flow with a confirmation modal.

### Friction-Matched Destructive Confirmation — 위험도 비례 파괴적 액션 확인

```yaml
id: destructive-confirmation
domain: overlays
subdomain: "Safety"
term: "Friction-Matched Destructive Confirmation"
ko: "위험도 비례 파괴적 액션 확인"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "GitHub / Safety UX"
tags: ["destructive", "confirmation", "friction", "영구삭제", "안전장치"]
related_ids: ["undo-toast", "destructive-color-restraint", "action-oriented-cta"]
```

- **summary**: 되돌릴 수 없는 영구 삭제(계정·저장소·결제 취소)에는 구체적 결과 설명과 동사형 위험 버튼('저장소 영구 삭제')을 두고, 초고위험 작업에는 이름 재입력 확인을 요구합니다.
- **why**: '확인 / 취소' 같은 모호한 버튼은 습관적 오클릭을 유발하지만, 위험도에 비례한 마찰은 치명적 사고를 막습니다.
- **as_is**: 영구 삭제 모달에 '정말 삭제할까요? [취소] [확인]'만 있어 무엇이 지워지는지 불분명함
- **to_be**: 삭제 대상과 복구 불가 범위를 1줄 명시하고 '[취소] [프로젝트 영구 삭제]' 구체적 위험 버튼 배치
- **prompt**: Reserve confirmation dialogs for irreversible destructive actions: state exact consequences clearly and label the confirm button with the specific destructive verb (e.g., 'Delete repository').

### Contextual Popover over Full Modal — 경량 작업엔 모달 대신 맥락 팝오버

```yaml
id: popover-over-modal
domain: overlays
subdomain: "Overlays"
term: "Contextual Popover over Full Modal"
ko: "경량 작업엔 모달 대신 맥락 팝오버"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Apple HIG / Radix UI"
tags: ["popover", "overlay", "lightweight", "팝오버", "컨텍스트"]
related_ids: ["nested-modals", "contextual-action-placement", "surface-elevation-layers"]
```

- **summary**: 필터 선택, 태그 추가, 날짜 선택, 짧은 공유 옵션처럼 가벼운 작업은 화면 전체를 막는 중앙 모달 대신 트리거 버튼 바로 옆에 뜨는 팝오버(Popover)로 처리합니다.
- **why**: 화면 전체를 어둡게 덮지 않으므로 뒤의 데이터를 눈으로 보면서 옵션을 선택할 수 있습니다.
- **as_is**: 정렬 기준 3개 중 하나를 바꾸는데 화면 전체를 가리는 거대한 중앙 모달이 열림
- **to_be**: 버튼 바로 아래에 앵커링된 경량 팝오버로 배경 데이터를 보면서 즉시 선택하고 바깥 클릭으로 닫힘
- **prompt**: Use anchored lightweight Popovers instead of full-screen blocking modals for quick pickers, filters, and contextual menus.

### Side Drawer (Sheet) for Rich Detail — 긴 상세·편집용 사이드 드로어(Sheet)

```yaml
id: drawer-vs-modal
domain: overlays
subdomain: "Overlays"
term: "Side Drawer (Sheet) for Rich Detail"
ko: "긴 상세·편집용 사이드 드로어(Sheet)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Linear / Stripe Dashboard UX"
tags: ["drawer", "sheet", "slide-over", "드로어", "상세패널"]
related_ids: ["popover-over-modal", "nested-modals", "bottom-sheet-mobile"]
```

- **summary**: 정보량이 많거나 스크롤이 긴 상세 보기·설정은 좁은 중앙 모달에 구겨 넣지 않고, 우측에서 부드럽게 열리는 사이드 드로어(모바일은 바텀 시트)에 담습니다.
- **why**: 세로 높이를 100vh 전체 활용할 수 있고 좌측 목록의 맥락도 일부 유지됩니다.
- **as_is**: 긴 상세 설명과 설정이 작은 중앙 모달 안에서 좁게 스크롤되어 답답함
- **to_be**: 우측 480px 슬라이드오버 드로어(모바일은 바텀 시트)로 쾌적한 세로 공간 확보
- **prompt**: Use a right-side Drawer/Sheet (and bottom sheet on mobile) for rich item details or multi-field editors rather than cramming tall content into a centered dialog.

### Non-Blocking Stacked Toast System — 비차단형 스택 토스트 알림

```yaml
id: non-blocking-toast
domain: overlays
subdomain: "Notifications"
term: "Non-Blocking Stacked Toast System"
ko: "비차단형 스택 토스트 알림"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Sonner / Modern Web UX"
tags: ["toast", "snackbar", "non-blocking", "토스트", "알림"]
related_ids: ["undo-toast", "inline-banner-vs-toast", "aria-live-region"]
```

- **summary**: '복사됨', '저장됨' 같은 경량 피드백을 alert()이나 모달로 작업 흐름을 끊지 않고, 하단(또는 우하단)에 2.5~4초간 떠 있다 사라지는 토스트로 제공합니다.
- **why**: 사용자가 '확인' 버튼을 따로 누르지 않아도 성공 여부를 즉각 인지하고 다음 작업을 이어갑니다.
- **as_is**: 프롬프트 복사 버튼을 누를 때마다 브라우저 기본 alert('복사되었습니다') 팝업이 떠서 확인을 눌러야 함
- **to_be**: 하단 중앙에 깔끔한 다크 필 토스트('프롬프트가 복사되었습니다 ✓')가 2.5초 후 부드럽게 사라짐
- **prompt**: Use non-blocking auto-dismissing toasts (2.5–4s, pause on hover) for lightweight confirmations like Copy or Save; never use window.alert().

### Persistent Inline Banner for Critical Errors — 중요 오류·안내는 사라지는 토스트 대신 인라인 배너

```yaml
id: inline-banner-vs-toast
domain: overlays
subdomain: "Notifications"
term: "Persistent Inline Banner for Critical Errors"
ko: "중요 오류·안내는 사라지는 토스트 대신 인라인 배너"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Design Systems (Polaris / Carbon)"
tags: ["banner", "alert", "error", "인라인배너", "오류안내"]
related_ids: ["non-blocking-toast", "constructive-error-message", "error-summary-anchor"]
```

- **summary**: 결제 실패, API 키 만료, 폼 검증 오류처럼 사용자가 읽고 조치를 취해야 하는 메시지는 3초 만에 사라지는 토스트에 넣지 않고 해당 영역 상단에 지속되는 인라인 배너로 띄웁니다.
- **why**: 긴 오류 메시지가 읽기도 전에 3초 만에 사라져 버리면 사용자는 무엇이 실패했는지 알 길이 없습니다.
- **as_is**: 결제 카드 한도 초과 안내가 3초짜리 토스트로 떴다가 사라져 사용자가 원인을 못 읽음
- **to_be**: 결제 영역 상단에 지속형 인라인 오류 배너와 [다른 카드 선택] 액션 버튼을 고정 표시
- **prompt**: Display actionable errors and persistent warnings as inline banners right above the affected section; reserve auto-dismissing toasts strictly for transient confirmations.

### Intent-Aware Tooltip Delay & Warmup — 의도 감지 툴팁 지연(Delay) 및 웜업

```yaml
id: tooltip-timing
domain: overlays
subdomain: "Micro-Help"
term: "Intent-Aware Tooltip Delay & Warmup"
ko: "의도 감지 툴팁 지연(Delay) 및 웜업"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Radix UI / Desktop Craft"
tags: ["tooltip", "hover", "delay", "툴팁", "지연"]
related_ids: ["collapsible-sidebar", "keyboard-shortcuts-discoverable", "hover-surface-shift"]
```

- **summary**: 마우스가 툴바 위를 스쳐 지나갈 때 툴팁이 정신없이 깜빡이지 않도록 첫 진입은 300~400ms 지연하고, 일단 하나가 열린 뒤 옆 아이콘으로 이동할 때는 0ms로 즉시 전환합니다.
- **why**: 지연 없는 툴팁은 화면을 어지럽히고, 매번 500ms씩 기다리는 툴팁은 답답하므로 웜업 그룹핑이 정석입니다.
- **as_is**: 마우스를 가로지르기만 해도 툴팁 5개가 번쩍거리며 본문을 가리거나 매번 너무 늦게 뜸
- **to_be**: 첫 호버 350ms 지연 후 열리고, 인접 아이콘 탐색 중에는 즉시(0ms) 부드럽게 따라다님
- **prompt**: Configure tooltips with a ~350ms initial hover delay and 0ms skip-delay when moving across sibling toolbar icons, plus keyboard focus support.

### No Essential Info Hidden Inside Tooltips — 핵심 정보를 툴팁 안에 숨기지 않기

```yaml
id: tooltip-no-essential-info
domain: overlays
subdomain: "Micro-Help"
term: "No Essential Info Hidden Inside Tooltips"
ko: "핵심 정보를 툴팁 안에 숨기지 않기"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Nielsen Norman Group"
tags: ["tooltip", "mobile", "touch", "핵심정보", "모바일"]
related_ids: ["tooltip-timing", "delete-extra-text", "thumb-zone"]
```

- **summary**: 모바일 터치 기기에는 호버(Hover)가 없으므로, 필수 조건·가격·오류 사유 같은 핵심 정보는 툴팁 뒤에 숨기지 말고 화면에 직접 노출합니다.
- **why**: 모바일 사용자는 물음표 아이콘 호버 툴팁을 평생 볼 수 없으며 데스크톱에서도 발견율이 낮습니다.
- **as_is**: 환불 불가 조건과 수수료율이 작은 '?' 호버 툴팁 안에만 숨겨져 모바일에서 확인 불가
- **to_be**: 핵심 조건은 1줄 보조 텍스트로 본문에 직접 명시하고, 툴팁은 아이콘 라벨 보완용으로만 제한
- **prompt**: Never hide critical instructions, pricing rules, or error reasons inside hover-only tooltips; surface essential context inline so mobile and desktop users alike see it.

### Actionable Empty State — 행동 유도형 빈 상태 (Empty State)

```yaml
id: empty-state
domain: overlays
subdomain: "Zero Data"
term: "Actionable Empty State"
ko: "행동 유도형 빈 상태 (Empty State)"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: high
source: "Onboarding UX"
tags: ["empty-state", "onboarding", "zero-data", "빈화면", "온보딩"]
related_ids: ["zero-results-recovery", "graceful-degradation"]
```

- **summary**: 데이터가 아직 없는 첫 화면을 텅 빈 표로 방치하지 않고, 이곳에 무엇이 채워질지 1줄 설명 + 샘플 보기 또는 '첫 항목 만들기' 메인 CTA를 제공합니다.
- **why**: 빈 상태는 신규 사용자가 핵심 기능으로 진입하는 가장 강력한 온보딩 순간입니다.
- **as_is**: 가입 직후 대시보드에 빈 테이블 헤더만 덩그러니 있고 '데이터 없음' 한 줄만 출력됨
- **to_be**: 간결한 아이콘 + '아직 저장된 프로젝트가 없어요' 안내 + [+ 첫 프로젝트 만들기] CTA 버튼 제공
- **prompt**: Design empty states as onboarding launchpads: include a calm visual cue, one-line explanation of what belongs here, and a clear primary CTA to create or import the first item.

### Graceful Degradation & Error Boundary — 우아한 성능 저하 (Graceful Degradation)

```yaml
id: graceful-degradation
domain: overlays
subdomain: "Resilience"
term: "Graceful Degradation & Error Boundary"
ko: "우아한 성능 저하 (Graceful Degradation)"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: high
source: "Frontend Architecture / UX Resilience"
tags: ["resilience", "error-boundary", "fallback", "장애격리", "복구"]
related_ids: ["avatar-fallback-initials", "empty-state", "retry-with-backoff"]
```

- **summary**: 외부 API 1개나 차트 위젯 하나가 실패해도 전체 앱이 흰 화면(White Screen)으로 뻗지 않고, 해당 카드만 격리해 '다시 시도' 폴백 UI를 보여줍니다.
- **why**: 부분 장애 시 나머지 기능은 정상 사용 가능해야 사용자 신뢰와 업무 연속성이 유지됩니다.
- **as_is**: 실시간 환율 위젯 API가 실패하자 페이지 전체가 크래시되어 흰 화면만 표시됨
- **to_be**: 위젯 단위 Error Boundary로 장애를 격리하고 '데이터를 불러오지 못했습니다 · [다시 시도]' 카드만 표시
- **prompt**: Isolate component failures with scoped Error Boundaries and retryable fallback states so one broken widget never crashes the entire page.

### One-Click Retry & Offline Indicator — 원클릭 재시도 및 오프라인 상태 안내

```yaml
id: retry-with-backoff
domain: overlays
subdomain: "Error Recovery"
term: "One-Click Retry & Offline Indicator"
ko: "원클릭 재시도 및 오프라인 상태 안내"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Resilient Web Apps"
tags: ["retry", "offline", "network", "재시도", "오프라인"]
related_ids: ["graceful-degradation", "visibility-of-system-status", "inline-banner-vs-toast"]
```

- **summary**: 네트워크가 끊기거나 요청이 타임아웃되었을 때 영원히 스피너를 돌리지 않고, 오프라인 배너와 원클릭 '다시 시도' 버튼으로 즉각 복구 경로를 줍니다.
- **why**: 지하철·모바일 환경에서 일시적 통신 끊김은 일상이므로, 명확한 복구 버튼이 이탈을 막습니다.
- **as_is**: 통신이 잠깐 끊기자 로딩 스피너가 무한 회전하며 새로고침 외에 할 수 있는 게 없음
- **to_be**: '연결이 일시 중단되었습니다' 배너 + [지금 다시 시도] 버튼 + 네트워크 복구 시 자동 재동기화
- **prompt**: Handle network failures gracefully with an offline status indicator, a one-click Retry button, and automatic recovery when connectivity returns.

### Capped Notification Counter (99+ / Dot) — 알림 배지 상한(99+) 및 도트 추상화

```yaml
id: notification-badge-cap
domain: overlays
subdomain: "Notifications"
term: "Capped Notification Counter (99+ / Dot)"
ko: "알림 배지 상한(99+) 및 도트 추상화"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Calm Technology / Mobile UX"
tags: ["notification", "badge", "anxiety", "알림배지", "피로감"]
related_ids: ["badges-for-exceptions", "cognitive-load-reduction", "soft-tinted-badges"]
```

- **summary**: 읽지 않은 알림이 수천 개 쌓였을 때 '4,821'처럼 공포감을 주는 숫자 대신 `99+`로 상한을 두거나 비긴급 업데이트는 숫자 없는 작은 점(Dot)으로 표현합니다.
- **why**: 비대한 빨간 숫자는 알림 피로와 무시(Banner Blindness)를 부릅니다.
- **as_is**: 벨 아이콘 위에 '12,480' 빨간 배지가 아이콘을 덮고 있어 사용자가 아예 알림을 안 눌러봄
- **to_be**: 긴급 항목만 99+ 상한 배지, 일반 소식은 차분한 6px 점(Dot)과 '모두 읽음' 원클릭 버튼 제공
- **prompt**: Cap numeric notification badges at '99+' (and use a subtle dot for low-priority updates) to prevent badge overflow and notification anxiety.

### Contextual Hint over 7-Step Forced Tour — 강제 7단계 투어 대신 맥락형 힌트

```yaml
id: spotlight-coachmark-restraint
domain: overlays
subdomain: "Onboarding"
term: "Contextual Hint over 7-Step Forced Tour"
ko: "강제 7단계 투어 대신 맥락형 힌트"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Product-Led Onboarding UX"
tags: ["onboarding", "tour", "coachmark", "온보딩", "비강제"]
related_ids: ["empty-state", "progressive-disclosure", "user-control-freedom"]
```

- **summary**: 첫 진입 시 화면을 까맣게 막고 '다음'을 7번 누르게 하는 강제 튜토리얼 투어 대신, 사용자가 해당 기능 근처에 갔을 때 1줄 맥락 힌트(닫기 가능)를 띄웁니다.
- **why**: 강제 투어는 90%의 사용자가 읽지도 않고 '건너뛰기'나 X를 연타하며 첫인상만 망칩니다.
- **as_is**: 로그인하자마자 7단계 스포트라이트 팝업이 화면을 막아 제품을 만져보기도 전에 피로해짐
- **to_be**: 바로 제품을 조작하게 두고, 핵심 기능 1곳에만 비차단형 '여기서 AS-IS/TO-BE를 비교해 보세요' 힌트 제공
- **prompt**: Avoid multi-step blocking product tours on first load; let users interact immediately and offer dismissible, single-tip contextual hints at the moment of need.

### Grouped Dropdown Menu with Destructive Separation — 드롭다운 메뉴 그룹핑 및 위험 액션 분리

```yaml
id: contextual-menu-grouping
domain: overlays
subdomain: "Menus"
term: "Grouped Dropdown Menu with Destructive Separation"
ko: "드롭다운 메뉴 그룹핑 및 위험 액션 분리"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "macOS / Linear Menu Craft"
tags: ["dropdown", "context-menu", "divider", "메뉴그룹", "오클릭방지"]
related_ids: ["destructive-color-restraint", "divider-hairline", "fitts-law"]
```

- **summary**: 더보기(…) 메뉴 안에서 편집·복사·공유 같은 일반 액션과 '삭제' 같은 파괴적 액션을 1px 구분선으로 떼어 맨 아래에 배치해 오클릭을 막습니다.
- **why**: '복제' 바로 아래에 구분선 없이 '삭제'가 붙어 있으면 마우스가 3px만 빗나가도 사고가 납니다.
- **as_is**: 수정, 복제, 삭제, 공유가 구분선 없이 같은 간격으로 붙어 있어 삭제를 실수로 클릭함
- **to_be**: 일반 액션 그룹 → 1px 헤어라인 구분선 → 최하단 빨간색 '삭제'로 안전하게 공간 분리
- **prompt**: Group dropdown menu actions semantically and isolate destructive items (e.g., Delete) at the bottom below a 1px divider in danger red.

### Instant Copy Feedback (Icon Morph + Label) — 복사 즉시 인라인 피드백 (아이콘→체크 전환)

```yaml
id: copy-to-clipboard
domain: overlays
subdomain: "Micro-Feedback"
term: "Instant Copy Feedback (Icon Morph + Label)"
ko: "복사 즉시 인라인 피드백 (아이콘→체크 전환)"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Developer Docs / Prompt UI"
tags: ["copy", "clipboard", "feedback", "복사피드백", "마이크로"]
related_ids: ["non-blocking-toast", "contextual-action-placement", "visibility-of-system-status"]
```

- **summary**: '복사' 버튼 클릭 시 버튼 자체의 아이콘과 라벨이 1.8초간 `✓ 복사됨`으로 즉시 바뀌어 사용자가 눈을 다른 곳으로 돌리지 않고도 복사를 확신하게 합니다.
- **why**: 시선이 머문 바로 그 버튼 위에서 피드백이 일어나므로 화면 구석 토스트보다 인지 속도가 훨씬 빠릅니다.
- **as_is**: 복사 버튼을 눌렀는데 버튼 모양이 그대로여서 정말 클립보드에 들어갔는지 두 번 세 번 누름
- **to_be**: 클릭 즉시 버튼이 초록 틴트 + '✓ 복사됨'으로 1.8초간 전환된 뒤 부드럽게 원래 상태로 복귀
- **prompt**: Give copy-to-clipboard buttons immediate in-place confirmation (morphing icon to a checkmark and label to '복사됨' for ~1.8s) right where the user's eye is focused.

### Content-Matched Modal Sizing — 콘텐츠 분량 비례 모달 크기 규격

```yaml
id: modal-size-discipline
domain: overlays
subdomain: "Sizing"
term: "Content-Matched Modal Sizing"
ko: "콘텐츠 분량 비례 모달 크기 규격"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: medium
source: "Design Systems"
tags: ["modal", "sizing", "sm-md-lg", "모달크기", "균형"]
related_ids: ["drawer-vs-modal", "backdrop-scrim", "max-content-width"]
```

- **summary**: 확인 대화상자(sm: 400px), 폼 모달(md: 540px), 미디어/상세 모달(lg: 760px) 3규격으로 표준화해 2줄짜리 확인창이 화면 절반을 덮는 어색함을 막습니다.
- **why**: 콘텐츠와 모달 크기가 맞지 않으면 텅 빈 여백이 생기거나 반대로 답답하게 스크롤됩니다.
- **as_is**: 2줄짜리 삭제 확인 메시지가 가로 900px 초대형 모달에 떠서 버튼이 저 멀리 떨어져 있음
- **to_be**: 확인 모달은 max-w-sm(384px), 폼은 max-w-lg(512px), 상세 카드 모달은 max-w-2xl(672px) 규격화
- **prompt**: Standardize modal widths by purpose (sm 384px for confirmations, md 512px for forms, lg 680px for rich detail) with internal scrolling capped at 85vh.

### Focus Trap & Trigger Focus Return — 모달 포커스 트랩 및 닫힘 시 포커스 복귀

```yaml
id: focus-return-on-close
domain: overlays
subdomain: "Focus Management"
term: "Focus Trap & Trigger Focus Return"
ko: "모달 포커스 트랩 및 닫힘 시 포커스 복귀"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: high
source: "WAI-ARIA Authoring Practices"
tags: ["focus-trap", "modal", "keyboard", "포커스복귀", "접근성"]
related_ids: ["focus-ring-visible", "clear-exit-escapes", "keyboard-trap-prevention"]
```

- **summary**: 모달이 열리면 Tab 포커스를 모달 내부에만 가두고, 모달을 닫는 순간 원래 모달을 열었던 카드/버튼으로 포커스를 정확히 돌려보냅니다.
- **why**: 닫은 뒤 포커스가 페이지 맨 위로 날아가면 키보드·스크린리더 사용자는 50번째 카드까지 다시 탭해야 합니다.
- **as_is**: 모달을 열어도 뒤 배경으로 Tab이 빠져나가고, 닫으면 포커스가 문서 최상단으로 초기화됨
- **to_be**: 열림 시 모달 내부 포커스 유지, ESC/닫기 시 원래 트리거 요소로 포커스 자동 복귀
- **prompt**: Trap keyboard focus inside open dialogs and restore focus to the invoking trigger element upon dismissal.

### Scrollbar-Compensated Body Scroll Lock — 스크롤바 너비 보정 배경 스크롤 잠금

```yaml
id: scroll-lock-no-jump
domain: overlays
subdomain: "Polish"
term: "Scrollbar-Compensated Body Scroll Lock"
ko: "스크롤바 너비 보정 배경 스크롤 잠금"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "CSS UI Polish"
tags: ["scroll-lock", "scrollbar-gutter", "cls", "스크롤잠금", "덜컹거림방지"]
related_ids: ["cls-layout-shift", "backdrop-scrim", "modal-size-discipline"]
```

- **summary**: 모달이 열려 배경 스크롤을 잠글 때 Windows 스크롤바(15px)가 사라지며 뒤 페이지가 오른쪽으로 툭 튀는 현상을 `scrollbar-gutter: stable`로 막습니다.
- **why**: 모달을 열고 닫을 때마다 배경 레이아웃이 좌우로 15px씩 덜컹거리면 조잡한 느낌을 줍니다.
- **as_is**: 모달을 열자 배경 스크롤바가 사라지며 헤더와 카드가 오른쪽으로 15px 점프함
- **to_be**: scrollbar-gutter: stable(또는 padding-right 보정)로 모달 개폐 시 배경이 1px도 흔들리지 않음
- **prompt**: Prevent horizontal layout jump when locking body scroll for modals by using CSS scrollbar-gutter: stable or compensating scrollbar width.

### Two-Step Inline Button Confirmation — 인라인 2단계 버튼 확인 ('삭제' → '정말 삭제?')

```yaml
id: inline-confirmation-popover
domain: overlays
subdomain: "Micro-Confirmation"
term: "Two-Step Inline Button Confirmation"
ko: "인라인 2단계 버튼 확인 ('삭제' → '정말 삭제?')"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: medium
source: "Micro-Interaction Patterns"
tags: ["inline-confirm", "micro-pattern", "safety", "인라인확인", "오클릭방지"]
related_ids: ["destructive-confirmation", "undo-toast", "contextual-action-placement"]
```

- **summary**: 작은 항목 삭제 시 거창한 중앙 모달을 띄우는 대신, 버튼을 한 번 누르면 그 자리에서 '정말 삭제?'(3초 후 자동 복귀)로 바뀌어 두 번째 클릭으로 확정합니다.
- **why**: 시선과 마우스를 1px도 옮기지 않으면서 실수 클릭은 완벽히 차단하는 우아한 패턴입니다.
- **as_is**: 작은 태그 하나 지우는데 화면 정중앙에 거대한 확인 모달이 매번 뜸
- **to_be**: '삭제' 1차 클릭 시 버튼이 '확인(삭제)' 빨간 상태로 전환, 3초간 미클릭 시 자동 원복
- **prompt**: Use an inline two-step confirm button ('Delete' -> 'Confirm delete?' with 3s auto-reset) for minor destructive actions instead of spawning a full modal.

### Minimizable Background Task Pill — 백그라운드 작업 최소화 진행 알약

```yaml
id: progress-banner-background
domain: overlays
subdomain: "Async Tasks"
term: "Minimizable Background Task Pill"
ko: "백그라운드 작업 최소화 진행 알약"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Google Drive / Figma UX"
tags: ["background-task", "upload", "export", "백그라운드", "진행률"]
related_ids: ["non-blocking-toast", "determinate-progress", "user-control-freedom"]
```

- **summary**: 파일 업로드나 PDF 내보내기처럼 10초 이상 걸리는 작업은 화면 전체를 모달로 막아두지 않고 우하단 작은 진행 알약으로 내려 다른 작업을 계속하게 합니다.
- **why**: 대기 시간 동안 사용자가 다른 항목을 탐색하거나 다음 작업을 준비할 수 있어 체감 대기 시간이 급감합니다.
- **as_is**: PDF 내보내기 20초 동안 화면 전체가 차단 모달로 막혀 아무것도 못 하고 기다림
- **to_be**: 우하단에 'PDF 생성 중 64% [취소]' 플로팅 카드를 띄워 다른 페이지를 자유롭게 탐색 가능
- **prompt**: Move long-running exports or uploads into a compact bottom-right progress pill so users can continue working instead of staring at a blocking modal.

### Rich Hover Preview Card — 호버 미리보기 카드 (Hover Card)

```yaml
id: hover-card-preview
domain: overlays
subdomain: "Preview"
term: "Rich Hover Preview Card"
ko: "호버 미리보기 카드 (Hover Card)"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: medium
source: "GitHub / Wikipedia / X UX"
tags: ["hover-card", "preview", "wikipedia", "미리보기", "탐색"]
related_ids: ["tooltip-timing", "information-scent", "contextual-related-links"]
```

- **summary**: 연관 용어 링크나 사용자 이름 위에 마우스를 잠시 올리면 페이지를 이동하지 않고도 핵심 요약 카드가 떠서 맥락을 빠르게 확인하게 해 줍니다.
- **why**: 링크를 새 탭으로 열었다 닫는 왕복 비용 없이 1초 만에 개념을 확인하고 읽던 글을 이어갑니다.
- **as_is**: 본문 속 낯선 용어 링크를 누르면 읽던 페이지에서 벗어나야 해서 흐름이 끊김
- **to_be**: 용어 링크 호버(300ms) 시 1줄 정의 + 도메인 배지가 담긴 미니 프리뷰 팝오버 표시
- **prompt**: Use delayed hover preview cards (300ms open, interactive safe-triangle) on cross-referenced terms or profiles so users can peek without leaving context.

### Slim Dismissible Top Announcement Bar — 닫기 가능한 슬림 상단 공지 바

```yaml
id: announcement-bar-dismissible
domain: overlays
subdomain: "System Banner"
term: "Slim Dismissible Top Announcement Bar"
ko: "닫기 가능한 슬림 상단 공지 바"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "SaaS Communication UX"
tags: ["announcement", "banner", "dismissible", "공지바", "절제"]
related_ids: ["inline-banner-vs-toast", "above-the-fold", "user-control-freedom"]
```

- **summary**: 시스템 점검이나 새 기능 공지는 화면을 덮는 팝업 대신 최상단 36~40px 슬림 바로 띄우고, 닫기(×) 클릭 시 localStorage에 기억해 다시 괴롭히지 않습니다.
- **why**: 이미 읽은 공지를 새로고침할 때마다 모달로 다시 띄우면 사용자 신뢰가 떨어집니다.
- **as_is**: 새 기능 안내 대형 팝업이 방문할 때마다 화면을 가로막아 매번 닫아야 함
- **to_be**: 36px 슬림 상단 바 + 짧은 링크 + 닫기(×) 상태 기억으로 방해 없이 정보 전달
- **prompt**: Deliver system announcements via a slim (36–40px) dismissible top bar whose dismissed state persists in storage rather than blocking popups.

### Unsaved / Active Filter Indicator Dot — 변경·필터 활성 상태 미세 점(Dot) 표시

```yaml
id: dirty-badge-indicator
domain: overlays
subdomain: "State Feedback"
term: "Unsaved / Active Filter Indicator Dot"
ko: "변경·필터 활성 상태 미세 점(Dot) 표시"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "IDE & SaaS Craft"
tags: ["dot", "indicator", "dirty", "상태점", "피드백"]
related_ids: ["active-filter-chips", "unsaved-changes-guard", "visibility-of-system-status"]
```

- **summary**: 접혀 있는 필터 버튼이나 수정 중인 탭 옆에 작은 액센트 점(6px) 또는 개수 배지를 붙여 현재 기본 상태와 다른 조건이 켜져 있음을 조용히 알립니다.
- **why**: 최소한의 시각 면적으로 '지금 뭔가 적용되어 있음'을 놓치지 않게 합니다.
- **as_is**: 필터 드로어를 닫으면 필터가 걸려 있는지 안 걸려 있는지 아이콘만 봐서는 알 수 없음
- **to_be**: 필터 버튼 우상단에 인디고 도트 또는 활성 개수 '(2)' 배지를 표시해 즉각 인지
- **prompt**: Attach a compact accent dot or count badge to collapsed filter buttons or modified tabs whenever non-default state is active.

### Mobile Action Sheet over Tiny Dropdown — 모바일 드롭다운 대신 바텀 액션 시트

```yaml
id: action-sheet-mobile
domain: overlays
subdomain: "Mobile Overlays"
term: "Mobile Action Sheet over Tiny Dropdown"
ko: "모바일 드롭다운 대신 바텀 액션 시트"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "iOS HIG / Material Bottom Sheet"
tags: ["action-sheet", "bottom-sheet", "mobile", "액션시트", "엄지영역"]
related_ids: ["thumb-zone", "bottom-sheet-mobile", "popover-over-modal"]
```

- **summary**: 모바일 화면에서 좁은 팝오버 드롭다운이 화면 끝에 잘리는 대신, 엄지가 가장 편하게 닿는 화면 하단에서 올라오는 액션 시트로 옵션을 제공합니다.
- **why**: 모바일에서 작은 드롭다운 항목을 누르다 옆 항목을 잘못 누르는 오터치를 획기적으로 줄입니다.
- **as_is**: 모바일 우상단 점3개 메뉴를 누르니 좁은 드롭다운이 화면 밖으로 잘리고 엄지가 안 닿음
- **to_be**: 화면 하단에서 올라오는 48px 행 높이의 바텀 액션 시트 + 드래그 핸들로 쾌적한 한 손 조작
- **prompt**: Replace cramped mobile dropdowns with a bottom Action Sheet featuring >=48px touch rows, a drag handle, and a clear Cancel action.

### Contextual Permission Priming — 맥락형 권한 사전 설명 (Permission Priming)

```yaml
id: permission-priming
domain: overlays
subdomain: "Permissions"
term: "Contextual Permission Priming"
ko: "맥락형 권한 사전 설명 (Permission Priming)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "iOS / Web Push UX"
tags: ["permission", "notifications", "trust", "권한요청", "프라이밍"]
related_ids: ["spotlight-coachmark-restraint", "user-control-freedom"]
```

- **summary**: 사이트에 들어오자마자 브라우저 알림/위치 권한 팝업을 들이밀지 않고, 사용자가 관련 기능을 쓰려는 순간 이점을 설명한 뒤 시스템 권한을 요청합니다.
- **why**: 맥락 없이 뜬 브라우저 권한 팝업은 90%가 '차단'을 누르며, 한 번 차단되면 되돌리기 매우 어렵습니다.
- **as_is**: 첫 방문 0.5초 만에 브라우저 기본 '알림을 허용하시겠습니까?' 팝업이 떠서 즉시 차단당함
- **to_be**: 사용자가 '가격 알림 받기'를 눌렀을 때 이점을 1줄 설명하고 '허용하기' 클릭 시 시스템 권한 호출
- **prompt**: Delay browser/OS permission prompts until the user triggers a relevant feature, priming them first with a clear one-line benefit.

### Live Pulsing Status Indicator (Restrained) — 실시간 연결 상태 펄스 인디케이터

```yaml
id: status-pill-live
domain: overlays
subdomain: "System Status"
term: "Live Pulsing Status Indicator (Restrained)"
ko: "실시간 연결 상태 펄스 인디케이터"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Realtime App UX"
tags: ["live", "realtime", "status", "실시간", "인디케이터"]
related_ids: ["visibility-of-system-status", "reduced-motion", "status-color-redundancy"]
```

- **summary**: 실시간 동기화·스트리밍·라이브 모니터처럼 실제로 계속 갱신되는 상태에만 차분한 펄스 도트 + 텍스트('실시간 동기화 중')를 써서 살아있음을 전달합니다.
- **why**: 정적 페이지에 펄스 애니메이션을 남발하면 산만하지만, 실제 라이브 스트림에 쓰면 즉각적인 신뢰를 줍니다.
- **as_is**: 실시간 시세/로그가 연결돼 있는지 멈춘 건지 구분이 안 되어 사용자가 새로고침을 반복함
- **to_be**: 작은 에메랄드 펄스 도트 + 'Live · 방금 업데이트' 표기 (reduced-motion 시 정지 도트)
- **prompt**: Use a restrained pulsing status dot + text label exclusively for genuinely live/streaming connections, honoring prefers-reduced-motion.

### Graceful Session Expiry Warning — 세션 만료 사전 경고 및 원클릭 연장

```yaml
id: session-timeout-warning
domain: overlays
subdomain: "Security & Continuity"
term: "Graceful Session Expiry Warning"
ko: "세션 만료 사전 경고 및 원클릭 연장"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Banking & Enterprise UX"
tags: ["session", "timeout", "finance", "세션만료", "연장"]
related_ids: ["unsaved-changes-guard", "visibility-of-system-status", "user-control-freedom"]
```

- **summary**: 세션 만료로 갑자기 로그아웃시키며 작성 데이터를 날리지 않고, 만료 2분 전 카운트다운 모달과 '세션 연장하기' 원클릭 버튼을 제공합니다.
- **why**: 금융·업무 시스템에서 예고 없는 로그아웃은 가장 큰 업무 손실과 좌절감을 줍니다.
- **as_is**: 글을 다 쓰고 저장을 눌렀더니 세션이 만료돼 로그인 화면으로 튕기며 작성 글이 사라짐
- **to_be**: 만료 2분 전 카운트다운 알림 + [로그인 연장] 버튼 + 만료 시에도 임시 초안 자동 보존
- **prompt**: Warn users before session expiration with a visible countdown and a one-click 'Stay signed in' action while preserving any unsaved form state.

### Safe Default Focus in Destructive Dialogs — 위험 확인 모달의 안전 버튼 기본 포커스

```yaml
id: modal-keyboard-enter-safety
domain: overlays
subdomain: "Safety"
term: "Safe Default Focus in Destructive Dialogs"
ko: "위험 확인 모달의 안전 버튼 기본 포커스"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Apple HIG / Safety Engineering"
tags: ["focus", "destructive", "keyboard", "안전포커스", "오작동방지"]
related_ids: ["destructive-confirmation", "focus-return-on-close", "clear-exit-escapes"]
```

- **summary**: 영구 삭제 확인 모달이 열릴 때 초기 포커스를 빨간 '삭제' 버튼이 아니라 안전한 '취소' 버튼에 두어 무심코 Enter를 눌러 삭제되는 사고를 막습니다.
- **why**: 사용자가 습관적으로 Enter나 Space를 누르는 찰나에 데이터가 영구 삭제되는 사고를 원천 차단합니다.
- **as_is**: 삭제 모달이 열리자마자 '영구 삭제' 버튼에 포커스가 가 있어 Enter 실수로 즉시 삭제됨
- **to_be**: 열림 시 안전한 '취소' 버튼에 초기 포커스를 두고, 삭제는 의도적 이동·클릭으로만 실행
- **prompt**: Set initial keyboard focus on the safe 'Cancel' button (never the destructive button) when opening irreversible confirmation dialogs.

### High-Contrast Action Link in Dark Toast — 다크 토스트 내부 고대비 액션 링크

```yaml
id: snackbar-action-contrast
domain: overlays
subdomain: "Feedback"
term: "High-Contrast Action Link in Dark Toast"
ko: "다크 토스트 내부 고대비 액션 링크"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Material Design 3"
tags: ["toast", "contrast", "undo", "토스트가독성", "대비"]
related_ids: ["undo-toast", "non-blocking-toast", "wcag-contrast-ratio"]
```

- **summary**: 어두운 배경의 토스트 안에 '실행 취소' 같은 액션 버튼이 있을 때, 밝은 라이트 액센트 컬러(indigo-300/amber-300)로 충분한 대비를 확보해 5초 안에 바로 찾아 누르게 합니다.
- **why**: 토스트는 짧은 시간 안에 사라지므로 액션 버튼이 배경에 묻히면 누르기 전에 사라져 버립니다.
- **as_is**: 어두운 토스트 안에 어두운 파란색 '실행 취소' 글자가 묻혀 잘 안 보임
- **to_be**: slate-900 토스트 배경 + 흰 본문 + 밝은 sky-300/amber-300 볼드 액션 버튼으로 즉각 식별
- **prompt**: Use inverted dark toast surfaces (slate-900) with crisp white copy and a high-contrast light accent action button (e.g., indigo-300) for Undo/Retry.

## 07. 로딩·체감 속도 (`loading`) — 30개

> 단일 일치 스켈레톤, 낙관적 UI, 체감 지연, 스트리밍, SWR 캐싱

### Use One Skeleton — 단일 일치 스켈레톤 UI (Use One Skeleton)

```yaml
id: one-skeleton
domain: loading
subdomain: "Skeletons"
term: "Use One Skeleton"
ko: "단일 일치 스켈레톤 UI (Use One Skeleton)"
has_as_is_to_be: true
visual_archetype: bespoke-one-skeleton
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #10"
tags: ["unslop", "skeleton", "perceived-latency", "스켈레톤", "로딩"]
related_ids: ["perceived-latency", "cls-layout-shift", "skeleton-shimmer-tone"]
```

- **summary**: 제각각 다른 크기로 번쩍이는 여러 플레이스홀더 대신, 실제 로드될 콘텐츠 구조(원형 아바타 + 텍스트 2줄)와 정확히 일치하는 단일 스켈레톤 패턴을 사용합니다.
- **why**: 로딩 전후의 레이아웃 골격이 일치하면 사용자는 기다림이 아니라 '콘텐츠가 채워지는 과정'으로 체감합니다.
- **as_is**: 카드마다 제각각 크기의 박스와 스피너가 정신없이 깜빡여 실제 콘텐츠와 형태가 어긋남
- **to_be**: 실제 행 레이아웃(원형 아바타 + 제목 1줄 + 보조 1줄)과 1:1 일치하는 차분한 단일 스켈레톤 사용
- **prompt**: Use one unified Skeleton UI pattern whose geometry (avatar circle + 2 text lines) matches the actual loaded layout 1:1 instead of mismatched flashing placeholders.

### Optimistic UI Updates — 낙관적 UI 업데이트 (Optimistic UI)

```yaml
id: optimistic-ui
domain: loading
subdomain: "Instant Feedback"
term: "Optimistic UI Updates"
ko: "낙관적 UI 업데이트 (Optimistic UI)"
has_as_is_to_be: true
visual_archetype: bespoke-optimistic-ui
leverage: high
source: "React / Modern Web UX"
tags: ["optimistic", "instant", "rollback", "낙관적UI", "체감속도"]
related_ids: ["perceived-latency", "doherty-threshold", "undo-toast"]
```

- **summary**: 좋아요·북마크·토글·할 일 완료처럼 성공 확률이 99%인 액션은 서버 응답을 기다리지 않고 0ms 만에 화면을 먼저 갱신하며, 실패 시에만 조용히 롤백 + 오류 토스트를 띄웁니다.
- **why**: 네트워크 왕복 300ms가 체감 0ms로 줄어들어 앱이 네이티브처럼 경쾌하게 느껴집니다.
- **as_is**: 하트 버튼을 눌렀는데 서버 응답이 올 때까지 0.6초 동안 스피너가 돌다가 뒤늦게 색이 바뀜
- **to_be**: 클릭 즉시(0ms) 하트 활성화 + 카운트 +1 반영, 백그라운드 동기화 실패 시에만 롤백 알림
- **prompt**: Apply Optimistic UI for high-probability mutations (likes, bookmarks, toggles): update UI state at 0ms immediately and rollback with an error toast only if the request fails.

### Perceived Latency Engineering — 체감 지연 시간(Perceived Latency) 단축

```yaml
id: perceived-latency
domain: loading
subdomain: "Performance UX"
term: "Perceived Latency Engineering"
ko: "체감 지연 시간(Perceived Latency) 단축"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: high
source: "Jakob Nielsen / Performance UX"
tags: ["latency", "perceived-speed", "psychology", "체감속도", "성능UX"]
related_ids: ["optimistic-ui", "one-skeleton", "doherty-threshold"]
```

- **summary**: 실제 서버 응답 시간을 줄이는 것뿐 아니라 스켈레톤·낙관적 UI·즉시 전환·단계적 스트리밍으로 사용자가 느끼는 대기 시간을 심리적으로 절반 이하로 줄입니다.
- **why**: 같은 1.2초라도 빈 흰 화면의 1.2초는 영원처럼 느껴지고, 뼈대와 진행 피드백이 있는 1.2초는 순식간에 지나갑니다.
- **as_is**: 페이지 전환 시 1.2초간 완전히 빈 흰 화면과 중앙 스피너만 보여 느리고 답답하게 느껴짐
- **to_be**: 헤더·틀을 0ms 즉시 렌더링하고 본문만 일치 스켈레톤으로 채워 체감 대기 시간을 크게 단축
- **prompt**: Optimize perceived latency by rendering the app shell immediately, showing layout-matched skeletons, and using optimistic updates where safe.

### 300ms Loading Indicator Delay — 300ms 미만 로딩 스피너 지연 표시

```yaml
id: spinner-delay-threshold
domain: loading
subdomain: "Loading Polish"
term: "300ms Loading Indicator Delay"
ko: "300ms 미만 로딩 스피너 지연 표시"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: high
source: "React Suspense / Nielsen"
tags: ["debounce", "flash", "spinner", "깜빡임방지", "300ms"]
related_ids: ["perceived-latency", "doherty-threshold", "one-skeleton"]
```

- **summary**: 150~300ms 안에 끝나는 빠른 요청에는 아예 스피너나 스켈레톤을 띄우지 않아 '깜빡하고 사라지는(Flash of Loading)' 시각 소음을 없앱니다.
- **why**: 0.1초 만에 끝나는 응답에 스피너가 번쩍 뜨면 오히려 앱이 더 느리고 불안정해 보입니다.
- **as_is**: 120ms짜리 빠른 API 호출마다 스켈레톤이 0.1초 번쩍였다 사라져 화면이 깜빡거림
- **to_be**: 300ms 지연 타이머를 걸어 빠른 응답은 매끄럽게 바로 전환하고, 300ms 초과 시에만 스켈레톤 노출
- **prompt**: Delay showing loading spinners/skeletons by ~250–300ms so fast responses never trigger a jarring flash of loading state.

### Determinate Progress Bar (>4s Tasks) — 4초 이상 작업의 확정 진행률 바

```yaml
id: determinate-progress
domain: loading
subdomain: "Progress"
term: "Determinate Progress Bar (>4s Tasks)"
ko: "4초 이상 작업의 확정 진행률 바"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: high
source: "Nielsen Norman Group"
tags: ["progress-bar", "eta", "determinate", "진행률", "대기"]
related_ids: ["visibility-of-system-status", "progress-banner-background", "perceived-latency"]
```

- **summary**: 파일 업로드·빌드·리포트 생성처럼 4초 이상 걸리는 작업에는 빙글빙글 도는 무한 스피너 대신 퍼센트(%), 단계명('2/4 PDF 렌더링 중'), 예상 남은 시간을 보여줍니다.
- **why**: 끝이 보이지 않는 무한 스피너는 5초만 지나도 사용자가 '멈춘(hang) 건가?' 하고 새로고침을 누릅니다.
- **as_is**: 15초 걸리는 업로드 동안 무한 회전 스피너만 돌아가 진행 중인지 멈춘 건지 알 수 없음
- **to_be**: 진행 바(68%) + 현재 단계 텍스트('이미지 압축 중… 3/5') + 취소 버튼으로 안심 대기 제공
- **prompt**: For tasks lasting >4 seconds, use a determinate progress bar with percentage and current step labels instead of an endless indeterminate spinner.

### Progressive Streaming Output (TTFT) — 점진적 스트리밍 출력 (AI 응답)

```yaml
id: streaming-token-ui
domain: loading
subdomain: "AI & Realtime"
term: "Progressive Streaming Output (TTFT)"
ko: "점진적 스트리밍 출력 (AI 응답)"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: high
source: "AI Interface Patterns"
tags: ["streaming", "llm", "ttft", "스트리밍", "AIUX"]
related_ids: ["perceived-latency", "visibility-of-system-status", "user-control-freedom"]
```

- **summary**: AI 답변이나 대용량 보고서 생성 시 전체가 완성될 때까지 15초를 기다리게 하지 않고 첫 토큰(TTFT)이 나오는 즉시 부드럽게 스트리밍하며 '중지' 버튼을 제공합니다.
- **why**: 첫 글자가 0.5초 만에 뜨기 시작하면 전체 생성이 10초 걸려도 사용자는 읽으면서 기다리므로 지루하지 않습니다.
- **as_is**: AI가 전체 답변을 완성할 때까지 12초간 스피너만 돌다가 한꺼번에 긴 글이 툭 튀어나옴
- **to_be**: 첫 토큰 즉시 스트리밍 출력 + 부드러운 자동 스크롤(사용자가 위로 올리면 해제) + [생성 중지] 버튼
- **prompt**: Stream long AI or server outputs progressively as chunks arrive, with an accessible Stop button and smart auto-scroll that yields when the user scrolls up.

### Intent-Based Hover/Viewport Prefetch — 의도 기반 호버·뷰포트 사전 로딩(Prefetch)

```yaml
id: hover-prefetch
domain: loading
subdomain: "Prefetching"
term: "Intent-Based Hover/Viewport Prefetch"
ko: "의도 기반 호버·뷰포트 사전 로딩(Prefetch)"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: high
source: "Next.js / Remix / InstantClick"
tags: ["prefetch", "instant", "navigation", "사전로딩", "속도"]
related_ids: ["perceived-latency", "doherty-threshold", "optimistic-ui"]
```

- **summary**: 사용자가 링크에 마우스를 올리거나(pointerenter) 클릭하기 직전의 150~250ms 사이에 다음 화면 데이터와 청크를 미리 받아 클릭 시 0ms 전환을 구현합니다.
- **why**: 인간이 링크에 마우스를 올린 뒤 실제로 클릭하기까지 평균 200ms가 걸리므로 이 시간을 로딩에 선투자할 수 있습니다.
- **as_is**: 클릭한 순간부터 데이터 요청을 시작해 매 페이지 이동마다 300~500ms 지연이 발생함
- **to_be**: 호버/포커스 시 다음 뷰 데이터를 선요청해 클릭과 동시에 0ms에 가까운 즉각 전환 체감
- **prompt**: Prefetch route chunks and critical data on link hover/focus (or viewport intersection) to make page transitions feel instantaneous.

### Blur-Up LQIP / Dominant Color Placeholder — 블러업(LQIP)·대표색 이미지 플레이스홀더

```yaml
id: blur-up-image-placeholder
domain: loading
subdomain: "Media Loading"
term: "Blur-Up LQIP / Dominant Color Placeholder"
ko: "블러업(LQIP)·대표색 이미지 플레이스홀더"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Medium / Unsplash / BlurHash"
tags: ["lqip", "blurhash", "image", "이미지플레이스홀더", "블러업"]
related_ids: ["cls-layout-shift", "aspect-ratio-box", "perceived-latency"]
```

- **summary**: 고해상도 사진이 로드되기 전에 빈 회색 네모나 깨진 아이콘 대신 초저용량 블러 프리뷰(BlurHash)나 대표색 배경을 채웠다가 부드럽게 페이드인합니다.
- **why**: 이미지가 위에서 아래로 뚝뚝 끊기며 그려지는(progressive scan) 거친 느낌을 우아한 전환으로 바꿉니다.
- **as_is**: 이미지가 로드될 때까지 텅 빈 흰 네모였다가 갑자기 툭 튀어나와 시각적 충격이 큼
- **to_be**: 고정 aspect-ratio 안에 대표색/저해상도 블러를 먼저 띄우고 완료 시 200ms fade-in으로 선명 전환
- **prompt**: Fill reserved image frames with a dominant-color or BlurHash placeholder and cross-fade (200ms) to the crisp image on load.

### Stale-While-Revalidate (Instant Cache + Quiet Sync) — 캐시 즉시 표시 후 백그라운드 갱신 (SWR)

```yaml
id: stale-while-revalidate
domain: loading
subdomain: "Caching UX"
term: "Stale-While-Revalidate (Instant Cache + Quiet Sync)"
ko: "캐시 즉시 표시 후 백그라운드 갱신 (SWR)"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: high
source: "RFC 5861 / TanStack Query / SWR"
tags: ["swr", "cache", "background-sync", "캐시", "즉시표시"]
related_ids: ["perceived-latency", "optimistic-ui", "status-pill-live"]
```

- **summary**: 탭을 다시 열었을 때 화면을 지우고 스피너를 돌리지 않고, 직전 캐시 데이터를 0ms로 즉시 보여주면서 뒤에서 조용히 최신 데이터를 받아 차이만 갱신합니다.
- **why**: 재방문할 때마다 매번 로딩 화면을 보지 않아도 되어 앱의 체감 반응 속도가 극적으로 좋아집니다.
- **as_is**: 탭을 갔다 돌아올 때마다 전체 목록이 스켈레톤으로 초기화되며 1초간 다시 로딩함
- **to_be**: 직전 캐시 목록을 0ms에 표시하고 백그라운드 갱신 완료 시 새 항목만 부드럽게 업데이트
- **prompt**: Use Stale-While-Revalidate caching: render cached data immediately on revisit while revalidating silently in the background without blanking the screen.

### Smooth Skeleton-to-Content Crossfade — 스켈레톤 → 콘텐츠 부드러운 전환

```yaml
id: skeleton-to-content-fade
domain: loading
subdomain: "Transitions"
term: "Smooth Skeleton-to-Content Crossfade"
ko: "스켈레톤 → 콘텐츠 부드러운 전환"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Motion & Loading Craft"
tags: ["crossfade", "skeleton", "transition", "페이드전환", "로딩"]
related_ids: ["one-skeleton", "cls-layout-shift", "reduced-motion"]
```

- **summary**: 스켈레톤이 실제 콘텐츠로 교체될 때 0ms로 뚝 끊기며 바뀌지 않고 150~200ms 미세 페이드로 전환해 눈의 피로를 줄입니다.
- **why**: 일치 스켈레톤에 150ms 페이드를 더하면 로딩 완료 순간이 거슬리지 않고 매끄럽습니다.
- **as_is**: 스켈레톤이 갑자기 0ms로 사라지며 콘텐츠가 번쩍 튀어나와 시선이 깜짝 놀람
- **to_be**: 동일 레이아웃 위치에서 150ms opacity crossfade로 자연스럽게 콘텐츠가 안착
- **prompt**: Transition loaded content in with a crisp 150ms opacity fade from its layout-matched skeleton rather than an abrupt snap.

### Virtualization / Windowed Rendering — 대용량 목록 가상화·윈도잉 렌더링

```yaml
id: incremental-list-rendering
domain: loading
subdomain: "DOM Performance"
term: "Virtualization / Windowed Rendering"
ko: "대용량 목록 가상화·윈도잉 렌더링"
has_as_is_to_be: false
visual_archetype: arch-data-display
leverage: medium
source: "Frontend Performance"
tags: ["virtualization", "windowing", "performance", "가상스크롤", "최적화"]
related_ids: ["chunked-pagination-loadmore", "doherty-threshold", "adaptive-density"]
```

- **summary**: 수천 행의 테이블이나 로그를 한꺼번에 DOM에 올리지 않고 현재 뷰포트에 보이는 행(+오버스캔)만 렌더링해 60fps 스크롤을 유지합니다.
- **why**: DOM 노드가 수천 개를 넘으면 필터링·스크롤·모바일 터치가 즉각 버벅이기 시작합니다.
- **as_is**: 1,000개 카드를 한 번에 DOM에 마운트해 검색어 한 글자 칠 때마다 400ms씩 버벅임
- **to_be**: 청크 페이지네이션 또는 가상 스크롤로 활성 DOM을 24~40개로 유지해 60fps 반응성 확보
- **prompt**: Avoid mounting hundreds of complex interactive cards at once: use chunked pagination ('Load more') or list virtualization to keep DOM light and 60fps.

### Smart Debounce + Abortable Requests — 스마트 디바운스 및 이전 요청 취소(AbortController)

```yaml
id: optimistic-search-debounce
domain: loading
subdomain: "Search Performance"
term: "Smart Debounce + Abortable Requests"
ko: "스마트 디바운스 및 이전 요청 취소(AbortController)"
has_as_is_to_be: false
visual_archetype: arch-search-filter
leverage: medium
source: "Async UI Engineering"
tags: ["debounce", "abort", "race-condition", "디바운스", "경쟁상태방지"]
related_ids: ["instant-search-filtering", "doherty-threshold", "perceived-latency"]
```

- **summary**: 서버 검색 시 200ms 디바운스와 AbortController로 이전 요청을 취소해, 늦게 도착한 옛 검색 결과가 최신 검색 결과를 덮어쓰는 경쟁 상태(Race Condition)를 막습니다.
- **why**: 'react'를 빠르게 쳤는데 're'의 느린 응답이 나중에 도착해 화면을 덮어쓰는 치명적 UX 버그를 방지합니다.
- **as_is**: 빠르게 타이핑하면 이전 키워드의 느린 서버 응답이 뒤늦게 도착해 엉뚱한 결과를 덮어씀
- **to_be**: AbortController로 구 요청 즉시 취소 + 로컬 필터는 0ms 즉시 실행으로 정확하고 빠른 결과 유지
- **prompt**: Use AbortController and ~200ms debouncing on remote search queries so stale responses never overwrite newer results (and run local filtering at 0ms).

### Informative Multi-Stage Status Copy — 단계별 작업 상태 안내 문구

```yaml
id: stepped-loading-messages
domain: loading
subdomain: "Waiting Psychology"
term: "Informative Multi-Stage Status Copy"
ko: "단계별 작업 상태 안내 문구"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Waiting Psychology (Maister)"
tags: ["waiting", "status", "copy", "단계안내", "대기심리"]
related_ids: ["determinate-progress", "visibility-of-system-status", "perceived-latency"]
```

- **summary**: AI 분석이나 리포트 빌드처럼 5~20초 걸리는 작업 중 '로딩 중…' 하나만 띄우지 않고 '1. 소스 파싱 중 → 2. 지표 검증 중 → 3. PDF 조판 중'처럼 실제 진행 단계를 알려줍니다.
- **why**: 설명된 대기는 설명 없는 대기보다 훨씬 짧게 느껴지며, 시스템이 정상 작동 중이라는 신뢰를 줍니다.
- **as_is**: 15초 동안 '잠시만 기다려 주세요…' 한 줄만 떠 있어 멈춘 건지 의심스러움
- **to_be**: 체크리스트 형태로 완료된 단계(✓)와 현재 실행 중인 단계를 실시간 표시
- **prompt**: Replace generic 'Loading…' copy on multi-second tasks with real stage-by-stage status labels (e.g., 'Parsing markdown -> Validating 360 terms -> Building cards').

### Slim Top Route Progress Bar — 상단 2px 슬림 라우트 진행 바

```yaml
id: top-progress-bar
domain: loading
subdomain: "Navigation Loading"
term: "Slim Top Route Progress Bar"
ko: "상단 2px 슬림 라우트 진행 바"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "YouTube / GitHub / Linear"
tags: ["nprogress", "route", "slim-bar", "라우트바", "전환"]
related_ids: ["perceived-latency", "visibility-of-system-status", "spinner-delay-threshold"]
```

- **summary**: 페이지 이동 시 전체 화면을 가리는 스피너 대신, 뷰포트 최상단에 2px 두께의 얇은 액센트 진행 바를 흘려보내 화면을 유지하면서 전환 중임을 알립니다.
- **why**: 현재 보고 있는 화면을 깜빡임 없이 유지하면서 클릭이 정상 접수되었음을 즉각 전달합니다.
- **as_is**: 링크를 눌렀는데 응답이 0.8초 걸리는 동안 아무 표시가 없어 링크가 깨진 줄 알고 또 클릭함
- **to_be**: 클릭 즉시 뷰포트 최상단에 2px 인디고 진행 바가 매끄럽게 흐르며 전환 완료 시 사라짐
- **prompt**: Use a slim 2px top viewport progress bar during route transitions so the current page remains visible while signaling immediate click acknowledgement.

### Below-the-Fold Lazy Media + Eager Hero — 첫 화면 즉시 로드 + 하단 지연 로드(Lazy)

```yaml
id: lazy-below-fold-media
domain: loading
subdomain: "Performance"
term: "Below-the-Fold Lazy Media + Eager Hero"
ko: "첫 화면 즉시 로드 + 하단 지연 로드(Lazy)"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: medium
source: "Core Web Vitals (LCP)"
tags: ["lcp", "lazy-loading", "fetchpriority", "LCP최적화", "이미지"]
related_ids: ["above-the-fold", "blur-up-image-placeholder", "cls-layout-shift"]
```

- **summary**: 첫 화면 히어로 이미지는 `fetchpriority='high'`로 최우선 로드하고, 스크롤 아래의 이미지는 `loading='lazy'`로 미루어 초기 LCP 속도를 극대화합니다.
- **why**: 첫 화면에 보이지도 않는 50번째 카드 이미지를 먼저 받느라 히어로가 늦게 뜨는 낭비를 막습니다.
- **as_is**: 히어로 이미지에도 lazy를 걸어 첫 화면이 늦게 뜨거나, 반대로 하단 100장을 한꺼번에 요청해 느림
- **to_be**: Above-the-fold 이미지는 eager + fetchpriority='high', 스크롤 하단 이미지는 loading='lazy' 분리
- **prompt**: Set loading='eager' and fetchpriority='high' on above-the-fold hero media while applying loading='lazy' with reserved aspect ratios to below-the-fold images.

### Natural Varied-Width Text Skeletons — 자연스러운 가변 폭 텍스트 스켈레톤

```yaml
id: skeleton-text-varied-widths
domain: loading
subdomain: "Skeletons"
term: "Natural Varied-Width Text Skeletons"
ko: "자연스러운 가변 폭 텍스트 스켈레톤"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "UI Polish Craft"
tags: ["skeleton", "typography", "natural", "스켈레톤디테일", "자연스러움"]
related_ids: ["one-skeleton", "skeleton-shimmer-tone", "skeleton-to-content-fade"]
```

- **summary**: 스켈레톤 텍스트 줄을 모두 100% 직사각형으로 맞추지 않고 첫 줄 85%, 둘째 줄 60%처럼 실제 문장 윤곽과 비슷하게 배치합니다.
- **why**: 네모 블록이 아니라 진짜 문단이 로드되고 있다는 시각적 기대감을 자연스럽게 형성합니다.
- **as_is**: 스켈레톤 3줄이 모두 똑같이 100% 너비라 딱딱한 회색 줄무늬처럼 보임
- **to_be**: 제목 55%, 본문 1줄 92%, 본문 2줄 68%로 실제 문장 길이에 맞춘 자연스러운 리듬 구현
- **prompt**: Vary skeleton text bar widths (e.g., 55% title, 92% line 1, 68% line 2) to mirror natural sentence silhouettes.

### Subtle Inline Refresh Indicator — 화면 유지형 인라인 새로고침 표시

```yaml
id: non-blocking-inline-refresh
domain: loading
subdomain: "Background Sync"
term: "Subtle Inline Refresh Indicator"
ko: "화면 유지형 인라인 새로고침 표시"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Dashboard UX"
tags: ["refresh", "non-blocking", "table", "새로고침", "데이터유지"]
related_ids: ["stale-while-revalidate", "visibility-of-system-status", "status-pill-live"]
```

- **summary**: 필터를 바꾸거나 데이터를 재조회할 때 기존 표 전체를 스켈레톤으로 지워버리지 않고, 기존 데이터를 옅게 유지하며 상단에 작은 갱신 인디케이터만 띄웁니다.
- **why**: 정렬 기준 하나 바꿀 때마다 화면 전체가 하얗게 깜빡이면 비교 맥락이 끊깁니다.
- **as_is**: 정렬 버튼을 누를 때마다 테이블 전체가 사라지고 스켈레톤으로 바뀌어 눈이 피로함
- **to_be**: 기존 테이블을 opacity-70으로 유지하면서 우상단 작은 스피너로 갱신 중임을 알리고 새 데이터로 부드럽게 교체
- **prompt**: When re-fetching filtered or sorted data, keep existing rows visible at subtle dimmed opacity with a small header spinner rather than wiping the table.

### Local-First Draft & Offline Queue — 로컬 우선 임시저장 및 재연결 동기화

```yaml
id: offline-queue-sync
domain: loading
subdomain: "Resilience"
term: "Local-First Draft & Offline Queue"
ko: "로컬 우선 임시저장 및 재연결 동기화"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Local-First Software"
tags: ["local-first", "offline", "draft", "로컬우선", "신뢰성"]
related_ids: ["retry-with-backoff", "autosave-indicator", "optimistic-ui"]
```

- **summary**: 네트워크가 불안정해도 사용자의 북마크·메모·필터 설정을 localStorage에 즉시 저장해 작업이 끊기지 않게 하고, 연결 복구 시 동기화합니다.
- **why**: 지하철이나 불안정한 Wi-Fi에서도 사용자가 입력한 내용이 절대 유실되지 않는다는 안도감을 줍니다.
- **as_is**: 오프라인 상태에서 체크한 항목이나 메모가 새로고침 한 번에 전부 사라짐
- **to_be**: 로컬 스토리지에 즉시 영속 저장하고 '오프라인 저장됨 · 연결 시 동기화' 상태 표시
- **prompt**: Persist user preferences, bookmarks, and drafts to local storage immediately so brief connectivity drops never lose user work.

### Explicit Timeout & Honest Escalation — 지연 임계점 초과 시 정직한 안내·재시도

```yaml
id: timeout-honest-fallback
domain: loading
subdomain: "Error Handling"
term: "Explicit Timeout & Honest Escalation"
ko: "지연 임계점 초과 시 정직한 안내·재시도"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: medium
source: "Resilient UX"
tags: ["timeout", "honesty", "retry", "타임아웃", "복구"]
related_ids: ["retry-with-backoff", "graceful-degradation", "determinate-progress"]
```

- **summary**: 로딩이 8초 이상 지연되면 '평소보다 응답이 느립니다'로 메시지를 전환하고, 15초 타임아웃 시 무한 대기를 끊고 명확한 '다시 시도' 버튼을 제시합니다.
- **why**: 무한정 돌아가는 스피너를 1분째 바라보게 두는 것보다 정직하게 상황을 알리고 제어권을 주는 편이 낫습니다.
- **as_is**: 서버가 응답하지 않는데 60초 넘게 스피너만 하염없이 돌고 있음
- **to_be**: 8초 경과 시 '응답이 지연되고 있습니다…', 15초 시 타임아웃 안내 + [다시 시도] 버튼 노출
- **prompt**: Escalate slow loads honestly: update status text after ~8s ('Taking longer than usual…') and surface a clear Retry action on timeout instead of spinning forever.

### 0ms Client-Side Interactive State — 클라이언트 즉시 반응 인터랙션 (0ms)

```yaml
id: perceived-instant-toggle
domain: loading
subdomain: "Micro-Performance"
term: "0ms Client-Side Interactive State"
ko: "클라이언트 즉시 반응 인터랙션 (0ms)"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: high
source: "Local-First / Doherty Threshold"
tags: ["0ms", "client-state", "instant", "즉각반응", "도허티"]
related_ids: ["doherty-threshold", "optimistic-ui", "instant-search-filtering"]
```

- **summary**: AS-IS/TO-BE 토글, 탭 전환, 로컬 검색, 정렬처럼 서버 왕복이 불필요한 조작은 전량 클라이언트 메모리에서 16ms(1프레임) 이내에 즉시 반영합니다.
- **why**: 400ms 이하 응답(도허티 임계값)을 넘어 16ms 즉각 반응이 나오면 도구가 손의 연장선처럼 느껴집니다.
- **as_is**: 단순 탭 전환이나 필터 정렬까지 매번 서버 라운드트립을 거쳐 400ms씩 뚝뚝 끊김
- **to_be**: 정적 JSON 데이터를 메모리에서 즉시 필터·정렬·토글해 1프레임(16ms) 안에 쾌적하게 반응
- **prompt**: Execute filter, sort, search, and AS-IS/TO-BE toggles purely in client state (<16ms) whenever the dataset fits comfortably in memory.

### Critical-Path First Rendering — 핵심 경로 우선 렌더링

```yaml
id: progressive-hydration-priority
domain: loading
subdomain: "Startup"
term: "Critical-Path First Rendering"
ko: "핵심 경로 우선 렌더링"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: medium
source: "Web Performance"
tags: ["tti", "critical-path", "bundle", "초기로드", "성능"]
related_ids: ["lazy-below-fold-media", "incremental-list-rendering", "perceived-latency"]
```

- **summary**: 초기 진입 시 검색창·도메인 탭·상단 12개 카드처럼 사용자가 바로 만질 요소만 최우선 마운트하고, 모달·무거운 차트·하단 카드는 필요 시점에 지연 로드합니다.
- **why**: TTI(Time to Interactive)가 빨라져 페이지가 열리자마자 바로 타이핑과 클릭이 먹힙니다.
- **as_is**: 페이지 진입 시 모달·모든 360개 카드·비표시 차트를 한꺼번에 초기화해 2초간 클릭이 안 먹힘
- **to_be**: 첫 화면 핵심 UI만 즉시 인터랙티브화하고 모달·추가 카드는 온디맨드로 가볍게 렌더링
- **prompt**: Prioritize Time-to-Interactive by mounting only the visible above-the-fold controls and initial card chunk on startup, deferring modals and off-screen items.

### Instant Local File Thumbnail Preview — 업로드 전 로컬 즉시 썸네일 미리보기

```yaml
id: optimistic-file-preview
domain: loading
subdomain: "Uploads"
term: "Instant Local File Thumbnail Preview"
ko: "업로드 전 로컬 즉시 썸네일 미리보기"
has_as_is_to_be: true
visual_archetype: arch-loading-perf
leverage: medium
source: "Chat & Social App UX"
tags: ["preview", "blob-url", "upload", "즉시미리보기", "업로드"]
related_ids: ["optimistic-ui", "file-dropzone-paste", "determinate-progress"]
```

- **summary**: 이미지를 첨부할 때 서버 업로드가 끝날 때까지 기다리지 않고 `URL.createObjectURL`로 0ms 만에 썸네일을 띄운 뒤 위에 얇은 업로드 진행 링을 겹쳐 보여줍니다.
- **why**: 내가 올바른 사진을 골랐는지 즉시 확인하면서 업로드를 기다릴 수 있습니다.
- **as_is**: 사진을 선택했는데 서버 업로드 3초가 끝날 때까지 빈 박스만 보여 무슨 사진인지 확인 불가
- **to_be**: 선택 즉시 로컬 썸네일을 표시하고 우상단에 미니 진행률 링 → 완료 시 체크 표시
- **prompt**: Render selected image uploads immediately via local object URLs with an overlaid compact progress ring until the server upload completes.

### Width-Stable Loading Button — 로딩 중 너비 고정 버튼

```yaml
id: button-width-stability
domain: loading
subdomain: "Stability"
term: "Width-Stable Loading Button"
ko: "로딩 중 너비 고정 버튼"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: medium
source: "UI Micro-Polish"
tags: ["button", "cls", "spinner", "너비고정", "안정성"]
related_ids: ["prevent-double-submit", "cls-layout-shift", "visibility-of-system-status"]
```

- **summary**: 버튼이 로딩 상태로 바뀔 때 텍스트가 스피너로 교체되며 버튼 가로 폭이 확 줄어들어 옆 버튼들이 들썩이는 현상을 막기 위해 텍스트를 투명(invisible) 유지하고 중앙에 스피너를 겹칩니다.
- **why**: 작은 버튼 하나가 덜컹거리는 순간 인터페이스 전체의 정밀감이 깨집니다.
- **as_is**: '저장하기' 버튼이 작은 스피너로 바뀌며 폭이 40px 줄어들어 옆 '취소' 버튼이 옆으로 밀림
- **to_be**: 원래 라벨을 opacity-0으로 유지해 폭을 1px도 바꾸지 않고 중앙에 스피너를 절대 배치
- **prompt**: Keep loading buttons width-stable by keeping the label invisible (opacity-0) in layout flow and centering the spinner over it.

### Screen-Reader Friendly Loading Announcements — 스크린리더 대응 로딩 상태 알림

```yaml
id: skeleton-accessibility
domain: loading
subdomain: "Accessibility"
term: "Screen-Reader Friendly Loading Announcements"
ko: "스크린리더 대응 로딩 상태 알림"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "WAI-ARIA Best Practices"
tags: ["aria-busy", "screen-reader", "skeleton", "접근성로딩", "ARIA"]
related_ids: ["aria-live-region", "one-skeleton", "reduced-motion"]
```

- **summary**: 스켈레톤 컨테이너에 `aria-busy='true'`를 지정하고 장식용 회색 블록은 `aria-hidden='true'`로 숨겨 스크린리더가 빈 박스를 10번 읽지 않고 '불러오는 중' 한 번만 안내하게 합니다.
- **why**: 시각장애 사용자에게 로딩 중이라는 상태와 완료 시점을 소음 없이 정확히 전달합니다.
- **as_is**: 스켈레톤 회색 블록이 스크린리더에 무의미한 빈 요소로 반복 읽히거나 로딩 여부를 안 알려줌
- **to_be**: 컨테이너 aria-busy='true' + 스켈레톤 aria-hidden='true' + sr-only 상태 텍스트로 깔끔히 안내
- **prompt**: Mark loading containers with aria-busy='true', hide decorative skeleton blocks with aria-hidden='true', and provide a concise sr-only status message.

### Tactile Pull-to-Refresh Threshold — 임계점 피드백형 당겨서 새로고침

```yaml
id: pull-to-refresh-feedback
domain: loading
subdomain: "Mobile Loading"
term: "Tactile Pull-to-Refresh Threshold"
ko: "임계점 피드백형 당겨서 새로고침"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "iOS / Android Native Patterns"
tags: ["pull-to-refresh", "mobile", "gesture", "당겨서새로고침", "제스처"]
related_ids: ["non-blocking-inline-refresh", "spring-physics", "thumb-zone"]
```

- **summary**: 모바일 피드를 아래로 당길 때 당긴 거리에 비례해 원형 화살표가 채워지다가 임계점을 넘는 순간 미세 틱(회전/햅틱)으로 '놓으면 갱신됨'을 명확히 알립니다.
- **why**: 얼마나 더 당겨야 새로고침이 발동하는지 직관적으로 체감할 수 있습니다.
- **as_is**: 어느 정도 당겨야 새로고침이 걸리는지 감이 없어 너무 약하게 당기거나 끝없이 당김
- **to_be**: 당김 비례 진행 링 → 임계점 도달 시 아이콘 전환으로 확실한 발동 신호 제공
- **prompt**: Give pull-to-refresh gestures progressive pull resistance and a clear visual threshold snap so users know the exact release point.

### font-display: swap + Metric-Matched Fallback — 웹폰트 무중단 표시(swap) 및 폴백 매칭

```yaml
id: graceful-font-loading
domain: loading
subdomain: "Typography Perf"
term: "font-display: swap + Metric-Matched Fallback"
ko: "웹폰트 무중단 표시(swap) 및 폴백 매칭"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "Web Font Performance"
tags: ["foit", "fout", "font-display", "웹폰트", "CLS"]
related_ids: ["cls-layout-shift", "font-pairing-restraint", "perceived-latency"]
```

- **summary**: 웹폰트가 다운로드될 때까지 글자가 아예 안 보이는 FOIT(보이지 않는 텍스트 깜빡임)를 막기 위해 `font-display: swap`과 시스템 폴백 서체를 함께 지정합니다.
- **why**: 네트워크가 느린 모바일에서도 0.2초 만에 텍스트를 바로 읽을 수 있습니다.
- **as_is**: 웹폰트가 2초간 다운로드되는 동안 화면의 모든 글자가 투명하게 비어 있음(FOIT)
- **to_be**: font-display: swap + Pretendard Variable 동적 서브셋으로 첫 페인트부터 즉시 텍스트 가독
- **prompt**: Use font-display: swap with dynamic-subset variable fonts (e.g., Pretendard Variable) and clean system fallbacks to eliminate invisible text (FOIT).

### Viewport-Matched Skeleton Count — 뷰포트 분량 일치 스켈레톤 개수

```yaml
id: chunked-skeleton-count
domain: loading
subdomain: "Skeletons"
term: "Viewport-Matched Skeleton Count"
ko: "뷰포트 분량 일치 스켈레톤 개수"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: medium
source: "Loading UX"
tags: ["skeleton", "viewport", "count", "스켈레톤개수", "균형"]
related_ids: ["one-skeleton", "cls-layout-shift", "above-the-fold"]
```

- **summary**: 로딩 중 스켈레톤 카드를 1개만 띄워 빈약하게 만들거나 50개씩 띄우지 않고, 첫 뷰포트를 자연스럽게 채우는 6~9개(그리드 2~3행)만 표시합니다.
- **why**: 실제 첫 화면 밀도와 동일한 기대감을 주면서 불필요한 애니메이션 부하를 줄입니다.
- **as_is**: 3열 카드 그리드인데 스켈레톤을 1개만 띄워 어색하거나 30개를 띄워 스크롤바가 길어짐
- **to_be**: 첫 뷰포트를 채우는 6개(3×2) 일치 스켈레톤만 깔끔하게 표시
- **prompt**: Render just enough skeleton cards to fill the visible viewport (e.g., 6 cards in a 3×2 grid) rather than 1 lone card or dozens off-screen.

### Cancelable Long-Running Operations — 장시간 작업 중단(Cancel) 버튼 제공

```yaml
id: cancelable-long-request
domain: loading
subdomain: "User Control"
term: "Cancelable Long-Running Operations"
ko: "장시간 작업 중단(Cancel) 버튼 제공"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Nielsen Heuristic #3"
tags: ["cancel", "abort", "control", "작업중단", "통제권"]
related_ids: ["streaming-token-ui", "determinate-progress", "user-control-freedom"]
```

- **summary**: AI 생성, 대용량 업로드, 무거운 내보내기 등 3초 이상 걸리는 작업에는 항상 안전하게 중단할 수 있는 '취소/중지' 버튼을 함께 노출합니다.
- **why**: 잘못된 조건으로 실행했을 때 끝날 때까지 강제로 기다려야 하는 무력감을 없앱니다.
- **as_is**: 잘못된 파일을 올렸는데 취소 버튼이 없어 500MB 업로드가 끝날 때까지 기다린 뒤 삭제해야 함
- **to_be**: 진행 바 바로 옆에 [취소] 버튼을 제공해 클릭 즉시 AbortController로 요청 중단 및 원복
- **prompt**: Pair every multi-second upload, export, or AI generation with an accessible Cancel/Stop button wired to AbortController.

### Non-Disruptive New-Content Pill — 스크롤 보존형 '새 항목 보기' 알약

```yaml
id: background-tab-sync
domain: loading
subdomain: "Freshness"
term: "Non-Disruptive New-Content Pill"
ko: "스크롤 보존형 '새 항목 보기' 알약"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "X / Social Feed UX"
tags: ["feed", "realtime", "pill", "새글알림", "스크롤보존"]
related_ids: ["cls-layout-shift", "user-control-freedom", "stale-while-revalidate"]
```

- **summary**: 피드나 로그를 읽고 있는 도중 새 항목이 도착했을 때 자동으로 맨 위에 밀어 넣어 읽던 글을 아래로 튕겨내지 않고, 상단에 '새 항목 3개 ↑' 플로팅 알약을 띄워 사용자가 원할 때 반영합니다.
- **why**: 글을 읽는 도중 화면이 갑자기 아래로 밀려 내려가는 레이아웃 점프 짜증을 완벽히 막습니다.
- **as_is**: 새 로그가 들어올 때마다 위에서 밀어내어 방금 읽고 있던 줄이 화면 밖으로 도망감
- **to_be**: 읽고 있는 스크롤 위치는 고정하고 상단에 [↑ 새 업데이트 3건] 알약을 띄워 클릭 시 반영
- **prompt**: When new real-time feed items arrive while scrolled down, show a floating 'N new items ↑' pill instead of prepending rows and shifting the user's reading position.

### Asymptotic Progress Trickle (Never Freeze at 0%) — 초기 즉시 반응 진행 바 (0% 정지 방지)

```yaml
id: perceived-progress-trickle
domain: loading
subdomain: "Waiting Psychology"
term: "Asymptotic Progress Trickle (Never Freeze at 0%)"
ko: "초기 즉시 반응 진행 바 (0% 정지 방지)"
has_as_is_to_be: false
visual_archetype: arch-loading-perf
leverage: medium
source: "Waiting Psychology / NProgress"
tags: ["progress", "trickle", "psychology", "진행바심리", "즉각피드백"]
related_ids: ["determinate-progress", "top-progress-bar", "perceived-latency"]
```

- **summary**: 실제 퍼센트 계산이 불가능한 라우트 전환 등에서 0%에 멈춰 있게 두지 않고 즉시 15%까지 움직인 뒤 완만히 감속하다 완료 시 100%로 마감합니다.
- **why**: 0%에 1초 멈춰 있으면 '안 눌렸나?' 싶지만, 즉각 전진하기 시작하면 시스템이 일하고 있다고 느낍니다.
- **as_is**: 진행 바가 0%에서 3초간 꼼짝 않다가 갑자기 100%로 끝나 대기 중 멈춘 것처럼 보임
- **to_be**: 시작 즉시 부드럽게 전진하고 감속 곡선으로 이어지다 응답 도착 시 100%로 깔끔히 완료
- **prompt**: For indeterminate route/export progress bars, move off 0% immediately with an asymptotic trickle and snap cleanly to 100% upon completion.

## 08. 마이크로인터랙션·모션 (`motion`) — 30개

> 스프링 물리, 이징 곡선, 100~300ms 예산, 모션 축소 설정, 촉각 피드백

### Spring Physics over Linear Timing — 선형 대신 스프링 물리 모션 (Spring Physics)

```yaml
id: spring-physics
domain: motion
subdomain: "Physics"
term: "Spring Physics over Linear Timing"
ko: "선형 대신 스프링 물리 모션 (Spring Physics)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: high
source: "Apple HIG / Framer Motion"
tags: ["spring", "physics", "natural", "스프링모션", "물리감"]
related_ids: ["easing-curves", "interruptible-animation", "duration-budget"]
```

- **summary**: 기계적으로 일정 속도로 움직이다 뚝 멈추는 linear 애니메이션 대신, 질량·탄성·감쇠가 느껴지는 스프링 물리 곡선으로 자연스럽고 생동감 있는 전환을 만듭니다.
- **why**: 스프링 모션은 중간에 방향을 바꿔도 속도를 보존하며 자연스럽게 이어져 고급 앱의 촉각감을 만듭니다.
- **as_is**: 드로어나 토글이 linear로 로봇처럼 뻣뻣하게 움직이다 뚝 멈춤
- **to_be**: 부드러운 가속과 미세한 감속 안착(cubic-bezier / spring)으로 탄력 있고 자연스럽게 정지
- **prompt**: Use spring physics or responsive ease-out curves instead of mechanical linear transitions for toggles, sheets, and interactive elements.

### Asymmetric Ease-Out (Enter) vs Ease-In (Exit) — 등장은 빠르게 감속(Ease-Out), 퇴장은 가속(Ease-In)

```yaml
id: easing-curves
domain: motion
subdomain: "Timing"
term: "Asymmetric Ease-Out (Enter) vs Ease-In (Exit)"
ko: "등장은 빠르게 감속(Ease-Out), 퇴장은 가속(Ease-In)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: high
source: "Material Motion / Emil Kowalski"
tags: ["easing", "cubic-bezier", "enter-exit", "이징곡선", "모션"]
related_ids: ["spring-physics", "duration-budget", "choreography-stagger"]
```

- **summary**: 모달·팝오버가 나타날 때는 빠르게 출발해 부드럽게 안착하는 `ease-out`(200ms)으로 즉각 응답성을 주고, 닫힐 때는 더 빠르게(`ease-in`, 150ms) 사라지게 합니다.
- **why**: 열릴 때 느리게 출발하면 앱이 둔해 보이고, 닫힐 때 질질 끌면 사용자의 다음 행동을 방해합니다.
- **as_is**: 모달이 열리고 닫힐 때 모두 느린 500ms ease-in-out을 써서 답답하고 굼떠 보임
- **to_be**: 등장 200ms cubic-bezier(0.16, 1, 0.3, 1), 퇴장 140ms ease-in으로 경쾌하고 빠른 리듬 구현
- **prompt**: Use snappy ease-out (180–220ms) for entering overlays and faster ease-in (120–150ms) for exits so UI feels immediately responsive and never lingers.

### Micro-Interaction Duration Budget (100–300ms) — 마이크로인터랙션 시간 예산 (100~300ms)

```yaml
id: duration-budget
domain: motion
subdomain: "Timing"
term: "Micro-Interaction Duration Budget (100–300ms)"
ko: "마이크로인터랙션 시간 예산 (100~300ms)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: high
source: "Material Motion / Emil Kowalski"
tags: ["duration", "speed", "snappy", "모션속도", "타이밍"]
related_ids: ["easing-curves", "doherty-threshold", "reduced-motion"]
```

- **summary**: 버튼·호버·토글 같은 작은 반응은 100~150ms, 모달·아코디언·탭 이동은 200~300ms 이내로 제한해 사용자가 애니메이션을 기다리지 않게 합니다.
- **why**: 400ms가 넘는 UI 애니메이션은 처음 1번만 예쁘고, 매일 쓰는 도구에서는 심각한 피로 요인이 됩니다.
- **as_is**: 호버와 아코디언에 600ms~800ms 전환을 걸어 클릭할 때마다 화면이 느릿느릿 따라옴
- **to_be**: 호버·토글 120ms, 아코디언·모달 200ms로 빠르고 정밀한 반응 속도 유지
- **prompt**: Keep UI animation durations tight: 100–150ms for hover/toggle states and 180–260ms for drawers, modals, and layout transitions.

### Respecting prefers-reduced-motion — 모션 축소 설정(prefers-reduced-motion) 준수

```yaml
id: reduced-motion
domain: motion
subdomain: "Accessibility"
term: "Respecting prefers-reduced-motion"
ko: "모션 축소 설정(prefers-reduced-motion) 준수"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "WCAG 2.3.3 / OS Accessibility"
tags: ["reduced-motion", "vestibular", "a11y", "모션축소", "접근성"]
related_ids: ["duration-budget", "skeleton-shimmer-tone", "status-pill-live"]
```

- **summary**: OS에서 '동작 줄이기'를 켠 사용자에게는 큰 슬라이드·줌·패럴랙스 이동을 제거하고 단순 짧은 페이드(또는 즉시 전환)로 대체해 어지럼증을 예방합니다.
- **why**: 전정기관 민감 사용자는 과도한 줌·슬라이드 모션만으로 멀미와 두통을 겪을 수 있습니다.
- **as_is**: OS 모션 축소가 켜져 있는데도 카드가 크게 날아오고 무한 바운스 애니메이션이 계속 재생됨
- **to_be**: @media (prefers-reduced-motion: reduce)에서 이동·반복 모션을 끄고 깔끔한 즉시 전환 제공
- **prompt**: Honor @media (prefers-reduced-motion: reduce) by disabling parallax, bounce, and large translate animations in favor of instant or minimal opacity fades.

### Interruptible & Re-Targetable Transitions — 중단·재조준 가능한 애니메이션

```yaml
id: interruptible-animation
domain: motion
subdomain: "Responsiveness"
term: "Interruptible & Re-Targetable Transitions"
ko: "중단·재조준 가능한 애니메이션"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "Apple WWDC — Designing Fluid Interfaces"
tags: ["interruptible", "responsive", "fluid", "중단가능", "반응성"]
related_ids: ["spring-physics", "duration-budget", "user-control-freedom"]
```

- **summary**: 애니메이션이 재생되는 도중 사용자가 반대 버튼(예: AS-IS → TO-BE → AS-IS 연타)을 눌러도 끝날 때까지 입력을 잠그지 않고 현재 위치에서 즉시 새 목표로 방향을 틉니다.
- **why**: 전환 중에 클릭을 씹으면 사용자는 앱이 버벅이거나 고장 났다고 느낍니다.
- **as_is**: 토글 애니메이션 0.4초 동안 클릭이 잠겨 연타하면 입력이 무시되거나 뚝 튐
- **to_be**: CSS transition / 스프링 기반 상태 구동으로 중간에 언제든 연타해도 현재 지점에서 매끄럽게 반전
- **prompt**: Ensure all UI transitions are interruptible: never lock user input while an animation finishes; re-target smoothly from the current frame.

### Subtle Tactile Press Feedback (active:scale-98) — 미세 눌림 촉각 피드백 (active:scale-[0.98])

```yaml
id: tactile-button-press
domain: motion
subdomain: "Micro-Interaction"
term: "Subtle Tactile Press Feedback (active:scale-98)"
ko: "미세 눌림 촉각 피드백 (active:scale-[0.98])"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Emil Kowalski / Tactile UI"
tags: ["tactile", "scale", "press", "촉각감", "버튼"]
related_ids: ["hover-surface-shift", "inner-highlight-bevel", "duration-budget"]
```

- **summary**: 버튼이나 카드를 누르는 순간(active) scale(0.97~0.98)로 2~3% 미세하게 들어가 물리적 스위치처럼 확실한 눌림 감각을 전달합니다.
- **why**: 과하면(0.85) 장난감 같지만 0.98의 미세한 눌림은 클릭이 확실히 접수됐다는 쾌감을 줍니다.
- **as_is**: 버튼을 눌러도 시각적 눌림 변화가 전혀 없어 클릭이 됐는지 감이 안 옴
- **to_be**: active:scale-[0.98] + 미세 명도 변화(100ms)로 탄탄하고 즉각적인 물리 스위치 감각 제공
- **prompt**: Add subtle tactile press feedback (active:scale-[0.98] with 100ms transition) to primary buttons and toggle pills.

### Sliding Active Indicator (Shared Element) — 슬라이딩 활성 탭 인디케이터

```yaml
id: shared-element-pill
domain: motion
subdomain: "Continuity"
term: "Sliding Active Indicator (Shared Element)"
ko: "슬라이딩 활성 탭 인디케이터"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: high
source: "iOS Segmented Control / Framer"
tags: ["sliding-pill", "tabs", "continuity", "슬라이딩탭", "연속성"]
related_ids: ["segmented-control-switching", "active-nav-indicator", "spring-physics"]
```

- **summary**: 세그먼트 컨트롤이나 탭을 바꿀 때 활성 배경 알약이 뚝 사라지고 나타나는 대신 이전 탭에서 새 탭으로 매끄럽게 미끄러져 이동합니다.
- **why**: 공간 연속성이 유지되어 사용자가 시선을 놓치지 않고 상태 변화를 직관적으로 이해합니다.
- **as_is**: AS-IS에서 TO-BE로 바꿀 때 배경색이 0ms로 뚝 끊기며 바뀜
- **to_be**: 활성 필이 200ms ease-out으로 좌우로 미끄러져 이동하며 매끄러운 상태 전환 전달
- **prompt**: Animate segmented control and tab indicators with a smooth sliding active pill (200ms ease-out) to reinforce spatial continuity.

### Trigger-Origin Scale Animation — 트리거 기준점(transform-origin) 전개 모션

```yaml
id: origin-aware-popover
domain: motion
subdomain: "Spatial Logic"
term: "Trigger-Origin Scale Animation"
ko: "트리거 기준점(transform-origin) 전개 모션"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Emil Kowalski / Radix UI"
tags: ["transform-origin", "popover", "spatial", "기준점", "전개"]
related_ids: ["popover-over-modal", "easing-curves", "surface-elevation-layers"]
```

- **summary**: 팝오버나 드롭다운이 화면 허공에서 둥둥 뜨는 대신, 클릭한 버튼 쪽 모서리를 transform-origin으로 삼아 scale(0.95)→scale(1)로 자연스럽게 펼쳐집니다.
- **why**: 어느 버튼에서 이 메뉴가 열렸는지 인과관계가 눈으로 즉각 연결됩니다.
- **as_is**: 우상단 버튼을 눌렀는데 드롭다운이 중앙 기준 scale(0.5)에서 과하게 커지며 어색하게 뜸
- **to_be**: origin-top-right에서 scale(0.96) + opacity 0 → scale(1) + opacity 1 (150ms)로 정밀하게 전개
- **prompt**: Animate popovers and menus from their trigger edge (transform-origin + subtle 0.96->1.0 scale + fade) so cause and effect stay spatially linked.

### GPU-Composited Properties Only (transform/opacity) — GPU 합성 속성 전용 애니메이션 (transform/opacity)

```yaml
id: gpu-composited-only
domain: motion
subdomain: "Performance"
term: "GPU-Composited Properties Only (transform/opacity)"
ko: "GPU 합성 속성 전용 애니메이션 (transform/opacity)"
has_as_is_to_be: false
visual_archetype: arch-motion-physics
leverage: high
source: "Browser Rendering Pipeline"
tags: ["60fps", "transform", "gpu", "성능최적화", "리플로우방지"]
related_ids: ["cls-layout-shift", "duration-budget", "spring-physics"]
```

- **summary**: 애니메이션에서 레이아웃 재계산(Reflow)을 유발하는 top/left/width/height 대신, GPU 합성 레이어에서 60fps로 도는 transform과 opacity만 애니메이션합니다.
- **why**: 모바일 저사양 기기에서도 뚝뚝 끊기는 쟁크(Jank) 없이 매끄러운 프레임 레이트를 유지합니다.
- **as_is**: width·margin-left를 애니메이션해 매 프레임 레이아웃이 재계산되어 모바일에서 버벅임
- **to_be**: transform: translate3d/scale과 opacity만 전환해 60fps 실크처럼 부드러운 모션 유지
- **prompt**: Animate exclusively GPU-composited properties (transform, opacity) rather than layout-triggering properties (top, left, width, margin) to guarantee 60fps.

### Restrained Staggered Entrance (20–40ms) — 절제된 순차 등장 (Stagger 20~40ms)

```yaml
id: choreography-stagger
domain: motion
subdomain: "Choreography"
term: "Restrained Staggered Entrance (20–40ms)"
ko: "절제된 순차 등장 (Stagger 20~40ms)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "Material Motion Choreography"
tags: ["stagger", "choreography", "list", "순차등장", "리듬"]
related_ids: ["duration-budget", "reduced-motion", "easing-curves"]
```

- **summary**: 목록이나 카드가 등장할 때 항목 간 20~40ms의 아주 짧은 시차(총 지연 200ms 상한)만 두어 시선을 자연스럽게 유도합니다.
- **why**: 항목당 150ms씩 지연시키면 10번째 카드가 1.5초 뒤에 나타나 사용자를 화나게 만들지만, 25ms 시차는 우아하고 빠릅니다.
- **as_is**: 카드 12장에 각 150ms 스태거를 걸어 마지막 카드가 1.8초 뒤에나 나타남
- **to_be**: 항목당 25ms, 최대 180ms 상한의 미세 스태거로 빠르고 리드미컬하게 전개
- **prompt**: If staggering list entrances, keep per-item delay ultra-short (20–35ms) and cap total stagger under 200ms so users never wait for content.

### Smooth Grid-Row Accordion Transition — CSS Grid 기반 부드러운 아코디언 전개

```yaml
id: accordion-smooth-height
domain: motion
subdomain: "Disclosure"
term: "Smooth Grid-Row Accordion Transition"
ko: "CSS Grid 기반 부드러운 아코디언 전개"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "Modern CSS Motion"
tags: ["accordion", "grid-template-rows", "disclosure", "아코디언", "전개"]
related_ids: ["progressive-disclosure", "duration-budget", "chevron-rotation"]
```

- **summary**: 아코디언을 열 때 max-height: 9999px 꼼수로 타이밍이 어긋나게 만들지 않고, `grid-template-rows: 0fr → 1fr`로 콘텐츠 실제 높이에 딱 맞춰 부드럽게 여닫습니다.
- **why**: 높이가 다른 항목들도 모두 정확히 200ms 안에 매끄럽게 열리고 닫힙니다.
- **as_is**: 아코디언이 0ms로 뚝 열리거나 max-height 꼼수로 닫힐 때 0.3초 딜레이가 생김
- **to_be**: grid-template-rows: 0fr -> 1fr (200ms ease-out) + 셰브론 180도 회전으로 정밀하게 개폐
- **prompt**: Animate accordions smoothly to intrinsic height using CSS grid-template-rows (0fr -> 1fr) over 200ms ease-out paired with a rotating chevron.

### Directional Chevron Rotation (0° ↔ 180°) — 열림·닫힘 방향 셰브론 회전

```yaml
id: chevron-rotation
domain: motion
subdomain: "Micro-Signifiers"
term: "Directional Chevron Rotation (0° ↔ 180°)"
ko: "열림·닫힘 방향 셰브론 회전"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "UI Micro-Interactions"
tags: ["chevron", "rotation", "signifier", "셰브론", "상태전환"]
related_ids: ["accordion-smooth-height", "signifier", "full-row-clickable"]
```

- **summary**: 드롭다운·아코디언이 열릴 때 아래쪽 화살표(▾)가 180도 부드럽게 회전해(▴) 현재 펼쳐진 상태이며 다시 누르면 접힌다는 물리적 인과를 전달합니다.
- **why**: 정적인 아이콘 교체보다 회전 전환이 상태 변화를 훨씬 직관적으로 인지시킵니다.
- **as_is**: 아코디언이 열려 있는데도 화살표가 여전히 아래를 가리키고 있어 상태 구분이 모호함
- **to_be**: 열림 시 transition-transform 180deg 회전으로 접기 가능 상태를 직관적으로 암시
- **prompt**: Rotate disclosure chevrons smoothly (0deg -> 180deg over 180ms) to reflect open/closed state.

### Restrained Horizontal Shake on Invalid Input — 오류 시 절제된 미세 가로 흔들림(Shake)

```yaml
id: error-shake-micro
domain: motion
subdomain: "Feedback"
term: "Restrained Horizontal Shake on Invalid Input"
ko: "오류 시 절제된 미세 가로 흔들림(Shake)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "macOS Login / iOS Passcode UX"
tags: ["shake", "error", "feedback", "오류피드백", "마이크로모션"]
related_ids: ["inline-validation", "reduced-motion", "constructive-error-message"]
```

- **summary**: 비밀번호나 인증번호가 틀렸을 때 입력창이 좌우 4~6px만 짧게(300ms) 흔들리며 '고개를 젓는' 직관적 거부 신호를 줍니다.
- **why**: 긴 경고문을 읽기 전에도 0.2초 만에 입력이 거절되었음을 본능적으로 알아차립니다.
- **as_is**: 잘못된 코드를 입력했는데 작은 빨간 글씨만 조용히 바뀌어 실패한 줄 모르고 기다림
- **to_be**: 300ms 미세 가로 흔들림(±5px) + 붉은 테두리 + 명확한 원인 문구 병행 (reduced-motion 시 흔들림 생략)
- **prompt**: Pair invalid passcode/PIN submissions with a brief, subtle horizontal shake (±5px, 300ms) alongside clear inline error text, disabled under prefers-reduced-motion.

### State-Morphing Action Icons — 상태 변형 아이콘 (복사→체크, 재생→일시정지)

```yaml
id: morphing-icon-state
domain: motion
subdomain: "Micro-Interaction"
term: "State-Morphing Action Icons"
ko: "상태 변형 아이콘 (복사→체크, 재생→일시정지)"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Micro-Interaction Craft"
tags: ["icon-morph", "copy", "play-pause", "아이콘전환", "피드백"]
related_ids: ["copy-to-clipboard", "tactile-button-press", "duration-budget"]
```

- **summary**: 복사→체크, 재생→일시정지, 북마크 빈 하트→채운 하트처럼 이진 상태가 바뀔 때 150ms scale/opacity 모핑으로 산뜻한 완료 쾌감을 줍니다.
- **why**: 작은 디테일이지만 사용자가 도구를 만지는 즐거움과 신뢰감을 크게 높입니다.
- **as_is**: 아이콘이 무뚝뚝하게 0ms로 바뀌거나 아예 바뀌지 않아 클릭 반응을 체감하기 어려움
- **to_be**: 복사 아이콘이 150ms scale-in 체크 아이콘으로 산뜻하게 전환된 뒤 부드럽게 원복
- **prompt**: Use crisp 150ms scale/opacity icon transitions when toggling binary action states (Copy -> Check, Play -> Pause, Bookmark).

### Subtle Hover Elevation vs Bouncy Jump — 과한 점프 대신 미세 호버 리프트

```yaml
id: hover-lift-restraint
domain: motion
subdomain: "Cards"
term: "Subtle Hover Elevation vs Bouncy Jump"
ko: "과한 점프 대신 미세 호버 리프트"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Modern UI Polish"
tags: ["hover", "card", "lift", "호버효과", "절제"]
related_ids: ["hover-surface-shift", "soft-layered-shadows", "hairline-border"]
```

- **summary**: 클릭 가능한 카드에 마우스를 올렸을 때 10px씩 요란하게 튀어 오르지 않고, 테두리 명도 강화 + 미세한 1~2px 상승 또는 그림자 한 단계 상승으로 품격 있게 반응합니다.
- **why**: 과도한 hover scale(1.08)은 인접 카드를 가리고 화면 전체가 흔들려 정신없어 보입니다.
- **as_is**: 카드 호버 시 scale(1.08) + translateY(-10px)로 크게 튀어 올라 옆 카드를 침범하고 어지러움
- **to_be**: border-slate-300 + 미세 그림자 증가(150ms)로 차분하고 정밀한 인터랙션 피드백 제공
- **prompt**: Keep card hover effects refined: strengthen border contrast and elevate shadow subtly (or translateY -1 to -2px) rather than jarring zoom jumps.

### Crisp Instant Focus Ring Arrival — 키보드 포커스 링 즉각 반응

```yaml
id: focus-transition-clarity
domain: motion
subdomain: "Controls"
term: "Crisp Instant Focus Ring Arrival"
ko: "키보드 포커스 링 즉각 반응"
has_as_is_to_be: false
visual_archetype: bespoke-focus-ring
leverage: medium
source: "Keyboard Navigation UX"
tags: ["focus", "keyboard", "instant", "포커스반응", "키보드"]
related_ids: ["focus-ring-visible", "duration-budget", "hover-surface-shift"]
```

- **summary**: Tab 키로 빠르게 이동할 때 포커스 링이 느리게 페이드인되면 현재 위치를 놓치므로, 포커스 링은 0~80ms 이내로 즉각 나타나게 합니다.
- **why**: 빠른 키보드 탐색에서는 장식적 지연보다 즉각적 위치 파악이 최우선입니다.
- **as_is**: 포커스 링에 300ms transition을 걸어 Tab을 빠르게 누르면 링이 뒤처져 따라옴
- **to_be**: outline/ring 표시를 0~75ms 이내 즉각 반영해 초고속 Tab 이동에도 선명히 추적
- **prompt**: Render keyboard :focus-visible rings instantaneously (<=75ms) so rapid Tab navigation never lags behind the user.

### User-Controlled Demo Auto-Cycle (Play/Pause) — 사용자 제어형 데모 자동 전환 (재생/일시정지)

```yaml
id: auto-play-toggle-control
domain: motion
subdomain: "Demos"
term: "User-Controlled Demo Auto-Cycle (Play/Pause)"
ko: "사용자 제어형 데모 자동 전환 (재생/일시정지)"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: high
source: "WCAG 2.2.2 (Pause, Stop, Hide)"
tags: ["autoplay", "pause", "control", "자동전환", "통제권"]
related_ids: ["reduced-motion", "user-control-freedom", "segmented-control-switching"]
```

- **summary**: AS-IS ↔ TO-BE 비교 카드에서 수동 토글을 기본으로 두되, 자동 비교 재생(Play/Pause) 버튼을 제공해 사용자가 원할 때만 루프 비교하고 클릭 시 즉시 멈추게 합니다.
- **why**: 화면의 카드 24개가 동시에 제멋대로 깜빡이면 어지럽고 WCAG 2.2.2 위반이 되므로 사용자 주도 제어가 정석입니다.
- **as_is**: 페이지의 모든 비교 카드가 동의 없이 무한 자동 깜빡임을 돌려 눈이 어지럽고 읽기 방해됨
- **to_be**: 명시적 AS-IS/TO-BE 토글이 기본이고, 원하는 카드에서만 '자동 비교 ▶/⏸' 버튼으로 루프 재생
- **prompt**: Default before/after comparison demos to manual toggling with an optional per-card Play/Pause auto-cycle button, never auto-flashing all cards simultaneously.

### Reading Progress Indicator Bar — 스크롤 연동 읽기 진행 바

```yaml
id: scroll-linked-progress
domain: motion
subdomain: "Scroll"
term: "Reading Progress Indicator Bar"
ko: "스크롤 연동 읽기 진행 바"
has_as_is_to_be: false
visual_archetype: arch-motion-physics
leverage: medium
source: "Editorial Web UX"
tags: ["scroll-progress", "reading", "indicator", "진행바", "스크롤"]
related_ids: ["sticky-toc-scrollspy", "top-progress-bar", "gpu-composited-only"]
```

- **summary**: 긴 아티클이나 가이드 상단 헤더 밑에 `transform: scaleX()` 기반 2px 진행 바를 두어 현재 어느 정도 읽었는지 조용히 시각화합니다.
- **why**: 브라우저 스크롤바가 숨겨지는 모바일·macOS 환경에서도 문서 전체 분량 대비 현재 위치를 쉽게 가늠합니다.
- **as_is**: 긴 아티클에서 스크롤바가 얇게 숨겨져 앞으로 얼마나 더 읽어야 하는지 감이 안 옴
- **to_be**: 헤더 하단 2px scaleX 진행 바로 GPU 가속 60fps 읽기 진척도 표시
- **prompt**: Add a 2px scaleX reading-progress bar tucked under the sticky header on long-form guides without triggering layout reflow.

### Directional Step Transition (Forward → / Back ←) — 진행 방향 일치 슬라이드 전환

```yaml
id: directional-slide-continuity
domain: motion
subdomain: "Spatial Logic"
term: "Directional Step Transition (Forward → / Back ←)"
ko: "진행 방향 일치 슬라이드 전환"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "Spatial UI Design"
tags: ["stepper", "direction", "spatial", "방향성", "위자드"]
related_ids: ["stepper-progress-nav", "multi-step-form", "easing-curves"]
```

- **summary**: 다단계 폼이나 캐러셀에서 '다음'을 누르면 오른쪽에서 왼쪽으로, '이전'을 누르면 왼쪽에서 오른쪽으로 들어오게 해 공간 지도를 일관되게 유지합니다.
- **why**: 이전 단계로 돌아가는데 오른쪽에서 새 화면이 나오면 사용자가 앞으로 갔는지 뒤로 갔는지 혼란스럽습니다.
- **as_is**: '이전' 버튼을 눌렀는데도 화면이 항상 같은 방향(오른쪽)에서 밀려들어와 방향감이 깨짐
- **to_be**: 다음 단계는 +X에서 진입, 이전 단계는 -X에서 진입해 직관적인 공간 타임라인 유지
- **prompt**: Match slide transition direction to navigation polarity: enter from the right on Next and from the left on Back.

### Subtle 0.96→1.0 Modal Entrance (Never 0→1) — 모달 미세 스케일 등장 (0.96→1.0)

```yaml
id: modal-scale-subtle
domain: motion
subdomain: "Overlays"
term: "Subtle 0.96→1.0 Modal Entrance (Never 0→1)"
ko: "모달 미세 스케일 등장 (0.96→1.0)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Emil Kowalski / Apple HIG"
tags: ["modal", "scale", "polish", "모달모션", "절제"]
related_ids: ["easing-curves", "backdrop-scrim", "origin-aware-popover"]
```

- **summary**: 모달이 열릴 때 0에서 100%로 풍선처럼 터져 나오지 않고, `scale(0.96) + translateY(6px) + opacity(0)`에서 `1`로 180ms 만에 차분하고 단단하게 안착합니다.
- **why**: 작은 거리(4~6%)의 변화만으로도 충분한 공간감과 고급스러운 무게감을 전달할 수 있습니다.
- **as_is**: 모달이 scale(0.3)에서 크게 튕기며 열려(bounce) 유치하고 느려 보임
- **to_be**: opacity 0 + scale(0.96) + translateY(6px) -> 1 (180ms ease-out)로 정제된 등장
- **prompt**: Animate modals with a subtle entrance (scale 0.96 -> 1, translateY 6px -> 0, opacity 0 -> 1 over 180ms ease-out) instead of dramatic zoom or bounce.

### Smooth List Insertion & Removal — 목록 항목 추가·삭제 시 부드러운 공간 정돈

```yaml
id: optimistic-list-reorder
domain: motion
subdomain: "Layout Motion"
term: "Smooth List Insertion & Removal"
ko: "목록 항목 추가·삭제 시 부드러운 공간 정돈"
has_as_is_to_be: true
visual_archetype: arch-motion-physics
leverage: medium
source: "FLIP Animation Technique"
tags: ["flip", "list", "delete", "목록전환", "연속성"]
related_ids: ["undo-toast", "gpu-composited-only", "duration-budget"]
```

- **summary**: 목록에서 항목을 삭제하거나 필터가 바뀔 때 아래 항목들이 0ms로 툭 올라오지 않고 180ms 동안 부드럽게 빈자리를 채워 어떤 항목이 사라졌는지 추적하게 돕습니다.
- **why**: 순간이동처럼 행이 사라지면 내가 정말 원하는 행을 지웠는지 확인하기 어렵습니다.
- **as_is**: 삭제 클릭과 동시에 목록이 0ms로 순간이동해 내가 지운 항목이 맞는지 순간 헷갈림
- **to_be**: 삭제된 행이 180ms 페이드·축소되며 아래 행이 매끄럽게 올라와 공간 변화를 명확히 인지
- **prompt**: Animate list item removals smoothly (fade + collapse over ~180ms) so users clearly track which row left and where remaining items settled.

### Fluid Toggle Switch Thumb Travel — 토글 스위치 노브(Thumb) 매끄러운 이동

```yaml
id: toggle-knob-stretch
domain: motion
subdomain: "Micro-Interaction"
term: "Fluid Toggle Switch Thumb Travel"
ko: "토글 스위치 노브(Thumb) 매끄러운 이동"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "iOS Switch Craft"
tags: ["toggle", "switch", "micro", "토글스위치", "마이크로"]
related_ids: ["toggle-vs-checkbox", "spring-physics", "tactile-button-press"]
```

- **summary**: 토글 스위치를 누를 때 원형 노브가 반대편으로 부드럽게 미끄러지고 트랙 색상이 동시에 전환되어 물리적 스위치의 쾌감을 줍니다.
- **why**: 색상과 위치가 동시에 180ms로 연동되면 상태 전환이 눈으로 즉각 확인됩니다.
- **as_is**: 토글 스위치가 애니메이션 없이 0ms로 툭 바뀌어 클릭 감각이 밋밋함
- **to_be**: translateX + 배경색 전환(180ms ease-out) + 미세 그림자 노브로 탄탄한 스위치 감각 구현
- **prompt**: Animate toggle switch thumbs with smooth translateX travel and synchronized track color transition (180ms ease-out).

### Safe Hover Corridor (Menu Aim) — 서브메뉴 대각선 이동 보호(Safe Triangle)

```yaml
id: hover-safe-triangle
domain: motion
subdomain: "Menu Ergonomics"
term: "Safe Hover Corridor (Menu Aim)"
ko: "서브메뉴 대각선 이동 보호(Safe Triangle)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Amazon Mega-Menu / Ben Kamens"
tags: ["menu-aim", "hover", "dropdown", "서브메뉴", "인체공학"]
related_ids: ["tooltip-timing", "hover-card-preview", "fitts-law"]
```

- **summary**: 상위 메뉴에서 오른쪽 하위 메뉴로 마우스를 대각선으로 옮길 때 인접 메뉴를 잠깐 스쳤다고 서브메뉴가 즉시 닫히지 않도록 안전 삼각형·미세 유예(100ms)를 둡니다.
- **why**: 직각으로만 마우스를 움직여야 안 닫히는 서브메뉴는 대표적인 짜증 유발 UI입니다.
- **as_is**: 서브메뉴로 대각선 이동하는 순간 아래 메뉴를 스쳐 서브메뉴가 휙 닫혀버림
- **to_be**: 호버 의도 유예(grace delay) 또는 클릭 토글 기반으로 대각선 이동 중에도 서브메뉴 안정 유지
- **prompt**: Protect nested hover menus and hover cards with a brief pointer-leave grace window (or safe triangle) so diagonal cursor movement never prematurely closes them.

### Restrained Numeric Delta Highlight — 실시간 수치 변화 미세 하이라이트

```yaml
id: number-roll-transition
domain: motion
subdomain: "Data Motion"
term: "Restrained Numeric Delta Highlight"
ko: "실시간 수치 변화 미세 하이라이트"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Financial & Trading UI"
tags: ["numbers", "realtime", "flash", "실시간수치", "금융UI"]
related_ids: ["tabular-numerals", "kpi-hero-formatting", "reduced-motion"]
```

- **summary**: 가격이나 카운트가 실시간으로 변할 때 tabular-nums로 자릿수 흔들림을 막고, 값이 바뀐 셀에만 400ms 옅은 상승(초록)/하락(빨강) 배경 플래시를 주어 변화를 포착하게 합니다.
- **why**: 숫자가 조용히 바뀌면 어느 항목이 갱신됐는지 놓치기 쉽지만, 미세 플래시는 즉각 시선을 끕니다.
- **as_is**: 실시간 가격표가 아무 표시 없이 바뀌어 어느 종목이 움직였는지 알 수 없음
- **to_be**: tabular-nums 고정폭 + 갱신 셀에만 400ms 소프트 틴트 하이라이트로 변화 즉시 인지
- **prompt**: Combine tabular-nums with a brief 400ms soft background flash (green up / red down) when live numeric cells update.

### Swipe-to-Dismiss Toast & Sheet — 스와이프 닫기 지원 토스트·시트

```yaml
id: toast-swipe-dismiss
domain: motion
subdomain: "Gestures"
term: "Swipe-to-Dismiss Toast & Sheet"
ko: "스와이프 닫기 지원 토스트·시트"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Sonner / Mobile OS Patterns"
tags: ["swipe", "toast", "mobile", "스와이프닫기", "제스처"]
related_ids: ["non-blocking-toast", "bottom-sheet-mobile", "user-control-freedom"]
```

- **summary**: 토스트나 바텀 시트가 화면 일부를 가릴 때 사라질 때까지 기다리지 않고 손가락으로 쓱 밀어 즉시 치울 수 있게 합니다.
- **why**: 하단 버튼을 가린 토스트를 바로 밀어 치울 수 있으면 답답함이 사라집니다.
- **as_is**: 토스트가 하단 CTA 버튼을 5초간 가리고 있는데 닫기 버튼도 스와이프도 안 됨
- **to_be**: 닫기(×) 버튼 + 스와이프 닫기 + 호버 시 자동 타이머 일시정지로 완전한 통제권 제공
- **prompt**: Allow users to dismiss toasts early via a close button or swipe gesture, and pause auto-dismiss timers while hovered/focused.

### Elevated Drag Ghost + Drop Slot Indicator — 드래그 부유 고스트 + 드롭 슬롯 표시선

```yaml
id: drag-handle-feedback
domain: motion
subdomain: "Direct Manipulation"
term: "Elevated Drag Ghost + Drop Slot Indicator"
ko: "드래그 부유 고스트 + 드롭 슬롯 표시선"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Linear / Trello / dnd-kit"
tags: ["drag-drop", "sortable", "ghost", "드래그앤드롭", "피드백"]
related_ids: ["surface-elevation-layers", "affordance", "keyboard-drag-alternative"]
```

- **summary**: 항목을 드래그해 순서를 바꿀 때 잡은 카드를 미세하게 띄우고(shadow-lg + 1~2도 기울기/투명도), 놓일 위치에 선명한 액센트 삽입선(Drop Indicator)을 표시합니다.
- **why**: 어디에 떨어질지 모호한 드래그 앤 드롭은 실수로 엉뚱한 위치에 놓이게 만듭니다.
- **as_is**: 드래그 중 어떤 위치에 들어갈지 표시선이 없어 손을 떼고 나서야 엉뚱한 곳에 들어간 걸 앎
- **to_be**: 부유한 드래그 카드 + 목적지 2px 액센트 드롭 라인 + 키보드 위/아래 이동 대안 병행
- **prompt**: Elevate dragged items visually and render a crisp 2px accent drop-line indicator at the exact insertion point, plus keyboard reorder controls.

### Restrained Milestone Delight — 핵심 성취 순간에만 절제된 축하 모션

```yaml
id: success-celebration-restraint
domain: motion
subdomain: "Delight"
term: "Restrained Milestone Delight"
ko: "핵심 성취 순간에만 절제된 축하 모션"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Peak-End Rule / Product Craft"
tags: ["delight", "milestone", "restraint", "성취피드백", "절제"]
related_ids: ["peak-end-rule", "duration-budget", "reduced-motion"]
```

- **summary**: 일상적인 저장·복사마다 폭죽(Confetti)을 터뜨리지 않고, 첫 배포 완료·결제 완료 같은 진짜 마일스톤(Peak-End)에만 짧고 단정한 축하 체크 모션을 씁니다.
- **why**: 매 클릭마다 요란한 축하를 하면 금세 지겹고 업무 도구로서 진지함이 떨어집니다.
- **as_is**: 설정을 하나 바꿀 때마다 화면 가득 폭죽 애니메이션이 2초간 터져 작업을 방해함
- **to_be**: 일상 액션은 조용한 체크 토스트, 최초 온보딩/배포 완료 시에만 깔끔한 성취 배지 모션 제공
- **prompt**: Reserve celebratory motion strictly for genuine user milestones (first publish, checkout complete), keeping routine confirmations crisp and quiet.

### Intentional Smooth Scroll (Excluding Search Jumps) — 의도적 부드러운 스크롤 (검색 점프 제외)

```yaml
id: scroll-behavior-smooth-scoped
domain: motion
subdomain: "Scroll"
term: "Intentional Smooth Scroll (Excluding Search Jumps)"
ko: "의도적 부드러운 스크롤 (검색 점프 제외)"
has_as_is_to_be: false
visual_archetype: arch-motion-physics
leverage: medium
source: "Web Platform UX"
tags: ["smooth-scroll", "anchor", "reduced-motion", "스크롤", "편의"]
related_ids: ["reduced-motion", "scroll-to-top-floating", "sticky-toc-scrollspy"]
```

- **summary**: 목차 클릭이나 '맨 위로' 이동에는 smooth scroll을 쓰되, Ctrl+F 브라우저 검색이나 모션 축소 모드에서는 즉시 이동해 멀미와 지연을 막습니다.
- **why**: html 전체에 무조건 smooth를 걸면 Ctrl+F로 문서 내 단어를 찾을 때마다 화면이 어지럽게 미끄러집니다.
- **as_is**: 전역 smooth scroll 때문에 Ctrl+F로 검색할 때마다 화면이 빙글빙글 미끄러져 어지러움
- **to_be**: 명시적 목차/맨위로 버튼 클릭 시에만 behavior: 'smooth' 적용 (reduced-motion 시 'auto')
- **prompt**: Apply smooth scrolling selectively to explicit anchor/back-to-top clicks (respecting prefers-reduced-motion) rather than forcing it globally on Ctrl+F jumps.

### Semantic Cursor Signifiers — 의미별 커서 모양 시그니파이어

```yaml
id: cursor-feedback-semantics
domain: motion
subdomain: "Affordance"
term: "Semantic Cursor Signifiers"
ko: "의미별 커서 모양 시그니파이어"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Desktop Interaction Craft"
tags: ["cursor", "pointer", "grab", "커서", "어포던스"]
related_ids: ["affordance", "signifier", "full-row-clickable"]
```

- **summary**: 클릭 가능한 카드·행에는 `cursor-pointer`, 드래그 핸들에는 `cursor-grab/grabbing`, 복사 가능한 텍스트에는 `select-text`, 비활성에는 `cursor-not-allowed`를 명확히 구분합니다.
- **why**: 커서 변화는 마우스가 닿는 0ms 순간에 '이걸 누를 수 있구나'를 알려주는 가장 빠른 신호입니다.
- **as_is**: 클릭하면 상세 모달이 열리는 카드인데 마우스를 올려도 일반 화살표·텍스트 커서 그대로임
- **to_be**: 인터랙티브 행·카드·토글에는 cursor-pointer, 드래그 핸들에는 cursor-grab을 일관되게 적용
- **prompt**: Apply accurate semantic cursors (cursor-pointer on clickable rows/cards, cursor-grab on drag handles, cursor-not-allowed on disabled controls).

### Zero-Jitter Hover State Geometry — 호버 시 지오메트리 떨림(Jitter) 방지

```yaml
id: layout-transition-no-jitter
domain: motion
subdomain: "Polish"
term: "Zero-Jitter Hover State Geometry"
ko: "호버 시 지오메트리 떨림(Jitter) 방지"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "UI Micro-Polish"
tags: ["jitter", "bold-hover", "layout-shift", "떨림방지", "디테일"]
related_ids: ["cls-layout-shift", "hover-surface-shift", "button-width-stability"]
```

- **summary**: 호버·활성 시 font-weight를 400→700으로 바꾸거나 border를 1px→2px로 두껍게 만들어 인접 탭과 텍스트가 옆으로 1~2px씩 덜컹거리는 지터를 방지합니다.
- **why**: 탭을 훑고 지나갈 때 글자가 옆으로 꿈틀거리면 인터페이스 전체가 불안정해 보입니다.
- **as_is**: 탭 호버 시 font-bold와 border-2가 추가되어 옆 탭들이 매번 2px씩 좌우로 덜컹거림
- **to_be**: 일정한 font-medium + 색상/배경/ring(box-shadow) 변화만으로 0px 지터 구현
- **prompt**: Prevent hover/active layout jitter: use ring/box-shadow and color shifts instead of changing border-width or font-weight in a way that shifts sibling widths.

## 09. 마이크로카피·UX 라이팅 (`copy`) — 30개

> 군더더기 삭제, 직설 명사 카피, 동사+목적어 CTA, 저엔트로피 프롬프트

### Delete Extra Text — 군더더기 보조 문구 삭제

```yaml
id: delete-extra-text
domain: copy
subdomain: "Conciseness"
term: "Delete Extra Text"
ko: "군더더기 보조 문구 삭제"
has_as_is_to_be: true
visual_archetype: bespoke-delete-text
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #2"
tags: ["unslop", "helper-text", "cognitive-load", "문구삭제", "간결성"]
related_ids: ["write-plain-copy", "critique-delete-more", "scannability"]
```

- **summary**: 입력 폼과 CTA 버튼 주변에 AI가 과잉 친절로 덧붙이는 당연한 부제·장황한 설명·중복 안내문을 과감히 삭제해 인지 부하를 낮추고 스캔 속도를 높입니다.
- **why**: '이메일 주소를 아래 입력란에 정확하게 입력해 주시면 확인 메일을 발송해 드립니다' 같은 사족은 아무도 안 읽고 화면만 무겁게 합니다.
- **as_is**: 폼 제목 아래 2줄 설명, 각 입력창 아래 장황한 헬퍼 텍스트, CTA 아래 부가 문구가 빼곡함
- **to_be**: 명확한 제목·라벨·핵심 CTA만 남기고 당연한 설명 문구를 모두 제거해 한눈에 스캔 가능
- **prompt**: Delete redundant subtitles, obvious helper text, and filler descriptions around form inputs and CTAs to minimize cognitive load and boost scannability.

### Write Plain Copy — 은유 대신 직설적 일반 명사 카피

```yaml
id: write-plain-copy
domain: copy
subdomain: "Clarity"
term: "Write Plain Copy"
ko: "은유 대신 직설적 일반 명사 카피"
has_as_is_to_be: true
visual_archetype: bespoke-plain-copy
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #4"
tags: ["unslop", "plain-language", "microcopy", "직설카피", "명사형"]
related_ids: ["delete-extra-text", "information-scent", "action-oriented-cta"]
```

- **summary**: 'Room to breathe', 'Your digital sanctuary' 같은 시적·은유적 카피 대신 'Files', 'Storage', 'Backups'처럼 기능을 0.1초 만에 드러내는 평범하고 정확한 단어를 씁니다.
- **why**: 재치 있는 은유는 카피라이터만 즐거울 뿐, 바쁜 사용자는 '그래서 이게 무슨 기능이지?' 하며 멈칫합니다.
- **as_is**: 'Room to breathe', 'Effortless harmony', 'Peace of mind' 같은 모호한 은유적 소제목 사용
- **to_be**: 'Files', 'Storage', 'Backups'처럼 기능을 있는 그대로 가리키는 평명한 명사형 헤딩으로 교체
- **prompt**: Write plain, literal UI copy: replace poetic/metaphorical headings ('Room to breathe') with direct functional nouns ('Files', 'Storage', 'Backups').

### Verb + Object Specific CTA Labels — 동사+목적어 구체적 CTA 라벨

```yaml
id: action-oriented-cta
domain: copy
subdomain: "Buttons"
term: "Verb + Object Specific CTA Labels"
ko: "동사+목적어 구체적 CTA 라벨"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: high
source: "UX Writing Best Practices"
tags: ["cta", "verb", "microcopy", "버튼라벨", "명확성"]
related_ids: ["destructive-confirmation", "write-plain-copy", "clear-exit-escapes"]
```

- **summary**: '확인', '예', '제출' 같은 맥락 없는 버튼 대신 '초안 저장', '팀원 초대', '계정 삭제'처럼 클릭 시 일어날 정확한 결과를 동사+목적어로 씁니다.
- **why**: 사용자는 대화상자 본문을 읽지 않고 버튼 텍스트만 보고 누르는 경우가 많으므로 버튼 자체가 설명이어야 합니다.
- **as_is**: 모달 버튼이 '[취소] [확인]'으로만 되어 있어 본문을 정독해야 무엇을 확인하는지 앎
- **to_be**: '[계속 편집] [변경사항 버리기]'처럼 두 버튼 모두 클릭 결과를 구체적 동사로 명시
- **prompt**: Label every button with a specific Verb + Object ('Save draft', 'Delete project') instead of vague 'OK', 'Yes', or 'Submit'.

### 3-Part Constructive Error Copy — 원인+해결책 제시형 오류 메시지

```yaml
id: constructive-error-message
domain: copy
subdomain: "Error Copy"
term: "3-Part Constructive Error Copy"
ko: "원인+해결책 제시형 오류 메시지"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Nielsen Heuristic #9"
tags: ["error-copy", "helpful", "tone", "오류메시지", "복구"]
related_ids: ["inline-validation", "inline-banner-vs-toast", "error-summary-anchor"]
```

- **summary**: 'Error 422: Invalid input' 같은 개발자 코드나 '잘못 입력했습니다' 같은 비난 대신, ①무엇이 문제인지 ②어떻게 고치면 되는지를 평이한 말로 1줄 안내합니다.
- **why**: 사용자를 탓하지 않고 즉각적인 해결 행동을 제시하면 오류 직후 이탈률을 크게 낮출 수 있습니다.
- **as_is**: 'Error 400: Invalid format' 또는 '올바르지 않은 값입니다'처럼 원인도 해결책도 없음
- **to_be**: '비밀번호에 숫자를 1개 이상 포함해 주세요'처럼 바로 고칠 수 있는 구체적 행동 안내
- **prompt**: Write constructive error messages in plain language: state what went wrong and exactly how to fix it — never expose raw error codes or blame the user.

### Front-Loaded Keyword Headings — 핵심 키워드 앞배치 (Front-Loading)

```yaml
id: front-loaded-headings
domain: copy
subdomain: "Scannability"
term: "Front-Loaded Keyword Headings"
ko: "핵심 키워드 앞배치 (Front-Loading)"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Nielsen Norman Group"
tags: ["front-loading", "scannability", "headings", "앞배치", "스캔"]
related_ids: ["scannability", "z-pattern-f-pattern", "write-plain-copy"]
```

- **summary**: 제목·탭·리스트 항목의 가장 중요한 정보 키워드를 첫 1~2단어에 배치해 F-패턴 스캔 시 앞머리만 보고도 내용을 파악하게 합니다.
- **why**: 'How to configure your API keys'보다 'API 키 설정하기'가 왼쪽 2단어만 훑을 때 3배 빨리 잡힙니다.
- **as_is**: '효율적인 작업을 위한 다크모드 설정 방법'처럼 핵심어가 문장 맨 뒤에 숨어 있음
- **to_be**: '다크모드 설정: 작업 효율 높이기'처럼 핵심 키워드를 맨 앞에 배치
- **prompt**: Front-load key nouns in headings, list items, and tabs so the first 2 words carry the core meaning during F-pattern scanning.

### Positive Framing (No Double Negatives) — 긍정형 문장 (이중 부정 금지)

```yaml
id: eliminate-double-negatives
domain: copy
subdomain: "Clarity"
term: "Positive Framing (No Double Negatives)"
ko: "긍정형 문장 (이중 부정 금지)"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "UX Writing Fundamentals"
tags: ["double-negative", "checkbox", "clarity", "긍정문", "오해방지"]
related_ids: ["toggle-vs-checkbox", "write-plain-copy", "cognitive-load-reduction"]
```

- **summary**: '마케팅 수신 거부 안 함'이나 '알림 끄기 비활성화' 같은 이중 부정 체크박스를 없애고, 체크=켜짐, 해제=꺼짐이 직관적으로 일치하는 긍정형 문장으로 씁니다.
- **why**: 이중 부정은 사용자를 멈춰 서서 논리 퍼즐을 풀게 만들고 오설정을 유발합니다.
- **as_is**: [✓] 주간 요약 이메일 수신 거부 안 함 (체크하면 받는 건지 안 받는 건지 헷갈림)
- **to_be**: [✓] 주간 요약 이메일 받기 (체크 = 받음, 해제 = 안 받음으로 직관적 일치)
- **prompt**: Write checkbox and toggle labels in clear positive phrasing (checked = ON, unchecked = OFF); strictly forbid double negatives.

### One Concept, One Term Consistency — 단일 개념 단일 용어 일관성

```yaml
id: consistent-terminology
domain: copy
subdomain: "Vocabulary"
term: "One Concept, One Term Consistency"
ko: "단일 개념 단일 용어 일관성"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Nielsen Heuristic #4"
tags: ["consistency", "glossary", "terminology", "용어일관성", "신뢰"]
related_ids: ["write-plain-copy", "navigation-redundancy-trim", "jakobs-law"]
```

- **summary**: 같은 기능을 어떤 화면에서는 '워크스페이스', 다른 버튼에서는 '팀', 모달에서는 '조직'이라고 섞어 부르지 않고 제품 전체에서 단 하나의 공식 용어로 통일합니다.
- **why**: 용어가 흔들리면 사용자는 서로 다른 두 기능이라고 오해해 학습 비용이 배로 듭니다.
- **as_is**: 상단 탭은 '프로젝트', 버튼은 '새 작업공간 만들기', 삭제 모달은 '보드 삭제'로 제각각
- **to_be**: 전 화면에서 '프로젝트' 단일 용어로 통일해 멘탈 모델 일관성 유지
- **prompt**: Enforce strict terminology consistency: pick one canonical noun for each domain object and use it identically across nav, buttons, and modals.

### Relative Time + Exact Tooltip Timestamp — 상대 시간 표시 + 호버 시 정확한 시각

```yaml
id: human-readable-timestamps
domain: copy
subdomain: "Formatting"
term: "Relative Time + Exact Tooltip Timestamp"
ko: "상대 시간 표시 + 호버 시 정확한 시각"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "Social & Collaboration UX"
tags: ["timestamp", "relative-time", "timezone", "시간표기", "가독성"]
related_ids: ["tooltip-timing", "tabular-numerals", "scannability"]
```

- **summary**: 최근 이벤트는 '2026-12-25T21:42:08Z' 같은 기계 문자열 대신 '3분 전', '어제 오후 4:10'으로 읽히게 하고, 마우스를 올리면 정확한 현지 시각(KST)을 보여줍니다.
- **why**: 사용자가 현재 시각에서 UTC를 암산하는 인지 노력을 없애면서 감사·추적 정밀도도 유지합니다.
- **as_is**: 활동 로그에 '2026-12-25T12:40:00.000Z'가 그대로 출력되어 한국 시간으로 암산해야 함
- **to_be**: 최근 항목은 '12분 전', 오래된 항목은 '12월 20일'로 표기하고 호버 툴팁에 정확한 KST 시각 표시
- **prompt**: Format recent timestamps in human-friendly relative time ('3분 전', '어제') and expose the exact localized timestamp via title/tooltip.

### Point-of-Friction Reassurance Microcopy — 불안 지점 해소용 1줄 안심 마이크로카피

```yaml
id: reassurance-microcopy
domain: copy
subdomain: "Trust"
term: "Point-of-Friction Reassurance Microcopy"
ko: "불안 지점 해소용 1줄 안심 마이크로카피"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Conversion UX Writing"
tags: ["trust", "reassurance", "checkout", "안심문구", "전환"]
related_ids: ["transparent-pricing", "delete-extra-text", "action-oriented-cta"]
```

- **summary**: 무료 체험 시작, 카드 등록, 권한 연동처럼 사용자가 망설이는 바로 그 버튼 아래에 '신용카드 불필요 · 언제든 1클릭 해지' 같은 짧은 사실 기반 안심 문구 1줄을 배치합니다.
- **why**: 불필요한 설명은 지우되, 결정적 심리 장벽 앞의 1줄 안심 문구는 전환율을 크게 높입니다.
- **as_is**: '무료 체험 시작' 버튼만 있어 지금 누르면 자동 결제될까 봐 사용자가 주저함
- **to_be**: CTA 바로 아래 12px muted 톤으로 '카드 등록 없이 시작 · 14일 후 자동 결제 없음' 1줄 명시
- **prompt**: Add a single concise, factual reassurance line directly beneath high-friction CTAs (e.g., '카드 등록 불필요 · 언제든 해지 가능') to dissolve hesitation.

### Plain Explanations for Technical Jargon — 전문용어·약어 1줄 풀어서 설명

```yaml
id: avoid-jargon-acronyms
domain: copy
subdomain: "Accessibility"
term: "Plain Explanations for Technical Jargon"
ko: "전문용어·약어 1줄 풀어서 설명"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "Plain Language Guidelines"
tags: ["jargon", "acronyms", "onboarding", "약어풀이", "이해도"]
related_ids: ["write-plain-copy", "scannability", "cognitive-load-reduction"]
```

- **summary**: CLS, ARIA, SSOT 같은 약어를 쓸 때는 괄호나 1줄 한국어 풀이를 함께 제공해 비전공자나 초보 사용자도 문맥을 바로 이해하게 합니다.
- **why**: 약어를 아는 전문가에게는 빠른 스캔을, 처음 보는 사람에게는 즉각적인 학습을 동시에 제공합니다.
- **as_is**: 'CLS와 FCP를 개선해 TTI를 낮추세요'처럼 약어만 나열해 초보자가 즉시 이탈
- **to_be**: '레이아웃 밀림(CLS)을 막아 첫 화면 체감 속도를 높이세요'처럼 자연스럽게 병기
- **prompt**: Pair technical acronyms (CLS, ARIA, SSOT) with a plain Korean gloss on first mention so both experts and newcomers parse them immediately.

### Helpful, Never Blaming Empty/Error Voice — 비난 없는 따뜻한 빈 상태·오류 어조

```yaml
id: empty-state-voice
domain: copy
subdomain: "Tone & Voice"
term: "Helpful, Never Blaming Empty/Error Voice"
ko: "비난 없는 따뜻한 빈 상태·오류 어조"
has_as_is_to_be: true
visual_archetype: arch-empty-error
leverage: medium
source: "Mailchimp / Slack Voice & Tone"
tags: ["tone", "voice", "empathy", "어조", "빈상태"]
related_ids: ["empty-state", "constructive-error-message", "zero-results-recovery"]
```

- **summary**: 오류나 빈 화면에서 차갑고 기계적인 '데이터 없음(0)'이나 '잘못된 요청' 대신 간결하고 정중한 안내와 다음 행동을 제시합니다.
- **why**: 사용자가 가장 당황하는 순간(오류·빈 화면)의 문장이 브랜드의 인격과 신뢰를 결정합니다.
- **as_is**: '결과 0건. 검색어가 유효하지 않습니다.'처럼 차갑고 책임을 사용자에게 돌리는 어조
- **to_be**: '일치하는 용어가 없어요. 필터를 초기화하거나 다른 키워드로 찾아보세요.'로 부드럽게 안내
- **prompt**: Keep empty-state and error copy calm, concise, and blame-free, immediately pointing to the next productive action.

### Benefit-First Feature Comparison Copy — 스펙 나열 대신 가치 중심 비교 문구

```yaml
id: scannable-pricing-copy
domain: copy
subdomain: "Conversion Copy"
term: "Benefit-First Feature Comparison Copy"
ko: "스펙 나열 대신 가치 중심 비교 문구"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: medium
source: "SaaS Copywriting"
tags: ["pricing", "benefits", "comparison", "요금제카피", "비교"]
related_ids: ["scannability", "front-loaded-headings", "transparent-pricing"]
```

- **summary**: 기능 목록에서 같은 말('무제한 ~', '고급 ~')을 모든 요금제에 반복하지 않고, 상위 플랜에서는 'Free의 모든 기능 +'로 줄인 뒤 차별화되는 핵심 3~4개만 강조합니다.
- **why**: 중복 항목 15줄을 읽느라 정작 상위 요금제가 무엇이 다른지 못 찾는 문제를 해결합니다.
- **as_is**: Free/Pro/Team 3개 카드에 똑같은 기본 기능 10줄이 반복되어 차이점이 안 보임
- **to_be**: Pro 카드에 'Free의 모든 기능 포함 +' 1줄 후 Pro만의 핵심 차이 3가지만 선명하게 제시
- **prompt**: In tiered comparison cards, avoid repeating shared base features; use 'Everything in Base, plus:' and highlight only the 3–4 differentiating capabilities.

### Explicit Consequence & Reversibility Copy — 결과 및 복구 가능성 명시 문구

```yaml
id: confirmation-consequence-clarity
domain: copy
subdomain: "Dialogs"
term: "Explicit Consequence & Reversibility Copy"
ko: "결과 및 복구 가능성 명시 문구"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: high
source: "Safety UX Writing"
tags: ["dialog", "reversibility", "clarity", "복구가능성", "확인창"]
related_ids: ["destructive-confirmation", "action-oriented-cta", "undo-toast"]
```

- **summary**: 확인 모달 본문에 '정말 진행하시겠습니까?' 같은 빈 질문 대신 '이 작업은 되돌릴 수 없으며 연결된 12개 파일이 함께 삭제됩니다'처럼 구체적 영향 범위를 1~2줄로 명시합니다.
- **why**: 복구 가능 여부와 영향 범위를 정확히 알아야 사용자가 안심하고 결정을 내릴 수 있습니다.
- **as_is**: '삭제하시겠습니까?' 한 줄만 있어 휴지통으로 가는지 영구 삭제인지 알 수 없음
- **to_be**: '영구 삭제되며 복구할 수 없습니다. 팀원 4명의 접근 권한도 즉시 해제됩니다.'로 명확히 고지
- **prompt**: State exact scope and reversibility in confirmation dialogs ('Permanent, cannot be undone; affects N items') instead of asking 'Are you sure?'.

### 1–3 Word Scannable Button Copy — 1~3단어 간결 버튼 라벨

```yaml
id: button-length-concise
domain: copy
subdomain: "Buttons"
term: "1–3 Word Scannable Button Copy"
ko: "1~3단어 간결 버튼 라벨"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: medium
source: "Apple HIG / Material"
tags: ["button", "concise", "mobile", "짧은버튼", "줄바꿈방지"]
related_ids: ["action-oriented-cta", "korean-word-break", "delete-extra-text"]
```

- **summary**: 버튼 안의 문구는 1~3단어(한글 2~8자)로 압축해 모바일에서도 절대 2줄로 꺾이지 않고 즉각 읽히게 합니다.
- **why**: 버튼이 문장처럼 길어지면 2줄로 깨지며 클릭 버튼이 아니라 배너처럼 보입니다.
- **as_is**: '지금 바로 이 프롬프트를 클립보드에 복사하기'처럼 긴 문장이 2줄로 접힘
- **to_be**: '프롬프트 복사' 2단어 + 복사 아이콘으로 깔끔한 1줄 버튼 유지
- **prompt**: Keep button labels to 1–3 crisp words (e.g., '프롬프트 복사', 'AS-IS 비교') so buttons never wrap to two lines on mobile.

### Persistent Helper for Rules, Placeholder for Example — 규칙은 고정 헬퍼에, 예시는 플레이스홀더에 분리

```yaml
id: placeholder-vs-helper-split
domain: copy
subdomain: "Forms"
term: "Persistent Helper for Rules, Placeholder for Example"
ko: "규칙은 고정 헬퍼에, 예시는 플레이스홀더에 분리"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Form UX Writing"
tags: ["helper-text", "placeholder", "rules", "규칙안내", "폼라이팅"]
related_ids: ["top-aligned-labels", "placeholder-as-example", "delete-extra-text"]
```

- **summary**: 비밀번호 규칙이나 파일 용량 제한처럼 입력 중 계속 기억해야 할 제약 조건은 사라지는 placeholder가 아니라 입력창 아래 1줄 고정 헬퍼에 둡니다.
- **why**: 타이핑하는 순간 사라지는 placeholder에 필수 규칙을 적으면 사용자가 규칙을 까먹고 오류를 냅니다.
- **as_is**: placeholder에 '영문·숫자 포함 8~20자 입력'을 적어 글자를 치자마자 규칙이 사라짐
- **to_be**: placeholder는 비우거나 예시만 두고, 필수 제약은 입력창 아래 12px 고정 안내로 유지
- **prompt**: Place must-remember input constraints in persistent helper text below the input, never inside a disappearing placeholder.

### Descriptive Link Text (Never 'Click Here') — 목적지 명시 링크 텍스트 ('여기 클릭' 금지)

```yaml
id: meaningful-link-text
domain: copy
subdomain: "Accessibility & Copy"
term: "Descriptive Link Text (Never 'Click Here')"
ko: "목적지 명시 링크 텍스트 ('여기 클릭' 금지)"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "WCAG 2.4.4 (Link Purpose)"
tags: ["links", "a11y", "seo", "링크텍스트", "접근성"]
related_ids: ["information-scent", "scannability", "screen-reader-labels"]
```

- **summary**: '여기를 클릭하세요', '더보기' 같은 맥락 없는 링크 대신 'GLOSSARY.md 원문 보기', 'GitHub 저장소 열기'처럼 링크만 단독으로 읽어도 목적지가 드러나게 씁니다.
- **why**: 시각적 스캔 사용자와 스크린리더 사용자 모두 링크 목록만 훑고도 어디로 가는지 즉시 압니다.
- **as_is**: '자세한 스키마는 여기를 클릭하세요.' ('여기'만 링크)
- **to_be**: 'SSOT 마크다운 스키마 문서 보기 →'처럼 목적지가 담긴 명사구에 링크 부여
- **prompt**: Write self-describing link text ('View GLOSSARY.md schema') instead of generic 'Click here' or 'Read more' for scannability and WCAG 2.4.4 compliance.

### Compact & Localized Number Formatting — 천단위 콤마 및 맥락형 축약 숫자 표기

```yaml
id: number-formatting-readability
domain: copy
subdomain: "Data Copy"
term: "Compact & Localized Number Formatting"
ko: "천단위 콤마 및 맥락형 축약 숫자 표기"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: medium
source: "Data UX Writing"
tags: ["numbers", "formatting", "intl", "숫자포맷", "가독성"]
related_ids: ["tabular-numerals", "kpi-hero-formatting", "right-aligned-numbers"]
```

- **summary**: 1245000처럼 생숫자를 그대로 찍지 않고 정밀도가 필요하면 `1,245,000`, 대략적 규모 파악이 목적이면 `124.5만` 또는 `1.2M`으로 현지화 포맷합니다.
- **why**: 콤마 없는 7자리 숫자는 자릿수를 손가락으로 세어야 해 즉각적인 규모 파악이 불가능합니다.
- **as_is**: 조회수 '1482930', 금액 '4500000원'처럼 콤마 없이 생숫자 출력
- **to_be**: Intl.NumberFormat 기반 '1,482,930' 또는 요약 카드 '148.3만'으로 즉각 가독화
- **prompt**: Format all displayed numbers with Intl.NumberFormat (thousand separators or compact notation like 1.2M / 120만 depending on precision needs).

### Accurate Tense for System States — 시스템 상태별 시제 정확화 (진행 중 / 완료 / 대기)

```yaml
id: status-copy-tense
domain: copy
subdomain: "State Copy"
term: "Accurate Tense for System States"
ko: "시스템 상태별 시제 정확화 (진행 중 / 완료 / 대기)"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "UX Writing Craft"
tags: ["tense", "status", "copy", "시제", "상태문구"]
related_ids: ["visibility-of-system-status", "autosave-indicator", "stepped-loading-messages"]
```

- **summary**: 진행 중인 작업은 현재진행형('배포 중…'), 끝난 작업은 과거완료형('배포됨'), 앞으로 할 행동은 동사 원형('배포하기')으로 시제를 엄격히 구분합니다.
- **why**: 상태 배지와 버튼의 시제가 섞이면 현재 상태인지 눌러야 실행되는 버튼인지 헷갈립니다.
- **as_is**: 이미 저장이 끝났는데 배지에 '저장'이라고만 적혀 있어 버튼인지 상태인지 모호함
- **to_be**: 버튼은 '저장하기', 진행 중은 '저장 중…', 완료 상태는 '저장됨 ✓'으로 시제 명확 분리
- **prompt**: Distinguish action triggers from status labels by tense: imperative for buttons ('배포하기'), progressive for active ('배포 중…'), past participle for done ('배포됨').

### Low-Entropy Technical Specifier Prompting — 저엔트로피 전문용어 프롬프트 지시

```yaml
id: prompt-entropy-vocabulary
domain: copy
subdomain: "AI Prompting"
term: "Low-Entropy Technical Specifier Prompting"
ko: "저엔트로피 전문용어 프롬프트 지시"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "lauren (@poteto) / Prompt Engineering UX"
tags: ["prompt", "entropy", "specification", "프롬프트", "정밀지시"]
related_ids: ["write-plain-copy", "consistent-terminology", "no-colored-left-borders"]
```

- **summary**: '깔끔하고 세련되게 만들어 줘' 같은 고엔트로피 추상 형용사 대신 `8pt grid`, `tabular-nums`, `hairline divider`, `no nested modals`처럼 구체적 UI 용어로 지시해 AI 출력 분산을 10분의 1로 줄입니다.
- **why**: 용어 하나가 수십 줄의 모호한 설명을 대체하며 AI가 정확히 원하는 디자인 패턴을 한 번에 생성하게 만듭니다.
- **as_is**: '모던하고 깔끔하고 쓰기 편한 대시보드 카드 만들어 줘' (매번 들쭉날쭉한 AI 슬롭 출력)
- **to_be**: 'No colored left borders, 1px hairline divider, tabular-nums KPI, exception-only badge로 만들어 줘'
- **prompt**: Replace vague adjectives ('clean, modern, nice') in AI prompts with exact UX/UI technical specifiers (8pt grid, hairline dividers, tabular-nums, inline combobox) to collapse output entropy.

### State-Explicit Toggle Label — 현재 상태가 헷갈리지 않는 토글 라벨

```yaml
id: zero-ambiguity-toggle-copy
domain: copy
subdomain: "Controls"
term: "State-Explicit Toggle Label"
ko: "현재 상태가 헷갈리지 않는 토글 라벨"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Interaction Design"
tags: ["toggle", "label", "ambiguity", "토글라벨", "명확성"]
related_ids: ["toggle-vs-checkbox", "eliminate-double-negatives", "segmented-control-switching"]
```

- **summary**: 단일 버튼에 'AS-IS 보기'라고 쓰면 지금이 AS-IS인지 누르면 AS-IS가 되는지 헷갈리므로, 항상 `[ AS-IS | TO-BE ]`처럼 두 상태가 다 보이는 세그먼트 토글을 씁니다.
- **why**: 현재 상태와 전환 대상 상태가 동시에 보이면 오해 가능성이 0%가 됩니다.
- **as_is**: 단일 버튼에 'TO-BE'라고만 적혀 있어 지금 화면이 TO-BE인지 누르면 바뀐다는 건지 모호함
- **to_be**: [ AS-IS | TO-BE ] 양쪽 상태를 모두 표시하고 현재 활성 쪽에 선명한 필 하이라이트 적용
- **prompt**: Avoid ambiguous single-label state buttons; use a two-sided segmented toggle ([AS-IS | TO-BE]) so both the active state and alternate state are explicit.

### Natural Korean Particle & Count Formatting — 자연스러운 한국어 조사·수량 표기

```yaml
id: pluralization-korean-particles
domain: copy
subdomain: "Localization"
term: "Natural Korean Particle & Count Formatting"
ko: "자연스러운 한국어 조사·수량 표기"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "Korean UX Writing"
tags: ["korean", "l10n", "particles", "한국어UX", "조사"]
related_ids: ["korean-word-break", "write-plain-copy", "number-formatting-readability"]
```

- **summary**: '항목(들)을(를) 삭제' 같은 번역투 괄호 조사 대신 '선택한 3개 항목 삭제'처럼 수량을 앞으로 빼거나 받침에 맞는 자연스러운 한국어로 씁니다.
- **why**: '은(는)', '이(가)', '(들)'이 도배된 UI는 기계 번역된 미완성 제품 인상을 줍니다.
- **as_is**: '3개 항목(들)을(를) 성공적으로 복사하였습니다.'처럼 어색한 번역투 문장
- **to_be**: '항목 3개를 복사했어요'처럼 간결하고 자연스러운 한국어 어순 사용
- **prompt**: Eliminate awkward Korean translation artifacts like '을(를)' or '(들)' by restructuring sentences naturally (e.g., '3개 항목 복사됨').

### Outcome-Oriented Value Headline — 기능 나열 대신 결과 중심 헤드라인

```yaml
id: progressive-onboarding-copy
domain: copy
subdomain: "Onboarding"
term: "Outcome-Oriented Value Headline"
ko: "기능 나열 대신 결과 중심 헤드라인"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Product Positioning Copy"
tags: ["headline", "value-prop", "hero", "가치제안", "히어로"]
related_ids: ["above-the-fold", "write-plain-copy", "front-loaded-headings"]
```

- **summary**: 페이지 상단 소개에서 'React 기반 용어 데이터베이스' 같은 내부 구현 설명 대신 '프롬프트 엔트로피를 줄이는 360개 UX/UI 동적 용어집'처럼 사용자 효익을 첫 문장에 담습니다.
- **why**: 방문자가 3초 안에 '이게 나한테 왜 유용하지?'에 대한 답을 얻어야 스크롤을 내립니다.
- **as_is**: 'Tailwind와 JSON으로 구축된 360개 컴포넌트 목록 페이지입니다.' (구현 중심)
- **to_be**: '상상하는 UI를 정확한 용어로 AI에게 한 번에 지시하세요 — AS-IS/TO-BE 360 카드' (효익 중심)
- **prompt**: Write hero headlines around user outcomes and concrete utility rather than internal tech stacks or generic slogans.

### Explicit Units & Currency Suffixes — 단위·통화(KRW/USD, px/ms) 명시 접미사

```yaml
id: microcopy-unit-clarity
domain: copy
subdomain: "Forms & Data"
term: "Explicit Units & Currency Suffixes"
ko: "단위·통화(KRW/USD, px/ms) 명시 접미사"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: medium
source: "Financial & Tool UX"
tags: ["units", "currency", "suffix", "단위명시", "오해방지"]
related_ids: ["baseline-alignment", "input-masking", "number-formatting-readability"]
```

- **summary**: 금액, 시간, 용량 입력창과 표에서 숫자만 덩그러니 두지 않고 입력창 안쪽 우측에 고정 접미사(`원`, `ms`, `px`, `%`)를 붙여 단위 착오를 없앱니다.
- **why**: 초(s)인지 밀리초(ms)인지, 달러인지 원인지 모호하면 치명적인 설정 실수가 발생합니다.
- **as_is**: 타임아웃 입력칸에 '300'만 적혀 있어 300초인지 300ms인지 알 수 없음
- **to_be**: 입력창 우측에 muted 고정 접미사 'ms'를 붙여 단위를 100% 명확화
- **prompt**: Attach fixed unit prefixes/suffixes (KRW, %, ms, px) inside numeric inputs and KPIs so users never guess the unit of measurement.

### Single-Line Scannable Tooltip Copy — 1줄 압축 툴팁 문구

```yaml
id: tooltip-concise-one-liner
domain: copy
subdomain: "Micro-Help"
term: "Single-Line Scannable Tooltip Copy"
ko: "1줄 압축 툴팁 문구"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: medium
source: "Microcopy Craft"
tags: ["tooltip", "concise", "copy", "짧은툴팁", "단축키"]
related_ids: ["tooltip-timing", "tooltip-no-essential-info", "keyboard-shortcuts-discoverable"]
```

- **summary**: 툴팁은 2~6단어 이내(필요시 단축키 배지 포함)로 압축해 말풍선이 화면의 다른 요소를 가리지 않게 합니다.
- **why**: 3줄짜리 장문 툴팁은 읽다가 마우스가 살짝만 움직여도 사라져 최악의 읽기 경험을 줍니다.
- **as_is**: 아이콘 호버 툴팁에 3문장짜리 설명서가 들어있어 아래 버튼 2개를 가림
- **to_be**: 'AS-IS / TO-BE 전체 전환 (T)'처럼 1줄 핵심 동작 + 단축키만 표시
- **prompt**: Keep tooltip copy to a single concise phrase (<=6 words, plus optional shortcut badge) so it reads in a glance without blocking adjacent UI.

### 3-Second Readable Toast Copy (≤8 Words) — 3초 내 판독 가능한 초단문 토스트

```yaml
id: toast-short-scannable
domain: copy
subdomain: "Notifications"
term: "3-Second Readable Toast Copy (≤8 Words)"
ko: "3초 내 판독 가능한 초단문 토스트"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Material Design / UX Writing"
tags: ["toast", "copy", "concise", "짧은토스트", "알림"]
related_ids: ["non-blocking-toast", "inline-banner-vs-toast", "undo-toast"]
```

- **summary**: 3초 뒤 사라지는 토스트 문구는 한글 15자(영문 8단어) 이내로 압축해 눈을 살짝만 던져도 완벽히 읽히게 합니다.
- **why**: 읽는 데 5초 걸리는 문장을 3초 토스트에 넣으면 사용자는 절반만 읽고 놓칩니다.
- **as_is**: '선택하신 UX/UI 용어의 AI 지시용 프롬프트 텍스트가 성공적으로 클립보드에 복사되었습니다.'
- **to_be**: '프롬프트가 복사되었습니다 ✓' (핵심만 11자)
- **prompt**: Keep auto-dismissing toast copy under ~8 words (<=15 Korean chars) so users finish reading effortlessly within 2–3 seconds.

### Example-Driven Search Placeholder — 구체적 예시형 검색창 플레이스홀더

```yaml
id: search-placeholder-hints
domain: copy
subdomain: "Search"
term: "Example-Driven Search Placeholder"
ko: "구체적 예시형 검색창 플레이스홀더"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: medium
source: "Search UX"
tags: ["search", "placeholder", "examples", "검색예시", "발견성"]
related_ids: ["empty-search-suggestions", "fuzzy-search", "placeholder-as-example"]
```

- **summary**: 단순히 '검색...'이라고 적는 대신 '용어·한국어·태그 검색 (예: CLS, 스켈레톤, 피츠)'처럼 검색 가능한 범위와 예시를 보여줍니다.
- **why**: 사용자가 한국어로 쳐도 되는지, 약어로 쳐도 되는지 즉시 알고 첫 검색 성공률이 높아집니다.
- **as_is**: 검색창에 '검색어를 입력하세요'만 적혀 있어 무엇을 검색할 수 있는지 막연함
- **to_be**: '360개 용어 검색 (예: CLS, 모달, 스켈레톤, unslop)'으로 검색 가능 차원을 즉각 안내
- **prompt**: Use search placeholders that signal searchable dimensions with 2–3 concrete examples (e.g., '용어·태그 검색 (예: CLS, 스켈레톤, unslop)').

### Distinguish Remove vs Delete vs Archive — 제거(Remove)·보관(Archive)·영구삭제(Delete) 용어 구분

```yaml
id: destructive-verb-specificity
domain: copy
subdomain: "Safety"
term: "Distinguish Remove vs Delete vs Archive"
ko: "제거(Remove)·보관(Archive)·영구삭제(Delete) 용어 구분"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: high
source: "Apple HIG / Material Writing"
tags: ["remove", "delete", "archive", "용어구분", "안전"]
related_ids: ["consistent-terminology", "destructive-confirmation", "undo-toast"]
```

- **summary**: 목록에서 연결만 끊는 것은 '제거(Remove)', 숨겨두는 것은 '보관(Archive)', 데이터를 영구 파기하는 것은 '영구 삭제(Delete)'로 엄격히 구분해 불필요한 공포나 사고를 막습니다.
- **why**: 팀에서 멤버를 '제거'하는 버튼에 '삭제'라고 쓰면 그 사람의 계정 자체가 지워지는 줄 알고 겁을 먹습니다.
- **as_is**: 그룹에서 빼는 기능도, 휴지통 이동도, 영구 파기도 전부 '삭제'로 표기해 불안 유발
- **to_be**: 연결 해제는 '목록에서 제거', 임시 숨김은 '보관', 복구 불가 파기는 '영구 삭제'로 정확히 구분
- **prompt**: Distinguish 'Remove' (unlink from collection), 'Archive' (hide reversibly), and 'Delete permanently' (irreversible destruction) in all UI copy.

### Unified Korean Politeness Register (해요체) — 한국어 어체 통일 (해요체 / 명사형)

```yaml
id: consistent-tone-register
domain: copy
subdomain: "Korean UX"
term: "Unified Korean Politeness Register (해요체)"
ko: "한국어 어체 통일 (해요체 / 명사형)"
has_as_is_to_be: false
visual_archetype: arch-microcopy
leverage: medium
source: "Toss / Korean Product UX Writing"
tags: ["korean", "tone", "register", "해요체", "일관성"]
related_ids: ["pluralization-korean-particles", "consistent-terminology", "empty-state-voice"]
```

- **summary**: 한 앱 안에서 '저장했습니다(하십시오체)', '복사했어요(해요체)', '오류 발생(명사형)'을 뒤섞지 않고 안내 문장은 해요체, 짧은 버튼·배지는 명사형으로 일관된 규칙을 지킵니다.
- **why**: 어체가 들쭉날쭉하면 여러 사람이 따로 만들어 이어 붙인 듯한 어설픈 인상을 줍니다.
- **as_is**: 배너는 '확인하십시오', 토스트는 '복사됐어요!', 모달은 '진행할까요?'로 어체가 뒤섞임
- **to_be**: 안내·설명은 간결한 해요체, 버튼·배지·상태 라벨은 명사형으로 제품 전체 어조 통일
- **prompt**: Maintain one consistent Korean voice register across the UI (e.g., concise 해요체 for guidance/toasts, clean noun phrases for buttons and status chips).

### Parallel Before/After Contrast Phrasing — 대칭형 AS-IS / TO-BE 대조 문구

```yaml
id: scannable-diff-labels
domain: copy
subdomain: "Comparison"
term: "Parallel Before/After Contrast Phrasing"
ko: "대칭형 AS-IS / TO-BE 대조 문구"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "Educational & Technical UX"
tags: ["before-after", "parallel", "contrast", "대조문구", "비교"]
related_ids: ["scannability", "front-loaded-headings", "write-plain-copy"]
```

- **summary**: AS-IS와 TO-BE 설명을 나란히 둘 때 같은 문장 구조와 길이로 대칭되게 작성해, 무엇이 어떻게 바뀌었는지 1초 만에 대조되게 합니다.
- **why**: 한쪽은 3줄 장문이고 다른 쪽은 단어 2개면 비교 초점이 흐려집니다.
- **as_is**: AS-IS는 긴 사연으로 적고 TO-BE는 추상적 형용사로 적어 변화 지점이 안 잡힘
- **to_be**: AS-IS(문제 요소 + 결과) ↔ TO-BE(교체 기법 + 개선 결과)를 동일한 1줄 대칭 구조로 작성
- **prompt**: Write AS-IS and TO-BE descriptions in parallel 1-line structure (problem mechanism -> concrete fix) so the delta jumps out immediately.

### Meaningful Count Grammar ('360개 용어') — 의미 있는 수량 표기 ('총 360개 중 24개')

```yaml
id: honest-empty-zero-count
domain: copy
subdomain: "Formatting"
term: "Meaningful Count Grammar ('360개 용어')"
ko: "의미 있는 수량 표기 ('총 360개 중 24개')"
has_as_is_to_be: false
visual_archetype: arch-data-display
leverage: medium
source: "Catalog UX"
tags: ["count", "catalog", "feedback", "수량표기", "필터피드백"]
related_ids: ["faceted-filtering", "chunked-pagination-loadmore", "number-formatting-readability"]
```

- **summary**: 필터나 검색을 적용했을 때 단순히 숫자 '42'만 띄우지 않고 '360개 중 42개 일치'처럼 전체 모수 대비 현재 필터링된 분량을 명확히 보여줍니다.
- **why**: 필터가 실제로 작동해 좁혀졌다는 확신과 전체 규모 감각을 동시에 제공합니다.
- **as_is**: 필터를 걸었는데 결과 건수 표시가 없어 몇 개가 남았는지 스크롤해 봐야 앎
- **to_be**: 필터 바 바로 아래 '총 360개 중 42개 표시 (AS-IS 비교 31개)'로 실시간 피드백
- **prompt**: Show explicit filtered result counts relative to the total corpus (e.g., '총 360개 중 42개 일치') right above the catalog grid.

## 10. 모바일·터치 패턴 (`mobile`) — 30개

> 하단 고정 바, 엄지 영역, 44px 터치 타겟, Safe Area, 100dvh, 바텀 시트

### Study Real Apps: Sticky Bottom Bar (Persistent Footer) — 모바일 하단 고정 결제·CTA 바 (Sticky Bottom Bar)

```yaml
id: sticky-bottom-sheet
domain: mobile
subdomain: "Commerce & CTAs"
term: "Study Real Apps: Sticky Bottom Bar (Persistent Footer)"
ko: "모바일 하단 고정 결제·CTA 바 (Sticky Bottom Bar)"
has_as_is_to_be: true
visual_archetype: bespoke-sticky-bottom
leverage: high
source: "gokhan (@gkurttech) — How to unslop your UI #9"
tags: ["unslop", "mobile", "sticky-footer", "하단고정", "결제UX"]
related_ids: ["thumb-zone", "safe-area-inset", "sticky-footer-actions"]
```

- **summary**: 데스크톱식 폼 배치를 모바일에 그대로 축소하지 않고, 실제 모바일 커머스 표준처럼 총액 요약과 메인 결제/실행 버튼을 엄지 영역 하단 고정 바(Sticky Bottom Bar)에 묶어 배치합니다.
- **why**: 스크롤 길이와 무관하게 핵심 금액과 결제 버튼이 항상 엄지 바로 아래에 있어 모바일 전환율이 크게 올라갑니다.
- **as_is**: 모바일에서 데스크톱 폼을 그대로 세로로 쌓아 총액과 결제 버튼이 스크롤 맨 아래에 묻힘
- **to_be**: 본문은 자유롭게 스크롤되고, 화면 최하단 고정 바에 총액 + 메인 CTA를 안전 영역(safe-area)과 함께 고정
- **prompt**: Follow real mobile app conventions: pin the price summary and primary CTA in a Sticky Bottom Bar inside the thumb zone with safe-area-inset-bottom padding.

### Natural Thumb Zone Ergonomics — 한 손 엄지 영역(Thumb Zone) 배치

```yaml
id: thumb-zone
domain: mobile
subdomain: "Ergonomics"
term: "Natural Thumb Zone Ergonomics"
ko: "한 손 엄지 영역(Thumb Zone) 배치"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "Steven Hoober — Mobile Ergonomics"
tags: ["thumb-zone", "ergonomics", "one-hand", "엄지영역", "모바일"]
related_ids: ["sticky-bottom-sheet", "bottom-tab-bar", "action-sheet-mobile"]
```

- **summary**: 스마트폰 사용자의 75%가 한 손 엄지로 조작하므로, 가장 자주 누르는 핵심 액션·탭·CTA는 화면 하단 1/3(자연스러운 엄지 호)에 두고 덜 쓰는 설정·파괴 액션은 상단에 배치합니다.
- **why**: 상단 좌측 모서리는 큰 스마트폰에서 엄지가 닿지 않아 두 손으로 고쳐 잡아야 하는 최악의 도달 영역입니다.
- **as_is**: 주요 '새로 만들기', '검색', '필터' 버튼이 모두 화면 맨 위 좌상단에 몰려 있어 한 손 조작 불가
- **to_be**: 핵심 탐색 탭과 주요 액션을 화면 하단 엄지 영역으로 내려 한 손으로 편안하게 조작
- **prompt**: Place high-frequency mobile actions, primary CTAs, and navigation tabs in the bottom Thumb Zone, reserving top corners for infrequent controls.

### Minimum 44×44px Touch Target + 8px Gap — 최소 44×44px 터치 타겟 + 8px 간격

```yaml
id: touch-target-44px
domain: mobile
subdomain: "Touch Ergonomics"
term: "Minimum 44×44px Touch Target + 8px Gap"
ko: "최소 44×44px 터치 타겟 + 8px 간격"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "Apple HIG (44pt) / Material (48dp) / WCAG 2.5.8"
tags: ["touch-target", "44px", "fat-finger", "터치영역", "오터치방지"]
related_ids: ["fitts-law", "thumb-zone", "full-row-clickable"]
```

- **summary**: 아이콘이 시각적으로 16~20px로 작더라도 투명 패딩을 포함해 실제 터치 히트 영역은 최소 44×44px(권장 48px)을 확보하고 인접 버튼 간 8px 이상 여백을 둡니다.
- **why**: 사람 손가락 끝 접촉 면적은 약 10~14mm(44~48px)이므로 작은 X 버튼은 오터치와 분노 클릭을 유발합니다.
- **as_is**: 20×20px 닫기·필터 아이콘이 2px 간격으로 붙어 있어 옆 버튼을 자꾸 잘못 누름
- **to_be**: 시각 아이콘은 18px로 정갈하게 유지하되 실제 터치 박스 min-h-[44px] min-w-[44px] + gap-2 확보
- **prompt**: Guarantee a minimum 44×44px interactive touch target (via padding/hit-area expansion) and >=8px separation between adjacent mobile controls.

### Safe Area Insets (env(safe-area-inset-*)) — 노치·홈 인디케이터 안전 영역(Safe Area) 보정

```yaml
id: safe-area-inset
domain: mobile
subdomain: "Device Adaptation"
term: "Safe Area Insets (env(safe-area-inset-*))"
ko: "노치·홈 인디케이터 안전 영역(Safe Area) 보정"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "Apple WebKit / iOS HIG"
tags: ["safe-area", "notch", "ios", "홈바", "모바일웹"]
related_ids: ["sticky-bottom-sheet", "bottom-tab-bar", "dynamic-viewport-dvh"]
```

- **summary**: 아이폰 하단 홈 인디케이터 바나 상단 노치·다이내믹 아일랜드에 고정 버튼이 가려지지 않도록 `padding-bottom: max(12px, env(safe-area-inset-bottom))`을 적용합니다.
- **why**: 하단 고정 바가 iOS 홈 바 바로 위에 겹치면 버튼을 누르려다 앱 전환 제스처가 발동합니다.
- **as_is**: 하단 고정 결제 버튼이 iOS 홈 인디케이터 선과 겹쳐 누르기 불편하고 잘려 보임
- **to_be**: env(safe-area-inset-bottom) 패딩을 더해 홈 인디케이터 위로 쾌적하게 떠 있는 하단 바 구현
- **prompt**: Add padding-bottom: max(12px, env(safe-area-inset-bottom)) on mobile sticky bottom bars and sheets so iOS home indicators never overlap controls.

### Draggable Bottom Sheet (Modal on Mobile) — 모바일 바텀 시트 (Bottom Sheet)

```yaml
id: bottom-sheet-mobile
domain: mobile
subdomain: "Mobile Overlays"
term: "Draggable Bottom Sheet (Modal on Mobile)"
ko: "모바일 바텀 시트 (Bottom Sheet)"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "iOS / Android Material 3"
tags: ["bottom-sheet", "drawer", "mobile", "바텀시트", "한손조작"]
related_ids: ["action-sheet-mobile", "drawer-vs-modal", "thumb-zone"]
```

- **summary**: 데스크톱에서는 중앙 모달이나 사이드 드로어로 띄우는 상세·필터 패널을 모바일에서는 하단에서 올라오는 둥근 상단 모서리 + 그랩 핸들 바텀 시트로 전환합니다.
- **why**: 모바일 상단 X 버튼에 엄지가 닿지 않는 문제를 아래로 스와이프해 닫는 제스처로 해결합니다.
- **as_is**: 모바일에서 데스크톱 중앙 모달이 떠서 상단 우측 끝 X 버튼에 엄지가 안 닿음
- **to_be**: 모바일(<640px)에서 하단 고정 바텀 시트(rounded-t-2xl + 그랩 핸들 + safe-area)로 자동 전환
- **prompt**: Adapt desktop modals/drawers into Bottom Sheets on mobile (<640px) with rounded top corners, a grab handle, and safe-area bottom padding.

### 3–5 Item Mobile Bottom Tab Bar — 3~5개 핵심 모바일 하단 탭 바

```yaml
id: bottom-tab-bar
domain: mobile
subdomain: "Navigation"
term: "3–5 Item Mobile Bottom Tab Bar"
ko: "3~5개 핵심 모바일 하단 탭 바"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "iOS HIG / Material 3"
tags: ["bottom-nav", "tabs", "mobile", "하단탭", "내비게이션"]
related_ids: ["thumb-zone", "hub-and-spoke-vs-tabs", "safe-area-inset"]
```

- **summary**: 모바일 최상위 이동 경로는 3~5개로 제한해 아이콘 + 짧은 1단어 라벨을 하단 탭 바에 고정합니다.
- **why**: 아이콘만 두면 의미를 못 알아보고, 6개 이상 넣으면 터치 영역이 좁아져 오터치가 납니다.
- **as_is**: 하단 탭에 아이콘만 7개 빽빽하게 들어가 무엇을 뜻하는지 모르고 오터치 발생
- **to_be**: 4개 핵심 탭(아이콘 + 11px 라벨) + 활성 탭 선명 강조 + safe-area 하단 여백 적용
- **prompt**: Limit mobile bottom navigation bars to 3–5 destinations, always pairing icons with concise 1-word labels and clear active states.

### Dynamic Viewport Height (100dvh over 100vh) — 모바일 동적 뷰포트 높이 (100dvh)

```yaml
id: dynamic-viewport-dvh
domain: mobile
subdomain: "Mobile CSS"
term: "Dynamic Viewport Height (100dvh over 100vh)"
ko: "모바일 동적 뷰포트 높이 (100dvh)"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "CSS Values Level 4"
tags: ["dvh", "100vh", "safari", "모바일뷰포트", "주소창"]
related_ids: ["safe-area-inset", "sticky-bottom-sheet", "above-the-fold"]
```

- **summary**: 모바일 Safari·Chrome에서 주소창 높이를 포함해 하단이 잘리는 `100vh` 버그 대신 `100dvh`(Dynamic Viewport Height)를 사용해 하단 CTA가 주소창 뒤에 숨지 않게 합니다.
- **why**: 모바일 웹에서 100vh를 쓰면 하단 결제 버튼이 브라우저 툴바 뒤로 숨어버리는 고질적 버그가 생깁니다.
- **as_is**: min-h-screen(100vh) 사용으로 모바일 Safari 하단 주소창 뒤에 고정 버튼이 반쯤 가려짐
- **to_be**: min-h-dvh / max-h-[85dvh] 사용으로 주소창 확장·축소에 맞춰 정확히 가시 영역에 맞춤
- **prompt**: Use dynamic viewport units (100dvh / 85dvh) instead of 100vh for full-height mobile shells and sheets so mobile browser toolbars never clip bottom CTAs.

### 16px Minimum Input Font Size (No iOS Auto-Zoom) — 모바일 입력창 최소 16px (iOS 자동 확대 방지)

```yaml
id: ios-input-zoom-prevention
domain: mobile
subdomain: "Mobile Forms"
term: "16px Minimum Input Font Size (No iOS Auto-Zoom)"
ko: "모바일 입력창 최소 16px (iOS 자동 확대 방지)"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "iOS Safari Web Quirks"
tags: ["ios", "auto-zoom", "16px", "입력창", "모바일웹"]
related_ids: ["appropriate-input-types", "touch-target-44px", "sticky-filter-bar"]
```

- **summary**: iOS Safari는 font-size가 16px 미만인 `<input>`을 탭하면 화면을 강제로 확대해 레이아웃을 망가뜨리므로, 모바일 입력창은 반드시 16px(`text-base sm:text-sm`) 이상으로 지정합니다.
- **why**: 검색창을 탭할 때마다 화면이 확 줌인되고 닫아도 원래 배율로 안 돌아오는 치명적 모바일 웹 버그를 막습니다.
- **as_is**: 모바일 검색창이 text-xs(12px)라 탭하는 순간 iOS Safari가 화면을 강제 확대해 우측이 잘림
- **to_be**: 모바일에서 text-base(16px), 데스크톱에서 sm:text-sm(14px) 적용으로 줌인 없이 쾌적하게 입력
- **prompt**: Set mobile form/search input font-size to at least 16px (text-base sm:text-sm) to prevent jarring iOS Safari auto-zoom on focus.

### Scrollable Horizontal Category Pill Rail — 모바일 가로 스크롤 카테고리 필 레일

```yaml
id: horizontal-pill-scroll
domain: mobile
subdomain: "Mobile Navigation"
term: "Scrollable Horizontal Category Pill Rail"
ko: "모바일 가로 스크롤 카테고리 필 레일"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "YouTube / App Store / Mobile Catalog UX"
tags: ["pills", "horizontal-scroll", "tabs", "가로스크롤", "도메인탭"]
related_ids: ["peek-carousel", "hub-and-spoke-vs-tabs", "sticky-filter-bar"]
```

- **summary**: 12개 도메인 탭을 모바일에서 4줄로 쌓아 첫 화면을 다 잡아먹지 않고, 1줄 가로 스크롤 필 레일(+우측 페이드 힌트)로 배치해 세로 공간을 지킵니다.
- **why**: 모바일에서 탭이 3~4줄로 접히면 정작 카드가 첫 화면에 1장도 안 보입니다.
- **as_is**: 모바일에서 12개 도메인 탭이 4줄로 줄바꿈되어 첫 화면의 60%를 차지함
- **to_be**: 1줄 가로 스크롤 필 레일(overflow-x-auto + 우측 그라데이션 페이드)로 깔끔하게 압축
- **prompt**: Render many category tabs (6–12+) as a single-row horizontally scrollable pill rail with a right-edge fade cue on mobile instead of wrapping into 4 tall rows.

### Touch-Accessible Actions (No Hover-Only UI) — 호버 전용(Hover-Only) 액션 금지

```yaml
id: no-hover-only-actions
domain: mobile
subdomain: "Touch Compatibility"
term: "Touch-Accessible Actions (No Hover-Only UI)"
ko: "호버 전용(Hover-Only) 액션 금지"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: high
source: "Cross-Device Interaction UX"
tags: ["hover-only", "touch", "pointer-coarse", "터치호환", "모바일"]
related_ids: ["tooltip-no-essential-info", "touch-target-44px", "contextual-action-placement"]
```

- **summary**: 복사·삭제·편집 버튼을 `opacity-0 group-hover:opacity-100`으로만 숨기면 모바일·태블릿에서 영영 보이지 않으므로, 터치 기기에서는 항상 노출하거나 명확한 메뉴로 제공합니다.
- **why**: 데스크톱 마우스만 생각하고 만든 hover-only UI는 스마트폰 사용자에게 기능이 아예 없는 것처럼 보입니다.
- **as_is**: 프롬프트 복사 버튼이 카드 호버 시에만 나타나서 스마트폰에서는 복사 버튼을 누를 수 없음
- **to_be**: 핵심 '프롬프트 복사' 버튼은 모바일·데스크톱 모두 상시 노출하고 보조 액션만 정돈
- **prompt**: Never gate essential actions (Copy, Edit, Delete) behind hover-only visibility; keep primary card actions always visible on touch devices.

### Swipe-to-Reveal List Actions + Visible Fallback — 리스트 행 스와이프 액션 + 버튼 폴백

```yaml
id: swipe-row-actions
domain: mobile
subdomain: "Gestures"
term: "Swipe-to-Reveal List Actions + Visible Fallback"
ko: "리스트 행 스와이프 액션 + 버튼 폴백"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "iOS Mail / Mobile Patterns"
tags: ["swipe", "gesture", "ios-mail", "스와이프", "목록액션"]
related_ids: ["undo-toast", "touch-target-44px"]
```

- **summary**: 모바일 리스트에서 행을 좌우로 밀어 보관·삭제를 빠르게 실행하되, 숨겨진 제스처만 있으면 못 찾는 사용자를 위해 상세 화면이나 더보기 버튼에도 같은 액션을 제공합니다.
- **why**: 숙련자는 스와이프로 초고속 정리하고, 초보자도 눈에 보이는 버튼으로 막힘없이 조작합니다.
- **as_is**: 스와이프 제스처 외에는 삭제 경로가 없어 제스처를 모르는 사용자가 삭제 방법을 못 찾음
- **to_be**: 스와이프 빠른 액션 + 행 내부/상세의 명시적 버튼 폴백을 함께 제공
- **prompt**: Treat swipe-to-act list gestures as power-user shortcuts and always pair them with a visible button/menu fallback.

### Scroll Chaining Prevention (overscroll-behavior: contain) — 스크롤 체이닝 방지 (overscroll-behavior: contain)

```yaml
id: overscroll-contain
domain: mobile
subdomain: "Scroll Polish"
term: "Scroll Chaining Prevention (overscroll-behavior: contain)"
ko: "스크롤 체이닝 방지 (overscroll-behavior: contain)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "CSS Overscroll Behavior"
tags: ["overscroll", "scroll-chaining", "modal", "스크롤체이닝", "모바일"]
related_ids: ["bottom-sheet-mobile", "scroll-lock-no-jump", "drawer-vs-modal"]
```

- **summary**: 바텀 시트나 모달 내부 스크롤이 끝에 닿았을 때 스크롤이 뒤쪽 본문 페이지로 새어나가 배경이 움직이거나 당겨서 새로고침이 발동하는 현상을 `overscroll-behavior: contain`으로 차단합니다.
- **why**: 모달을 읽다가 실수로 뒤 페이지가 새로고침되는 모바일 웹의 흔한 사고를 CSS 한 줄로 막습니다.
- **as_is**: 바텀 시트를 끝까지 스크롤하자 뒤쪽 메인 페이지가 같이 움직이거나 브라우저 새로고침이 걸림
- **to_be**: 모달/시트 스크롤 컨테이너에 overscroll-behavior: contain 적용으로 깔끔하게 경계 격리
- **prompt**: Apply overscroll-behavior: contain to scrollable modals, drawers, and bottom sheets to prevent scroll chaining and accidental pull-to-refresh.

### Instant Tap Response (touch-action: manipulation) — 더블탭 줌 지연 제거 (touch-action: manipulation)

```yaml
id: touch-action-manipulation
domain: mobile
subdomain: "Touch Latency"
term: "Instant Tap Response (touch-action: manipulation)"
ko: "더블탭 줌 지연 제거 (touch-action: manipulation)"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "Mobile Web Performance"
tags: ["touch-action", "300ms", "tap", "터치지연제거", "반응성"]
related_ids: ["stepper-numeric-input", "doherty-threshold", "tactile-button-press"]
```

- **summary**: 수량 `+` 버튼이나 AS-IS/TO-BE 토글을 빠르게 연속 탭할 때 브라우저가 더블탭 확대로 오인해 화면이 줌인되거나 지연되는 현상을 `touch-action: manipulation`으로 막습니다.
- **why**: 스테퍼 버튼이나 토글을 연타해도 화면이 확대되지 않고 네이티브 앱처럼 즉각 반응합니다.
- **as_is**: 수량 '+' 버튼을 빠르게 3번 눌렀더니 모바일 브라우저가 화면을 2배로 확대해 버림
- **to_be**: 인터랙티브 컨트롤에 touch-action: manipulation 적용으로 지연·오확대 0ms 구현
- **prompt**: Set touch-action: manipulation on buttons, steppers, and toggles so rapid taps never trigger accidental browser double-tap zoom.

### Full-Width Stacked Buttons on Narrow Screens — 모바일 전체 폭 버튼 스택 (Primary 상단)

```yaml
id: mobile-single-cta-focus
domain: mobile
subdomain: "Layout"
term: "Full-Width Stacked Buttons on Narrow Screens"
ko: "모바일 전체 폭 버튼 스택 (Primary 상단)"
has_as_is_to_be: true
visual_archetype: arch-button-cta
leverage: medium
source: "Responsive Button Patterns"
tags: ["mobile", "buttons", "full-width", "모바일버튼", "스택"]
related_ids: ["primary-secondary-button-order", "touch-target-44px", "thumb-zone"]
```

- **summary**: 좁은 모바일 화면에서 버튼 2~3개를 억지로 한 줄에 구겨 넣어 글자가 깨지게 하지 않고, 전체 폭(w-full) 세로 스택으로 넓혀 오터치를 없앱니다.
- **why**: 모바일에서 전체 폭 버튼은 왼손·오른손 어느 엄지로도 가장 편하게 누를 수 있습니다.
- **as_is**: 모바일 360px 폭에 버튼 3개가 가로로 눌려 '프롬프트/복사'처럼 2줄로 깨지고 좁아짐
- **to_be**: 모바일에서 핵심 CTA를 w-full(높이 44~48px)로 넉넉하게 배치해 왼손·오른손 모두 쾌적
- **prompt**: Stack multi-button action bars to full-width (>=44px height) on narrow mobile screens when inline labels risk wrapping or cramping.

### Edge-to-Edge Breathing Margin (16px Mobile Gutter) — 모바일 16px 표준 좌우 여백 및 카드 패딩

```yaml
id: mobile-card-whitespace
domain: mobile
subdomain: "Spacing"
term: "Edge-to-Edge Breathing Margin (16px Mobile Gutter)"
ko: "모바일 16px 표준 좌우 여백 및 카드 패딩"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: medium
source: "iOS / Material Layout"
tags: ["mobile", "padding", "gutter", "모바일여백", "가독성"]
related_ids: ["grid-bleed-gutter", "8pt-grid-system", "inner-outer-padding"]
```

- **summary**: 모바일 375~390px 화면에서 좌우 외곽 패딩을 32px씩 과하게 먹여 본문이 좁아지지 않게, 외곽 16px + 카드 내부 16px의 균형 잡힌 모바일 여백을 유지합니다.
- **why**: 데스크톱 패딩(p-8)을 모바일에 그대로 두면 375px 화면에서 실제 글자가 들어갈 폭이 너무 좁아집니다.
- **as_is**: 데스크톱 p-8(32px) 패딩이 모바일에도 그대로 적용돼 카드 내부 폭이 240px로 좁아짐
- **to_be**: 반응형 px-4 sm:px-6, 카드 p-4 sm:p-5로 모바일 가독 면적을 넉넉히 확보
- **prompt**: Scale container padding down cleanly on mobile (px-4 outer, p-4 card padding) so 375px viewports retain comfortable reading width.

### Soft-Keyboard Aware Input Visibility — 모바일 가상 키보드 대응 입력창 가시성

```yaml
id: keyboard-avoiding-cta
domain: mobile
subdomain: "Virtual Keyboard"
term: "Soft-Keyboard Aware Input Visibility"
ko: "모바일 가상 키보드 대응 입력창 가시성"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "Mobile Form UX"
tags: ["keyboard", "mobile", "viewport", "가상키보드", "폼"]
related_ids: ["dynamic-viewport-dvh", "appropriate-input-types", "sticky-bottom-sheet"]
```

- **summary**: 모바일에서 입력창을 탭해 화면 절반을 덮는 가상 키보드가 올라왔을 때, 현재 입력 중인 필드와 다음/제출 버튼이 키보드 뒤에 가려지지 않게 scrollIntoView 및 유연한 높이를 유지합니다.
- **why**: 내가 치고 있는 글자가 키보드에 가려 안 보이면 사용자는 오타를 낸 채 제출하게 됩니다.
- **as_is**: 하단 입력창을 누르니 가상 키보드가 입력창과 제출 버튼을 완전히 가려버림
- **to_be**: dvh 기반 레이아웃과 포커스 시 스크롤 보정으로 키보드 위에 입력창과 액션이 항상 노출됨
- **prompt**: Ensure focused mobile form fields and their submit controls remain visible above the virtual keyboard using dvh layouts and scroll-margin.

### One-Tap Copy over Text-Selection Dragging — 드래그 대신 원탭 복사 버튼 제공

```yaml
id: one-tap-copy-mobile
domain: mobile
subdomain: "Utility"
term: "One-Tap Copy over Text-Selection Dragging"
ko: "드래그 대신 원탭 복사 버튼 제공"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Mobile Utility UX"
tags: ["copy", "mobile", "clipboard", "원탭복사", "편의성"]
related_ids: ["copy-to-clipboard", "touch-target-44px", "monospace-code-ids"]
```

- **summary**: 모바일에서 프롬프트·코드·계좌번호를 손가락으로 길게 눌러 선택 핸들을 드래그하게 만들지 않고, 눈에 잘 띄는 44px 원탭 '복사' 버튼을 항상 제공합니다.
- **why**: 스마트폰에서 긴 문장을 정밀하게 드래그 선택하는 것은 가장 짜증 나는 작업 중 하나입니다.
- **as_is**: 프롬프트 문장만 텍스트로 있고 복사 버튼이 없어 모바일에서 손가락으로 끝까지 드래그해야 함
- **to_be**: 각 카드 하단에 44px 높이 원탭 [프롬프트 복사] 버튼과 즉시 '✓ 복사됨' 피드백 제공
- **prompt**: Provide a prominent >=44px one-tap Copy button on every prompt snippet, code block, or ID so mobile users never have to drag-select text.

### Clean Custom Tap Feedback (-webkit-tap-highlight) — 기본 파란 터치 박스 제거 + 커스텀 탭 피드백

```yaml
id: tap-highlight-clean
domain: mobile
subdomain: "Polish"
term: "Clean Custom Tap Feedback (-webkit-tap-highlight)"
ko: "기본 파란 터치 박스 제거 + 커스텀 탭 피드백"
has_as_is_to_be: false
visual_archetype: arch-affordance-state
leverage: medium
source: "Mobile Web Craft"
tags: ["tap-highlight", "mobile", "polish", "터치피드백", "웹앱"]
related_ids: ["tactile-button-press", "hover-surface-shift", "touch-action-manipulation"]
```

- **summary**: 모바일 웹에서 버튼 탭 시 못생긴 반투명 파란 사각형이 번쩍이는 기본 `-webkit-tap-highlight-color`를 투명화하고 대신 정교한 `active:` 상태 피드백을 제공합니다.
- **why**: 네이티브 앱과 모바일 웹을 가르는 가장 미묘하지만 확실한 디테일입니다.
- **as_is**: 둥근 버튼을 탭할 때마다 바깥에 직사각형 회색/파란색 브라우저 기본 하이라이트가 번쩍임
- **to_be**: -webkit-tap-highlight-color: transparent + active:bg-slate-100 / active:scale-[0.98] 커스텀 피드백
- **prompt**: Remove default rectangular mobile tap flashes (-webkit-tap-highlight-color: transparent) and replace them with intentional active: state styles.

### Horizontal Scroll Edge Gradient Cue — 가로 스크롤 끝단 페이드 힌트

```yaml
id: scroll-fade-edge-cue
domain: mobile
subdomain: "Scroll Cue"
term: "Horizontal Scroll Edge Gradient Cue"
ko: "가로 스크롤 끝단 페이드 힌트"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: medium
source: "Mobile Navigation UX"
tags: ["scroll-cue", "fade", "horizontal", "페이드힌트", "모바일탭"]
related_ids: ["horizontal-pill-scroll", "peek-carousel", "signifier"]
```

- **summary**: 가로 스크롤 가능한 탭 바나 테이블 오른쪽 끝에 미묘한 배경색 그라데이션 마스크를 두어 오른쪽에 숨은 항목이 더 있음을 즉각 암시합니다.
- **why**: 모바일에서는 스크롤바가 안 보이므로 페이드 힌트가 없으면 사용자가 옆으로 밀 생각을 못 합니다.
- **as_is**: 가로 스크롤 탭이 화면 끝에 딱 잘려 끝나 오른쪽에 8개 탭이 더 있다는 사실을 모름
- **to_be**: 우측 끝에 부드러운 페이드 마스크 + 잘린 다음 탭 노출로 가로 스크롤 어포던스 명확화
- **prompt**: Add a subtle right-edge fade cue (and let the next pill peek) on horizontally scrollable mobile tab rails to signal hidden overflow items.

### Compact Collapsing Mobile Search Header — 모바일 콤팩트 고정 검색 헤더

```yaml
id: mobile-search-sticky-compact
domain: mobile
subdomain: "Mobile Catalog"
term: "Compact Collapsing Mobile Search Header"
ko: "모바일 콤팩트 고정 검색 헤더"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: medium
source: "Mobile App Patterns"
tags: ["mobile", "sticky", "header", "모바일헤더", "공간확보"]
related_ids: ["sticky-filter-bar", "horizontal-pill-scroll", "above-the-fold"]
```

- **summary**: 모바일에서 상단 고정 헤더가 180px씩 차지해 실제 카드 볼 공간이 손바닥만 해지지 않도록, 고정 영역을 컴팩트한 2줄(검색+도메인 필) 이내로 유지합니다.
- **why**: 작은 6인치 화면에서 고정 크롬이 30%를 먹으면 콘텐츠 탐색이 극도로 답답해집니다.
- **as_is**: 로고, 설명, 검색창, 필터 버튼, 3줄 탭이 전부 sticky로 고정되어 카드가 반쪽만 보임
- **to_be**: 히어로 소개는 스크롤로 넘어가고, 핵심 검색+도메인 필 바(약 96px)만 깔끔하게 상단 고정
- **prompt**: Keep mobile sticky headers lean (<=100px): let hero intros scroll away and pin only the compact search + filter rail.

### Passkey / Biometric One-Tap Sign-In — 패스키·생체인증 원탭 로그인

```yaml
id: biometric-passkey-frictionless
domain: mobile
subdomain: "Mobile Auth"
term: "Passkey / Biometric One-Tap Sign-In"
ko: "패스키·생체인증 원탭 로그인"
has_as_is_to_be: false
visual_archetype: arch-conversion-trust
leverage: medium
source: "FIDO2 / Apple & Google Passkeys"
tags: ["passkey", "biometric", "auth", "생체인증", "마찰제거"]
related_ids: ["otp-input-ux", "autocomplete-attributes", "smart-defaults"]
```

- **summary**: 모바일에서 복잡한 특수문자 비밀번호를 매번 타이핑하게 하지 않고 패스키·Face ID·지문 인증을 1순위 로그인 옵션으로 배치합니다.
- **why**: 모바일 로그인 실패의 절반 이상이 비밀번호 오타·망각에서 발생하며 생체인증은 이를 1초로 줄입니다.
- **as_is**: 모바일에서 매번 이메일 + 12자리 특수문자 비밀번호 + SMS OTP를 입력해야 로그인 가능
- **to_be**: 패스키/Face ID 원탭 로그인을 전면에 두고 이메일/비밀번호를 보조 옵션으로 배치
- **prompt**: Prioritize passkey/biometric authentication and one-tap autofill on mobile login screens to remove password typing friction.

### Mobile Key-Value Card over Horizontal Table — 모바일 표 → 키-값 스택 카드 전환

```yaml
id: mobile-table-card-transform
domain: mobile
subdomain: "Responsive Data"
term: "Mobile Key-Value Card over Horizontal Table"
ko: "모바일 표 → 키-값 스택 카드 전환"
has_as_is_to_be: true
visual_archetype: arch-data-display
leverage: high
source: "Responsive Data UX"
tags: ["responsive-table", "mobile", "cards", "반응형표", "모바일데이터"]
related_ids: ["responsive-breakpoint-shift", "label-value-pairing", "scannability"]
```

- **summary**: 5열 이상 데이터 테이블을 모바일에서 좌우로 스크롤하며 보게 방치하지 않고, 각 행을 깔끔한 제목 + 핵심 지표 2×2 카드로 변환합니다.
- **why**: 좁은 화면에서 표를 좌우로 밀며 첫 열의 이름이 사라진 채 숫자를 보는 것은 극도의 피로를 유발합니다.
- **as_is**: 모바일에서 6열 표를 가로 스크롤하자 왼쪽 항목명이 화면 밖으로 사라져 누구의 숫자인지 모름
- **to_be**: 모바일에서 행을 독립 카드로 전환해 제목과 핵심 수치·예외 배지를 한눈에 세로 스캔
- **prompt**: Transform multi-column data tables into clean stacked key-value cards on mobile (<640px) so users never lose row identity while scrolling.

### Visual + Optional Haptic Confirmation — 시각·미세 햅틱 피드백 동기화

```yaml
id: haptic-visual-pairing
domain: mobile
subdomain: "Sensory Feedback"
term: "Visual + Optional Haptic Confirmation"
ko: "시각·미세 햅틱 피드백 동기화"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "iOS Core Haptics / Web Vibration"
tags: ["haptics", "tactile", "mobile", "햅틱", "촉각피드백"]
related_ids: ["tactile-button-press", "copy-to-clipboard", "toggle-knob-stretch"]
```

- **summary**: 토글 전환, 복사 완료, 스와이프 임계점 도달처럼 분명한 상태 변화 순간에 시각적 피드백과 함께 미세한 햅틱 감각을 매칭해(지원 환경) 조작 확신을 높입니다.
- **why**: 손가락으로 누른 버튼이 손가락에 가려질 때도 즉각적인 물리적 확인감을 줍니다.
- **as_is**: 모바일에서 작은 토글을 눌렀을 때 손가락에 가려 바뀌었는지 떼고 나서야 확인 가능
- **to_be**: 즉각적인 시각 전환 + 미세 스케일 피드백(지원 시 10ms light haptic)으로 확실한 조작감 제공
- **prompt**: Pair crisp visual state changes on mobile toggles and copy actions with subtle tactile feedback so confirmations register even under the user's thumb.

### Live Result Count on Filter Apply Button — 필터 시트 적용 버튼 실시간 건수 ('42개 결과 보기')

```yaml
id: mobile-filter-sheet-count
domain: mobile
subdomain: "Mobile Search"
term: "Live Result Count on Filter Apply Button"
ko: "필터 시트 적용 버튼 실시간 건수 ('42개 결과 보기')"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Airbnb / Baymard Mobile UX"
tags: ["filter-sheet", "live-count", "mobile", "결과건수", "모바일필터"]
related_ids: ["faceted-filtering", "bottom-sheet-mobile", "zero-results-recovery"]
```

- **summary**: 모바일 필터 바텀 시트 하단의 고정 CTA에 단순히 '적용' 대신 '42개 용어 보기'처럼 현재 조건의 예상 결과 수를 실시간 표시합니다.
- **why**: 조건을 너무 좁혀 0건이 되는 순간 시트를 닫기 전에 바로 눈치채고 조건을 풀 수 있습니다.
- **as_is**: 필터 시트에서 조건 4개를 고르고 '적용'을 눌렀더니 그제야 '결과 0건'이 떠서 다시 시트를 염
- **to_be**: 하단 고정 버튼이 조건 변경 즉시 '18개 결과 보기'로 실시간 갱신 (0건 시 조건 완화 안내)
- **prompt**: Show live matching item count inside mobile filter sheet apply buttons ('42개 결과 보기') so users avoid applying zero-result combinations.

### Small-Height & Landscape Resilience — 낮은 화면·가로모드 스크롤 내성

```yaml
id: portrait-landscape-resilience
domain: mobile
subdomain: "Responsive"
term: "Small-Height & Landscape Resilience"
ko: "낮은 화면·가로모드 스크롤 내성"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: medium
source: "Responsive Resilience"
tags: ["landscape", "overflow-y", "modal", "가로모드", "방어설계"]
related_ids: ["dynamic-viewport-dvh", "modal-size-discipline", "bottom-sheet-mobile"]
```

- **summary**: 모달·시트에 `max-h-[90dvh] flex flex-col`과 본문 `overflow-y-auto`를 반드시 걸어, 작은 폰이나 가로모드에서도 하단 버튼이 화면 밖으로 잘리지 않게 합니다.
- **why**: 고정 높이 모달은 667px(iPhone SE)이나 가로모드에서 하단 닫기/저장 버튼이 아예 보이지 않습니다.
- **as_is**: 모달에 내부 스크롤이 없어 작은 폰에서 하단 복사/닫기 버튼이 화면 밑으로 잘려 클릭 불가
- **to_be**: max-h-[88dvh] + 헤더/푸터 고정 + 본문만 독립 스크롤로 어떤 화면 높이에서도 안전 작동
- **prompt**: Cap modal/sheet height at max-h-[88dvh] with flex-col and an independently scrollable body so header close buttons and footer CTAs never clip on short screens.

### Smart Focal-Point Media Cropping — 모바일 미디어 초점 보존 크롭 (object-cover)

```yaml
id: mobile-image-aspect-crop
domain: mobile
subdomain: "Media"
term: "Smart Focal-Point Media Cropping"
ko: "모바일 미디어 초점 보존 크롭 (object-cover)"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: medium
source: "Responsive Media UX"
tags: ["object-cover", "focal-point", "media", "크롭", "이미지"]
related_ids: ["aspect-ratio-box", "cls-layout-shift", "image-scrim-overlay"]
```

- **summary**: 이미지가 좁은 모바일 카드에 들어갈 때 찌그러지거나(stretch) 인물 얼굴이 잘리지 않도록 `object-cover`와 적절한 `object-position`(예: object-top)을 지정합니다.
- **why**: 비율이 찌그러진 이미지는 단 1장만 있어도 사이트 전체 신뢰도를 무너뜨립니다.
- **as_is**: width/height 고정으로 이미지가 가로로 납작하게 찌그러지거나 인물 이마가 잘림
- **to_be**: aspect-ratio + object-cover + 초점 위치 지정으로 모든 기기에서 비율 왜곡 0% 유지
- **prompt**: Always pair fixed-aspect image containers with object-cover and intentional object-position so media never stretches or crops key subjects awkwardly.

### Scroll-Safe Interactive Cards — 스크롤 오작동 방지 카드 인터랙션

```yaml
id: mobile-click-vs-scroll
domain: mobile
subdomain: "Touch Precision"
term: "Scroll-Safe Interactive Cards"
ko: "스크롤 오작동 방지 카드 인터랙션"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "Mobile Interaction Craft"
tags: ["touch", "scroll", "click", "오터치방지", "모바일카드"]
related_ids: ["full-row-clickable", "touch-target-44px", "contextual-action-placement"]
```

- **summary**: 카드 안의 토글 버튼·복사 버튼을 누를 때 이벤트 버블링(`e.stopPropagation()`)을 정확히 막아 카드 상세 모달이 원치 않게 같이 열리는 사고를 방지합니다.
- **why**: AS-IS/TO-BE 토글이나 복사 버튼을 눌렀는데 갑자기 상세 모달이 열리면 사용자는 극도로 당황합니다.
- **as_is**: 카드 안의 '프롬프트 복사' 버튼을 탭했는데 카드 클릭 이벤트까지 번져 상세 모달이 열려버림
- **to_be**: 카드 내부 독립 컨트롤(토글·재생·복사)에 명확한 이벤트 분리와 버튼 시맨틱을 적용
- **prompt**: Isolate nested card controls (AS-IS/TO-BE toggles, Copy buttons) with clean button semantics and stopPropagation so tapping a control never accidentally opens the card modal.

### 14–16px Minimum Mobile Body Copy — 모바일 본문 최소 14~16px 가독성 하한

```yaml
id: mobile-font-readability
domain: mobile
subdomain: "Mobile Typography"
term: "14–16px Minimum Mobile Body Copy"
ko: "모바일 본문 최소 14~16px 가독성 하한"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: high
source: "Apple HIG / Web Accessibility"
tags: ["mobile", "font-size", "readability", "모바일본문", "가독성"]
related_ids: ["ios-input-zoom-prevention", "line-height-ratio", "korean-word-break"]
```

- **summary**: 모바일에서 설명 본문은 최소 14~15px, 보조 메타정보도 12px 이상을 유지해 흔들리는 지하철·야외 화면에서도 확대 없이 편안하게 읽히게 합니다.
- **why**: 10~11px 본문은 폰 화면에서 눈을 찡그리게 만들어 체류 시간을 크게 깎아먹습니다.
- **as_is**: 모바일 카드에 10px·11px 본문을 써서 확대하지 않으면 읽기 힘듦
- **to_be**: 본문 14~15px(leading-relaxed), 보조 메타 12px 하한 준수로 흔들리는 이동 중에도 선명한 가독성
- **prompt**: Keep mobile body copy at >=14px (15–16px for reading) and metadata at >=12px with comfortable line-height for effortless on-the-go reading.

### Native-Feeling Theme Color & Viewport Polish — 모바일 브라우저 테마 컬러 및 뷰포트 마감

```yaml
id: mobile-pwa-meta-polish
domain: mobile
subdomain: "Mobile Web"
term: "Native-Feeling Theme Color & Viewport Polish"
ko: "모바일 브라우저 테마 컬러 및 뷰포트 마감"
has_as_is_to_be: false
visual_archetype: arch-mobile-touch
leverage: medium
source: "Mobile Web Polish"
tags: ["theme-color", "viewport", "mobile-web", "테마컬러", "마감"]
related_ids: ["safe-area-inset", "dynamic-viewport-dvh", "tap-highlight-clean"]
```

- **summary**: `<meta name='theme-color'>`를 페이지 상단 배경색과 일치시켜 모바일 Safari/Chrome 상단 상태바가 앱과 하나로 이어져 보이게 마감합니다.
- **why**: 상단 상태바 색이 캔버스와 매끄럽게 이어지면 웹페이지가 네이티브 앱처럼 정돈되어 보입니다.
- **as_is**: 모바일 브라우저 상단 주소창 영역이 페이지 배경과 따로 놀아 어색한 경계가 생김
- **to_be**: theme-color 메타 태그를 캔버스 배경(#f8fafc)과 일치시켜 일체감 있는 모바일 웹 마감
- **prompt**: Match <meta name='theme-color'> to the app's top header/canvas color so mobile browser chrome blends seamlessly.

### Single-Column Mobile Card Flow — 모바일 단일 열 카드 흐름

```yaml
id: mobile-skeleton-compact
domain: mobile
subdomain: "Mobile Loading"
term: "Single-Column Mobile Card Flow"
ko: "모바일 단일 열 카드 흐름"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Responsive Grid UX"
tags: ["mobile", "1-column", "cards", "단일열카드", "반응형그리드"]
related_ids: ["responsive-breakpoint-shift", "mobile-card-whitespace", "mobile-font-readability"]
```

- **summary**: 텍스트와 인터랙티브 그래픽이 함께 들어가는 용어 카드는 모바일에서 2열로 구겨 넣지 않고 1열(grid-cols-1 md:grid-cols-2 xl:grid-cols-3)로 넉넉히 보여줍니다.
- **why**: 375px 화면을 2열로 쪼개면 카드 폭이 165px밖에 안 되어 데모 UI와 한글 설명이 전부 깨집니다.
- **as_is**: 모바일에서 인터랙티브 카드를 2열로 배치해 내부 데모와 텍스트가 좁게 찌그러짐
- **to_be**: 모바일 1열, 태블릿 2열, 데스크톱 3열 반응형 그리드로 모든 기기에서 데모 그래픽이 선명함
- **prompt**: Use a responsive 1 -> 2 -> 3 column card grid (grid-cols-1 md:grid-cols-2 xl:grid-cols-3) so rich interactive cards stay spacious on mobile.

## 11. 접근성·포용 설계 (`a11y`) — 30개

> 포커스 링, ARIA Live, WCAG AA 대비, 시맨틱 랜드마크, 키보드 안전성

### High-Contrast Focus Ring (:focus-visible) — 선명한 키보드 포커스 링 (:focus-visible)

```yaml
id: focus-ring-visible
domain: a11y
subdomain: "Keyboard"
term: "High-Contrast Focus Ring (:focus-visible)"
ko: "선명한 키보드 포커스 링 (:focus-visible)"
has_as_is_to_be: true
visual_archetype: bespoke-focus-ring
leverage: high
source: "WCAG 2.4.7 / 2.4.11 Focus Appearance"
tags: ["focus-visible", "keyboard", "a11y", "포커스링", "접근성"]
related_ids: ["focus-return-on-close", "focus-transition-clarity", "keyboard-trap-prevention"]
```

- **summary**: `outline: none`으로 포커스를 지워버리지 않고, 마우스 클릭 시에는 깔끔하게 숨기고 키보드 Tab 이동 시에만 고대비 2px 오프셋 포커스 링(`:focus-visible`)을 띄웁니다.
- **why**: 포커스 표시가 사라지면 키보드 사용자와 파워유저는 현재 커서가 어디 있는지 완전히 길을 잃습니다.
- **as_is**: 미관상 outline: none으로 포커스를 지워 Tab 키를 눌러도 현재 선택된 버튼이 전혀 안 보임
- **to_be**: focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 적용
- **prompt**: Never suppress focus globally with outline: none; use :focus-visible with a crisp 2px high-contrast accent ring and 2px offset for keyboard navigation.

### ARIA Live Region (polite / assertive) — ARIA 실시간 알림 영역 (aria-live)

```yaml
id: aria-live-region
domain: a11y
subdomain: "Screen Readers"
term: "ARIA Live Region (polite / assertive)"
ko: "ARIA 실시간 알림 영역 (aria-live)"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "W3C WAI-ARIA 1.2"
tags: ["aria-live", "screen-reader", "toast", "실시간알림", "ARIA"]
related_ids: ["non-blocking-toast", "error-summary-anchor", "skeleton-accessibility"]
```

- **summary**: 토스트 메시지('복사됨'), 검색 결과 건수 갱신('18개 일치'), 폼 오류처럼 동적으로 바뀌는 영역에 `aria-live='polite'`(긴급 오류는 `role='alert'`)를 붙여 스크린리더가 자동 낭독하게 합니다.
- **why**: 시각적으로는 토스트가 떴지만 ARIA Live가 없으면 스크린리더 사용자는 복사·저장이 됐는지 전혀 모릅니다.
- **as_is**: 동적 토스트와 필터 결과 건수 변경에 aria-live가 없어 스크린리더가 침묵함
- **to_be**: 토스트/결과 카운트에 aria-live='polite'와 atomic='true', 치명 오류에 role='alert' 지정
- **prompt**: Wrap dynamic status updates (toasts, filtered result counts) in aria-live='polite' regions, and use role='alert' for urgent validation errors.

### WCAG AA Contrast Ratio (4.5:1 / 3:1) — WCAG AA 명도 대비 (본문 4.5:1 · UI 3:1)

```yaml
id: wcag-contrast-ratio
domain: a11y
subdomain: "Visual Contrast"
term: "WCAG AA Contrast Ratio (4.5:1 / 3:1)"
ko: "WCAG AA 명도 대비 (본문 4.5:1 · UI 3:1)"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: high
source: "WCAG 2.1 (1.4.3 / 1.4.11)"
tags: ["wcag", "contrast", "4.5:1", "명도대비", "가독성"]
related_ids: ["three-tier-text-contrast", "desaturated-dark-accents", "image-scrim-overlay"]
```

- **summary**: 일반 본문 텍스트는 최소 4.5:1(예: 흰 배경 위 slate-600 이상), 대형 제목과 버튼 테두리·아이콘은 최소 3:1 이상의 명도 대비를 보장합니다.
- **why**: 연한 회색(#CBD5E1) 본문은 저시력자뿐 아니라 햇빛 아래 스마트폰을 보는 모든 사용자에게 안 보입니다.
- **as_is**: 흰 배경 위에 옅은 회색(#A3A3A3, 2.5:1)으로 보조 설명과 플레이스홀더를 써서 눈이 시림
- **to_be**: 본문 slate-600(#475569, 7.6:1), 메타 slate-500(#64748B, 4.7:1)으로 WCAG AA 대비 준수
- **prompt**: Ensure all body copy meets WCAG AA contrast (>=4.5:1, e.g., slate-600/slate-500 on white) and UI controls/icons meet >=3:1 contrast.

### Skip to Main Content Link — 본문 바로가기(Skip Link) 제공

```yaml
id: skip-to-content-link
domain: a11y
subdomain: "Keyboard"
term: "Skip to Main Content Link"
ko: "본문 바로가기(Skip Link) 제공"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 2.4.1 (Bypass Blocks)"
tags: ["skip-link", "keyboard", "wcag", "본문바로가기", "내비게이션"]
related_ids: ["focus-ring-visible", "semantic-landmarks", "heading-outline-order"]
```

- **summary**: 페이지 최상단에 평소에는 `sr-only`로 숨어 있다가 첫 Tab 입력 시 선명히 나타나는 '본문으로 건너뛰기' 링크를 두어 반복 헤더·12개 탭을 한 번에 건너뛰게 합니다.
- **why**: 키보드 사용자가 매번 상단 검색·필터·12개 탭을 20번 탭해야 본문에 도달하는 고통을 1번으로 줄입니다.
- **as_is**: Tab 키로 첫 번째 용어 카드에 도달하려면 헤더와 12개 도메인 탭을 전부 거쳐야 함
- **to_be**: 첫 Tab에 '본문으로 바로가기' 버튼이 나타나 Enter 한 번으로 메인 카드 영역에 즉시 착지
- **prompt**: Add an sr-only focus:not-sr-only 'Skip to main content' link as the first focusable element pointing to <main id='main-content'>.

### Semantic HTML Landmarks (header/nav/main/footer) — 시맨틱 랜드마크 구조 (header·nav·main·footer)

```yaml
id: semantic-landmarks
domain: a11y
subdomain: "Semantics"
term: "Semantic HTML Landmarks (header/nav/main/footer)"
ko: "시맨틱 랜드마크 구조 (header·nav·main·footer)"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "W3C HTML / WCAG 1.3.1"
tags: ["semantic-html", "landmarks", "div-soup", "시맨틱HTML", "스크린리더"]
related_ids: ["skip-to-content-link", "heading-outline-order", "native-button-over-div"]
```

- **summary**: 모든 구역을 `<div>`로만 감싸는 div-soup 대신 `<header>`, `<nav aria-label>`, `<main>`, `<section>`, `<article>`, `<footer>`를 써서 보조기술과 검색엔진이 구조를 즉시 파악하게 합니다.
- **why**: 스크린리더 사용자는 랜드마크 단축키로 내비게이션·검색·본문 사이를 1초 만에 점프합니다.
- **as_is**: 페이지 전체가 중첩된 <div>로만 이루어져 보조기술이 어디가 메뉴고 어디가 본문인지 모름
- **to_be**: header, nav, main, article, footer 시맨틱 태그와 고유 aria-label로 명확한 문서 지도 구축
- **prompt**: Use proper HTML5 landmarks (<header>, <nav>, <main>, <article>, <footer>) instead of nested div soup so assistive tech can navigate regions directly.

### Native <button> & <a> over Clickable <div> — 클릭 가능한 <div> 대신 네이티브 <button>·<a> 사용

```yaml
id: native-button-over-div
domain: a11y
subdomain: "Semantics"
term: "Native <button> & <a> over Clickable <div>"
ko: "클릭 가능한 <div> 대신 네이티브 <button>·<a> 사용"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "WAI-ARIA First Rule"
tags: ["button", "anchor", "keyboard", "네이티브버튼", "시맨틱"]
related_ids: ["focus-ring-visible", "semantic-landmarks", "screen-reader-labels"]
```

- **summary**: 동작 실행에는 `<button type='button'>`, URL 이동에는 `<a href>`를 사용해 Tab 포커스, Enter/Space 실행, 우클릭 새 탭 열기, 스크린리더 역할을 공짜로 얻습니다.
- **why**: `<div onClick>`은 키보드로 접근도 안 되고 Enter/Space도 안 먹혀 수많은 접근성 결함을 만듭니다.
- **as_is**: <div onClick={toggle}>로 버튼을 만들어 키보드 Tab 진입과 Enter/Space 실행이 전혀 불가
- **to_be**: <button type='button' aria-pressed={...}> 사용으로 키보드·보조기술·브라우저 표준 완벽 지원
- **prompt**: Use native <button type='button'> for actions and <a href> for navigation — never clickable <div> or <span> elements.

### Accessible Names for Icon-Only Buttons (aria-label) — 아이콘 전용 버튼 접근성 이름 (aria-label)

```yaml
id: screen-reader-labels
domain: a11y
subdomain: "Screen Readers"
term: "Accessible Names for Icon-Only Buttons (aria-label)"
ko: "아이콘 전용 버튼 접근성 이름 (aria-label)"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: high
source: "WCAG 4.1.2 (Name, Role, Value)"
tags: ["aria-label", "icon-button", "screen-reader", "아이콘버튼", "접근성"]
related_ids: ["native-button-over-div", "meaningful-link-text", "wcag-form-labels"]
```

- **summary**: 텍스트 없이 돋보기·X·복사·재생 아이콘만 있는 버튼에는 반드시 구체적인 `aria-label`('모달 닫기', '자동 비교 재생')을 달고 내부 SVG에는 `aria-hidden='true'`를 붙입니다.
- **why**: aria-label 없는 아이콘 버튼은 스크린리더에 그저 '버튼, 버튼, 버튼'으로만 들려 조작이 불가능합니다.
- **as_is**: <button><XIcon /></button>만 있어 스크린리더가 무슨 버튼인지 알 수 없음
- **to_be**: <button aria-label='상세 모달 닫기'><XIcon aria-hidden='true' /></button>으로 명확히 전달
- **prompt**: Give every icon-only button a descriptive aria-label and mark decorative SVGs aria-hidden='true'.

### Logical Heading Hierarchy (h1 → h2 → h3) — 논리적 제목 단계 (h1 → h2 → h3 순차)

```yaml
id: heading-outline-order
domain: a11y
subdomain: "Document Structure"
term: "Logical Heading Hierarchy (h1 → h2 → h3)"
ko: "논리적 제목 단계 (h1 → h2 → h3 순차)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "WCAG 1.3.1 / 2.4.6"
tags: ["headings", "h1", "outline", "제목단계", "문서구조"]
related_ids: ["semantic-landmarks", "skip-to-content-link", "weight-contrast-hierarchy"]
```

- **summary**: 글자 크기를 맞추려고 `<h1>` 다음 `<h4>`로 건너뛰지 않고, 문서 구조에 맞춰 h1 → h2 → h3 순서를 지키며 시각적 크기는 CSS 클래스로 조절합니다.
- **why**: 스크린리더 사용자의 67%가 제목 목록(H 키)으로 페이지 전체 구조를 파악합니다.
- **as_is**: 글자 크기가 예쁘다는 이유로 페이지에 h1이 없거나 h1 바로 아래에 h4를 사용함
- **to_be**: 페이지당 단일 h1, 섹션 h2, 카드 제목 h3로 논리적 목차를 유지하고 크기는 Tailwind로 제어
- **prompt**: Maintain a sequential heading outline (single h1 -> h2 sections -> h3 cards) without skipping levels; control visual size via CSS classes.

### No Keyboard Traps & Predictable Tab Order — 키보드 트랩 금지 및 논리적 Tab 순서

```yaml
id: keyboard-trap-prevention
domain: a11y
subdomain: "Keyboard"
term: "No Keyboard Traps & Predictable Tab Order"
ko: "키보드 트랩 금지 및 논리적 Tab 순서"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: high
source: "WCAG 2.1.2 (No Keyboard Trap)"
tags: ["keyboard-trap", "tabindex", "order", "탭순서", "키보드"]
related_ids: ["focus-return-on-close", "clear-exit-escapes", "focus-ring-visible"]
```

- **summary**: 양수 `tabindex='1'` 같은 인위적 순서를 쓰지 않고 DOM 순서와 시각적 순서를 일치시키며, 어떤 위젯이나 모달에 들어가도 ESC/Tab으로 반드시 빠져나올 수 있게 보장합니다.
- **why**: 시각 순서와 Tab 순서가 어긋나면 키보드 포커스가 화면 위아래로 텔레포트해 조작이 불가능합니다.
- **as_is**: CSS order와 양수 tabindex가 뒤섞여 Tab을 누를 때마다 포커스가 엉뚱한 구석으로 튐
- **to_be**: 자연스러운 DOM 순서 유지(tabindex 0 또는 -1만 사용) + 모든 오버레이 ESC 탈출 보장
- **prompt**: Never use positive tabindex values; align DOM order with visual reading order and ensure every widget/dialog can be exited cleanly via Keyboard.

### Programmatic Label & Error Binding (for / aria-describedby) — 입력창-라벨-오류 프로그래밍 연결 (htmlFor / aria-describedby)

```yaml
id: wcag-form-labels
domain: a11y
subdomain: "Accessible Forms"
term: "Programmatic Label & Error Binding (for / aria-describedby)"
ko: "입력창-라벨-오류 프로그래밍 연결 (htmlFor / aria-describedby)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "WCAG 1.3.1 / 3.3.1"
tags: ["htmlFor", "aria-describedby", "aria-invalid", "폼접근성", "스크린리더"]
related_ids: ["top-aligned-labels", "inline-validation", "error-summary-anchor"]
```

- **summary**: `<label htmlFor>`로 입력창을 연결하고, 오류 상태에서는 `aria-invalid='true'`와 `aria-describedby`로 오류 문구 ID를 묶어 포커스 시 오류 사유까지 자동으로 읽히게 합니다.
- **why**: 라벨을 클릭해도 입력창에 포커스가 들어가며(클릭 면적 확대!), 보조기술도 오류 원인을 정확히 읽습니다.
- **as_is**: 라벨이 단순 <span>이고 오류 메시지가 연결되지 않아 입력창에 포커스해도 오류 내용을 모름
- **to_be**: htmlFor 연결 + aria-invalid + aria-describedby로 클릭 면적 확장과 스크린리더 낭독 동시 해결
- **prompt**: Bind every form control programmatically via <label htmlFor>, set aria-invalid on errors, and link error text via aria-describedby.

### Explicit Toggle & Disclosure ARIA States — 토글·아코디언 상태 ARIA 명시 (aria-pressed / aria-expanded)

```yaml
id: aria-pressed-expanded
domain: a11y
subdomain: "State Semantics"
term: "Explicit Toggle & Disclosure ARIA States"
ko: "토글·아코디언 상태 ARIA 명시 (aria-pressed / aria-expanded)"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "WAI-ARIA Authoring Practices"
tags: ["aria-pressed", "aria-expanded", "aria-selected", "상태속성", "ARIA"]
related_ids: ["segmented-control-switching", "accordion-smooth-height", "native-button-over-div"]
```

- **summary**: AS-IS/TO-BE 토글이나 필터 버튼에는 `aria-pressed`, 아코디언에는 `aria-expanded`, 탭에는 `role='tab'` + `aria-selected`를 달아 시각적 상태 변화를 기계적으로도 전달합니다.
- **why**: 색상만 바뀐 토글은 스크린리더에서 켜졌는지 꺼졌는지 알 수 없지만, aria-pressed는 정확히 '눌림/안 눌림'을 읽어줍니다.
- **as_is**: 필터 토글 버튼이 켜져도 색상만 바뀔 뿐 ARIA 상태 속성이 전혀 없음
- **to_be**: 토글에 aria-pressed, 탭에 role='tab' + aria-selected, 아코디언에 aria-expanded 정확히 바인딩
- **prompt**: Expose interactive state via ARIA: aria-pressed on toggle buttons, aria-selected on tabs, and aria-expanded on accordions/popovers.

### 200% Text Zoom Resilience (rem over px) — 200% 텍스트 확대 대응 (rem 단위 사용)

```yaml
id: text-resize-200
domain: a11y
subdomain: "Zoom & Scaling"
term: "200% Text Zoom Resilience (rem over px)"
ko: "200% 텍스트 확대 대응 (rem 단위 사용)"
has_as_is_to_be: true
visual_archetype: arch-typography
leverage: medium
source: "WCAG 1.4.4 (Resize Text)"
tags: ["rem", "zoom", "200%", "확대대응", "접근성"]
related_ids: ["overflow-containment", "mobile-font-readability", "portrait-landscape-resilience"]
```

- **summary**: 글자 크기를 `rem`으로 지정하고 카드에 고정 `height: 180px` 대신 `min-h`를 써서, 사용자가 브라우저 글자 크기를 200%로 키워도 글자가 잘리거나 겹치지 않게 합니다.
- **why**: 노안이나 저시력 사용자는 시스템 글꼴을 크게 키워 쓰므로, 고정 높이 카드는 글자가 밖으로 넘쳐 깨집니다.
- **as_is**: 카드에 h-[200px] overflow-hidden을 고정해 글자를 150% 키우면 설명과 버튼이 잘려 사라짐
- **to_be**: rem 단위 타이포 + min-h 기반 유연한 컨테이너로 200% 확대에서도 깔끔하게 흐름 유지
- **prompt**: Use rem typography units and min-height (never fixed height + overflow-hidden on text cards) so layouts stay readable at 200% text zoom.

### Semantic Dialog Role (role='dialog' & aria-modal) — 모달 접근성 역할 (role='dialog', aria-modal='true')

```yaml
id: accessible-modal-attributes
domain: a11y
subdomain: "Dialogs"
term: "Semantic Dialog Role (role='dialog' & aria-modal)"
ko: "모달 접근성 역할 (role='dialog', aria-modal='true')"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: high
source: "WAI-ARIA Dialog Pattern"
tags: ["dialog", "aria-modal", "aria-labelledby", "모달접근성", "ARIA"]
related_ids: ["focus-return-on-close", "clear-exit-escapes", "keyboard-trap-prevention"]
```

- **summary**: 모달 컨테이너에 `role='dialog'`, `aria-modal='true'`, `aria-labelledby='modal-title'`을 지정해 스크린리더가 뒷배경을 무시하고 모달 제목부터 명확히 읽게 합니다.
- **why**: 시각적으로는 모달이 떴지만 보조기술이 뒤 배경 본문을 계속 읽어 내려가는 혼란을 방지합니다.
- **as_is**: 일반 <div>로 모달을 만들어 스크린리더가 모달이 열린 사실과 제목을 인지하지 못함
- **to_be**: role='dialog' + aria-modal='true' + aria-labelledby + ESC 닫기 + 포커스 복귀 완비
- **prompt**: Give every modal role='dialog', aria-modal='true', and aria-labelledby pointing to its visible title heading.

### Single-Click Alternative for Drag Gestures — 드래그 제스처의 단일 클릭·키보드 대안

```yaml
id: keyboard-drag-alternative
domain: a11y
subdomain: "Motor Accessibility"
term: "Single-Click Alternative for Drag Gestures"
ko: "드래그 제스처의 단일 클릭·키보드 대안"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 2.2 (2.5.7 Dragging Movements)"
tags: ["wcag-2.2", "dragging", "motor", "드래그대안", "운동접근성"]
related_ids: ["drag-handle-feedback", "range-slider-with-inputs", "swipe-row-actions"]
```

- **summary**: 순서 변경 드래그, 슬라이더, 스와이프처럼 끌기 동작이 필요한 모든 UI에 위/아래 이동 버튼이나 직접 클릭·입력 대안을 함께 제공합니다.
- **why**: 손 떨림이 있는 사용자, 트랙패드 사용자, 키보드 사용자 모두 드래그 없이 동일한 작업을 완수할 수 있습니다.
- **as_is**: 전후 비교를 오직 슬라이더 드래그로만 조작하게 되어 키보드·한 손 사용자가 조작 불가
- **to_be**: 명시적 [AS-IS] [TO-BE] 클릭 버튼과 키보드 전환을 기본 제공해 1클릭으로 완벽 조작
- **prompt**: Satisfy WCAG 2.5.7 by providing single-click / keyboard button alternatives for every dragging, sliding, or swiping interaction.

### Purposeful Alt Text vs Decorative alt='' — 정보성 이미지 대체텍스트 vs 장식용 alt=''

```yaml
id: alt-text-meaningful
domain: a11y
subdomain: "Media"
term: "Purposeful Alt Text vs Decorative alt=''"
ko: "정보성 이미지 대체텍스트 vs 장식용 alt=''"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 1.1.1 (Non-text Content)"
tags: ["alt-text", "images", "screen-reader", "대체텍스트", "이미지접근성"]
related_ids: ["screen-reader-labels", "semantic-landmarks", "status-color-redundancy"]
```

- **summary**: 의미를 전달하는 다이어그램·사진에는 핵심 내용을 담은 alt 텍스트를 넣고, 순수 장식 아이콘·배경 SVG에는 `alt=''` 또는 `aria-hidden='true'`를 넣어 소음을 없앱니다.
- **why**: 장식 아이콘에 alt를 빼먹으면 스크린리더가 파일명('icon_arrow_v2_final.svg')을 그대로 읽어버립니다.
- **as_is**: 장식 SVG에 aria-hidden이 없거나 정보 이미지에 'image1.png' 같은 무의미한 alt가 들어감
- **to_be**: 장식 그래픽은 aria-hidden='true', 정보성 그래픽은 핵심 메시지를 담은 간결한 alt 제공
- **prompt**: Provide concise, meaning-focused alt text for informative visuals and explicitly hide decorative icons/SVGs with alt='' or aria-hidden='true'.

### Transparent Border Trick for Forced Colors Mode — 강제 고대비 모드 대응 투명 테두리 기법

```yaml
id: high-contrast-mode-borders
domain: a11y
subdomain: "Visual Contrast"
term: "Transparent Border Trick for Forced Colors Mode"
ko: "강제 고대비 모드 대응 투명 테두리 기법"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "Windows High Contrast / Forced Colors"
tags: ["forced-colors", "high-contrast", "windows", "고대비모드", "테두리"]
related_ids: ["hairline-border", "focus-ring-visible", "wcag-contrast-ratio"]
```

- **summary**: 배경색만으로 구분되는 버튼이나 카드에도 `border border-transparent`를 넣어두면, Windows 고대비(Forced Colors) 모드에서 배경색이 제거돼도 테두리가 자동 표시되어 버튼 경계가 살아남습니다.
- **why**: 고대비 모드에서는 box-shadow와 배경색이 사라지므로 border가 없으면 버튼이 일반 텍스트처럼 보입니다.
- **as_is**: 배경색과 그림자만으로 만든 버튼이 Windows 고대비 모드에서 테두리가 사라져 버튼인지 안 보임
- **to_be**: border border-transparent 또는 1px border를 기본 부여해 고대비 모드에서도 선명한 버튼 윤곽 유지
- **prompt**: Include at least a 1px border (or border-transparent) on buttons and cards so boundaries remain visible in OS Forced Colors / High Contrast modes.

### Pause/Stop Control for Any Moving Content — 자동 움직임 콘텐츠 일시정지 제어

```yaml
id: inclusive-motion-controls
domain: a11y
subdomain: "Cognitive A11y"
term: "Pause/Stop Control for Any Moving Content"
ko: "자동 움직임 콘텐츠 일시정지 제어"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 2.2.2 (Pause, Stop, Hide)"
tags: ["wcag-2.2.2", "pause", "cognitive", "일시정지", "인지접근성"]
related_ids: ["auto-play-toggle-control", "reduced-motion", "user-control-freedom"]
```

- **summary**: 5초 이상 자동으로 움직이거나 바뀌는 캐러셀·티커·데모 애니메이션에는 반드시 사용자가 즉시 멈출 수 있는 일시정지 버튼을 제공합니다.
- **why**: ADHD나 읽기 어려움이 있는 사용자는 시야 구석에서 계속 움직이는 요소 때문에 글을 읽지 못합니다.
- **as_is**: 멈춤 버튼 없이 무한 자동 슬라이드되는 배너 때문에 옆의 설명을 읽을 수 없음
- **to_be**: 자동 재생은 기본 OFF, 사용자가 ▶ 눌렀을 때만 재생되며 ⏸로 즉시 정지 가능
- **prompt**: Never run unstoppable auto-playing carousels or animations; default to static/manual control and provide a visible Pause/Stop button for any auto-cycling demo.

### Multi-Cue Error Indication (Icon + Border + Text) — 다중 단서 오류 표시 (아이콘 + 테두리 + 문구)

```yaml
id: error-identification-non-color
domain: a11y
subdomain: "Visual Contrast"
term: "Multi-Cue Error Indication (Icon + Border + Text)"
ko: "다중 단서 오류 표시 (아이콘 + 테두리 + 문구)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "WCAG 1.4.1 / 3.3.1"
tags: ["error", "colorblind", "wcag", "다중단서", "오류표시"]
related_ids: ["status-color-redundancy", "inline-validation", "wcag-form-labels"]
```

- **summary**: 입력 오류 시 입력창 테두리만 빨갛게 바꾸지 않고, 느낌표 아이콘 + 구체적 텍스트 오류 메시지 + aria-invalid를 함께 표시합니다.
- **why**: 색각 이상 사용자는 빨간 테두리 변화만으로는 어떤 필드에 오류가 났는지 구분할 수 없습니다.
- **as_is**: 오류가 난 이메일 입력창의 테두리 색만 빨간색으로 바뀌고 아이콘도 문구도 없음
- **to_be**: 붉은 테두리 + 경고 아이콘(!) + '올바른 이메일 형식을 입력해 주세요' 텍스트 3중 표시
- **prompt**: Indicate field errors with three cues simultaneously: border/accent color, an alert icon, and concise helper text linked via aria-describedby.

### Focus Not Obscured by Sticky Headers (scroll-margin-top) — 고정 헤더에 의한 포커스 가림 방지 (scroll-margin-top)

```yaml
id: focus-not-obscured
domain: a11y
subdomain: "Keyboard"
term: "Focus Not Obscured by Sticky Headers (scroll-margin-top)"
ko: "고정 헤더에 의한 포커스 가림 방지 (scroll-margin-top)"
has_as_is_to_be: true
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 2.2 (2.4.11 Focus Not Obscured)"
tags: ["scroll-margin-top", "sticky", "wcag-2.2", "포커스가림방지", "고정헤더"]
related_ids: ["sticky-header", "focus-ring-visible", "skip-to-content-link"]
```

- **summary**: 상단 고정 헤더(sticky header)가 있을 때 앵커 점프나 Tab 이동으로 포커스된 요소가 헤더 밑으로 반쯤 가려지지 않도록 `scroll-margin-top`을 넉넉히 지정합니다.
- **why**: WCAG 2.2 신규 필수 기준이며, 목차 링크를 눌렀을 때 제목이 고정 헤더 뒤에 숨는 불편도 함께 해결합니다.
- **as_is**: 목차 클릭이나 Shift+Tab 이동 시 대상 제목과 입력창이 상단 고정 헤더 뒤에 가려져 안 보임
- **to_be**: 섹션과 포커스 대상에 scroll-mt-24(96px)를 적용해 항상 고정 헤더 아래에 온전히 노출
- **prompt**: Apply scroll-margin-top (e.g., scroll-mt-24) on anchor sections and focusable cards so sticky headers never obscure focused elements (WCAG 2.4.11).

### Accurate Document & Inline lang Attributes — 문서 및 외국어 인라인 lang 속성 명시

```yaml
id: lang-attribute-precision
domain: a11y
subdomain: "Localization"
term: "Accurate Document & Inline lang Attributes"
ko: "문서 및 외국어 인라인 lang 속성 명시"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "WCAG 3.1.1 / 3.1.2"
tags: ["lang", "korean", "screen-reader", "언어속성", "발음"]
related_ids: ["korean-word-break", "semantic-landmarks", "screen-reader-labels"]
```

- **summary**: `<html lang='ko'>`를 정확히 선언하고 영문 용어 블록에는 필요시 `lang='en'`을 지정해 스크린리더가 한국어와 영문을 올바른 음성 엔진과 발음으로 읽게 합니다.
- **why**: 기본 템플릿의 `lang='en'`을 그대로 두면 한국어 사이트를 영어 발음 엔진이 엉망으로 읽고 한글 폰트 폴백도 깨집니다.
- **as_is**: Vite 기본 템플릿의 <html lang='en'>을 방치해 스크린리더와 한글 글리프 렌더링이 어긋남
- **to_be**: <html lang='ko'> 선언 + 영문 전문 용어/프롬프트 블록에 명확한 언어 구조 유지
- **prompt**: Set <html lang='ko'> for Korean apps (and lang='en' on distinct English passages where helpful) so screen readers and CJK font fallback behave accurately.

### WCAG 2.2 Minimum Target Size & Spacing — WCAG 2.2 최소 타겟 크기·간격 준수

```yaml
id: target-size-spacing-wcag
domain: a11y
subdomain: "Motor Accessibility"
term: "WCAG 2.2 Minimum Target Size & Spacing"
ko: "WCAG 2.2 최소 타겟 크기·간격 준수"
has_as_is_to_be: true
visual_archetype: arch-mobile-touch
leverage: medium
source: "WCAG 2.2 (2.5.8 Target Size Minimum)"
tags: ["wcag-2.2", "target-size", "motor", "타겟크기", "오클릭방지"]
related_ids: ["touch-target-44px", "fitts-law", "mobile-single-cta-focus"]
```

- **summary**: 데스크톱에서도 초소형 컨트롤은 최소 24×24px(권장 36~44px) 이상의 클릭 영역 또는 충분한 간격을 확보해 손 떨림·마우스 미끄러짐 오클릭을 막습니다.
- **why**: 페이지네이션 숫자나 태그 삭제(×) 버튼이 12px로 빽빽하게 붙어 있으면 데스크톱에서도 오클릭이 잦습니다.
- **as_is**: 태그 칩 안의 × 삭제 버튼이 10×10px라 지우려다 자꾸 카드 본문을 잘못 클릭함
- **to_be**: 최소 28~44px 패딩 클릭 영역과 8px 간격 확보로 누구나 정확히 원클릭 조작
- **prompt**: Meet WCAG 2.5.8 target size requirements (>=24px minimum, 36–44px preferred) with clear spacing around small controls like chip dismiss (×) buttons.

### High-Contrast Prompt & Code Snippet Blocks — 고대비 프롬프트·코드 스니펫 가독성

```yaml
id: readable-code-contrast
domain: a11y
subdomain: "Developer UI"
term: "High-Contrast Prompt & Code Snippet Blocks"
ko: "고대비 프롬프트·코드 스니펫 가독성"
has_as_is_to_be: true
visual_archetype: arch-color-contrast
leverage: medium
source: "Developer Documentation UX"
tags: ["code-block", "prompt", "contrast", "코드가독성", "프롬프트박스"]
related_ids: ["wcag-contrast-ratio", "monospace-code-ids", "copy-to-clipboard"]
```

- **summary**: 복사할 프롬프트나 코드 블록에서 흐릿한 회색 구문 강조 대신 7:1 이상의 선명한 대비(예: slate-900 배경 위 slate-100, 또는 slate-50 배경 위 slate-800)를 유지합니다.
- **why**: 코드나 프롬프트는 한 글자라도 정확히 읽어야 하므로 장식적 저대비 파스텔 텍스트는 금물입니다.
- **as_is**: 회색 배경 위에 연한 회색 이탤릭 프롬프트 텍스트가 놓여 읽기 힘듦
- **to_be**: 명확한 표면 대비(bg-slate-900 text-slate-100 또는 bg-slate-50 text-slate-800 + 1px border)로 또렷하게 표시
- **prompt**: Render copyable prompt and code snippets at high contrast (>=7:1) with clean monospace/readable typography and a dedicated Copy button.

### WAI-ARIA Tablist Arrow-Key Navigation — 탭 목록 방향키(←/→) 키보드 탐색

```yaml
id: accessible-tabs-keyboard
domain: a11y
subdomain: "Keyboard"
term: "WAI-ARIA Tablist Arrow-Key Navigation"
ko: "탭 목록 방향키(←/→) 키보드 탐색"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "WAI-ARIA Tabs Pattern"
tags: ["tablist", "arrow-keys", "roving-tabindex", "탭키보드", "ARIA"]
related_ids: ["aria-pressed-expanded", "active-nav-indicator", "keyboard-trap-prevention"]
```

- **summary**: 도메인 탭 바에 `role='tablist'`와 `role='tab'`을 부여해 마우스 없이도 키보드 좌우 방향키(또는 Tab/Enter)로 12개 도메인을 매끄럽게 오갈 수 있게 합니다.
- **why**: 키보드 사용자에게 직관적이고 표준화된 탭 전환 경험을 제공합니다.
- **as_is**: 탭이 일반 div로 구현되어 키보드 포커스나 방향키 이동이 전혀 작동하지 않음
- **to_be**: 시맨틱 role='tablist' / role='tab' + aria-selected + 키보드 탐색 지원
- **prompt**: Implement category tab bars with role='tablist', role='tab', aria-selected, and crisp keyboard focus states.

### Predictable Card Anatomy for Cognitive Ease — 예측 가능한 반복 카드 해부학 (인지 접근성)

```yaml
id: cognitive-a11y-chunking
domain: a11y
subdomain: "Cognitive A11y"
term: "Predictable Card Anatomy for Cognitive Ease"
ko: "예측 가능한 반복 카드 해부학 (인지 접근성)"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "W3C COGA (Cognitive Accessibility)"
tags: ["cognitive", "consistency", "card-anatomy", "인지접근성", "패턴일관성"]
related_ids: ["millers-law", "jakobs-law", "subgrid-alignment"]
```

- **summary**: 카탈로그의 모든 360개 카드가 동일한 위치 순서(①도메인·제목 → ②동적 그래픽 스테이지 + AS-IS/TO-BE 토글 → ③요약 → ④프롬프트 복사)를 유지해 학습 부담을 0으로 만듭니다.
- **why**: 첫 카드 1장만 이해하면 나머지 359장을 눈으로 훑는 속도가 기하급수적으로 빨라집니다.
- **as_is**: 카드마다 버튼 위치와 설명 순서가 제각각이라 매 카드마다 눈이 새로 헤맴
- **to_be**: 전 카드 동일한 4단 해부학(헤더 → 인터랙티브 무대 → 요약/비교 → 프롬프트 복사)으로 즉각 습득
- **prompt**: Keep card anatomy strictly consistent across every item in a catalog (header -> interactive visual stage -> concise takeaway -> copyable prompt bar) to minimize cognitive effort.

### Non-Sensory Instructions (Avoid 'Click the Green Button on the Right') — 위치·색상 단독 지시 금지 ('오른쪽 초록 버튼' 금지)

```yaml
id: no-sensory-only-instructions
domain: a11y
subdomain: "Inclusive Copy"
term: "Non-Sensory Instructions (Avoid 'Click the Green Button on the Right')"
ko: "위치·색상 단독 지시 금지 ('오른쪽 초록 버튼' 금지)"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "WCAG 1.3.3 (Sensory Characteristics)"
tags: ["wcag-1.3.3", "sensory", "responsive", "포용카피", "접근성"]
related_ids: ["status-color-redundancy", "meaningful-link-text", "action-oriented-cta"]
```

- **summary**: '오른쪽 위의 파란 버튼을 누르세요'처럼 위치나 색상만으로 안내하면 모바일(아래로 내려감)이나 색각 이상·스크린리더 사용자에게 틀린 안내가 되므로 버튼의 실제 이름('프롬프트 복사 버튼을 누르세요')으로 지시합니다.
- **why**: 반응형 레이아웃에서는 '오른쪽'이 모바일에서 '아래쪽'으로 바뀌기 때문입니다.
- **as_is**: '우측의 파란 동그라미를 눌러 시작하세요' (모바일에서는 아래에 있고 색약에겐 안 보임)
- **to_be**: '[AS-IS / TO-BE] 토글을 눌러 변화를 비교해 보세요'처럼 실제 라벨명으로 명확히 지시
- **prompt**: Refer to controls by their visible label ('프롬프트 복사 버튼') rather than position or color alone ('the green button on the right').

### Visually Hidden Context (.sr-only) — 시각적 숨김 보조 컨텍스트 (.sr-only)

```yaml
id: sr-only-context
domain: a11y
subdomain: "Screen Readers"
term: "Visually Hidden Context (.sr-only)"
ko: "시각적 숨김 보조 컨텍스트 (.sr-only)"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "Accessible Web Patterns"
tags: ["sr-only", "screen-reader", "context", "보조텍스트", "ARIA"]
related_ids: ["screen-reader-labels", "skip-to-content-link", "skeleton-accessibility"]
```

- **summary**: 화면에서는 아이콘과 숫자('360')만으로 충분히 깔끔하지만 음성으로만 들으면 맥락이 부족한 곳에 `.sr-only` 텍스트('총 용어 개수')를 덧붙여 시각 간결성과 음성 명확성을 동시에 얻습니다.
- **why**: 화면을 지저분하게 만들지 않으면서 스크린리더 경험을 완벽하게 끌어올리는 핵심 도구입니다.
- **as_is**: 카드마다 똑같이 '복사' 버튼만 읽혀 스크린리더가 어떤 용어의 프롬프트를 복사하는지 모름
- **to_be**: '프롬프트 복사' + <span class='sr-only'>(레이아웃 시프트 방지)</span>로 정확한 대상 전달
- **prompt**: Use .sr-only text to disambiguate repeated card actions (e.g., '프롬프트 복사 <span class=sr-only>— No Layout Shift</span>') without adding visual clutter.

### No-Color / Low-Vision Print & High-Light Resilience — 저시력·야외 고조도 환경 가독 내성

```yaml
id: print-friendly-a11y
domain: a11y
subdomain: "Inclusivity"
term: "No-Color / Low-Vision Print & High-Light Resilience"
ko: "저시력·야외 고조도 환경 가독 내성"
has_as_is_to_be: false
visual_archetype: arch-color-contrast
leverage: medium
source: "Microsoft Inclusive Design (Situational)"
tags: ["sunlight", "contrast", "inclusivity", "야외가독성", "포용설계"]
related_ids: ["wcag-contrast-ratio", "three-tier-text-contrast", "status-color-redundancy"]
```

- **summary**: 장애는 영구적 장애뿐 아니라 '밝은 야외에서 폰을 보는 상황적 제약'까지 포함하므로, 충분한 대비·굵기·크기를 지켜 모든 환경에서 편안하게 읽히게 합니다.
- **why**: 포용적 접근성 설계(Curb-Cut Effect)는 결국 비장애인을 포함한 모든 사용자의 일상 편의성을 높입니다.
- **as_is**: 어두운 실내 맥북에서만 예쁘고 밝은 야외 스마트폰에서는 글자와 경계가 전혀 안 보임
- **to_be**: AA+ 대비, 선명한 1px 경계, 14px+ 본문으로 밝은 야외·이동 중에도 완벽한 가독성
- **prompt**: Design for situational impairments too (bright sunlight, one-handed commuting) via WCAG AA contrast, clear hairlines, and >=14px mobile copy.

### Accessible Interactive Demo Stage Labeling — 인터랙티브 그래픽 데모 영역 접근성 라벨링

```yaml
id: accessible-svg-graphics
domain: a11y
subdomain: "Graphics"
term: "Accessible Interactive Demo Stage Labeling"
ko: "인터랙티브 그래픽 데모 영역 접근성 라벨링"
has_as_is_to_be: false
visual_archetype: arch-a11y-control
leverage: medium
source: "Interactive Docs A11y"
tags: ["demo", "role-region", "a11y", "데모접근성", "그래픽"]
related_ids: ["alt-text-meaningful", "aria-live-region", "aria-pressed-expanded"]
```

- **summary**: 미니 UI 목업(AS-IS/TO-BE 데모) 내부의 가짜 버튼들이 키보드 Tab 순서를 어지럽히지 않도록 적절히 격리하거나 `role='region'` + 현재 모드 설명을 제공합니다.
- **why**: 360개 카드 속 가짜 목업 버튼까지 전부 Tab에 걸리면 키보드 탐색이 끝없이 막혀버립니다.
- **as_is**: 카드 1장 안의 장식 목업 버튼 5개가 전부 Tab 순서에 걸려 다음 카드로 넘어가기 힘듦
- **to_be**: 실제 조작 컨트롤(AS-IS/TO-BE 토글, 복사, 상세)만 깔끔히 Tab에 노출하고 장식 목업은 정돈
- **prompt**: Keep keyboard Tab stops clean by ensuring decorative mini-UI mockup internals don't create hundreds of redundant Tab stops while keeping the AS-IS/TO-BE toggle fully accessible.

### Reversible / Checked / Confirmed Actions (WCAG 3.3.4) — 중요 제출의 취소·검토·확인 보장 (WCAG 3.3.4)

```yaml
id: error-prevention-reversible
domain: a11y
subdomain: "Error Prevention"
term: "Reversible / Checked / Confirmed Actions (WCAG 3.3.4)"
ko: "중요 제출의 취소·검토·확인 보장 (WCAG 3.3.4)"
has_as_is_to_be: false
visual_archetype: arch-modal-overlay
leverage: medium
source: "WCAG 3.3.4 (Error Prevention)"
tags: ["wcag-3.3.4", "error-prevention", "checkout", "오류예방", "안전"]
related_ids: ["destructive-confirmation", "undo-toast", "preserve-form-on-error"]
```

- **summary**: 금융·법적·데이터 삭제 작업은 ①취소 가능(Reversible) ②입력 오류 검사(Checked) ③최종 검토·확인(Confirmed) 중 최소 하나 이상을 반드시 제공합니다.
- **why**: 인지·운동 실수가 돌이킬 수 없는 금전·데이터 손실로 직결되는 것을 시스템 차원에서 방어합니다.
- **as_is**: 결제·삭제 버튼 1번 클릭으로 검토도 취소도 없이 즉시 돌이킬 수 없이 실행됨
- **to_be**: 최종 요약 검토 단계 또는 실행 취소(Undo) 유예 기간을 반드시 결합
- **prompt**: Protect legal, financial, and data-deleting submissions with at least one WCAG 3.3.4 safeguard: reversibility (Undo), validation check, or explicit review summary.

### Short Concrete Sentences for Cognitive Clarity — 인지 부하를 낮추는 짧고 구체적인 문장

```yaml
id: plain-language-readability
domain: a11y
subdomain: "Cognitive A11y"
term: "Short Concrete Sentences for Cognitive Clarity"
ko: "인지 부하를 낮추는 짧고 구체적인 문장"
has_as_is_to_be: true
visual_archetype: arch-microcopy
leverage: medium
source: "WCAG 3.1.5 / Plain Language"
tags: ["plain-language", "cognitive", "concise", "쉬운문장", "인지접근성"]
related_ids: ["write-plain-copy", "delete-extra-text", "scannability"]
```

- **summary**: 한 문장에 절이 3~4개 꼬인 장문 대신, 주어+동사가 분명한 1~2문장으로 핵심을 전달해 집중력이 분산된 상황에서도 단번에 이해되게 합니다.
- **why**: 짧고 단단한 문장은 비원어민, 피로한 실무자, 모바일 사용자 모두의 이해 속도를 높입니다.
- **as_is**: 관계절이 4번 이어진 120자짜리 학술적 한 문장으로 개념을 설명해 읽다 지침
- **to_be**: 핵심 정의 1문장 + 실무 이유 1문장으로 명쾌하게 분리해 3초 만에 이해 완료
- **prompt**: Keep explanations to 1–2 crisp, concrete sentences in active voice to maximize cognitive accessibility.

## 12. UX 법칙·인지심리·전환 전략 (`psychology`) — 30개

> 피츠·힉·제이콥·밀러·테슬러 법칙, 도허티 임계값, 자이가르닉, 피크-엔드

### Fitts's Law — 피츠의 법칙 (Fitts's Law)

```yaml
id: fitts-law
domain: psychology
subdomain: "Motor Psychology"
term: "Fitts's Law"
ko: "피츠의 법칙 (Fitts's Law)"
has_as_is_to_be: true
visual_archetype: bespoke-fitts-law
leverage: high
source: "Paul Fitts (1954) / Laws of UX"
tags: ["fitts-law", "target-size", "distance", "피츠의법칙", "UX법칙"]
related_ids: ["full-row-clickable", "touch-target-44px", "thumb-zone"]
```

- **summary**: 목표물에 도달하는 시간은 목표까지의 거리가 멀수록 길어지고, 목표의 크기가 클수록 짧아진다는 법칙입니다.
- **why**: 핵심 액션 버튼은 현재 손가락·커서 근처에 크게 배치하고, 위험한 삭제 버튼은 작고 멀리 떨어뜨리는 과학적 근거입니다.
- **as_is**: 작은 18px 링크가 작업 위치에서 멀리 떨어져 있어 조준 시간과 오클릭률이 높음
- **to_be**: 주요 CTA를 넓고(44px+ 또는 행 전체) 작업 대상 바로 인접하게 배치해 즉각 타격 가능
- **prompt**: Apply Fitts's Law: make primary actions large (>=44px or full-row targets) and place them close to the user's current pointer/thumb focus; distance destructive controls.

### Hick's Law (Hick-Hyman Law) — 힉의 법칙 (Hick's Law)

```yaml
id: hicks-law
domain: psychology
subdomain: "Decision Psychology"
term: "Hick's Law (Hick-Hyman Law)"
ko: "힉의 법칙 (Hick's Law)"
has_as_is_to_be: true
visual_archetype: bespoke-hicks-law
leverage: high
source: "William Edmund Hick (1952) / Laws of UX"
tags: ["hicks-law", "choices", "decision", "힉의법칙", "선택과부하"]
related_ids: ["progressive-disclosure", "grouped-navigation-categories", "smart-defaults"]
```

- **summary**: 선택지의 개수와 복잡도가 늘어날수록 사용자가 결정을 내리는 데 걸리는 시간이 로그 함수적으로 증가한다는 법칙입니다.
- **why**: 한 화면에 버튼·옵션을 12개 늘어놓으면 마비(Choice Overload)가 오지만, 3개 핵심 옵션 + 추천 표시로 줄이면 전환이 빨라집니다.
- **as_is**: 비슷한 무게의 선택지 12개가 평면으로 나열되어 사용자가 무엇을 고를지 멈칫함
- **to_be**: 핵심 3개 추천 옵션으로 압축·그룹화하고 나머지는 '더 보기'로 단계적 공개
- **prompt**: Apply Hick's Law: minimize simultaneous choices on any screen to 3–5 clear options (highlighting a recommended choice) and group or progressively disclose the rest.

### Jakob's Law — 제이콥의 법칙 (Jakob's Law)

```yaml
id: jakobs-law
domain: psychology
subdomain: "Mental Models"
term: "Jakob's Law"
ko: "제이콥의 법칙 (Jakob's Law)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "Jakob Nielsen / Laws of UX"
tags: ["jakobs-law", "conventions", "mental-model", "제이콥의법칙", "관습"]
related_ids: ["sticky-bottom-sheet", "bottom-tab-bar", "toggle-vs-checkbox"]
```

- **summary**: 사용자는 대부분의 시간을 다른 앱과 사이트에서 보내므로, 당신의 제품도 이미 익숙한 표준 패턴(좌상단 로고, 우상단 검색, 하단 결제 바 등)대로 작동하길 기대합니다.
- **why**: 독창성이라는 이름으로 표준 UI 관습을 깨뜨리면 사용자는 기능을 쓰기 전에 조작법부터 다시 배워야 합니다.
- **as_is**: 독특함을 위해 닫기 버튼을 좌하단에 두고 검색 아이콘을 별 모양으로 바꿔 학습 비용 폭증
- **to_be**: 돋보기 검색, 우상단 닫기(×), 표준 세그먼트 토글 등 검증된 멘탈 모델을 따라 0초 학습 달성
- **prompt**: Follow Jakob's Law: lean on established UI conventions (familiar icons, search placement, standard controls) so users transfer existing mental models effortlessly.

### Doherty Threshold (<400ms) — 도허티 임계값 (<400ms 응답)

```yaml
id: doherty-threshold
domain: psychology
subdomain: "Response Time"
term: "Doherty Threshold (<400ms)"
ko: "도허티 임계값 (<400ms 응답)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "Walter Doherty (1982) / Laws of UX"
tags: ["doherty", "400ms", "flow", "도허티임계값", "응답속도"]
related_ids: ["optimistic-ui", "perceived-latency", "perceived-instant-toggle"]
```

- **summary**: 시스템 응답이 400ms(0.4초) 이내로 돌아올 때 인간과 컴퓨터가 서로 기다리지 않는 몰입(Flow) 상태에 들어가 생산성이 급격히 상승한다는 법칙입니다.
- **why**: 실제 응답이 400ms를 넘을 때는 낙관적 UI·스켈레톤·즉각 피드백으로 몰입이 끊기지 않게 메워야 합니다.
- **as_is**: 버튼 클릭 후 800ms 동안 무반응으로 멈춰 있어 사용자의 사고 흐름이 매번 끊김
- **to_be**: 로컬 필터·토글 <16ms 즉각 반영, 비동기 작업은 0ms 낙관적 피드백/진행 표시로 몰입 유지
- **prompt**: Design for the Doherty Threshold (<400ms): keep local interactions instant (<16ms) and acknowledge async requests immediately with optimistic UI or skeletons.

### Zeigarnik Effect — 자이가르닉 효과 (미완성 기억 효과)

```yaml
id: zeigarnik-effect
domain: psychology
subdomain: "Motivation"
term: "Zeigarnik Effect"
ko: "자이가르닉 효과 (미완성 기억 효과)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "Bluma Zeigarnik / Laws of UX"
tags: ["zeigarnik", "progress", "checklist", "자이가르닉", "완주율"]
related_ids: ["stepper-progress-nav", "goal-gradient-effect", "multi-step-form"]
```

- **summary**: 인간은 끝난 과제보다 미완성으로 남은 과제를 훨씬 강하게 기억하고 완결짓고 싶어 한다는 심리 효과입니다.
- **why**: 온보딩 체크리스트('3개 중 1개 완료 — 33%')나 진행 바를 보여주면 사용자가 자연스럽게 나머지 단계를 마저 완료합니다.
- **as_is**: 온보딩 항목이 진행률 표시 없이 단순 목록으로만 있어 중간에 멈추고 다시 안 돌아옴
- **to_be**: '프로필 완성도 60% · 2단계 남음' 진행 바와 체크리스트로 자연스러운 완주 동기 부여
- **prompt**: Harness the Zeigarnik Effect in onboarding and multi-step flows by showing a visible progress bar and partially completed checklist.

### Peak-End Rule — 피크-엔드 법칙 (Peak-End Rule)

```yaml
id: peak-end-rule
domain: psychology
subdomain: "Memory"
term: "Peak-End Rule"
ko: "피크-엔드 법칙 (Peak-End Rule)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "Daniel Kahneman / Laws of UX"
tags: ["peak-end", "kahneman", "delight", "피크엔드", "기억설계"]
related_ids: ["success-celebration-restraint", "empty-state", "constructive-error-message"]
```

- **summary**: 사용자는 경험 전체의 평균이 아니라, 감정이 가장 강렬했던 절정(Peak) 순간과 마지막 끝맺음(End) 순간의 인상으로 제품 전체를 평가합니다.
- **why**: 결제 완료·배포 성공·첫 복사 성공 같은 마지막 순간과 오류 복구 순간을 정교하게 다듬으면 제품 인상이 극적으로 좋아집니다.
- **as_is**: 작업 완료 후 무미건조한 'Success: true' 텍스트만 뜨고 다음 행동 안내도 없음
- **to_be**: 완료 순간 깔끔한 성취 요약 + 바로 열어볼 라이브 링크·다음 추천 액션으로 기분 좋게 마감
- **prompt**: Design for the Peak-End Rule: polish emotional peaks (key aha moments, error recovery) and endings (completion summary + clear next step).

### Affordance (Action Possibility) — 어포던스 (행동유도성)

```yaml
id: affordance
domain: psychology
subdomain: "Interaction Theory"
term: "Affordance (Action Possibility)"
ko: "어포던스 (행동유도성)"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Don Norman — The Design of Everyday Things"
tags: ["affordance", "don-norman", "interaction", "어포던스", "행동유도"]
related_ids: ["signifier", "full-row-clickable", "cursor-feedback-semantics"]
```

- **summary**: UI 요소가 사용자에게 '누를 수 있다, 밀 수 있다, 입력할 수 있다'는 가능한 행동을 형태와 맥락을 통해 직관적으로 드러내는 성질입니다.
- **why**: 어포던스가 약하면 사용자는 무엇이 버튼이고 무엇이 그냥 텍스트인지 눌러보기 전까지 알 수 없습니다.
- **as_is**: 클릭 가능한 액션과 정적 배지가 똑같이 평평한 회색 텍스트로 보여 누를 수 있는지 모름
- **to_be**: 버튼은 경계·대비·호버·커서로, 입력창은 오목한 표면으로, 행은 셰브론(>)으로 가능 행동을 즉시 암시
- **prompt**: Make interactive affordances unmistakable: distinguish clickable buttons, inputs, and expandable rows clearly from static text and status tags.

### Signifier (Perceivable Cue) — 시그니파이어 (지각 가능한 단서)

```yaml
id: signifier
domain: psychology
subdomain: "Interaction Theory"
term: "Signifier (Perceivable Cue)"
ko: "시그니파이어 (지각 가능한 단서)"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: high
source: "Don Norman"
tags: ["signifier", "don-norman", "chevron", "시그니파이어", "단서"]
related_ids: ["affordance", "full-row-clickable", "chevron-rotation"]
```

- **summary**: 어디서 어떻게 행동해야 하는지를 명확히 가리키는 시각적 신호(드래그 점 6개 `⋮⋮`, 이동 셰브론 `>`, 외부링크 `↗`, 바텀시트 그랩 핸들)입니다.
- **why**: 숨겨진 제스처는 아무도 못 쓰지만, 4px 그랩 핸들이나 우측 셰브론 하나가 사용법을 0.1초 만에 알려줍니다.
- **as_is**: 순서 변경 가능한 카드인데 드래그 핸들이 없어 사용자가 끌 수 있다는 사실을 평생 모름
- **to_be**: 좌측 6점 드래그 핸들(⋮⋮), 이동 행 우측 셰브론(>), 외부 링크 ↗ 시그니파이어 명확히 부착
- **prompt**: Attach crisp visual signifiers where actions happen: grab handles for draggable items, chevrons (>) for navigable rows, and external-link icons (↗) for outbound URLs.

### Miller's Law (Chunking 7±2) — 밀러의 법칙 (청킹 7±2)

```yaml
id: millers-law
domain: psychology
subdomain: "Working Memory"
term: "Miller's Law (Chunking 7±2)"
ko: "밀러의 법칙 (청킹 7±2)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "George A. Miller (1956) / Laws of UX"
tags: ["millers-law", "chunking", "memory", "밀러의법칙", "청킹"]
related_ids: ["grouped-navigation-categories", "input-masking", "multi-step-form"]
```

- **summary**: 평균적인 인간의 작업 기억은 한 번에 약 5~7개(청크)의 덩어리만 유지할 수 있으므로, 긴 숫자·메뉴·폼은 의미 있는 작은 덩어리로 묶어야(Chunking) 합니다.
- **why**: 16자리 카드번호를 4자리씩 끊어 보여주고, 18개 설정을 4개 섹션으로 나누는 근본 원리입니다.
- **as_is**: 카드번호 '4111222233334444'와 16개 설정 항목이 덩어리 구분 없이 한 줄로 이어짐
- **to_be**: '4111 2222 3333 4444' 4자리 청킹과 3~4개 단위 섹션 그룹핑으로 즉각 스캔·기억 가능
- **prompt**: Apply Miller's Law via chunking: format long numbers in 3–4 digit groups and organize large option sets into semantic groups of 3–5 items.

### Tesler's Law (Conservation of Complexity) — 테슬러의 법칙 (복잡성 보존의 법칙)

```yaml
id: teslers-law
domain: psychology
subdomain: "Complexity"
term: "Tesler's Law (Conservation of Complexity)"
ko: "테슬러의 법칙 (복잡성 보존의 법칙)"
has_as_is_to_be: false
visual_archetype: arch-cognitive-law
leverage: high
source: "Larry Tesler / Laws of UX"
tags: ["teslers-law", "complexity", "defaults", "테슬러의법칙", "복잡성흡수"]
related_ids: ["smart-defaults", "progressive-disclosure", "input-masking"]
```

- **summary**: 모든 시스템에는 더 이상 줄일 수 없는 본질적 복잡성이 존재하며, 그 복잡성을 시스템(코드·스마트 기본값·자동화)이 떠안을지 사용자에게 떠넘길지 선택해야 한다는 법칙입니다.
- **why**: 사용자에게 하이픈 제거·시간대 변환·JSON 스키마 검증을 시키지 말고 시스템이 흡수해야 합니다.
- **as_is**: 사용자가 직접 UTC 시간을 계산하고 하이픈을 빼고 형식을 맞춰 입력해야 함
- **to_be**: 시스템이 로컬 시간대 자동 변환·자동 포맷·스마트 기본값으로 복잡성을 뒤에서 흡수
- **prompt**: Honor Tesler's Law: absorb irreducible complexity in code (auto-formatting, locale detection, smart defaults) instead of offloading it onto the user.

### Postel's Law (Be Liberal in What You Accept) — 포스텔의 법칙 (입력은 관대하게, 출력은 엄격하게)

```yaml
id: postels-law
domain: psychology
subdomain: "Resilience"
term: "Postel's Law (Be Liberal in What You Accept)"
ko: "포스텔의 법칙 (입력은 관대하게, 출력은 엄격하게)"
has_as_is_to_be: true
visual_archetype: arch-form-input
leverage: high
source: "Jon Postel / Laws of UX"
tags: ["postels-law", "forgiving", "input", "포스텔의법칙", "관용설계"]
related_ids: ["fuzzy-search", "input-masking", "otp-input-ux"]
```

- **summary**: 사용자가 입력하는 형식(앞뒤 공백, 대소문자, 하이픈, 다양한 검색어)은 최대한 관대하게 수용해 자동 정규화하고, 시스템이 내보내는 데이터와 UI는 엄격하고 일관되게 유지합니다.
- **why**: 이메일 뒤에 공백 1칸이 붙었다고 로그인을 거절하는 깐깐한 시스템은 불필요한 실패만 양산합니다.
- **as_is**: 이메일 앞뒤 공백이나 전화번호 하이픈, 대문자 검색어 때문에 매번 오류·결과 없음 발생
- **to_be**: trim·정규화·대소문자 무시·한영 통합 매칭으로 사용자 입력을 유연하게 수용하고 정갈한 출력 제공
- **prompt**: Follow Postel's Law: accept flexible user input (trim whitespace, ignore case, normalize hyphens/spaces) while outputting clean, validated canonical data.

### Aesthetic-Usability Effect — 심미적 사용성 효과

```yaml
id: aesthetic-usability-effect
domain: psychology
subdomain: "Perception"
term: "Aesthetic-Usability Effect"
ko: "심미적 사용성 효과"
has_as_is_to_be: false
visual_archetype: arch-cognitive-law
leverage: medium
source: "Kurosu & Kashimura (1995) / Laws of UX"
tags: ["aesthetics", "trust", "perception", "심미성", "신뢰"]
related_ids: ["8pt-grid-system", "tinted-neutrals", "no-colored-left-borders"]
```

- **summary**: 시각적으로 정돈되고 아름다운 인터페이스는 사용자에게 실제로 더 사용하기 쉽고 신뢰할 수 있다고 인식되며, 사소한 불편에도 더 관대해지는 심리 효과입니다.
- **why**: 정렬·간격·대비·타이포그래피 마감은 단순 장식이 아니라 첫인상 신뢰와 전환율의 직접 변수입니다.
- **as_is**: 기능은 훌륭하지만 정렬이 어긋나고 원색 테두리가 난잡해 미완성·신뢰 불가 도구로 보임
- **to_be**: 일관된 8pt 리듬, 정제된 슬레이트 팔레트, 1px 헤어라인으로 첫 3초 만에 전문가용 신뢰 확보
- **prompt**: Leverage the Aesthetic-Usability Effect through disciplined alignment, neutral surface contrast, and clean typography — never at the expense of core usability.

### Von Restorff Effect (Isolation Effect) — 폰 레스토프 효과 (고립 강조 효과)

```yaml
id: von-restorff-effect
domain: psychology
subdomain: "Attention"
term: "Von Restorff Effect (Isolation Effect)"
ko: "폰 레스토프 효과 (고립 강조 효과)"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Hedwig von Restorff (1933) / Laws of UX"
tags: ["von-restorff", "isolation", "pricing", "고립효과", "주목"]
related_ids: ["badges-for-exceptions", "visual-anchor", "60-30-10-color-rule"]
```

- **summary**: 비슷한 여러 항목이 나열되어 있을 때, 그중 시각적으로 확연히 다른 단 하나의 항목이 가장 강하게 주목받고 기억된다는 효과입니다.
- **why**: 요금제 3개 중 추천 플랜 1개만 강조하거나, 정상 행 10개 중 예외 'Delayed' 1개에만 배지를 남기는 원리입니다.
- **as_is**: 요금제 3개 모두 '인기', '추천', '최고' 배지를 붙여 아무것도 눈에 띄지 않음
- **to_be**: 추천 플랜 단 1개에만 액센트 링 + '추천' 틴트 배지를 주어 시선과 선택을 자연스럽게 집중
- **prompt**: Apply the Von Restorff Effect sparingly: visually isolate only ONE recommended option or true exception per group so contrast retains its power.

### Extraneous Cognitive Load Reduction — 외재적 인지 부하 최소화

```yaml
id: cognitive-load-reduction
domain: psychology
subdomain: "Working Memory"
term: "Extraneous Cognitive Load Reduction"
ko: "외재적 인지 부하 최소화"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "John Sweller / Nielsen Norman Group"
tags: ["cognitive-load", "simplicity", "focus", "인지부하", "단순화"]
related_ids: ["delete-extra-text", "critique-delete-more", "progressive-disclosure"]
```

- **summary**: 과제 자체의 난이도(내재적 부하) 외에 조잡한 레이아웃·불필요한 장식·모호한 카피가 유발하는 '외재적 인지 부하'를 제거해 사용자의 두뇌 에너지를 핵심 의사결정에 집중시킵니다.
- **why**: 장식·사족·중복 컨트롤을 하나 뺄 때마다 사용자의 작업 속도와 정확도가 올라갑니다.
- **as_is**: 장식 배너, 중복 설명, 4중 테두리, 불필요한 배지가 뇌의 작업 기억을 불필요하게 소모
- **to_be**: 핵심 정보와 현재 필요한 액션만 남겨 뇌가 0.5초 만에 본질에 집중할 수 있는 화면 구현
- **prompt**: Ruthlessly strip extraneous cognitive load: eliminate decorative noise, redundant helper copy, and competing accents so mental energy goes strictly to the user's goal.

### Recognition Rather Than Recall — 회상(Recall)보다 재인(Recognition)

```yaml
id: recognition-over-recall
domain: psychology
subdomain: "Memory"
term: "Recognition Rather Than Recall"
ko: "회상(Recall)보다 재인(Recognition)"
has_as_is_to_be: true
visual_archetype: arch-search-filter
leverage: high
source: "Nielsen Heuristic #6"
tags: ["recognition", "recall", "nielsen", "재인", "기억부담제거"]
related_ids: ["empty-search-suggestions", "radio-vs-dropdown", "top-aligned-labels"]
```

- **summary**: 사용자가 명령어·이전 화면의 값·옵션 이름을 머릿속에서 기억해 내게(Recall) 하지 말고, 눈앞에 보기·최근 기록·추천 칩·미리보기로 제시해 보고 고르게(Recognition) 합니다.
- **why**: 인간은 빈칸을 떠올리는 것보다 눈앞의 선택지를 보고 알아보는 데 10배 적은 에너지를 씁니다.
- **as_is**: 빈 검색창과 명령어 입력칸만 있어 정확한 키워드를 외워 쳐야만 함
- **to_be**: 추천 키워드 칩, 최근 검색, 도메인 탭(건수 포함), 실시간 자동완성으로 보고 바로 클릭
- **prompt**: Favor recognition over recall: surface visible options, quick-start chips, recent items, and live previews instead of forcing users to remember syntax or prior values.

### Visibility of System Status — 시스템 상태의 가시성 (Nielsen #1)

```yaml
id: visibility-of-system-status
domain: psychology
subdomain: "Heuristics"
term: "Visibility of System Status"
ko: "시스템 상태의 가시성 (Nielsen #1)"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: high
source: "Jakob Nielsen — 10 Usability Heuristics #1"
tags: ["nielsen", "status", "feedback", "시스템상태", "신뢰"]
related_ids: ["autosave-indicator", "determinate-progress", "copy-to-clipboard"]
```

- **summary**: 사용자의 모든 행동(클릭, 저장, 복사, 로딩, 필터링)에 대해 적절한 시간 안에 명확한 시각적 피드백을 제공해 '지금 시스템이 무슨 일을 하고 있는지' 항상 알 수 있게 합니다.
- **why**: 피드백 없는 침묵은 불안과 중복 클릭, 이탈로 직결됩니다.
- **as_is**: 저장·복사·필터를 눌러도 아무 표시가 없어 작동했는지 고장 났는지 알 수 없음
- **to_be**: 복사 체크 전환, 필터 결과 건수 실시간 표시, 저장 중/완료 인디케이터로 100% 투명한 상태 전달
- **prompt**: Provide immediate, unmistakable system status feedback for every user action (copy confirmation, live filter counts, saving/saved indicators, active tab states).

### User Control and Freedom (Emergency Exit) — 사용자 제어권과 자유 (Nielsen #3)

```yaml
id: user-control-freedom
domain: psychology
subdomain: "Heuristics"
term: "User Control and Freedom (Emergency Exit)"
ko: "사용자 제어권과 자유 (Nielsen #3)"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: high
source: "Jakob Nielsen — 10 Usability Heuristics #3"
tags: ["nielsen", "undo", "control", "제어권", "실행취소"]
related_ids: ["undo-toast", "clear-exit-escapes", "cancelable-long-request"]
```

- **summary**: 사용자가 실수로 진입한 상태나 원치 않는 변경에서 언제든 안전하게 빠져나오고(ESC, 취소, 필터 초기화, Undo) 주도권을 쥘 수 있게 설계합니다.
- **why**: 실수해도 쉽게 되돌릴 수 있다는 확신이 있을 때 사용자는 제품을 두려움 없이 탐색합니다.
- **as_is**: 필터를 초기화할 버튼이 없고, 자동 재생을 멈출 수도 없으며, 삭제를 되돌릴 수 없음
- **to_be**: 원클릭 필터 초기화, ESC/X 모달 닫기, Undo 토스트, 자동 재생 일시정지로 완전한 통제권 제공
- **prompt**: Preserve User Control and Freedom everywhere: provide easy Undo, one-click filter reset, cancelable async tasks, and unambiguous Escape/Close exits.

### Default Effect (Ethical Smart Defaults) — 기본값 효과 (Default Effect)

```yaml
id: default-effect
domain: psychology
subdomain: "Behavioral Economics"
term: "Default Effect (Ethical Smart Defaults)"
ko: "기본값 효과 (Default Effect)"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Richard Thaler / Behavioral Economics"
tags: ["defaults", "nudge", "behavioral", "기본값효과", "넛지"]
related_ids: ["smart-defaults", "sort-default-smart", "transparent-pricing"]
```

- **summary**: 대부분의 사용자는 미리 설정된 기본값을 그대로 따르는 경향이 있으므로, 사용자에게 가장 이롭고 안전한 옵션을 기본값으로 정직하게 설정합니다.
- **why**: 선한 기본값은 결정 피로를 줄여주고(예: 추천순 정렬, 안전한 개인정보 보호 기본값), 반대로 기만적 기본값(다크패턴)은 브랜드 신뢰를 파괴합니다.
- **as_is**: 유료 부가서비스나 마케팅 수신이 몰래 기본 체크되어 신뢰를 훼손하거나, 정렬 기본값이 비효율적임
- **to_be**: 사용자에게 가장 유용한 보기(핵심 용어 우선, 안전 설정 기본)를 투명하게 기본값으로 제공
- **prompt**: Use ethical smart defaults that serve the user's best interest (optimal sorting, safe privacy defaults, locale pre-selection) — never deceptive pre-checked opt-ins.

### Goal-Gradient Effect (Endowed Progress) — 목표 기울기 효과 (Goal-Gradient Effect)

```yaml
id: goal-gradient-effect
domain: psychology
subdomain: "Motivation"
term: "Goal-Gradient Effect (Endowed Progress)"
ko: "목표 기울기 효과 (Goal-Gradient Effect)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: medium
source: "Clark Hull / Kivetz et al. / Laws of UX"
tags: ["goal-gradient", "progress", "motivation", "목표기울기", "온보딩"]
related_ids: ["zeigarnik-effect", "stepper-progress-nav", "multi-step-form"]
```

- **summary**: 목표에 가까워질수록 완수하려는 동기와 속도가 빨라지며, 이미 1단계가 채워진 상태('1/4 완료')로 시작하면 완주율이 크게 올라갑니다.
- **why**: 0%에서 시작하는 텅 빈 진행 바보다 '계정 생성 완료(25%)'로 시작하는 체크리스트가 완주율을 1.5~2배 높입니다.
- **as_is**: 4단계 설정이 0% 빈 막대로 시작해 시작부터 막막한 느낌을 줌
- **to_be**: 이미 완료된 첫 단계(✓)를 포함해 '25% 완료 · 3분 소요'로 시작해 자연스러운 탄력 유도
- **prompt**: Apply the Goal-Gradient Effect in onboarding checklists by crediting the first completed milestone (e.g., 1/4 done) so momentum carries users to completion.

### Serial Position Effect (Primacy & Recency) — 계열 위치 효과 (첫 항목·끝 항목 집중)

```yaml
id: serial-position-effect
domain: psychology
subdomain: "Memory"
term: "Serial Position Effect (Primacy & Recency)"
ko: "계열 위치 효과 (첫 항목·끝 항목 집중)"
has_as_is_to_be: true
visual_archetype: arch-nav-structure
leverage: medium
source: "Hermann Ebbinghaus / Laws of UX"
tags: ["serial-position", "primacy", "recency", "계열위치효과", "내비게이션"]
related_ids: ["bottom-tab-bar", "grouped-navigation-categories", "above-the-fold"]
```

- **summary**: 사용자는 목록이나 탭 바에서 가운데 항목보다 맨 처음(초두 효과)과 맨 마지막(최신 효과) 항목을 가장 잘 기억하고 찾습니다.
- **why**: 하단 탭 바나 상단 내비게이션에서 가장 중요한 '홈'을 맨 왼쪽에, '프로필/핵심 CTA'를 맨 오른쪽에 두는 심리적 이유입니다.
- **as_is**: 가장 중요한 핵심 메뉴나 메인 CTA가 5개 탭의 어정쩡한 3번째 가운데에 묻혀 있음
- **to_be**: 가장 중요한 탐색은 맨 처음, 가장 중요한 전환/프로필은 맨 끝에 배치하고 보조 항목을 중앙에 둠
- **prompt**: Place the most important navigation destinations or actions at the far left (primacy) and far right (recency), tucking less critical items in the middle.

### Specific, Verifiable Social Proof — 구체적이고 검증 가능한 사회적 증거

```yaml
id: social-proof-authentic
domain: psychology
subdomain: "Trust & Conversion"
term: "Specific, Verifiable Social Proof"
ko: "구체적이고 검증 가능한 사회적 증거"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: medium
source: "Robert Cialdini / Conversion UX"
tags: ["social-proof", "trust", "conversion", "사회적증거", "신뢰"]
related_ids: ["reassurance-microcopy", "transparent-pricing", "visual-anchor"]
```

- **summary**: '수많은 고객이 사랑합니다' 같은 허풍이나 가짜 '방금 서울의 김OO님이 구매!' 팝업 대신, 실제 출처·실측 지표·구체적 레퍼런스를 담백하게 제시합니다.
- **why**: 조작된 긴급성 팝업은 신뢰를 깎아먹지만, 검증된 출처(W3C, Nielsen, Apple HIG 등) 표기는 권위와 신뢰를 높입니다.
- **as_is**: 가짜 '지금 48명이 보고 있습니다!' 팝업과 출처 없는 '최고의 서비스' 문구 남발
- **to_be**: 각 항목마다 명확한 1차 출처(Nielsen, WCAG 2.2, gokhan 등)와 실측 기준을 담백하게 표기
- **prompt**: Build trust with specific, verifiable citations and real metrics rather than fake urgency popups or vague superlatives.

### Clear Reference Framing (Before → After Contrast) — 명확한 기준점 프레이밍 (AS-IS → TO-BE 대비)

```yaml
id: anchoring-framing
domain: psychology
subdomain: "Decision Psychology"
term: "Clear Reference Framing (Before → After Contrast)"
ko: "명확한 기준점 프레이밍 (AS-IS → TO-BE 대비)"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Tversky & Kahneman"
tags: ["anchoring", "framing", "comparison", "기준점", "비교설득"]
related_ids: ["scannable-diff-labels", "von-restorff-effect", "transparent-pricing"]
```

- **summary**: 인간은 절대 평가보다 기준점과의 상대 비교를 훨씬 잘하므로, 좋은 UI(TO-BE)만 단독으로 보여줄 때보다 흔한 나쁜 예(AS-IS)를 나란히 대조할 때 이해도와 설득력이 배가됩니다.
- **why**: 이 용어집의 모든 핵심 카드에 AS-IS ↔ TO-BE 동적 토글을 탑재하는 인지심리학적 핵심 근거입니다.
- **as_is**: 이상적인 TO-BE 결과만 단독으로 설명해 왜 기존 방식이 문제였는지 체감이 약함
- **to_be**: 흔한 AI 슬롭(AS-IS)을 기준점으로 두고 클릭 한 번으로 TO-BE 전환을 체감시켜 차이를 각인
- **prompt**: Use explicit before/after reference framing (AS-IS vs TO-BE) when teaching or justifying UX improvements so the delta is felt viscerally.

### Anti-Dark-Pattern Transparency — 다크패턴 배제 및 투명한 비용·조건 공개

```yaml
id: transparent-pricing
domain: psychology
subdomain: "Trust & Ethics"
term: "Anti-Dark-Pattern Transparency"
ko: "다크패턴 배제 및 투명한 비용·조건 공개"
has_as_is_to_be: true
visual_archetype: arch-conversion-trust
leverage: high
source: "Harry Brignull — Deceptive Design"
tags: ["dark-patterns", "transparency", "trust", "투명성", "윤리설계"]
related_ids: ["reassurance-microcopy", "default-effect", "confirmation-consequence-clarity"]
```

- **summary**: 숨겨진 수수료, 취소 버튼 숨기기(Roach Motel), 죄책감 유발 문구('아니요, 저는 돈을 아끼기 싫습니다') 같은 다크패턴을 배제하고 조건과 해지 경로를 정직하게 공개합니다.
- **why**: 단기 클릭을 속여 얻은 전환은 환불·이탈·브랜드 평판 붕괴로 돌아오며, 투명성이 장기 리텐션을 만듭니다.
- **as_is**: 결제 마지막 단계에 숨겨진 수수료가 튀어나오고 닫기 문구가 '아니요, 혜택 포기할래요'로 비꼼
- **to_be**: 총액·조건을 처음부터 투명하게 공개하고 거절 버튼은 담백하게 '나중에 하기'로 표기
- **prompt**: Reject deceptive dark patterns (hidden fees, confirmshaming, hidden cancel flows); state total costs and neutral opt-out labels transparently.

### Paradox of the Active User (Learn by Doing) — 능동적 사용자의 역설 (설명서 대신 즉시 체험)

```yaml
id: paradox-of-active-user
domain: psychology
subdomain: "Learning UX"
term: "Paradox of the Active User (Learn by Doing)"
ko: "능동적 사용자의 역설 (설명서 대신 즉시 체험)"
has_as_is_to_be: true
visual_archetype: arch-cognitive-law
leverage: high
source: "Carroll & Rosson (1987) / UX Research"
tags: ["onboarding", "interactive", "learn-by-doing", "즉시체험", "온보딩"]
related_ids: ["spotlight-coachmark-restraint", "empty-state", "progressive-disclosure"]
```

- **summary**: 사용자는 긴 매뉴얼을 먼저 읽지 않고 바로 눌러보고 써보면서 배우려 하므로, 긴 가이드 대신 만져보며 즉시 결과를 확인하는 인터랙티브 카드와 샘플을 제공합니다.
- **why**: 10쪽짜리 이론 설명보다 직접 AS-IS/TO-BE를 한 번 눌러보는 2초의 체험이 훨씬 깊게 남습니다.
- **as_is**: 첫 화면에 긴 사용 설명서 5문단을 배치해 사용자가 읽지 않고 닫아버림
- **to_be**: 설명서 없이 바로 첫 카드에서 AS-IS/TO-BE를 눌러보고 프롬프트를 복사해 보는 즉시 체험 구조
- **prompt**: Design for the Paradox of the Active User: replace upfront manuals with immediately interactive demos and copyable real examples.

### Natural Mapping (Spatial Correspondence) — 자연적 매핑 (컨트롤-결과 공간 일치)

```yaml
id: mental-model-mapping
domain: psychology
subdomain: "Conceptual Model"
term: "Natural Mapping (Spatial Correspondence)"
ko: "자연적 매핑 (컨트롤-결과 공간 일치)"
has_as_is_to_be: true
visual_archetype: arch-affordance-state
leverage: medium
source: "Don Norman — Natural Mapping"
tags: ["natural-mapping", "don-norman", "spatial", "자연적매핑", "직관"]
related_ids: ["affordance", "signifier", "directional-slide-continuity"]
```

- **summary**: 조작 컨트롤의 위치와 방향이 실제 결과가 일어나는 방향과 물리적으로 일치하게(예: 왼쪽=이전/AS-IS, 오른쪽=다음/TO-BE, 위=증가) 배치합니다.
- **why**: 자연적 매핑이 맞으면 라벨을 읽지 않고도 본능적으로 어느 쪽을 눌러야 할지 압니다.
- **as_is**: '다음' 버튼이 왼쪽에, '이전' 버튼이 오른쪽에 있거나 TO-BE가 왼쪽에 있어 방향 감각이 충돌함
- **to_be**: 시간·진행 흐름대로 왼쪽=이전/AS-IS, 오른쪽=다음/TO-BE로 자연스럽게 공간 일치
- **prompt**: Respect Natural Mapping: align control direction with mental flow (Left = Previous / AS-IS, Right = Next / TO-BE).

### Ethical Loss-Prevention Safeguards — 작업 손실 방지 심리 설계 (Safe Exploration)

```yaml
id: loss-aversion-framing
domain: psychology
subdomain: "Behavioral Economics"
term: "Ethical Loss-Prevention Safeguards"
ko: "작업 손실 방지 심리 설계 (Safe Exploration)"
has_as_is_to_be: false
visual_archetype: arch-feedback-toast
leverage: medium
source: "Kahneman & Tversky — Prospect Theory"
tags: ["loss-aversion", "autosave", "safety", "손실회피", "심리적안전"]
related_ids: ["unsaved-changes-guard", "autosave-indicator", "undo-toast"]
```

- **summary**: 인간은 얻는 기쁨보다 잃는 고통을 2배 이상 크게 느끼므로, 자동저장·실행 취소·미저장 경고를 통해 '내 작업이 절대 날아가지 않는다'는 심리적 안전감을 설계합니다.
- **why**: 데이터 손실 공포가 사라지면 사용자는 도구를 훨씬 대담하고 창의적으로 활용합니다.
- **as_is**: 실수 한 번으로 작성 중이던 설정이나 글이 복구 불가로 사라져 사용자가 위축됨
- **to_be**: 자동저장 표시 + Undo 토스트 + 이탈 가드로 안심하고 실험할 수 있는 환경 보장
- **prompt**: Counter user loss aversion with visible safety nets: autosave indicators, Undo toasts, and dirty-state exit guards.

### Avoiding Banner Blindness — 배너 블라인드니스(광고 착시 무시) 회피

```yaml
id: banner-blindness-avoidance
domain: psychology
subdomain: "Attention"
term: "Avoiding Banner Blindness"
ko: "배너 블라인드니스(광고 착시 무시) 회피"
has_as_is_to_be: true
visual_archetype: arch-feedback-toast
leverage: medium
source: "Nielsen Norman Group"
tags: ["banner-blindness", "attention", "alerts", "배너무시", "주목"]
related_ids: ["inline-banner-vs-toast", "accent-gradient-restraint", "contextual-action-placement"]
```

- **summary**: 중요한 안내나 기능을 화려한 광고 배너처럼 원색 그라데이션 박스로 꾸미면 사용자가 무의식중에 광고로 인식해 눈으로 건너뛰므로, 본문과 조화로운 정갈한 인라인 UI로 녹입니다.
- **why**: 역설적으로 너무 요란하게 꾸민 공지일수록 사용자가 광고로 오인해 클릭률이 떨어집니다.
- **as_is**: 핵심 안내를 화려한 보라-노랑 그라데이션 대형 배너로 만들어 사용자가 광고인 줄 알고 무시함
- **to_be**: 작업 흐름 바로 안에 단정한 중립·틴트 인라인 안내로 배치해 자연스럽게 읽히게 함
- **prompt**: Prevent banner blindness by styling important system notices and tips as clean inline UI integrated into the workflow rather than flashy ad-like banners.

### Bite-Sized Micro-Learning Cards — 한입 크기 마이크로 러닝 카드 (1카드 1개념)

```yaml
id: chunked-learning-spaced
domain: psychology
subdomain: "Knowledge UX"
term: "Bite-Sized Micro-Learning Cards"
ko: "한입 크기 마이크로 러닝 카드 (1카드 1개념)"
has_as_is_to_be: false
visual_archetype: arch-cognitive-law
leverage: medium
source: "Cognitive Science / Educational UX"
tags: ["micro-learning", "cards", "retention", "마이크로러닝", "학습UX"]
related_ids: ["cognitive-a11y-chunking", "millers-law", "paradox-of-active-user"]
```

- **summary**: 하나의 카드에 단 하나의 개념, 1개의 시각 비교 데모, 1~2줄 핵심 이유, 1개의 즉시 실행 프롬프트만 담아 15초 만에 완결된 학습·적용 루프를 끝내게 합니다.
- **why**: 이동 중 스마트폰에서도 30초마다 2~3개 고레버리지 용어를 부담 없이 흡수하고 바로 업무에 써먹을 수 있습니다.
- **as_is**: 한 페이지에 10개 개념이 길게 이어져 어디서 끊어 읽고 어떻게 써먹을지 막막함
- **to_be**: 1카드 = 1용어 + 1인터랙티브 데모 + 1복사 프롬프트로 15초 완결 단위 구성
- **prompt**: Structure knowledge hubs as bite-sized micro-learning cards (one concept, one interactive visual, one concise takeaway, one actionable prompt per card).

### Intentional Positive Friction — 의도적 긍정적 마찰 (Positive Friction)

```yaml
id: friction-intentional-good
domain: psychology
subdomain: "Decision Design"
term: "Intentional Positive Friction"
ko: "의도적 긍정적 마찰 (Positive Friction)"
has_as_is_to_be: true
visual_archetype: arch-modal-overlay
leverage: medium
source: "Interaction Design Ethics"
tags: ["friction", "safety", "deliberation", "긍정적마찰", "오작동방지"]
related_ids: ["destructive-confirmation", "modal-keyboard-enter-safety", "transparent-pricing"]
```

- **summary**: 모든 마찰이 나쁜 것은 아니며, 영구 삭제·대규모 배포·금융 이체처럼 되돌릴 수 없는 중대 결정 앞에서는 의도적으로 1단계 속도 감속(요약 확인·이름 입력)을 두어 치명적 실수를 막습니다.
- **why**: 일상 작업은 마찰을 0으로 줄이고, 고위험 작업에만 정밀한 마찰을 배치하는 것이 숙련된 UX 설계입니다.
- **as_is**: 프로덕션 DB 삭제가 일반 저장 버튼과 똑같이 원클릭으로 즉시 실행됨
- **to_be**: 일상 작업은 원클릭 + Undo, 영구 삭제에만 대상 이름 확인 등 의도적 긍정 마찰 적용
- **prompt**: Eliminate friction from routine actions, but introduce intentional positive friction (explicit review or typed confirmation) before irreversible high-stakes operations.

### Law of Common Region — 공통 영역의 법칙 (Common Region)

```yaml
id: law-of-common-region
domain: psychology
subdomain: "Gestalt"
term: "Law of Common Region"
ko: "공통 영역의 법칙 (Common Region)"
has_as_is_to_be: true
visual_archetype: arch-grid-spacing
leverage: high
source: "Gestalt Principles / Laws of UX"
tags: ["gestalt", "common-region", "card", "공통영역", "게슈탈트"]
related_ids: ["proximity-grouping", "figure-ground-separation", "surface-nesting-limit"]
```

- **summary**: 동일한 배경 표면이나 경계(카드, 옅은 틴트 박스) 안에 묶인 요소들은 하나의 기능 단위로 즉시 인식된다는 게슈탈트 법칙입니다.
- **why**: 용어 제목, 동적 비교 데모, 복사 프롬프트를 하나의 깨끗한 카드 표면에 묶으면 360개가 나열돼도 서로 섞이지 않습니다.
- **as_is**: 제목, 데모, 설명, 복사 버튼이 배경 구분 없이 나열되어 어느 버튼이 어느 설명의 것인지 혼동됨
- **to_be**: 단일 흰 카드 표면 + 1px 헤어라인 공통 영역으로 한 용어의 구성 요소를 명확히 결속
- **prompt**: Apply the Law of Common Region by enclosing related content, preview, and actions within one clean card surface (avoiding unnecessary inner box nesting).
