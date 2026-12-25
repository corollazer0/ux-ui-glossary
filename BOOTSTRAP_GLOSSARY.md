---
schema_version: "1.0.0"
title: "부트스트래핑 용어집 500 — AI 지시용 핵심 용어 SSOT"
collection: "bootstrap"
updated_at: "2026-12-25"
total_terms: 500
bespoke_count: 65
original_count: 12
source: "https://x.com/poteto/status/2128224903812006072"
domains:
  - key: prog
    ko: "프로그래밍"
    count: 100
    description: "분산 시스템, 운영·SRE, 동시성, 아키텍처, 성능, 보안, 테스트, 타입·정형 검증"
  - key: video
    ko: "영상제작"
    count: 100
    description: "촬영·카메라, 편집·전환, 컬러·조명, 애니메이션, 연출·구도, 모션그래픽, 사운드, VFX"
  - key: content
    ko: "기타 콘텐츠제작"
    count: 100
    description: "UX·인터랙션, 정보 디자인, 타이포·그래픽, 글쓰기·카피, 프레젠테이션, 게임 디자인, 오디오"
  - key: aicreate
    ko: "AI 창작물제작"
    count: 100
    description: "구도·구조 제어, 모델 튜닝, 샘플링 파라미터, 편집·후처리, AI 영상·오디오·3D, 일관성"
  - key: aiprod
    ko: "AI 생산성"
    count: 100
    description: "컨텍스트 엔지니어링, 프롬프트 패턴, RAG, 평가, MCP, 에이전트 아키텍처, 가드레일"
---

# 부트스트래핑 용어집 500 (SSOT)

> "learn new words. you can only ask for what you can imagine" — @poteto (https://x.com/poteto/status/2128224903812006072)

> **Single Source of Truth (SSOT)**: 이 마크다운은 통합 허브의 부트스트래핑 카드 데이터(src/data/bootstrap-glossary.json, public/data/bootstrap-glossary.json)의 유일한 원본입니다.
> npm run sync:ssot 로 GLOSSARY.md(UX/UI 360)와 함께 손실 없이 JSON으로 변환되며, 다른 AI 세션에 이 파일 하나만 넘겨도 바로 활용할 수 있습니다.

## 메타데이터 규격

- 문서 상단 YAML Frontmatter: schema_version, title, collection, updated_at, total_terms, bespoke_count, original_count, source, domains
- 용어별 yaml 블록: id, collection, domain, domain_ko, subdomain, term, ko, bespoke(전용 애니메이션 여부), visual_template(12종 템플릿 개념도), original(@poteto 원문 12개), labels(개념도 단계 라벨), tags, source, related_ids
- 용어별 본문: summary(정의), why(품질이 오르는 이유), example(프롬프트 예), prompt(복사해 쓰는 AI 지시문, example과 동일)
- ★ 표시는 @poteto 원문 게시글에 나온 12개 용어입니다.

## 01. 프로그래밍 (prog) — 100개

> 분산 시스템, 운영·SRE, 동시성, 아키텍처, 성능, 보안, 테스트, 타입·정형 검증

### Idempotency — 멱등성

```yaml
id: prog-001
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Idempotency"
ko: "멱등성"
bespoke: true
visual_template: loop
original: false
labels: ["요청 1회", "재전송", "키 검증", "동일 결과"]
tags: ["프로그래밍", "분산 시스템", "순환", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-004", "prog-064", "prog-008"]
```

- **summary**: 같은 요청을 여러 번 실행해도 결과가 한 번 실행과 동일한 성질
- **why**: AI가 멱등성 키, 중복 검증, 안전한 재시도 로직을 자동 설계한다
- **example**: 결제 승인 API에 Idempotency를 보장하도록 멱등성 키 검증을 넣어줘.
- **prompt**: 결제 승인 API에 Idempotency를 보장하도록 멱등성 키 검증을 넣어줘.

### Graceful degradation ★ — 우아한 성능 저하

```yaml
id: prog-002
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Graceful degradation"
ko: "우아한 성능 저하"
bespoke: true
visual_template: layers
original: true
labels: ["전체 기능", "부분 장애", "기능 축소", "핵심 유지"]
tags: ["프로그래밍", "운영·SRE", "층 쌓기", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-003", "prog-053", "prog-011"]
```

- **summary**: 일부 장애 시 전체 중단 대신 핵심 기능만 유지하며 축소 동작하는 설계
- **why**: AI가 예외 처리에 그치지 않고 폴백 경로와 기능 축소 정책을 짠다
- **example**: 추천 엔진 장애 시 Graceful degradation으로 인기 상품 캐시를 내려줘.
- **prompt**: 추천 엔진 장애 시 Graceful degradation으로 인기 상품 캐시를 내려줘.

### Circuit breaker — 서킷 브레이커

```yaml
id: prog-003
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Circuit breaker"
ko: "서킷 브레이커"
bespoke: true
visual_template: branch
original: false
labels: ["닫힘 정상", "장애 누적", "열림 차단", "반열림 복구"]
tags: ["프로그래밍", "운영·SRE", "갈래", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-011", "prog-002", "prog-022"]
```

- **summary**: 외부 장애가 누적되면 호출을 차단해 연쇄 장애를 막는 보호 패턴
- **why**: AI가 실패율 임계치, 열림·반열림 상태 전이와 복구 탐색까지 구현한다
- **example**: 대외계 연동 클라이언트에 Circuit breaker 상태 전이 로직을 추가해줘.
- **prompt**: 대외계 연동 클라이언트에 Circuit breaker 상태 전이 로직을 추가해줘.

### Linearizability ★ — 선형화 가능성

```yaml
id: prog-004
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Linearizability"
ko: "선형화 가능성"
bespoke: true
visual_template: timeline
original: true
labels: ["호출 시작", "원자 시점", "응답 완료", "전역 순서"]
tags: ["프로그래밍", "분산 시스템", "시간선", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-008", "prog-001", "prog-010"]
```

- **summary**: 분산 연산이 호출과 응답 사이 한 시점에 원자적으로 반영된 듯 보이는 성질
- **why**: AI가 단순 일관성 대신 합의 프로토콜이나 최신 읽기 보장을 설계한다
- **example**: 잔액 조회와 출금에 Linearizability를 만족하는 분산 락 구조를 제안해줘.
- **prompt**: 잔액 조회와 출금에 Linearizability를 만족하는 분산 락 구조를 제안해줘.

### Optimistic UI ★ — 낙관적 UI

```yaml
id: prog-005
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Optimistic UI"
ko: "낙관적 UI"
bespoke: true
visual_template: beforeafter
original: true
labels: ["클릭 즉시", "선반영", "서버 응답", "실패 롤백"]
tags: ["프로그래밍", "프론트엔드", "전후 비교", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-040", "prog-100", "prog-059"]
```

- **summary**: 서버 응답 전에 성공을 가정해 화면을 먼저 갱신하고 실패 시 되돌리는 기법
- **why**: AI가 로딩 스피너 대신 즉시 반영 상태와 실패 롤백 로직을 함께 짠다
- **example**: 관심 종목 즐겨찾기 토글에 Optimistic UI와 실패 시 롤백을 구현해줘.
- **prompt**: 관심 종목 즐겨찾기 토글에 Optimistic UI와 실패 시 롤백을 구현해줘.

### Deadlock freedom ★ — 교착 상태 없음

```yaml
id: prog-006
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Deadlock freedom"
ko: "교착 상태 없음"
bespoke: true
visual_template: flow
original: true
labels: ["계좌 정렬", "순서 락", "이체 실행", "락 해제"]
tags: ["프로그래밍", "동시성·병렬성", "흐름", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-007", "prog-086", "prog-009"]
```

- **summary**: 스레드나 트랜잭션이 서로 자원을 기다리며 영구 정지하지 않음을 보장
- **why**: AI가 락 획득 순서 고정, 타임아웃 등 교착 방지 불변식을 코드에 반영한다
- **example**: 두 계좌 간 동시 이체 로직에 Deadlock freedom을 보장하도록 락 순서를 정해줘.
- **prompt**: 두 계좌 간 동시 이체 로직에 Deadlock freedom을 보장하도록 락 순서를 정해줘.

### Liveness ★ — 라이브니스(활성 속성)

```yaml
id: prog-007
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Liveness"
ko: "라이브니스(활성 속성)"
bespoke: true
visual_template: timeline
original: true
labels: ["작업 대기", "공정 스케줄", "진행 보장", "최종 완료"]
tags: ["프로그래밍", "동시성·병렬성", "시간선", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-009", "prog-006", "prog-026"]
```

- **summary**: 시스템이 기아나 무한 대기 없이 원하는 작업이 결국 완료되는 성질
- **why**: AI가 안전성만 챙기다 멈추는 코드를 피하고 공정성·진행 보장을 설계한다
- **example**: 이 분산 큐 워커 설계에서 Liveness 위반 가능성과 기아 현상을 점검해줘.
- **prompt**: 이 분산 큐 워커 설계에서 Liveness 위반 가능성과 기아 현상을 점검해줘.

### Transactional outbox — 트랜잭셔널 아웃박스

```yaml
id: prog-008
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Transactional outbox"
ko: "트랜잭셔널 아웃박스"
bespoke: false
visual_template: flow
original: false
labels: ["로컬 TX", "아웃박스 저장", "릴레이 폴링", "브로커 발행"]
tags: ["프로그래밍", "분산 시스템", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-010", "prog-004", "prog-015"]
```

- **summary**: DB 변경과 발행할 이벤트를 같은 트랜잭션에 저장 후 비동기로 전달하는 패턴
- **why**: AI가 이중 쓰기 불일치를 막고 릴레이 워커와 재발행 구조까지 제시한다
- **example**: 주문 저장과 카프카 발행 불일치를 Transactional outbox 패턴으로 해결해줘.
- **prompt**: 주문 저장과 카프카 발행 불일치를 Transactional outbox 패턴으로 해결해줘.

### Optimistic locking — 낙관적 락

```yaml
id: prog-009
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Optimistic locking"
ko: "낙관적 락"
bespoke: false
visual_template: compare
original: false
labels: ["버전 읽기", "수정 시도", "버전 대조", "충돌 재시도"]
tags: ["프로그래밍", "동시성·병렬성", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-026", "prog-007", "prog-041"]
```

- **summary**: 버전 번호를 비교해 커밋 시점에만 충돌을 감지하는 비차단 동시성 제어
- **why**: AI가 DB 행 잠금 대신 버전 컬럼, CAS 갱신, 충돌 재시도 흐름을 짠다
- **example**: 한도 수정 API에 Optimistic locking을 적용하고 버전 충돌 시 재시도해줘.
- **prompt**: 한도 수정 API에 Optimistic locking을 적용하고 버전 충돌 시 재시도해줘.

### Saga pattern — 사가 패턴

```yaml
id: prog-010
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Saga pattern"
ko: "사가 패턴"
bespoke: true
visual_template: branch
original: false
labels: ["단계 실행", "실패 감지", "보상 실행", "상태 복구"]
tags: ["프로그래밍", "분산 시스템", "갈래", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-015", "prog-008", "prog-024"]
```

- **summary**: 분산 트랜잭션을 로컬 단계들로 나누고 실패 시 보상 트랜잭션으로 되돌리는 패턴
- **why**: AI가 2PC 대신 각 단계별 보상 동작과 오케스트레이션 상태 머신을 설계한다
- **example**: 이체·포인트·알림 연동을 Saga pattern과 보상 트랜잭션으로 설계해줘.
- **prompt**: 이체·포인트·알림 연동을 Saga pattern과 보상 트랜잭션으로 설계해줘.

### Exponential backoff — 지수 백오프

```yaml
id: prog-011
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Exponential backoff"
ko: "지수 백오프"
bespoke: true
visual_template: wave
original: false
labels: ["1초 대기", "2초+지터", "4초+지터", "상한 도달"]
tags: ["프로그래밍", "운영·SRE", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-022", "prog-003", "prog-023"]
```

- **summary**: 재시도 간격을 지수적으로 늘리고 지터를 더해 장애 서버 부하를 줄이는 전략
- **why**: AI가 고정 간격 루프 대신 최대 대기 상한과 랜덤 지터를 포함한 재시도를 짠다
- **example**: 외부 인증 API 재시도 로직을 지터가 포함된 Exponential backoff로 구현해줘.
- **prompt**: 외부 인증 API 재시도 로직을 지터가 포함된 Exponential backoff로 구현해줘.

### Property-based testing — 속성 기반 테스트

```yaml
id: prog-012
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Property-based testing"
ko: "속성 기반 테스트"
bespoke: false
visual_template: grid
original: false
labels: ["무작위 생성", "불변식 검사", "반례 발견", "최소 축소"]
tags: ["프로그래밍", "테스트·품질", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-035", "prog-071", "prog-036"]
```

- **summary**: 무작위 입력을 대량 생성해 코드가 항상 지켜야 할 불변 속성을 검증하는 기법
- **why**: AI가 예시 몇 개 대신 수축(shrinking)과 불변식 중심 테스트를 작성한다
- **example**: 환율 계산기에 Property-based testing으로 반올림 오차 불변식을 검증해줘.
- **prompt**: 환율 계산기에 Property-based testing으로 반올림 오차 불변식을 검증해줘.

### Defense in depth — 심층 방어

```yaml
id: prog-013
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Defense in depth"
ko: "심층 방어"
bespoke: false
visual_template: layers
original: false
labels: ["네트워크", "API 인증", "권한 검증", "DB 암호화"]
tags: ["프로그래밍", "보안·암호", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-016", "prog-048", "prog-029"]
```

- **summary**: 한 계층이 뚫려도 다음 계층이 막도록 다중 보안 통제를 중첩 배치하는 원칙
- **why**: AI가 단일 인증 체크에 머물지 않고 네트워크·앱·DB 계층별 방어를 설계한다
- **example**: 내부 관리자 API에 Defense in depth 관점으로 계층별 통제 방안을 짜줘.
- **prompt**: 내부 관리자 API에 Defense in depth 관점으로 계층별 통제 방안을 짜줘.

### Tail latency — 꼬리 지연 시간

```yaml
id: prog-014
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Tail latency"
ko: "꼬리 지연 시간"
bespoke: false
visual_template: focus
original: false
labels: ["p50 평균", "p95 구간", "p99 꼬리", "원인 격리"]
tags: ["프로그래밍", "성능·최적화", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-019", "prog-096", "prog-027"]
```

- **summary**: 평균이 아닌 p95·p99 등 상위 극단 구간에서 발생하는 느린 응답 지연
- **why**: AI가 평균 최적화 대신 GC 멈춤, 락 경합, 헤징 요청 등 극단 지연을 다룬다
- **example**: 주문 체결 API의 p99 Tail latency를 줄이기 위한 병목 진단 포인트를 알려줘.
- **prompt**: 주문 체결 API의 p99 Tail latency를 줄이기 위한 병목 진단 포인트를 알려줘.

### Backpressure — 배압

```yaml
id: prog-015
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Backpressure"
ko: "배압"
bespoke: true
visual_template: flow
original: false
labels: ["생산자", "유계 버퍼", "속도 신호", "소비자"]
tags: ["프로그래밍", "분산 시스템", "흐름", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-024", "prog-010", "prog-042"]
```

- **summary**: 느린 소비자가 처리 한계를 생산자에 알려 데이터 유입 속도를 조절하는 기법
- **why**: AI가 무제한 버퍼 대신 유계 큐, 수요 신호, 스트림 속도 제어를 구현한다
- **example**: 실시간 시세 스트림 소비자가 밀리지 않게 Backpressure 제어 구조를 넣어줘.
- **prompt**: 실시간 시세 스트림 소비자가 밀리지 않게 Backpressure 제어 구조를 넣어줘.

### Principle of least privilege — 최소 권한 원칙

```yaml
id: prog-016
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Principle of least privilege"
ko: "최소 권한 원칙"
bespoke: false
visual_template: zoom
original: false
labels: ["전체 권한", "필요 식별", "권한 축소", "최소 부여"]
tags: ["프로그래밍", "보안·암호", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-029", "prog-013", "prog-030"]
```

- **summary**: 주체에게 업무 수행에 꼭 필요한 최소한의 권한만 부여하는 보안 원칙
- **why**: AI가 와일드카드 권한을 피하고 역할·리소스 단위로 세분화된 정책을 생성한다
- **example**: 배치 워커 IAM 정책을 Principle of least privilege에 맞춰 재작성해줘.
- **prompt**: 배치 워커 IAM 정책을 Principle of least privilege에 맞춰 재작성해줘.

### Event sourcing — 이벤트 소싱

```yaml
id: prog-017
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Event sourcing"
ko: "이벤트 소싱"
bespoke: false
visual_template: timeline
original: false
labels: ["입금 이벤트", "출금 이벤트", "로그 누적", "상태 재구성"]
tags: ["프로그래밍", "아키텍처·설계", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-018", "prog-091", "prog-025"]
```

- **summary**: 최종 상태만 덮어쓰지 않고 상태 변화 이벤트를 순서대로 누적 저장하는 패턴
- **why**: AI가 감사 추적, 시점 재구성, 스냅샷 전략까지 포함한 원장 모델을 설계한다
- **example**: 계좌 거래 원장을 Event sourcing 방식으로 설계하고 스냅샷 전략을 제안해줘.
- **prompt**: 계좌 거래 원장을 Event sourcing 방식으로 설계하고 스냅샷 전략을 제안해줘.

### Hexagonal architecture — 헥사고날 아키텍처

```yaml
id: prog-018
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Hexagonal architecture"
ko: "헥사고날 아키텍처"
bespoke: false
visual_template: layers
original: false
labels: ["외부 요청", "인바운드 포트", "핵심 도메인", "아웃바운드"]
tags: ["프로그래밍", "아키텍처·설계", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-025", "prog-017", "prog-037"]
```

- **summary**: 핵심 도메인을 포트와 어댑터로 감싸 외부 기술과 격리하는 아키텍처
- **why**: AI가 DB·프레임워크 의존을 도메인 밖으로 밀어 테스트 쉬운 구조를 짠다
- **example**: 대출 심사 모듈을 Hexagonal architecture의 포트와 어댑터로 분리해줘.
- **prompt**: 대출 심사 모듈을 Hexagonal architecture의 포트와 어댑터로 분리해줘.

### N+1 query problem — N+1 쿼리 문제

```yaml
id: prog-019
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "N+1 query problem"
ko: "N+1 쿼리 문제"
bespoke: true
visual_template: beforeafter
original: false
labels: ["1회 조회", "N회 반복", "배치 통합", "쿼리 축소"]
tags: ["프로그래밍", "성능·최적화", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-027", "prog-014", "prog-028"]
```

- **summary**: 목록 1건 조회 후 연관 데이터를 항목마다 N번 추가 조회해 성능이 급락하는 현상
- **why**: AI가 지연 로딩을 방치하지 않고 조인 페치나 배치 조회로 쿼리를 통합한다
- **example**: 계좌별 거래 내역 조회 코드에서 N+1 query problem을 찾아 최적화해줘.
- **prompt**: 계좌별 거래 내역 조회 코드에서 N+1 query problem을 찾아 최적화해줘.

### Algebraic data type — 대수적 데이터 타입

```yaml
id: prog-020
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Algebraic data type"
ko: "대수적 데이터 타입"
bespoke: false
visual_template: branch
original: false
labels: ["대기 상태", "승인+영수증", "실패+사유", "취소 완료"]
tags: ["프로그래밍", "타입·정형 검증", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-021", "prog-093", "prog-054"]
```

- **summary**: 곱 타입과 합 타입 조합으로 도메인의 유효 상태만 정확히 표현하는 타입 모델
- **why**: AI가 모호한 null·불리언 플래그 대신 불가능한 상태를 배제한 타입을 정의한다
- **example**: 결제 상태를 Algebraic data type으로 모델링해 잘못된 상태 조합을 막아줘.
- **prompt**: 결제 상태를 Algebraic data type으로 모델링해 잘못된 상태 조합을 막아줘.

### Exhaustiveness checking — 완전성 검사

```yaml
id: prog-021
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Exhaustiveness checking"
ko: "완전성 검사"
bespoke: false
visual_template: grid
original: false
labels: ["타입 분기", "케이스 대조", "누락 감지", "컴파일 차단"]
tags: ["프로그래밍", "타입·정형 검증", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-054", "prog-020", "prog-055"]
```

- **summary**: 유니온이나 열거형의 모든 분기를 빠짐없이 처리했는지 컴파일 시 검증하는 기법
- **why**: AI가 새 상태 추가 시 누락 분기를 컴파일 에러로 잡는 never 패턴을 넣는다
- **example**: 거래 유형 분기문에 Exhaustiveness checking을 적용해 누락을 컴파일에 잡아줘.
- **prompt**: 거래 유형 분기문에 Exhaustiveness checking을 적용해 누락을 컴파일에 잡아줘.

### Bulkhead pattern — 벌크헤드 패턴

```yaml
id: prog-022
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Bulkhead pattern"
ko: "벌크헤드 패턴"
bespoke: false
visual_template: grid
original: false
labels: ["결제 풀", "조회 풀", "알림 풀", "장애 격리"]
tags: ["프로그래밍", "운영·SRE", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-023", "prog-011", "prog-033"]
```

- **summary**: 스레드 풀이나 커넥션을 서비스별로 격리해 한 장애가 전체로 번지지 않게 막는 패턴
- **why**: AI가 공용 풀 대신 도메인별 자원 한도와 격리 경계를 구체적으로 설계한다
- **example**: 대외계 조회 지연이 결제 풀을 고갈시키지 않게 Bulkhead pattern을 적용해줘.
- **prompt**: 대외계 조회 지연이 결제 풀을 고갈시키지 않게 Bulkhead pattern을 적용해줘.

### Graceful shutdown — 우아한 종료

```yaml
id: prog-023
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Graceful shutdown"
ko: "우아한 종료"
bespoke: false
visual_template: timeline
original: false
labels: ["신호 수신", "신규 차단", "작업 완료", "자원 해제"]
tags: ["프로그래밍", "운영·SRE", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-033", "prog-022", "prog-034"]
```

- **summary**: 종료 신호 수신 시 신규 요청을 막고 처리 중인 작업을 마친 뒤 안전히 종료하는 절차
- **why**: AI가 SIGTERM 훅, 인플라이트 드레인, 리소스 정리 순서까지 빠짐없이 짠다
- **example**: 배포 시 거래가 끊기지 않도록 서버에 Graceful shutdown 절차를 구현해줘.
- **prompt**: 배포 시 거래가 끊기지 않도록 서버에 Graceful shutdown 절차를 구현해줘.

### Eventual consistency — 최종 일관성

```yaml
id: prog-024
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Eventual consistency"
ko: "최종 일관성"
bespoke: true
visual_template: wave
original: false
labels: ["쓰기 반영", "복제 지연", "불일치 구간", "최종 수렴"]
tags: ["프로그래밍", "분산 시스템", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-042", "prog-015", "prog-043"]
```

- **summary**: 새 갱신이 없으면 시간이 지난 뒤 모든 복제본이 같은 상태로 수렴하는 모델
- **why**: AI가 즉시 일관성을 가정하지 않고 지연 허용, 보정, UI 안내 전략을 설계한다
- **example**: 조회용 리드 모델이 Eventual consistency일 때 발생할 정합성 이슈를 짚어줘.
- **prompt**: 조회용 리드 모델이 Eventual consistency일 때 발생할 정합성 이슈를 짚어줘.

### CQRS — 명령·조회 책임 분리

```yaml
id: prog-025
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "CQRS"
ko: "명령·조회 책임 분리"
bespoke: false
visual_template: branch
original: false
labels: ["명령 쓰기", "도메인 DB", "조회 투영", "읽기 전용"]
tags: ["프로그래밍", "아키텍처·설계", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-037", "prog-018", "prog-038"]
```

- **summary**: 상태를 변경하는 쓰기 모델과 데이터를 읽는 조회 모델을 구조적으로 분리하는 패턴
- **why**: AI가 복잡한 단일 엔티티 대신 쓰기 일관성과 읽기 최적화 모델을 따로 설계한다
- **example**: 거래 입력과 대시보드 집계에 CQRS를 적용한 데이터 모델 분리안을 짜줘.
- **prompt**: 거래 입력과 대시보드 집계에 CQRS를 적용한 데이터 모델 분리안을 짜줘.

### MVCC — 다중 버전 동시성 제어

```yaml
id: prog-026
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "MVCC"
ko: "다중 버전 동시성 제어"
bespoke: false
visual_template: stack
original: false
labels: ["버전 v1", "버전 v2", "스냅샷 읽기", "구버전 정리"]
tags: ["프로그래밍", "동시성·병렬성", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-041", "prog-009", "prog-057"]
```

- **summary**: 데이터의 여러 스냅샷 버전을 유지해 읽기와 쓰기가 서로 차단하지 않게 하는 기법
- **why**: AI가 락 대기 분석을 넘어 스냅샷 격리, 데드 튜플, Vacuum 영향까지 설명한다
- **example**: 장기 정산 쿼리가 PostgreSQL의 MVCC와 테이블 팽창에 주는 영향을 분석해줘.
- **prompt**: 장기 정산 쿼리가 PostgreSQL의 MVCC와 테이블 팽창에 주는 영향을 분석해줘.

### Keyset pagination — 키셋 페이지네이션

```yaml
id: prog-027
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Keyset pagination"
ko: "키셋 페이지네이션"
bespoke: false
visual_template: beforeafter
original: false
labels: ["OFFSET 스캔", "커서 기준", "인덱스 탐색", "일정 속도"]
tags: ["프로그래밍", "성능·최적화", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-028", "prog-019", "prog-076"]
```

- **summary**: OFFSET 대신 마지막 행의 정렬 키를 커서로 삼아 대용량 목록을 일정 속도로 조회
- **why**: AI가 느린 OFFSET 쿼리 대신 복합 인덱스 기반의 커서 조건절을 작성한다
- **example**: 거래 내역 무한 스크롤 API를 OFFSET 대신 Keyset pagination으로 리팩터링해줘.
- **prompt**: 거래 내역 무한 스크롤 API를 OFFSET 대신 Keyset pagination으로 리팩터링해줘.

### Covering index — 커버링 인덱스

```yaml
id: prog-028
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Covering index"
ko: "커버링 인덱스"
bespoke: false
visual_template: zoom
original: false
labels: ["쿼리 요청", "인덱스 조회", "본문 생략", "즉시 반환"]
tags: ["프로그래밍", "성능·최적화", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-076", "prog-027", "prog-077"]
```

- **summary**: 쿼리에 필요한 모든 컬럼을 인덱스에 담아 테이블 본문 접근을 생략하는 최적화
- **why**: AI가 단순 단일 인덱스 대신 SELECT·WHERE 컬럼 순서를 맞춘 복합 인덱스를 짠다
- **example**: 일별 계좌 잔액 집계 쿼리에 Covering index가 타도록 인덱스를 설계해줘.
- **prompt**: 일별 계좌 잔액 집계 쿼리에 Covering index가 타도록 인덱스를 설계해줘.

### Fail-closed — 페일 클로즈드

```yaml
id: prog-029
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Fail-closed"
ko: "페일 클로즈드"
bespoke: false
visual_template: branch
original: false
labels: ["검증 요청", "장애 발생", "기본 거부", "안전 유지"]
tags: ["프로그래밍", "보안·암호", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-030", "prog-016", "prog-031"]
```

- **summary**: 인증·검증 시스템에 장애나 예외가 나면 기본적으로 접근을 거부하는 보안 정책
- **why**: AI가 예외를 삼키고 통과시키는 버그를 막고 안전한 기본 거부 분기를 작성한다
- **example**: 이상거래 탐지 서버 타임아웃 시 Fail-closed로 거래를 보류하도록 구현해줘.
- **prompt**: 이상거래 탐지 서버 타임아웃 시 Fail-closed로 거래를 보류하도록 구현해줘.

### Constant-time comparison — 상수 시간 비교

```yaml
id: prog-030
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Constant-time comparison"
ko: "상수 시간 비교"
bespoke: false
visual_template: compare
original: false
labels: ["일반 비교", "조기 종료", "상수 비교", "시간 동일"]
tags: ["프로그래밍", "보안·암호", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-031", "prog-029", "prog-032"]
```

- **summary**: 문자열 일치 여부와 무관하게 항상 같은 시간이 걸려 타이밍 공격을 막는 비교
- **why**: AI가 일반 == 연산 대신 암호학적으로 안전한 바이트 상수 시간 비교 함수를 쓴다
- **example**: 웹훅 HMAC 서명 검증에 Constant-time comparison을 적용해 타이밍 공격을 막아줘.
- **prompt**: 웹훅 HMAC 서명 검증에 Constant-time comparison을 적용해 타이밍 공격을 막아줘.

### TOCTOU — 검사-사용 시점 취약점

```yaml
id: prog-031
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "TOCTOU"
ko: "검사-사용 시점 취약점"
bespoke: false
visual_template: timeline
original: false
labels: ["상태 검사", "동시 변경", "검증 무효", "오류 실행"]
tags: ["프로그래밍", "보안·암호", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-032", "prog-030", "prog-045"]
```

- **summary**: 조건을 검사한 시점과 실제 사용하는 시점 사이 상태가 바뀌어 생기는 경쟁 취약점
- **why**: AI가 분리된 조회·갱신 코드를 원자 연산이나 조건부 UPDATE로 재설계한다
- **example**: 쿠폰 잔여 수량 확인 후 차감하는 코드의 TOCTOU 취약점을 원자적으로 고쳐줘.
- **prompt**: 쿠폰 잔여 수량 확인 후 차감하는 코드의 TOCTOU 취약점을 원자적으로 고쳐줘.

### Zero trust — 제로 트러스트

```yaml
id: prog-032
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Zero trust"
ko: "제로 트러스트"
bespoke: false
visual_template: layers
original: false
labels: ["요청 유입", "신원 검증", "권한 확인", "암호화 전송"]
tags: ["프로그래밍", "보안·암호", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-045", "prog-031", "prog-046"]
```

- **summary**: 내부망이라도 기본 신뢰하지 않고 모든 요청마다 신원과 권한을 검증하는 모델
- **why**: AI가 IP 화이트리스트 의존을 버리고 서비스 간 인증·최소 권한 검증을 설계한다
- **example**: 사내 마이크로서비스 통신을 Zero trust 원칙으로 전환할 체크리스트를 짜줘.
- **prompt**: 사내 마이크로서비스 통신을 Zero trust 원칙으로 전환할 체크리스트를 짜줘.

### Dead letter queue — 데드 레터 큐

```yaml
id: prog-033
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Dead letter queue"
ko: "데드 레터 큐"
bespoke: false
visual_template: branch
original: false
labels: ["소비 실패", "재시도 초과", "DLQ 격리", "분석 재처리"]
tags: ["프로그래밍", "운영·SRE", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-034", "prog-023", "prog-049"]
```

- **summary**: 재시도 한도를 넘겨 처리 실패한 메시지를 격리 보관해 분석·재처리하는 큐
- **why**: AI가 독성 메시지의 무한 루프를 막고 격리, 알림, 재구동 전략까지 함께 짠다
- **example**: 정산 이벤트 소비자에 재시도 초과 시 Dead letter queue로 격리하는 로직을 넣어줘.
- **prompt**: 정산 이벤트 소비자에 재시도 초과 시 Dead letter queue로 격리하는 로직을 넣어줘.

### Load shedding — 부하 차단

```yaml
id: prog-034
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Load shedding"
ko: "부하 차단"
bespoke: false
visual_template: flow
original: false
labels: ["트래픽 급증", "우선순위", "하위 거절", "핵심 보호"]
tags: ["프로그래밍", "운영·SRE", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-049", "prog-033", "prog-050"]
```

- **summary**: 과부하 시 시스템 붕괴를 막기 위해 우선순위 낮은 요청을 조기에 거절하는 기법
- **why**: AI가 단순 속도 제한을 넘어 우선순위 분류와 조기 503 응답 정책을 설계한다
- **example**: 급등장 트래픽 폭주 시 주문 우선순위를 지키는 Load shedding 정책을 설계해줘.
- **prompt**: 급등장 트래픽 폭주 시 주문 우선순위를 지키는 Load shedding 정책을 설계해줘.

### Contract testing — 계약 테스트

```yaml
id: prog-035
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Contract testing"
ko: "계약 테스트"
bespoke: false
visual_template: compare
original: false
labels: ["소비자 기대", "계약 명세", "제공자 검증", "호환 보장"]
tags: ["프로그래밍", "테스트·품질", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-036", "prog-012", "prog-065"]
```

- **summary**: 서비스 간 요청·응답 스키마 계약을 자동 검증해 통합 전 호환성 깨짐을 잡는 기법
- **why**: AI가 무거운 E2E 대신 소비자 주도 계약 명세와 제공자 검증 코드를 작성한다
- **example**: 결제 API와 프론트엔드 간 호환성을 지키는 Contract testing 예제를 작성해줘.
- **prompt**: 결제 API와 프론트엔드 간 호환성을 지키는 Contract testing 예제를 작성해줘.

### Hermetic test — 밀폐 테스트

```yaml
id: prog-036
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Hermetic test"
ko: "밀폐 테스트"
bespoke: false
visual_template: focus
original: false
labels: ["외부 차단", "시계 고정", "독립 DB", "결정적 결과"]
tags: ["프로그래밍", "테스트·품질", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-065", "prog-035", "prog-066"]
```

- **summary**: 외부 네트워크·시계·공유 상태에 의존하지 않아 언제 어디서나 결과가 같은 테스트
- **why**: AI가 실제 서버나 현재 시각 호출을 제거하고 결정론적 픽스처로 격리한다
- **example**: 이자 계산 통합 테스트를 외부 의존 없는 Hermetic test로 리팩터링해줘.
- **prompt**: 이자 계산 통합 테스트를 외부 의존 없는 Hermetic test로 리팩터링해줘.

### Strangler fig pattern — 교살자 무화과 패턴

```yaml
id: prog-037
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Strangler fig pattern"
ko: "교살자 무화과 패턴"
bespoke: false
visual_template: beforeafter
original: false
labels: ["라우터 도입", "기능 이전", "트래픽 전환", "레거시 종료"]
tags: ["프로그래밍", "아키텍처·설계", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-038", "prog-025", "prog-039"]
```

- **summary**: 레거시 앞단에 라우터를 두고 기능을 점진적으로 신규 시스템으로 이전하는 패턴
- **why**: AI가 위험한 전면 재작성 대신 단계별 트래픽 전환과 롤백 계획을 수립한다
- **example**: 구형 여신 코어를 무중단 전환하기 위한 Strangler fig pattern 이행 계획을 짜줘.
- **prompt**: 구형 여신 코어를 무중단 전환하기 위한 Strangler fig pattern 이행 계획을 짜줘.

### Anti-corruption layer — 부패 방지 계층

```yaml
id: prog-038
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Anti-corruption layer"
ko: "부패 방지 계층"
bespoke: false
visual_template: layers
original: false
labels: ["레거시 전문", "번역 어댑터", "모델 격리", "신규 도메인"]
tags: ["프로그래밍", "아키텍처·설계", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-039", "prog-037", "prog-058"]
```

- **summary**: 외부·레거시 모델의 불일치가 내부 도메인에 스며들지 않게 번역·격리하는 계층
- **why**: AI가 외부 전문 필드를 그대로 쓰지 않고 어댑터·변환기로 도메인을 보호한다
- **example**: 구형 계정계 전문을 새 도메인으로 옮길 Anti-corruption layer를 설계해줘.
- **prompt**: 구형 계정계 전문을 새 도메인으로 옮길 Anti-corruption layer를 설계해줘.

### Bounded context — 바운디드 컨텍스트

```yaml
id: prog-039
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Bounded context"
ko: "바운디드 컨텍스트"
bespoke: false
visual_template: grid
original: false
labels: ["고객 맥락", "결제 맥락", "심사 맥락", "경계 계약"]
tags: ["프로그래밍", "아키텍처·설계", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-058", "prog-038", "prog-087"]
```

- **summary**: 특정 도메인 용어와 모델이 일관된 의미를 갖는 명시적 경계 영역
- **why**: AI가 거대한 공용 User/Account 모델 대신 맥락별 모델과 통합 경계를 나눈다
- **example**: 고객·결제·심사 영역의 Bounded context 경계와 컨텍스트 맵을 정의해줘.
- **prompt**: 고객·결제·심사 영역의 Bounded context 경계와 컨텍스트 맵을 정의해줘.

### Stale-while-revalidate — 선응답 후갱신 캐싱

```yaml
id: prog-040
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Stale-while-revalidate"
ko: "선응답 후갱신 캐싱"
bespoke: false
visual_template: timeline
original: false
labels: ["캐시 즉시", "백그라운드", "최신 수신", "화면 갱신"]
tags: ["프로그래밍", "프론트엔드", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-059", "prog-005", "prog-060"]
```

- **summary**: 만료된 캐시를 먼저 즉시 보여주면서 백그라운드에서 최신 데이터로 갱신하는 전략
- **why**: AI가 빈 로딩 화면 대신 빠른 체감 응답과 백그라운드 재검증 흐름을 구성한다
- **example**: 보유 자산 요약 화면에 Stale-while-revalidate 캐싱 전략을 적용해줘.
- **prompt**: 보유 자산 요약 화면에 Stale-while-revalidate 캐싱 전략을 적용해줘.

### Write skew — 쓰기 스큐

```yaml
id: prog-041
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Write skew"
ko: "쓰기 스큐"
bespoke: false
visual_template: compare
original: false
labels: ["동시 읽기", "서로 다른 행", "커밋 성공", "불변식 붕괴"]
tags: ["프로그래밍", "동시성·병렬성", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-057", "prog-026", "prog-081"]
```

- **summary**: 두 트랜잭션이 같은 전제를 읽고 서로 다른 행을 수정해 전역 불변식이 깨지는 이상
- **why**: AI가 스냅샷 격리의 맹점을 짚고 SELECT FOR UPDATE나 직렬화 해법을 제시한다
- **example**: 복수 계좌 합산 한도 체크에서 Write skew가 발생하는 시나리오와 해법을 알려줘.
- **prompt**: 복수 계좌 합산 한도 체크에서 Write skew가 발생하는 시나리오와 해법을 알려줘.

### Fencing token — 펜싱 토큰

```yaml
id: prog-042
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Fencing token"
ko: "펜싱 토큰"
bespoke: false
visual_template: timeline
original: false
labels: ["토큰 33", "토큰 34", "지연 쓰기", "구토큰 거부"]
tags: ["프로그래밍", "분산 시스템", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-043", "prog-024", "prog-044"]
```

- **summary**: 분산 락 발급 시 단조 증가 번호를 부여해 만료된 좀비 노드의 지연 쓰기를 거부
- **why**: AI가 Redis 락 만료만으로 부족한 이유를 짚고 저장소 측 토큰 검증을 설계한다
- **example**: 분산 락 만료 후 지연된 쓰기를 막기 위해 Fencing token 검증을 설계해줘.
- **prompt**: 분산 락 만료 후 지연된 쓰기를 막기 위해 Fencing token 검증을 설계해줘.

### Split-brain — 스플릿 브레인

```yaml
id: prog-043
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Split-brain"
ko: "스플릿 브레인"
bespoke: false
visual_template: branch
original: false
labels: ["망 단절", "이중 리더", "정족수 판정", "단일화"]
tags: ["프로그래밍", "분산 시스템", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-044", "prog-042", "prog-061"]
```

- **summary**: 네트워크 단절로 클러스터가 갈라져 양쪽 노드가 동시에 리더로 동작하는 장애
- **why**: AI가 과반 정족수(quorum)와 펜싱 메커니즘으로 이중 리더를 방지한다
- **example**: 이중화 DB 장애 조치 시 Split-brain을 방지하기 위한 정족수 구성을 제안해줘.
- **prompt**: 이중화 DB 장애 조치 시 Split-brain을 방지하기 위한 정족수 구성을 제안해줘.

### Two-phase commit — 2단계 커밋

```yaml
id: prog-044
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Two-phase commit"
ko: "2단계 커밋"
bespoke: false
visual_template: flow
original: false
labels: ["준비 요청", "참여자 투표", "커밋 지시", "전체 확정"]
tags: ["프로그래밍", "분산 시스템", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-061", "prog-043", "prog-062"]
```

- **summary**: 준비와 커밋 두 단계로 여러 노드의 트랜잭션을 원자적으로 확정하는 합의 프로토콜
- **why**: AI가 코디네이터 장애 블로킹 한계까지 감안해 적용 가능 여부를 정확히 판단한다
- **example**: 계정계와 카드 원장 연동에 Two-phase commit 적용 시 장단점과 대안을 비교해줘.
- **prompt**: 계정계와 카드 원장 연동에 Two-phase commit 적용 시 장단점과 대안을 비교해줘.

### Envelope encryption — 봉투 암호화

```yaml
id: prog-045
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Envelope encryption"
ko: "봉투 암호화"
bespoke: false
visual_template: layers
original: false
labels: ["평문 데이터", "DEK 암호화", "KEK 래핑", "암호문 저장"]
tags: ["프로그래밍", "보안·암호", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-046", "prog-032", "prog-047"]
```

- **summary**: 데이터는 데이터 키(DEK)로, 그 키는 마스터 키(KEK)로 이중 암호화해 관리하는 기법
- **why**: AI가 KMS 병목 없이 대용량 암호화와 키 순환이 가능한 표준 구조를 제시한다
- **example**: 고객 민감정보 저장에 KMS 기반 Envelope encryption 암복호화 흐름을 설계해줘.
- **prompt**: 고객 민감정보 저장에 KMS 기반 Envelope encryption 암복호화 흐름을 설계해줘.

### Mutual TLS — 상호 TLS 인증

```yaml
id: prog-046
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Mutual TLS"
ko: "상호 TLS 인증"
bespoke: false
visual_template: compare
original: false
labels: ["서버 인증서", "클라 인증서", "상호 검증", "암호화 채널"]
tags: ["프로그래밍", "보안·암호", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-047", "prog-045", "prog-048"]
```

- **summary**: 서버뿐 아니라 클라이언트도 인증서를 제시해 양방향 신원을 검증하는 TLS 통신
- **why**: AI가 API 키 방식 대신 인증서 발급·검증·폐기(CRL/OCSP) 구성까지 안내한다
- **example**: 오픈뱅킹 기관 간 연동 구간에 Mutual TLS 적용 절차와 인증서 갱신 전략을 짜줘.
- **prompt**: 오픈뱅킹 기관 간 연동 구간에 Mutual TLS 적용 절차와 인증서 갱신 전략을 짜줘.

### Threat modeling — 위협 모델링

```yaml
id: prog-047
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Threat modeling"
ko: "위협 모델링"
bespoke: false
visual_template: zoom
original: false
labels: ["자산 식별", "신뢰 경계", "위협 도출", "통제 매핑"]
tags: ["프로그래밍", "보안·암호", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-048", "prog-046", "prog-013"]
```

- **summary**: 시스템 아키텍처의 자산·신뢰 경계를 분석해 잠재 공격 경로와 대응책을 도출하는 절차
- **why**: AI가 막연한 보안 조언 대신 STRIDE 기반 구체적 위협 목록과 완화책을 뽑는다
- **example**: 간편송금 신규 API 설계안을 STRIDE 기반 Threat modeling으로 검토해줘.
- **prompt**: 간편송금 신규 API 설계안을 STRIDE 기반 Threat modeling으로 검토해줘.

### Key derivation function — 키 유도 함수

```yaml
id: prog-048
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "보안·암호"
term: "Key derivation function"
ko: "키 유도 함수"
bespoke: false
visual_template: flow
original: false
labels: ["비밀번호", "솔트 결합", "고비용 연산", "안전 키"]
tags: ["프로그래밍", "보안·암호", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-013", "prog-047", "prog-016"]
```

- **summary**: 솔트와 의도적 연산 비용을 더해 비밀번호로부터 안전한 암호 키나 해시를 유도
- **why**: AI가 취약한 SHA-256 대신 Argon2id·scrypt 등 메모리 경화 파라미터를 제안한다
- **example**: 인증 비밀번호 저장을 Argon2id 기반 Key derivation function으로 구현해줘.
- **prompt**: 인증 비밀번호 저장을 Argon2id 기반 Key derivation function으로 구현해줘.

### Canary release — 카나리 배포

```yaml
id: prog-049
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Canary release"
ko: "카나리 배포"
bespoke: true
visual_template: wave
original: false
labels: ["5% 노출", "지표 감시", "비율 확대", "전체 전환"]
tags: ["프로그래밍", "운영·SRE", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-050", "prog-034", "prog-051"]
```

- **summary**: 소수 트래픽에 새 버전을 먼저 노출해 지표를 확인하며 점진 확대하는 배포 전략
- **why**: AI가 트래픽 비율 단계, 자동 롤백 지표 기준, 세션 일관성까지 설계한다
- **example**: 결제 게이트웨이 배포에 5% 시작 자동 롤백 Canary release 파이프라인을 짜줘.
- **prompt**: 결제 게이트웨이 배포에 5% 시작 자동 롤백 Canary release 파이프라인을 짜줘.

### Error budget — 에러 버짓

```yaml
id: prog-050
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Error budget"
ko: "에러 버짓"
bespoke: false
visual_template: timeline
original: false
labels: ["SLO 목표", "오류 소진", "번레이트", "배포 제어"]
tags: ["프로그래밍", "운영·SRE", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-051", "prog-049", "prog-052"]
```

- **summary**: 목표 SLO에서 허용되는 최대 장애·오류 여유분으로 배포 속도와 안정성을 조율
- **why**: AI가 모호한 안정성 대신 SLO, 번레이트 알림, 배포 동결 기준을 수치화한다
- **example**: 가용성 99.95% 결제 API의 Error budget과 번레이트 경보 정책을 계산해줘.
- **prompt**: 가용성 99.95% 결제 API의 Error budget과 번레이트 경보 정책을 계산해줘.

### Distributed tracing — 분산 추적

```yaml
id: prog-051
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Distributed tracing"
ko: "분산 추적"
bespoke: false
visual_template: timeline
original: false
labels: ["Trace ID", "서비스 A", "서비스 B", "병목 스팬"]
tags: ["프로그래밍", "운영·SRE", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-052", "prog-050", "prog-053"]
```

- **summary**: 요청마다 고유 추적 ID를 전파해 여러 서비스에 걸친 호출 경로와 지연을 시각화
- **why**: AI가 단순 로그 출력 대신 traceparent 전파, 스팬 설계, 샘플링 전략을 짠다
- **example**: 게이트웨이부터 원장까지 OpenTelemetry Distributed tracing 전파 구조를 짜줘.
- **prompt**: 게이트웨이부터 원장까지 OpenTelemetry Distributed tracing 전파 구조를 짜줘.

### Thundering herd — 썬더링 허드

```yaml
id: prog-052
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Thundering herd"
ko: "썬더링 허드"
bespoke: true
visual_template: wave
original: false
labels: ["캐시 만료", "요청 폭주", "요청 병합", "부하 완화"]
tags: ["프로그래밍", "운영·SRE", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-053", "prog-051", "prog-002"]
```

- **summary**: 캐시 만료나 복구 순간 대량 요청이 동시에 백엔드로 몰려 과부하를 일으키는 현상
- **why**: AI가 싱글플라이트 요청 병합, 만료 지터, 사전 워밍업 같은 정확한 해법을 낸다
- **example**: 환율 캐시 만료 시 Thundering herd를 막도록 싱글플라이트 패턴을 적용해줘.
- **prompt**: 환율 캐시 만료 시 Thundering herd를 막도록 싱글플라이트 패턴을 적용해줘.

### Chaos engineering — 카오스 엔지니어링

```yaml
id: prog-053
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "운영·SRE"
term: "Chaos engineering"
ko: "카오스 엔지니어링"
bespoke: false
visual_template: loop
original: false
labels: ["정상 가설", "장애 주입", "영향 관찰", "복원 개선"]
tags: ["프로그래밍", "운영·SRE", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-002", "prog-052", "prog-003"]
```

- **summary**: 의도적으로 장애를 주입해 프로덕션 유사 환경에서 시스템의 복원력을 검증하는 기법
- **why**: AI가 정상 상태 가설, 폭발 반경 제한, 중단 조건을 갖춘 장애 실험을 설계한다
- **example**: 주 DB 장애 조치를 검증할 Chaos engineering 실험 시나리오와 안전장치를 짜줘.
- **prompt**: 주 DB 장애 조치를 검증할 Chaos engineering 실험 시나리오와 안전장치를 짜줘.

### Vacuously true ★ — 공허하게 참(공허참)

```yaml
id: prog-054
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Vacuously true"
ko: "공허하게 참(공허참)"
bespoke: true
visual_template: focus
original: true
labels: ["빈 입력", "전제 부재", "조건 참", "검증 누락"]
tags: ["프로그래밍", "타입·정형 검증", "초점", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["prog-055", "prog-021", "prog-056"]
```

- **summary**: 검사할 대상이 하나도 없어서, 조건과 상관없이 참이 되어 버리는 명제
- **why**: 빈 목록에서 통과하는 every()나 기능을 지워도 통과하는 테스트처럼 숨은 검증 누락을 찾게 한다
- **example**: 이 테스트들이 Vacuously true로 통과하는지, 기능을 지워도 통과하는지 점검해줘
- **prompt**: 이 테스트들이 Vacuously true로 통과하는지, 기능을 지워도 통과하는지 점검해줘

### Branded type — 브랜디드 타입

```yaml
id: prog-055
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Branded type"
ko: "브랜디드 타입"
bespoke: false
visual_template: compare
original: false
labels: ["일반 number", "KRW 타입", "USD 타입", "혼용 차단"]
tags: ["프로그래밍", "타입·정형 검증", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-056", "prog-054", "prog-072"]
```

- **summary**: 같은 원시 타입에 고유 태그를 붙여 계좌번호와 고객ID 혼동을 컴파일에 막는 기법
- **why**: AI가 string·number 남용 대신 런타임 비용 없는 명목적 타입 안전성을 구현한다
- **example**: 원화와 달러 금액 혼용을 막도록 TypeScript Branded type을 설계해줘.
- **prompt**: 원화와 달러 금액 혼용을 막도록 TypeScript Branded type을 설계해줘.

### Typestate pattern — 타입상태 패턴

```yaml
id: prog-056
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Typestate pattern"
ko: "타입상태 패턴"
bespoke: false
visual_template: flow
original: false
labels: ["초안 타입", "검증 타입", "서명 타입", "전송 허용"]
tags: ["프로그래밍", "타입·정형 검증", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-072", "prog-055", "prog-073"]
```

- **summary**: 객체의 상태 전이를 타입 시스템에 인코딩해 잘못된 순서의 호출을 컴파일에 차단
- **why**: AI가 런타임 if 상태 체크 대신 상태별 전용 타입과 전이 메서드를 설계한다
- **example**: 미인증·인증·서명 단계의 송금 요청에 Typestate pattern을 적용해줘.
- **prompt**: 미인증·인증·서명 단계의 송금 요청에 Typestate pattern을 적용해줘.

### Structured concurrency — 구조적 동시성

```yaml
id: prog-057
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Structured concurrency"
ko: "구조적 동시성"
bespoke: false
visual_template: branch
original: false
labels: ["부모 스코프", "자식 병렬", "오류 전파", "일괄 종료"]
tags: ["프로그래밍", "동시성·병렬성", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-081", "prog-041", "prog-082"]
```

- **summary**: 비동기 작업의 생명주기를 부모 스코프에 묶어 고아 작업과 취소 누락을 막는 패러다임
- **why**: AI가 방치된 스레드 대신 스코프 단위 에러 전파와 일괄 취소 코드를 작성한다
- **example**: 복수 신용조회 병렬 호출을 Structured concurrency로 묶어 실패 시 일괄 취소해줘.
- **prompt**: 복수 신용조회 병렬 호출을 Structured concurrency로 묶어 실패 시 일괄 취소해줘.

### Value object — 값 객체

```yaml
id: prog-058
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Value object"
ko: "값 객체"
bespoke: false
visual_template: focus
original: false
labels: ["생성 검증", "불변 유지", "값 동등성", "도메인 연산"]
tags: ["프로그래밍", "아키텍처·설계", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-087", "prog-039", "prog-088"]
```

- **summary**: 식별자 없이 속성 값 자체로 동등성을 판단하며 불변으로 유지하는 도메인 객체
- **why**: AI가 원시값 강박을 없애고 유효성 검증과 연산 규칙을 불변 객체에 응집시킨다
- **example**: 통화와 소수점 반올림 규칙을 캡슐화한 Money Value object를 구현해줘.
- **prompt**: 통화와 소수점 반올림 규칙을 캡슐화한 Money Value object를 구현해줘.

### List virtualization — 리스트 가상화

```yaml
id: prog-059
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "List virtualization"
ko: "리스트 가상화"
bespoke: true
visual_template: zoom
original: false
labels: ["전체 데이터", "뷰포트 계산", "일부 DOM", "부드러운 스크롤"]
tags: ["프로그래밍", "프론트엔드", "확대", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-060", "prog-040", "prog-079"]
```

- **summary**: 수만 건 목록 중 현재 뷰포트에 보이는 항목만 DOM에 렌더링해 성능을 유지하는 기법
- **why**: AI가 전체 맵 렌더링 대신 가시 영역 계산, 오버스캔, 행 높이 처리를 구현한다
- **example**: 10만 건 거래 내역 테이블에 List virtualization을 적용해 스크롤 끊김을 없애줘.
- **prompt**: 10만 건 거래 내역 테이블에 List virtualization을 적용해 스크롤 끊김을 없애줘.

### Error boundary — 에러 경계

```yaml
id: prog-060
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Error boundary"
ko: "에러 경계"
bespoke: false
visual_template: layers
original: false
labels: ["하위 오류", "경계 포착", "대체 UI", "주변 유지"]
tags: ["프로그래밍", "프론트엔드", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-079", "prog-059", "prog-080"]
```

- **summary**: 하위 컴포넌트 렌더링 오류를 포착해 전체 화면 붕괴 대신 대체 UI를 보여주는 격리층
- **why**: AI가 try-catch 한계를 넘어 위젯별 장애 격리와 재시도 복구 UI를 설계한다
- **example**: 차트 위젯 오류가 주문창을 죽이지 않도록 Error boundary로 격리해줘.
- **prompt**: 차트 위젯 오류가 주문창을 죽이지 않도록 Error boundary로 격리해줘.

### Read-your-writes — 자기 쓰기 읽기 보장

```yaml
id: prog-061
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Read-your-writes"
ko: "자기 쓰기 읽기 보장"
bespoke: false
visual_template: flow
original: false
labels: ["쓰기 완료", "세션 표식", "프라이머리", "최신 조회"]
tags: ["프로그래밍", "분산 시스템", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-062", "prog-044", "prog-063"]
```

- **summary**: 사용자가 방금 저장한 변경 사항을 이후 자신의 조회에서 반드시 볼 수 있는 일관성
- **why**: AI가 복제 지연 문제를 인지하고 세션 기반 프라이머리 라우팅이나 토큰 대기를 짠다
- **example**: 이체 직후 잔액 화면에 복제 지연이 보이지 않게 Read-your-writes를 보장해줘.
- **prompt**: 이체 직후 잔액 화면에 복제 지연이 보이지 않게 Read-your-writes를 보장해줘.

### Consistent hashing — 일관된 해싱

```yaml
id: prog-062
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Consistent hashing"
ko: "일관된 해싱"
bespoke: false
visual_template: loop
original: false
labels: ["해시 링", "가상 노드", "노드 추가", "최소 이동"]
tags: ["프로그래밍", "분산 시스템", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-063", "prog-061", "prog-064"]
```

- **summary**: 노드 추가·제거 시 전체가 아닌 인접 키 일부만 재배치되도록 해시 링에 분산하는 기법
- **why**: AI가 단순 모듈러 해싱 대신 가상 노드를 포함한 해시 링과 리밸런싱을 구현한다
- **example**: 분산 캐시 노드 증설 시 미스를 줄이도록 Consistent hashing 링을 구현해줘.
- **prompt**: 분산 캐시 노드 증설 시 미스를 줄이도록 Consistent hashing 링을 구현해줘.

### CRDT — 충돌 없는 복제 데이터 타입

```yaml
id: prog-063
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "CRDT"
ko: "충돌 없는 복제 데이터 타입"
bespoke: false
visual_template: branch
original: false
labels: ["노드 A 갱신", "노드 B 갱신", "상태 병합", "동일 수렴"]
tags: ["프로그래밍", "분산 시스템", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-064", "prog-062", "prog-001"]
```

- **summary**: 중앙 조율 없이 여러 노드에서 독립 갱신해도 수학적으로 동일 상태에 수렴하는 구조
- **why**: AI가 락이나 수동 병합 대신 교환·결합·멱등 병합 연산을 갖춘 자료구조를 짠다
- **example**: 다중 리전 카운터 집계를 중앙 락 없이 처리할 PN-Counter CRDT를 구현해줘.
- **prompt**: 다중 리전 카운터 집계를 중앙 락 없이 처리할 PN-Counter CRDT를 구현해줘.

### Vector clock — 벡터 시계

```yaml
id: prog-064
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "분산 시스템"
term: "Vector clock"
ko: "벡터 시계"
bespoke: false
visual_template: compare
original: false
labels: ["시계 A", "시계 B", "인과 판별", "충돌 감지"]
tags: ["프로그래밍", "분산 시스템", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-001", "prog-063", "prog-004"]
```

- **summary**: 노드별 논리 카운터 배열로 분산 이벤트의 인과 순서와 동시 충돌을 판별하는 구조
- **why**: AI가 부정확한 물리 시계 비교 대신 인과 선행과 동시 갱신 감지 로직을 짠다
- **example**: 다중 마스터 설정 동기화에서 충돌을 감지하는 Vector clock 비교 함수를 짜줘.
- **prompt**: 다중 마스터 설정 동기화에서 충돌을 감지하는 Vector clock 비교 함수를 짜줘.

### Test double — 테스트 대역

```yaml
id: prog-065
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Test double"
ko: "테스트 대역"
bespoke: false
visual_template: grid
original: false
labels: ["Stub 응답", "Fake 구현", "Spy 기록", "Mock 검증"]
tags: ["프로그래밍", "테스트·품질", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-066", "prog-036", "prog-067"]
```

- **summary**: 테스트 대상의 외부 의존성을 대체하는 더미·스텁·스파이·모의·페이크 객체의 총칭
- **why**: AI가 무분별한 Mock 남발 대신 상황에 맞는 Fake나 Stub을 구분해 선택한다
- **example**: 대외계 연동 테스트에서 Mock 대신 인메모리 Fake Test double로 교체해줘.
- **prompt**: 대외계 연동 테스트에서 Mock 대신 인메모리 Fake Test double로 교체해줘.

### Characterization test — 특성화 테스트

```yaml
id: prog-066
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Characterization test"
ko: "특성화 테스트"
bespoke: false
visual_template: beforeafter
original: false
labels: ["현행 분석", "동작 고정", "리팩터링", "회귀 검증"]
tags: ["프로그래밍", "테스트·품질", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-067", "prog-065", "prog-068"]
```

- **summary**: 문서 없는 레거시 코드의 현재 실제 동작을 그대로 고정해 리팩터링 안전망을 확보
- **why**: AI가 이상적 스펙을 추측하지 않고 기존 입출력 동작을 보존하는 회귀 테스트를 짠다
- **example**: 이 레거시 수수료 계산기를 고치기 전에 Characterization test부터 작성해줘.
- **prompt**: 이 레거시 수수료 계산기를 고치기 전에 Characterization test부터 작성해줘.

### Differential testing — 차분 테스트

```yaml
id: prog-067
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Differential testing"
ko: "차분 테스트"
bespoke: false
visual_template: compare
original: false
labels: ["동일 입력", "구형 출력", "신형 출력", "차이 검출"]
tags: ["프로그래밍", "테스트·품질", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-068", "prog-066", "prog-069"]
```

- **summary**: 동일 입력을 기존 구현과 신규 구현에 함께 넣어 출력 차이로 회귀 버그를 찾는 기법
- **why**: AI가 대규모 마이그레이션 검증용 비교 하네스와 허용 오차 리포터를 설계한다
- **example**: 구형·신형 이자 산출 엔진의 차이를 검증하는 Differential testing 스크립트를 짜줘.
- **prompt**: 구형·신형 이자 산출 엔진의 차이를 검증하는 Differential testing 스크립트를 짜줘.

### Boundary value analysis — 경계값 분석

```yaml
id: prog-068
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Boundary value analysis"
ko: "경계값 분석"
bespoke: false
visual_template: focus
original: false
labels: ["경계 -1", "정확 경계", "경계 +1", "오류 포착"]
tags: ["프로그래밍", "테스트·품질", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-069", "prog-067", "prog-070"]
```

- **summary**: 결함이 집중되는 입력 범위의 최솟값·최댓값과 그 직전·직후 값을 집중 테스트하는 기법
- **why**: AI가 평범한 중간값 대신 오프바이원, 0원, 한도 초과 직전 경계 케이스를 뽑는다
- **example**: 1일 이체 한도 검증 로직에 Boundary value analysis 테스트 케이스를 만들어줘.
- **prompt**: 1일 이체 한도 검증 로직에 Boundary value analysis 테스트 케이스를 만들어줘.

### Mutation testing — 변이 테스트

```yaml
id: prog-069
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Mutation testing"
ko: "변이 테스트"
bespoke: false
visual_template: loop
original: false
labels: ["변이 주입", "테스트 실행", "생존 탐지", "단언 보강"]
tags: ["프로그래밍", "테스트·품질", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-070", "prog-068", "prog-071"]
```

- **summary**: 코드에 일부러 작은 결함(변이체)을 심어 기존 테스트가 이를 잡아내는지 측정하는 기법
- **why**: AI가 형식적 커버리지 대신 약한 단언문을 찾아 테스트의 결함 탐지력을 높인다
- **example**: 이 결제 검증 테스트에서 Mutation testing을 통과할 취약한 단언을 찾아줘.
- **prompt**: 이 결제 검증 테스트에서 Mutation testing을 통과할 취약한 단언을 찾아줘.

### Fuzz testing — 퍼즈 테스트

```yaml
id: prog-070
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Fuzz testing"
ko: "퍼즈 테스트"
bespoke: false
visual_template: wave
original: false
labels: ["시드 입력", "무작위 변형", "파서 실행", "크래시 포착"]
tags: ["프로그래밍", "테스트·품질", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-071", "prog-069", "prog-012"]
```

- **summary**: 비정상·무작위 변형 입력을 대량 주입해 크래시·메모리 오류·예외 누락을 찾는 기법
- **why**: AI가 예상 밖 바이트열·인코딩·길이 초과를 탐색하는 퍼징 하네스를 구성한다
- **example**: 전문 파서에 비정상 패킷을 주입하는 Fuzz testing 하네스를 작성해줘.
- **prompt**: 전문 파서에 비정상 패킷을 주입하는 Fuzz testing 하네스를 작성해줘.

### Equivalence partitioning — 동등 분할

```yaml
id: prog-071
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "테스트·품질"
term: "Equivalence partitioning"
ko: "동등 분할"
bespoke: false
visual_template: grid
original: false
labels: ["유효 구간", "무효 구간", "대표 선정", "중복 제거"]
tags: ["프로그래밍", "테스트·품질", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-012", "prog-070", "prog-035"]
```

- **summary**: 입력 도메인을 같은 동작을 보이는 그룹으로 나누어 대표값만 효율적으로 검증하는 기법
- **why**: AI가 중복 테스트를 줄이고 유효·무효 입력 클래스를 빠짐없이 체계화한다
- **example**: 신용등급별 금리 산정 로직을 Equivalence partitioning으로 케이스 분류해줘.
- **prompt**: 신용등급별 금리 산정 로직을 Equivalence partitioning으로 케이스 분류해줘.

### Design by contract — 계약에 의한 설계

```yaml
id: prog-072
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Design by contract"
ko: "계약에 의한 설계"
bespoke: false
visual_template: flow
original: false
labels: ["사전조건", "본문 실행", "불변식 유지", "사후조건"]
tags: ["프로그래밍", "타입·정형 검증", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-073", "prog-056", "prog-074"]
```

- **summary**: 함수의 사전조건·사후조건·불변식을 명시해 호출자와 구현자의 책임을 분명히 하는 기법
- **why**: AI가 모호한 방어 코드 대신 명확한 입력 제약, 출력 보장, 클래스 불변식을 짠다
- **example**: 계좌 출금 메서드에 Design by contract로 사전·사후조건과 불변식을 명시해줘.
- **prompt**: 계좌 출금 메서드에 Design by contract로 사전·사후조건과 불변식을 명시해줘.

### Referential transparency — 참조 투명성

```yaml
id: prog-073
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Referential transparency"
ko: "참조 투명성"
bespoke: false
visual_template: compare
original: false
labels: ["표현식 호출", "결과 치환", "부수효과 무", "동일 동작"]
tags: ["프로그래밍", "타입·정형 검증", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-074", "prog-072", "prog-075"]
```

- **summary**: 표현식을 그 계산 결과값으로 치환해도 프로그램 전체 동작이 변하지 않는 순수 성질
- **why**: AI가 숨은 전역 상태·시각 의존을 인자로 끌어올려 예측 가능하고 테스트 쉽게 짠다
- **example**: 할인율 계산 함수를 Referential transparency를 만족하는 순수 함수로 고쳐줘.
- **prompt**: 할인율 계산 함수를 Referential transparency를 만족하는 순수 함수로 고쳐줘.

### Total function — 전함수

```yaml
id: prog-074
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Total function"
ko: "전함수"
bespoke: false
visual_template: flow
original: false
labels: ["모든 입력", "예외 제거", "값/오류 분기", "항상 반환"]
tags: ["프로그래밍", "타입·정형 검증", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-075", "prog-073", "prog-092"]
```

- **summary**: 정의된 입력 타입의 모든 값에 대해 예외나 무한 루프 없이 유효한 결과를 반환하는 함수
- **why**: AI가 예외를 던지는 부분 함수 대신 Result/Option 반환으로 실패를 타입화한다
- **example**: 문자열 금액 파서를 예외 대신 Result를 반환하는 Total function으로 바꿔줘.
- **prompt**: 문자열 금액 파서를 예외 대신 Result를 반환하는 Total function으로 바꿔줘.

### Loop invariant — 루프 불변식

```yaml
id: prog-075
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Loop invariant"
ko: "루프 불변식"
bespoke: false
visual_template: loop
original: false
labels: ["초기 참", "반복 유지", "단계 진행", "종료 증명"]
tags: ["프로그래밍", "타입·정형 검증", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-092", "prog-074", "prog-093"]
```

- **summary**: 반복문의 매 실행 전후에 항상 참으로 유지되어 알고리즘의 정당성을 증명하는 조건
- **why**: AI가 경계 인덱스 오류 없이 이진 탐색·정산 누적 루프의 정확성을 검증한다
- **example**: 이 분할 정산 반복문의 Loop invariant를 정의하고 종료 조건을 검증해줘.
- **prompt**: 이 분할 정산 반복문의 Loop invariant를 정의하고 종료 조건을 검증해줘.

### Bloom filter — 블룸 필터

```yaml
id: prog-076
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Bloom filter"
ko: "블룸 필터"
bespoke: false
visual_template: focus
original: false
labels: ["다중 해시", "비트 확인", "부재 확정", "DB 생략"]
tags: ["프로그래밍", "성능·최적화", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-077", "prog-028", "prog-078"]
```

- **summary**: 적은 메모리로 원소 부재를 확실히 판별해 불필요한 DB 조회를 줄이는 확률 자료구조
- **why**: AI가 오탐률(false positive)과 비트 배열 크기·해시 개수 계산까지 정확히 짠다
- **example**: 블랙리스트 계좌 1차 필터링에 오탐률 1% 이하 Bloom filter를 설계해줘.
- **prompt**: 블랙리스트 계좌 1차 필터링에 오탐률 1% 이하 Bloom filter를 설계해줘.

### Zero-copy — 제로 카피

```yaml
id: prog-077
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Zero-copy"
ko: "제로 카피"
bespoke: false
visual_template: beforeafter
original: false
labels: ["다중 복사", "CPU 낭비", "직접 전송", "복사 제거"]
tags: ["프로그래밍", "성능·최적화", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-078", "prog-076", "prog-094"]
```

- **summary**: 커널과 사용자 공간 사이 불필요한 메모리 복사를 없애 I/O 처리량을 높이는 기법
- **why**: AI가 일반 버퍼 읽기 대신 sendfile, mmap, 슬라이스 뷰 등 저오버헤드 API를 쓴다
- **example**: 대용량 정산 파일 전송 서버에 Zero-copy를 적용해 CPU·메모리 복사를 줄여줘.
- **prompt**: 대용량 정산 파일 전송 서버에 Zero-copy를 적용해 CPU·메모리 복사를 줄여줘.

### Flame graph — 플레임 그래프

```yaml
id: prog-078
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Flame graph"
ko: "플레임 그래프"
bespoke: false
visual_template: stack
original: false
labels: ["루트 호출", "중간 스택", "넓은 병목", "집중 개선"]
tags: ["프로그래밍", "성능·최적화", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-094", "prog-077", "prog-095"]
```

- **summary**: 호출 스택별 실행 시간 비중을 너비로 시각화해 성능 병목 함수를 한눈에 찾는 도구
- **why**: AI가 추측성 최적화 대신 프로파일링 수집 절차와 넓은 프레임 해석법을 안내한다
- **example**: 정산 배치 CPU 급증 원인을 분석할 Flame graph 수집 및 판독 절차를 알려줘.
- **prompt**: 정산 배치 CPU 급증 원인을 분석할 Flame graph 수집 및 판독 절차를 알려줘.

### Code splitting — 코드 분할

```yaml
id: prog-079
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Code splitting"
ko: "코드 분할"
bespoke: false
visual_template: branch
original: false
labels: ["단일 번들", "경계 분할", "초기 로드", "지연 로드"]
tags: ["프로그래밍", "프론트엔드", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-080", "prog-060", "prog-097"]
```

- **summary**: 번들을 라우트·기능 단위로 쪼개 필요한 시점에만 지연 로딩해 초기 진입을 빠르게 함
- **why**: AI가 동적 import, 청크 경계, 로딩 폴백까지 묶어 번들 최적화 전략을 짠다
- **example**: 관리자 리포트 차트 모듈에 라우트 기반 Code splitting을 적용해줘.
- **prompt**: 관리자 리포트 차트 모듈에 라우트 기반 Code splitting을 적용해줘.

### Hydration — 하이드레이션

```yaml
id: prog-080
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Hydration"
ko: "하이드레이션"
bespoke: false
visual_template: layers
original: false
labels: ["정적 HTML", "JS 로드", "상태 결합", "상호작용"]
tags: ["프로그래밍", "프론트엔드", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-097", "prog-079", "prog-098"]
```

- **summary**: 서버가 생성한 정적 HTML에 클라이언트 JS 상태와 이벤트 리스너를 결합하는 과정
- **why**: AI가 SSR 불일치 경고 원인을 정확히 짚고 지연·선택적 하이드레이션 해법을 낸다
- **example**: 통화 포맷 시간대 차이로 나는 SSR Hydration 불일치 오류를 해결해줘.
- **prompt**: 통화 포맷 시간대 차이로 나는 SSR Hydration 불일치 오류를 해결해줘.

### Compare-and-swap — CAS 원자 연산

```yaml
id: prog-081
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Compare-and-swap"
ko: "CAS 원자 연산"
bespoke: false
visual_template: loop
original: false
labels: ["기대값 읽기", "원자 비교", "성공 교체", "실패 재시도"]
tags: ["프로그래밍", "동시성·병렬성", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-082", "prog-057", "prog-083"]
```

- **summary**: 메모리 값이 기대값과 같을 때만 새 값으로 원자적 교체하는 CPU 수준 동기화 연산
- **why**: AI가 뮤텍스 경합 대신 원자 변수와 루프 재시도 기반의 경량 동기화를 짠다
- **example**: 실시간 요청 카운터 갱신을 락 대신 Compare-and-swap 원자 연산으로 구현해줘.
- **prompt**: 실시간 요청 카운터 갱신을 락 대신 Compare-and-swap 원자 연산으로 구현해줘.

### Lock-free — 락 프리

```yaml
id: prog-082
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Lock-free"
ko: "락 프리"
bespoke: false
visual_template: flow
original: false
labels: ["락 제거", "원자 갱신", "경합 해소", "진행 보장"]
tags: ["프로그래밍", "동시성·병렬성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-083", "prog-081", "prog-084"]
```

- **summary**: 잠금 없이 다수 스레드가 경쟁해도 최소 하나의 스레드는 유한 단계 안에 진행하는 성질
- **why**: AI가 교착과 컨텍스트 스위칭을 피하는 원자 포인터·링버퍼 구조를 설계한다
- **example**: 저지연 시세 전달용 단일 생산자 큐를 Lock-free 링버퍼로 구현해줘.
- **prompt**: 저지연 시세 전달용 단일 생산자 큐를 Lock-free 링버퍼로 구현해줘.

### Happens-before — 선행 발생 관계

```yaml
id: prog-083
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Happens-before"
ko: "선행 발생 관계"
bespoke: false
visual_template: timeline
original: false
labels: ["스레드 쓰기", "동기화 경계", "가시성 확보", "스레드 읽기"]
tags: ["프로그래밍", "동시성·병렬성", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-084", "prog-082", "prog-085"]
```

- **summary**: 한 스레드의 메모리 쓰기가 다른 스레드의 읽기에 반드시 관측됨을 보장하는 순서 규칙
- **why**: AI가 명령어 재배치와 캐시 가시성 버그를 짚고 volatile·acquire-release를 쓴다
- **example**: 초기화 플래그 공유 코드에서 Happens-before가 보장되는지 메모리 모델로 검증해줘.
- **prompt**: 초기화 플래그 공유 코드에서 Happens-before가 보장되는지 메모리 모델로 검증해줘.

### ABA problem — ABA 문제

```yaml
id: prog-084
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "ABA problem"
ko: "ABA 문제"
bespoke: false
visual_template: timeline
original: false
labels: ["상태 A", "B로 변경", "다시 A", "버전 검증"]
tags: ["프로그래밍", "동시성·병렬성", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-085", "prog-083", "prog-086"]
```

- **summary**: 값이 A에서 B로 바뀌었다가 다시 A로 돌아와 CAS가 변경 없던 것으로 오인하는 결함
- **why**: AI가 단순 포인터 CAS의 함정을 짚고 버전 태그(Stamped Reference)를 적용한다
- **example**: 이 락프리 스택 구현의 ABA problem 가능성을 진단하고 버전 태그로 보완해줘.
- **prompt**: 이 락프리 스택 구현의 ABA problem 가능성을 진단하고 버전 태그로 보완해줘.

### Priority inversion — 우선순위 역전

```yaml
id: prog-085
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Priority inversion"
ko: "우선순위 역전"
bespoke: false
visual_template: compare
original: false
labels: ["저순위 락", "고순위 대기", "중순위 선점", "역전 해소"]
tags: ["프로그래밍", "동시성·병렬성", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-086", "prog-084", "prog-006"]
```

- **summary**: 낮은 우선순위 작업이 쥔 락을 높은 우선순위 작업이 기다리며 실행 순서가 뒤바뀌는 현상
- **why**: AI가 스레드 풀 분리, 락 범위 축소, 우선순위 상속 같은 근본 처방을 제시한다
- **example**: 실시간 체결 스레드가 로깅 락에 막히는 Priority inversion 해결 방안을 제안해줘.
- **prompt**: 실시간 체결 스레드가 로깅 락에 막히는 Priority inversion 해결 방안을 제안해줘.

### Work stealing — 작업 훔치기

```yaml
id: prog-086
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "동시성·병렬성"
term: "Work stealing"
ko: "작업 훔치기"
bespoke: false
visual_template: flow
original: false
labels: ["워커 유휴", "타 큐 탐색", "작업 훔치기", "부하 균형"]
tags: ["프로그래밍", "동시성·병렬성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-006", "prog-085", "prog-007"]
```

- **summary**: 할 일이 끝난 유휴 워커가 바쁜 워커의 작업 큐 끝에서 작업을 가져와 균형을 맞추는 기법
- **why**: AI가 중앙 큐 경합 없이 멀티코어 부하 편중을 줄이는 양방향 덱 스케줄러를 짠다
- **example**: 대량 리스크 시뮬레이션 병렬 처리에 Work stealing 풀을 적용하는 구조를 짜줘.
- **prompt**: 대량 리스크 시뮬레이션 병렬 처리에 Work stealing 풀을 적용하는 구조를 짜줘.

### Leaky abstraction — 누수 추상화

```yaml
id: prog-087
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Leaky abstraction"
ko: "누수 추상화"
bespoke: false
visual_template: layers
original: false
labels: ["상위 호출", "추상화 벽", "하위 누수", "경계 재설계"]
tags: ["프로그래밍", "아키텍처·설계", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-088", "prog-058", "prog-089"]
```

- **summary**: 추상화 계층이 감추려던 하위 구현 세부와 실패 양상이 상위로 새어 나오는 현상
- **why**: AI가 ORM·분산 RPC의 숨은 네트워크·트랜잭션 경계를 드러내 안전하게 설계한다
- **example**: 이 공용 스토리지 래퍼에서 Leaky abstraction이 되는 지점을 찾아 인터페이스를 다듬어줘.
- **prompt**: 이 공용 스토리지 래퍼에서 Leaky abstraction이 되는 지점을 찾아 인터페이스를 다듬어줘.

### Law of Demeter — 데메테르 법칙

```yaml
id: prog-088
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Law of Demeter"
ko: "데메테르 법칙"
bespoke: false
visual_template: beforeafter
original: false
labels: ["연쇄 접근", "높은 결합", "메시지 위임", "결합 축소"]
tags: ["프로그래밍", "아키텍처·설계", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-089", "prog-087", "prog-090"]
```

- **summary**: 객체가 내부 구조를 깊게 파고들지 않고 직접 이웃 객체와만 대화해야 한다는 결합도 원칙
- **why**: AI가 a.getB().getC() 기차 충돌 코드를 위임 메서드로 바꿔 변경 파급을 줄인다
- **example**: 주문 처리 서비스의 중첩 getter 체인을 Law of Demeter에 맞게 리팩터링해줘.
- **prompt**: 주문 처리 서비스의 중첩 getter 체인을 Law of Demeter에 맞게 리팩터링해줘.

### Branch by abstraction — 추상화 분기

```yaml
id: prog-089
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Branch by abstraction"
ko: "추상화 분기"
bespoke: false
visual_template: branch
original: false
labels: ["추상화 도입", "신규 구현", "점진 전환", "구형 제거"]
tags: ["프로그래밍", "아키텍처·설계", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-090", "prog-088", "prog-091"]
```

- **summary**: 장기 Git 브랜치 대신 코드 내 추상화 계층과 플래그로 대규모 구현을 점진 교체하는 기법
- **why**: AI가 머지 지옥을 피하고 구·신 구현 공존, 점진 전환, 정리 단계를 설계한다
- **example**: 암호화 라이브러리를 메인 브랜치에서 교체할 Branch by abstraction 단계를 짜줘.
- **prompt**: 암호화 라이브러리를 메인 브랜치에서 교체할 Branch by abstraction 단계를 짜줘.

### Sidecar pattern — 사이드카 패턴

```yaml
id: prog-090
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Sidecar pattern"
ko: "사이드카 패턴"
bespoke: false
visual_template: grid
original: false
labels: ["메인 앱", "사이드카", "횡단 위임", "독립 갱신"]
tags: ["프로그래밍", "아키텍처·설계", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-091", "prog-089", "prog-017"]
```

- **summary**: 로깅·프록시·mTLS 같은 횡단 관심사를 본 앱 옆 보조 컨테이너로 분리 배치하는 패턴
- **why**: AI가 비즈니스 코드와 인프라 기능을 분리해 언어 무관 재사용 구조를 제안한다
- **example**: mTLS 인증과 메트릭 수집을 앱에서 떼어내는 Sidecar pattern 구성을 설계해줘.
- **prompt**: mTLS 인증과 메트릭 수집을 앱에서 떼어내는 Sidecar pattern 구성을 설계해줘.

### Vertical slice architecture — 수직 슬라이스 아키텍처

```yaml
id: prog-091
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "아키텍처·설계"
term: "Vertical slice architecture"
ko: "수직 슬라이스 아키텍처"
bespoke: false
visual_template: grid
original: false
labels: ["송금 슬라이스", "조회 슬라이스", "취소 슬라이스", "독립 진화"]
tags: ["프로그래밍", "아키텍처·설계", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-017", "prog-090", "prog-018"]
```

- **summary**: 계층별 가로 분할 대신 개별 기능(유스케이스) 단위로 UI부터 DB까지 세로로 응집하는 설계
- **why**: AI가 기능 수정 시 여러 레이어 파일을 횡단하는 결합을 줄이고 응집도를 높인다
- **example**: 송금·조회·취소 기능을 Vertical slice architecture 폴더 구조로 재편해줘.
- **prompt**: 송금·조회·취소 기능을 Vertical slice architecture 폴더 구조로 재편해줘.

### Phantom type — 팬텀 타입

```yaml
id: prog-092
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Phantom type"
ko: "팬텀 타입"
bespoke: false
visual_template: layers
original: false
labels: ["런타임 값", "유령 태그", "컴파일 검증", "비용 제로"]
tags: ["프로그래밍", "타입·정형 검증", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-093", "prog-075", "prog-020"]
```

- **summary**: 런타임 값에는 나타나지 않지만 타입 매개변수로 상태·단위 제약을 강제하는 타입 기법
- **why**: AI가 런타임 오버헤드 없이 검증 완료·미검증 데이터 구분을 컴파일 타임에 보장한다
- **example**: 원시 입력과 검증된 전문을 구분하도록 Phantom type 기반 래퍼를 구현해줘.
- **prompt**: 원시 입력과 검증된 전문을 구분하도록 Phantom type 기반 래퍼를 구현해줘.

### Covariance and contravariance — 공변성과 반공변성

```yaml
id: prog-093
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "타입·정형 검증"
term: "Covariance and contravariance"
ko: "공변성과 반공변성"
bespoke: false
visual_template: compare
original: false
labels: ["생산 공변", "소비 반공변", "치환 안전", "타입 보장"]
tags: ["프로그래밍", "타입·정형 검증", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-020", "prog-092", "prog-021"]
```

- **summary**: 제네릭 타입이 상속 관계를 같은 방향 또는 반대 방향으로 유지하는 타입 변성 규칙
- **why**: AI가 제네릭 콜백·컬렉션의 타입 에러 원인을 정확히 진단하고 안전한 변성을 쓴다
- **example**: 이벤트 핸들러 제네릭 설계에 Covariance and contravariance 규칙을 적용해줘.
- **prompt**: 이벤트 핸들러 제네릭 설계에 Covariance and contravariance 규칙을 적용해줘.

### Cache locality — 캐시 지역성

```yaml
id: prog-094
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Cache locality"
ko: "캐시 지역성"
bespoke: false
visual_template: zoom
original: false
labels: ["분산 메모리", "연속 배치", "캐시 적중", "속도 향상"]
tags: ["프로그래밍", "성능·최적화", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-095", "prog-078", "prog-096"]
```

- **summary**: 인접 메모리와 최근 접근 데이터를 연속 배치해 CPU 캐시 적중률을 극대화하는 원리
- **why**: AI가 포인터 추적이 많은 객체 그래프 대신 배열 구조(SoA) 등 캐시 친화 레이아웃을 짠다
- **example**: 대량 호가 집계 루프의 Cache locality를 높이도록 자료구조 레이아웃을 개선해줘.
- **prompt**: 대량 호가 집계 루프의 Cache locality를 높이도록 자료구조 레이아웃을 개선해줘.

### False sharing — 거짓 공유

```yaml
id: prog-095
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "False sharing"
ko: "거짓 공유"
bespoke: false
visual_template: compare
original: false
labels: ["동일 캐시선", "상호 무효화", "패딩 분리", "성능 회복"]
tags: ["프로그래밍", "성능·최적화", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-096", "prog-094", "prog-014"]
```

- **summary**: 서로 다른 스레드가 독립 변수를 쓰지만 같은 CPU 캐시 라인에 있어 캐시가 무효화되는 현상
- **why**: AI가 멀티스레드 성능 저하의 숨은 원인을 짚고 캐시 라인 패딩·정렬로 해결한다
- **example**: 멀티스레드 카운터 배열에서 False sharing을 제거하도록 캐시 라인 패딩을 넣어줘.
- **prompt**: 멀티스레드 카운터 배열에서 False sharing을 제거하도록 캐시 라인 패딩을 넣어줘.

### Amortized complexity — 분할 상환 복잡도

```yaml
id: prog-096
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "성능·최적화"
term: "Amortized complexity"
ko: "분할 상환 복잡도"
bespoke: false
visual_template: wave
original: false
labels: ["저비용 반복", "간헐 확장", "전체 평균", "O(1) 상환"]
tags: ["프로그래밍", "성능·최적화", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-014", "prog-095", "prog-019"]
```

- **summary**: 간헐적 고비용 연산을 전체 연속 연산 횟수로 평균 내어 실제 효율을 평가하는 분석
- **why**: AI가 최악 1회 비용에 매몰되지 않고 동적 배열 확장·배치 플러시 효율을 정확히 본다
- **example**: 이 링버퍼 리사이징과 배치 플러시의 Amortized complexity를 분석해줘.
- **prompt**: 이 링버퍼 리사이징과 배치 플러시의 Amortized complexity를 분석해줘.

### Tree shaking — 트리 쉐이킹

```yaml
id: prog-097
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Tree shaking"
ko: "트리 쉐이킹"
bespoke: false
visual_template: beforeafter
original: false
labels: ["전체 모듈", "미사용 분석", "데드 제거", "경량 번들"]
tags: ["프로그래밍", "프론트엔드", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-098", "prog-080", "prog-099"]
```

- **summary**: 정적 ESM 의존성 그래프를 분석해 실제 사용되지 않는 코드를 최종 번들에서 제거
- **why**: AI가 배럴 파일이나 부수효과 선언 때문에 번들이 커지는 원인을 정확히 고친다
- **example**: 공용 유틸 패키지가 Tree shaking 되도록 ESM export와 sideEffects를 설정해줘.
- **prompt**: 공용 유틸 패키지가 Tree shaking 되도록 ESM export와 sideEffects를 설정해줘.

### Layout thrashing — 레이아웃 스래싱

```yaml
id: prog-098
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Layout thrashing"
ko: "레이아웃 스래싱"
bespoke: false
visual_template: beforeafter
original: false
labels: ["읽기·쓰기 혼재", "강제 리플로우", "일괄 분리", "프레임 안정"]
tags: ["프로그래밍", "프론트엔드", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-099", "prog-097", "prog-100"]
```

- **summary**: DOM 스타일 읽기와 쓰기를 번갈아 실행해 브라우저가 리플로우를 강제 반복하는 병목
- **why**: AI가 루프 안 DOM 읽기·쓰기를 분리 일괄 처리하거나 requestAnimationFrame으로 묶는다
- **example**: 동적 차트 리사이즈 코드의 Layout thrashing을 읽기·쓰기 일괄화로 해결해줘.
- **prompt**: 동적 차트 리사이즈 코드의 Layout thrashing을 읽기·쓰기 일괄화로 해결해줘.

### Critical rendering path — 핵심 렌더링 경로

```yaml
id: prog-099
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Critical rendering path"
ko: "핵심 렌더링 경로"
bespoke: false
visual_template: flow
original: false
labels: ["DOM 생성", "CSSOM 결합", "레이아웃", "첫 페인트"]
tags: ["프로그래밍", "프론트엔드", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-100", "prog-098", "prog-005"]
```

- **summary**: HTML·CSS·JS가 DOM·CSSOM·렌더 트리를 거쳐 첫 픽셀로 그려지기까지의 필수 단계
- **why**: AI가 렌더링 차단 CSS/JS 제거, 프리로드, 인라인 임계 스타일을 체계적으로 최적화한다
- **example**: 금융 상품 상세 페이지의 Critical rendering path를 단축할 최적화 계획을 짜줘.
- **prompt**: 금융 상품 상세 페이지의 Critical rendering path를 단축할 최적화 계획을 짜줘.

### Unidirectional data flow — 단방향 데이터 흐름

```yaml
id: prog-100
collection: bootstrap
domain: prog
domain_ko: "프로그래밍"
subdomain: "프론트엔드"
term: "Unidirectional data flow"
ko: "단방향 데이터 흐름"
bespoke: false
visual_template: loop
original: false
labels: ["단일 상태", "뷰 전달", "액션 발생", "상태 갱신"]
tags: ["프로그래밍", "프론트엔드", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["prog-005", "prog-099", "prog-040"]
```

- **summary**: 상태는 위에서 아래로, 변경 의도는 이벤트로 아래에서 위로만 흐르게 제한하는 구조
- **why**: AI가 꼬인 양방향 바인딩 대신 상태 소유권과 변경 경로가 투명한 컴포넌트를 짠다
- **example**: 복잡한 대출 신청 폼 상태를 Unidirectional data flow 구조로 리팩터링해줘.
- **prompt**: 복잡한 대출 신청 폼 상태를 Unidirectional data flow 구조로 리팩터링해줘.

## 02. 영상제작 (video) — 100개

> 촬영·카메라, 편집·전환, 컬러·조명, 애니메이션, 연출·구도, 모션그래픽, 사운드, VFX

### Match cut — 매치 컷

```yaml
id: video-001
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Match cut"
ko: "매치 컷"
bespoke: true
visual_template: timeline
original: false
labels: ["장면A 형태", "시각 일치", "장면B 전환"]
tags: ["영상제작", "편집·전환", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-008", "video-080", "video-015"]
```

- **summary**: 유사한 형태나 동작을 맞물려 두 장면을 매끄럽게 잇는 편집 기법
- **why**: 단순 전환 대신 시각적 은유와 리듬감을 살린 컷 연결을 유도한다
- **example**: 시계 초침이 자동차 계기판으로 이어지는 Match cut 콘티를 짜줘
- **prompt**: 시계 초침이 자동차 계기판으로 이어지는 Match cut 콘티를 짜줘

### Dolly zoom — 돌리 줌

```yaml
id: video-002
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Dolly zoom"
ko: "돌리 줌"
bespoke: true
visual_template: zoom
original: false
labels: ["카메라 후진", "동시 줌인", "배경 왜곡"]
tags: ["영상제작", "촬영·카메라", "확대", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-005", "video-097", "video-011"]
```

- **summary**: 카메라 이동과 반대 방향 줌을 동시에 써 배경 원근만 왜곡하는 기법
- **why**: 충격이나 현기증 같은 심리적 불안감을 카메라 언어로 정확히 구현한다
- **example**: 위기 직전 주인공 표정에 Dolly zoom을 넣어 긴장감을 극대화해줘
- **prompt**: 위기 직전 주인공 표정에 Dolly zoom을 넣어 긴장감을 극대화해줘

### Hitstop ★ — 히트스톱

```yaml
id: video-003
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Hitstop"
ko: "히트스톱"
bespoke: true
visual_template: timeline
original: true
labels: ["타격 직전", "순간 정지", "충격 해방"]
tags: ["영상제작", "이펙트연출", "시간선", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["video-004", "video-089", "video-025"]
```

- **summary**: 타격 순간 2~6프레임을 정지해 물리적 충격량과 손맛을 극대화하는 연출
- **why**: 밋밋한 충돌 모션에 묵직한 타격감과 리듬 완급을 즉각 부여한다
- **example**: 검이 방패에 부딪히는 순간 4프레임 Hitstop을 넣어 타격감을 살려줘
- **prompt**: 검이 방패에 부딪히는 순간 4프레임 Hitstop을 넣어 타격감을 살려줘

### Impact frame ★ — 임팩트 프레임

```yaml
id: video-004
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Impact frame"
ko: "임팩트 프레임"
bespoke: true
visual_template: timeline
original: true
labels: ["타격 진입", "흑백 섬광", "잔여 여파"]
tags: ["영상제작", "이펙트연출", "시간선", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["video-025", "video-003", "video-030"]
```

- **summary**: 타격 정점에 고대비 흑백·반전 프레임을 1~2컷 끼워 폭발력을 강조하는 기법
- **why**: 액션 절정 구간에 강렬한 시각적 쾌감과 시선 집중 효과를 만든다
- **example**: 필살기 명중 직후 흑백 선화 Impact frame을 2프레임 삽입해줘
- **prompt**: 필살기 명중 직후 흑백 선화 Impact frame을 2프레임 삽입해줘

### Rack focus — 랙 포커스

```yaml
id: video-005
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Rack focus"
ko: "랙 포커스"
bespoke: true
visual_template: focus
original: false
labels: ["전경 초점", "초점 이동", "배경 강조"]
tags: ["영상제작", "촬영·카메라", "초점", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-011", "video-002", "video-017"]
```

- **summary**: 한 컷 안에서 전경과 배경 사이로 초점을 이동해 시선을 유도하는 기법
- **why**: 컷을 자르지 않고도 관객이 봐야 할 서사 핵심으로 시선을 옮긴다
- **example**: 커피잔에서 뒤편 인물 얼굴로 천천히 옮기는 Rack focus 샷을 써줘
- **prompt**: 커피잔에서 뒤편 인물 얼굴로 천천히 옮기는 Rack focus 샷을 써줘

### Color grading — 컬러 그레이딩

```yaml
id: video-006
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Color grading"
ko: "컬러 그레이딩"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 로그", "색조 보정", "분위기 완성"]
tags: ["영상제작", "컬러·조명", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-016", "video-100", "video-020"]
```

- **summary**: 명암·채도·색조 커브를 조율해 영상의 정서와 톤을 통일하는 후반 작업
- **why**: 막연한 분위기 요청 대신 일관된 영화적 색채 설계를 끌어낸다
- **example**: 새벽 금융가 느낌으로 차가운 톤의 Color grading 가이드를 만들어줘
- **prompt**: 새벽 금융가 느낌으로 차가운 톤의 Color grading 가이드를 만들어줘

### Squash and stretch — 스쿼시 앤 스트레치

```yaml
id: video-007
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Squash and stretch"
ko: "스쿼시 앤 스트레치"
bespoke: true
visual_template: compare
original: false
labels: ["낙하 신장", "착지 압축", "반동 복원"]
tags: ["영상제작", "애니메이션", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-009", "video-092", "video-013"]
```

- **summary**: 부피를 유지한 채 물체를 눌리고 늘려 무게감과 탄성을 표현하는 원리
- **why**: 딱딱한 기계적 움직임을 생동감 있고 물리적 설득력 있게 바꾼다
- **example**: 공이 바닥에 튕길 때 Squash and stretch를 적용한 키프레임을 짜줘
- **prompt**: 공이 바닥에 튕길 때 Squash and stretch를 적용한 키프레임을 짜줘

### J-cut — J컷

```yaml
id: video-008
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "J-cut"
ko: "J컷"
bespoke: true
visual_template: timeline
original: false
labels: ["장면A 영상", "장면B 선행음", "장면B 영상"]
tags: ["영상제작", "편집·전환", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-015", "video-001", "video-019"]
```

- **summary**: 다음 장면의 소리가 화면보다 먼저 들어와 관객을 자연스럽게 이끄는 편집
- **why**: 장면 전환의 어색한 끊김을 없애고 서사적 호기심과 몰입을 높인다
- **example**: 회의실 대사가 복도 샷 위로 먼저 깔리는 J-cut 편집안을 구성해줘
- **prompt**: 회의실 대사가 복도 샷 위로 먼저 깔리는 J-cut 편집안을 구성해줘

### Anticipation — 예비 동작

```yaml
id: video-009
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Anticipation"
ko: "예비 동작"
bespoke: true
visual_template: timeline
original: false
labels: ["힘 모으기", "본 동작", "추진 발사"]
tags: ["영상제작", "애니메이션", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-013", "video-007", "video-018"]
```

- **summary**: 본 동작 직전 반대 방향으로 힘을 모으는 준비 움직임을 주는 원리
- **why**: 관객이 다음 행동을 예측하게 해 액션의 힘과 가독성을 크게 높인다
- **example**: 도약 전 무릎을 깊게 굽히는 Anticipation을 6프레임 추가해줘
- **prompt**: 도약 전 무릎을 깊게 굽히는 Anticipation을 6프레임 추가해줘

### Establishing shot — 설정 샷

```yaml
id: video-010
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Establishing shot"
ko: "설정 샷"
bespoke: false
visual_template: zoom
original: false
labels: ["전체 공간", "시간 맥락", "장면 진입"]
tags: ["영상제작", "연출·구도", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-012", "video-088", "video-028"]
```

- **summary**: 장면 초반 넓은 화각으로 공간·시간·분위기 맥락을 제시하는 샷
- **why**: 시청자가 상황과 공간 구조를 즉시 파악해 서사 이해도가 높아진다
- **example**: 여의도 야경 전경을 보여주는 Establishing shot으로 오프닝을 열어줘
- **prompt**: 여의도 야경 전경을 보여주는 Establishing shot으로 오프닝을 열어줘

### Shallow depth of field — 얕은 피사계 심도

```yaml
id: video-011
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Shallow depth of field"
ko: "얕은 피사계 심도"
bespoke: false
visual_template: focus
original: false
labels: ["흐린 전경", "선명한 주체", "배경 보케"]
tags: ["영상제작", "촬영·카메라", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-017", "video-005", "video-023"]
```

- **summary**: 초점 범위를 좁혀 피사체만 선명하게 띄우고 배경을 부드럽게 흐리는 기법
- **why**: 복잡한 배경 잡음을 지우고 핵심 인물이나 제품에 시선을 고정한다
- **example**: 인터뷰 인물만 또렷이 살도록 Shallow depth of field를 적용해줘
- **prompt**: 인터뷰 인물만 또렷이 살도록 Shallow depth of field를 적용해줘

### Blocking — 블로킹

```yaml
id: video-012
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Blocking"
ko: "블로킹"
bespoke: false
visual_template: flow
original: false
labels: ["초기 배치", "동선 교차", "대립 구도"]
tags: ["영상제작", "연출·구도", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-028", "video-010", "video-040"]
```

- **summary**: 장면 안에서 인물 위치와 동선, 카메라 배치를 정밀하게 설계하는 작업
- **why**: 인물 간 권력 구도와 감정 변화를 대사 없이 공간 배치로 전달한다
- **example**: 두 인물이 거리를 좁히며 대립하는 3단계 Blocking 동선을 설계해줘
- **prompt**: 두 인물이 거리를 좁히며 대립하는 3단계 Blocking 동선을 설계해줘

### Slow in and slow out — 슬로우 인 앤 아웃

```yaml
id: video-013
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Slow in and slow out"
ko: "슬로우 인 앤 아웃"
bespoke: true
visual_template: timeline
original: false
labels: ["천천히 출발", "중간 가속", "부드러운 정지"]
tags: ["영상제작", "애니메이션", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-018", "video-009", "video-022"]
```

- **summary**: 움직임 시작과 끝에 프레임을 촘촘히 배치해 자연스러운 가감속을 주는 원리
- **why**: 등속 이동의 부자연스러움을 없애고 우아한 관성과 리듬을 구현한다
- **example**: 로고 등장 모션에 Slow in and slow out 곡선을 적용해 부드럽게 해줘
- **prompt**: 로고 등장 모션에 Slow in and slow out 곡선을 적용해 부드럽게 해줘

### Kinetic typography — 키네틱 타이포그래피

```yaml
id: video-014
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Kinetic typography"
ko: "키네틱 타이포그래피"
bespoke: false
visual_template: wave
original: false
labels: ["리듬 동기화", "글자 변형", "메시지 강조"]
tags: ["영상제작", "모션그래픽", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-034", "video-093", "video-044"]
```

- **summary**: 글자의 크기·속도·궤적을 음성 리듬에 맞춰 움직여 의미를 증폭하는 기법
- **why**: 단순 자막을 넘어 핵심 메시지를 강렬한 시각적 임팩트로 각인시킨다
- **example**: 핵심 지표를 비트에 맞춰 띄우는 Kinetic typography 시안을 짜줘
- **prompt**: 핵심 지표를 비트에 맞춰 띄우는 Kinetic typography 시안을 짜줘

### L-cut — L컷

```yaml
id: video-015
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "L-cut"
ko: "L컷"
bespoke: true
visual_template: timeline
original: false
labels: ["장면A 영상", "장면B 전환", "장면A 잔향음"]
tags: ["영상제작", "편집·전환", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-019", "video-008", "video-021"]
```

- **summary**: 이전 장면의 소리가 다음 장면 화면 위로 이어지며 여운을 남기는 편집
- **why**: 대사나 감정의 잔향을 다음 샷 반응과 겹쳐 드라마적 밀도를 높인다
- **example**: 발표자 목소리가 청중 표정 위로 이어지는 L-cut 구성을 써줘
- **prompt**: 발표자 목소리가 청중 표정 위로 이어지는 L-cut 구성을 써줘

### Chiaroscuro — 키아로스쿠로

```yaml
id: video-016
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Chiaroscuro"
ko: "키아로스쿠로"
bespoke: false
visual_template: compare
original: false
labels: ["강한 하이라이트", "급격한 경계", "깊은 그림자"]
tags: ["영상제작", "컬러·조명", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-020", "video-006", "video-026"]
```

- **summary**: 깊은 어둠과 강렬한 빛의 극명한 대비로 입체감과 긴장을 조각하는 조명법
- **why**: 평면적인 조명을 탈피해 누아르적 무게감과 극적인 분위기를 만든다
- **example**: 고뇌하는 인물 얼굴 절반을 가리는 Chiaroscuro 조명을 연출해줘
- **prompt**: 고뇌하는 인물 얼굴 절반을 가리는 Chiaroscuro 조명을 연출해줘

### Tracking shot — 트래킹 샷

```yaml
id: video-017
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Tracking shot"
ko: "트래킹 샷"
bespoke: false
visual_template: flow
original: false
labels: ["피사체 이동", "카메라 병행", "공간 전개"]
tags: ["영상제작", "촬영·카메라", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-023", "video-011", "video-027"]
```

- **summary**: 카메라가 레일·짐벌 등으로 움직이는 피사체를 나란히 따라가는 촬영 기법
- **why**: 피사체의 에너지와 공간 깊이를 생생하게 전달해 몰입도를 높인다
- **example**: 복도를 빠르게 걷는 주인공 옆을 따르는 Tracking shot을 설계해줘
- **prompt**: 복도를 빠르게 걷는 주인공 옆을 따르는 Tracking shot을 설계해줘

### Smear frame — 스미어 프레임

```yaml
id: video-018
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Smear frame"
ko: "스미어 프레임"
bespoke: true
visual_template: stack
original: false
labels: ["시작 포즈", "신장 잔상", "도착 포즈"]
tags: ["영상제작", "애니메이션", "스택", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-022", "video-013", "video-032"]
```

- **summary**: 초고속 동작 중 팔다리나 물체를 한 프레임에 길게 늘여 속도감을 주는 기법
- **why**: 적은 프레임으로도 눈이 쫓아갈 만한 폭발적 스피드와 탄력을 만든다
- **example**: 펀치 휘두르는 중간 컷에 팔이 늘어진 Smear frame을 1장 넣어줘
- **prompt**: 펀치 휘두르는 중간 컷에 팔이 늘어진 Smear frame을 1장 넣어줘

### Speed ramp — 스피드 램프

```yaml
id: video-019
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Speed ramp"
ko: "스피드 램프"
bespoke: true
visual_template: timeline
original: false
labels: ["고속 진입", "속도 감속", "슬로우 정점"]
tags: ["영상제작", "편집·전환", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-021", "video-015", "video-029"]
```

- **summary**: 한 클립 안에서 재생 속도를 빠르게 올렸다가 급격히 늦추는 가변 속도 연출
- **why**: 역동적 이동과 결정적 순간 강조를 끊김 없이 이어 박진감을 만든다
- **example**: 점프 직전 가속했다가 공중에서 느려지는 Speed ramp 구간을 짜줘
- **prompt**: 점프 직전 가속했다가 공중에서 느려지는 Speed ramp 구간을 짜줘

### Rim lighting — 림 라이팅

```yaml
id: video-020
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Rim lighting"
ko: "림 라이팅"
bespoke: false
visual_template: wave
original: false
labels: ["후면 광원", "윤곽선 강조", "배경 분리"]
tags: ["영상제작", "컬러·조명", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-026", "video-016", "video-041"]
```

- **summary**: 피사체 뒤쪽에서 빛을 비춰 윤곽선을 밝게 분리하는 역광 조명 기법
- **why**: 어두운 배경과 피사체가 뭉개지지 않고 입체적 실루엣이 살아난다
- **example**: 검은 배경 속 제품 테두리가 빛나도록 Rim lighting을 배치해줘
- **prompt**: 검은 배경 속 제품 테두리가 빛나도록 Rim lighting을 배치해줘

### Jump cut — 점프 컷

```yaml
id: video-021
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Jump cut"
ko: "점프 컷"
bespoke: false
visual_template: timeline
original: false
labels: ["시점1", "시간 생략", "시점2 급전환"]
tags: ["영상제작", "편집·전환", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-029", "video-019", "video-033"]
```

- **summary**: 같은 구도 안에서 중간 시간을 과감히 잘라내 연속성을 깨는 편집 기법
- **why**: 지루한 공백을 제거해 경쾌한 템포나 인물의 초조한 심리를 드러낸다
- **example**: 밤새 코딩하는 시간 경과를 빠른 Jump cut 5컷으로 압축해줘
- **prompt**: 밤새 코딩하는 시간 경과를 빠른 Jump cut 5컷으로 압축해줘

### Follow-through — 팔로우스루

```yaml
id: video-022
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Follow-through"
ko: "팔로우스루"
bespoke: false
visual_template: timeline
original: false
labels: ["본체 정지", "관성 지속", "자연 안정"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-032", "video-018", "video-038"]
```

- **summary**: 몸체가 멈춘 뒤에도 머리카락·옷자락 등이 관성으로 이어 움직이는 원리
- **why**: 정지 순간의 부자연스러운 뻣뻣함을 없애고 실제 물리감을 살린다
- **example**: 캐릭터 착지 후 망토가 펄럭이는 Follow-through를 8프레임 추가해줘
- **prompt**: 캐릭터 착지 후 망토가 펄럭이는 Follow-through를 8프레임 추가해줘

### Dutch angle — 더치 앵글

```yaml
id: video-023
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Dutch angle"
ko: "더치 앵글"
bespoke: false
visual_template: grid
original: false
labels: ["수평 기준", "15도 기울기", "불안감 증폭"]
tags: ["영상제작", "촬영·카메라", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-027", "video-017", "video-031"]
```

- **summary**: 카메라 수평선을 비스듬히 기울여 불안·긴장·비정상적 심리를 암시하는 구도
- **why**: 단순 정면 구도로 표현하기 힘든 심리적 동요와 위태로움을 즉각 전한다
- **example**: 시스템 장애 경보가 울릴 때 15도 기울인 Dutch angle로 잡아줘
- **prompt**: 시스템 장애 경보가 울릴 때 15도 기울인 Dutch angle로 잡아줘

### Foley — 폴리 사운드

```yaml
id: video-024
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Foley"
ko: "폴리 사운드"
bespoke: false
visual_template: flow
original: false
labels: ["화면 동작", "물리 효과음", "현실감 동기"]
tags: ["영상제작", "영상사운드", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-043", "video-098", "video-060"]
```

- **summary**: 발소리·옷 스침·클릭음 등 일상 물리 소리를 영상에 맞춰 녹음·합성하는 기법
- **why**: 시각 정보에 촉각적 현실감을 더해 영상이 가볍고 공허해지지 않게 한다
- **example**: 카드 결제 단말기 터치와 영수증 출력 Foley 사운드 큐를 짜줘
- **prompt**: 카드 결제 단말기 터치와 영수증 출력 Foley 사운드 큐를 짜줘

### Telegraphing — 텔레그래핑

```yaml
id: video-025
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Telegraphing"
ko: "텔레그래핑"
bespoke: false
visual_template: timeline
original: false
labels: ["전조 신호", "긴장 고조", "본격 발동"]
tags: ["영상제작", "이펙트연출", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-030", "video-004", "video-051"]
```

- **summary**: 강력한 공격이나 사건 직전 시청자가 알아챌 명확한 시각·청각 전조 연출
- **why**: 갑작스러운 전개로 인한 혼란을 막고 다가올 충격의 기대감을 극대화한다
- **example**: 보스 광역기 0.8초 전 붉은 빛이 모이는 Telegraphing을 설계해줘
- **prompt**: 보스 광역기 0.8초 전 붉은 빛이 모이는 Telegraphing을 설계해줘

### Volumetric lighting — 볼류메트릭 라이팅

```yaml
id: video-026
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Volumetric lighting"
ko: "볼류메트릭 라이팅"
bespoke: false
visual_template: layers
original: false
labels: ["광원 진입", "입자 산란", "빛줄기 깊이"]
tags: ["영상제작", "컬러·조명", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-041", "video-020", "video-048"]
```

- **summary**: 안개·먼지 입자를 통과하는 빛줄기를 가시화해 공간감과 대기감을 살리는 조명
- **why**: 공기 밀도와 빛의 방향성을 시각화해 단숨에 시네마틱한 깊이를 만든다
- **example**: 창문 틈새로 빛줄기가 쏟아지는 Volumetric lighting 분위기를 넣어줘
- **prompt**: 창문 틈새로 빛줄기가 쏟아지는 Volumetric lighting 분위기를 넣어줘

### Anamorphic lens — 아나모픽 렌즈

```yaml
id: video-027
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Anamorphic lens"
ko: "아나모픽 렌즈"
bespoke: false
visual_template: zoom
original: false
labels: ["와이드 화각", "타원형 보케", "수평 플레어"]
tags: ["영상제작", "촬영·카메라", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-031", "video-023", "video-037"]
```

- **summary**: 초광폭 화면비와 타원형 보케, 가로 빛 번짐을 만드는 영화용 광학 렌즈
- **why**: 일반 디지털 촬영물과 구별되는 특유의 영화적 질감과 스케일을 얻는다
- **example**: 야간 도심 네온에 가로 플레어가 도는 Anamorphic lens 룩으로 그려줘
- **prompt**: 야간 도심 네온에 가로 플레어가 도는 Anamorphic lens 룩으로 그려줘

### Leading lines — 리딩 라인

```yaml
id: video-028
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Leading lines"
ko: "리딩 라인"
bespoke: false
visual_template: flow
original: false
labels: ["환경 선분", "시선 유도", "핵심 피사체"]
tags: ["영상제작", "연출·구도", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-040", "video-012", "video-045"]
```

- **summary**: 길·난간·빛줄기 등 환경 속 선을 활용해 시선을 피사체로 자연스레 이끄는 구도
- **why**: 화면 요소들이 산만해지지 않고 핵심 주체로 시선이 단번에 모인다
- **example**: 복도 천장 조명이 주인공으로 모이는 Leading lines 구도를 잡아줘
- **prompt**: 복도 천장 조명이 주인공으로 모이는 Leading lines 구도를 잡아줘

### Cut on action — 액션 매치 컷

```yaml
id: video-029
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Cut on action"
ko: "액션 매치 컷"
bespoke: false
visual_template: timeline
original: false
labels: ["동작 시작", "동작 중 컷", "동작 완료"]
tags: ["영상제작", "편집·전환", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-033", "video-021", "video-039"]
```

- **summary**: 문을 열거나 고개를 돌리는 동작 도중에 컷을 넘겨 편집 이음새를 숨기는 기법
- **why**: 시청자 눈이 움직임을 따라가며 전환을 자연스럽게 받아들여 몰입이 유지된다
- **example**: 스마트폰을 들어 올리는 중간에 클로즈업으로 Cut on action 해줘
- **prompt**: 스마트폰을 들어 올리는 중간에 클로즈업으로 Cut on action 해줘

### Screen shake — 스크린 셰이크

```yaml
id: video-030
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Screen shake"
ko: "스크린 셰이크"
bespoke: true
visual_template: loop
original: false
labels: ["충격 발생", "고주파 진동", "빠른 감쇠"]
tags: ["영상제작", "이펙트연출", "순환", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-051", "video-025", "video-075"]
```

- **summary**: 폭발이나 타격 순간 화면을 짧고 감쇠 있게 흔들어 물리적 진동을 전달하는 연출
- **why**: 시각만으로 묵직한 충격파와 현장감을 피부로 느끼게 만든다
- **example**: 로켓 발사 점화 순간 강하게 감쇠하는 Screen shake 파라미터를 짜줘
- **prompt**: 로켓 발사 점화 순간 강하게 감쇠하는 Screen shake 파라미터를 짜줘

### Long take — 롱테이크

```yaml
id: video-031
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Long take"
ko: "롱테이크"
bespoke: false
visual_template: timeline
original: false
labels: ["진입 샷", "연속 이동", "절정 도달"]
tags: ["영상제작", "촬영·카메라", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-037", "video-027", "video-042"]
```

- **summary**: 컷을 나누지 않고 한 호흡으로 길게 촬영해 실시간 긴장과 현장감을 살리는 기법
- **why**: 편집 조작 없는 연속 공간 경험을 만들어 압도적 몰입감을 유도한다
- **example**: 로비에서 거래소까지 끊김 없이 따라가는 30초 Long take 동선을 짜줘
- **prompt**: 로비에서 거래소까지 끊김 없이 따라가는 30초 Long take 동선을 짜줘

### Overlapping action — 오버래핑 액션

```yaml
id: video-032
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Overlapping action"
ko: "오버래핑 액션"
bespoke: false
visual_template: timeline
original: false
labels: ["주체 선행", "부위 지연", "연쇄 완성"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-038", "video-022", "video-049"]
```

- **summary**: 신체 각 부위가 동시에 움직이지 않고 시차를 두고 연쇄 반응하는 원리
- **why**: 로봇처럼 경직된 동시 이동을 없애고 유기적인 생동감을 부여한다
- **example**: 고개 회전 후 어깨와 팔이 늦게 따르는 Overlapping action을 설계해줘
- **prompt**: 고개 회전 후 어깨와 팔이 늦게 따르는 Overlapping action을 설계해줘

### Cross-cutting — 교차 편집

```yaml
id: video-033
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Cross-cutting"
ko: "교차 편집"
bespoke: false
visual_template: compare
original: false
labels: ["사건A 진행", "사건B 교차", "긴장 수렴"]
tags: ["영상제작", "편집·전환", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-039", "video-029", "video-047"]
```

- **summary**: 서로 다른 장소에서 동시 벌어지는 두 사건을 번갈아 보여주며 긴장을 높이는 기법
- **why**: 사건 간 시간 압박과 인과 충돌을 시청자가 체감하도록 설계한다
- **example**: 서버 복구팀과 고객센터 상황을 번갈아 잡는 Cross-cutting 구성안을 짜줘
- **prompt**: 서버 복구팀과 고객센터 상황을 번갈아 잡는 Cross-cutting 구성안을 짜줘

### Morph transition — 모프 트랜지션

```yaml
id: video-034
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Morph transition"
ko: "모프 트랜지션"
bespoke: false
visual_template: beforeafter
original: false
labels: ["형태A", "경로 보간", "형태B 완성"]
tags: ["영상제작", "모션그래픽", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-044", "video-014", "video-046"]
```

- **summary**: 한 도형이나 오브젝트의 외곽선이 끊김 없이 다른 형태로 변신하는 전환 기법
- **why**: 서로 다른 개념이나 화면 요소를 하나의 연속된 흐름으로 세련되게 잇는다
- **example**: 원형 차트가 방패 아이콘으로 바뀌는 Morph transition 모션을 설계해줘
- **prompt**: 원형 차트가 방패 아이콘으로 바뀌는 Morph transition 모션을 설계해줘

### Match moving — 매치 무빙

```yaml
id: video-035
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Match moving"
ko: "매치 무빙"
bespoke: false
visual_template: stack
original: false
labels: ["실사 추적", "3D 좌표 추출", "CG 고정 합성"]
tags: ["영상제작", "VFX·합성", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-036", "video-095", "video-055"]
```

- **summary**: 실사 카메라의 3차원 움직임을 역추적해 CG 요소를 장면에 완벽히 고정하는 기술
- **why**: 합성 그래픽이 붕 뜨지 않고 실제 공간에 존재하는 듯한 신뢰감을 준다
- **example**: 드론 촬영 건물 벽면에 3D 수치를 고정하는 Match moving 절차를 써줘
- **prompt**: 드론 촬영 건물 벽면에 3D 수치를 고정하는 Match moving 절차를 써줘

### Rotoscoping — 로토스코핑

```yaml
id: video-036
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Rotoscoping"
ko: "로토스코핑"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 영상", "윤곽선 분리", "전경·배경 합성"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-055", "video-035", "video-058"]
```

- **summary**: 영상 속 인물이나 물체 윤곽을 프레임별로 따내 배경과 분리하는 마스킹 기법
- **why**: 인물 뒤로 자막을 넣거나 특정 영역만 효과를 줄 때 정교한 층위를 만든다
- **example**: 걸어가는 인물 뒤로 대형 타이틀이 지나가게 Rotoscoping 레이어를 짜줘
- **prompt**: 걸어가는 인물 뒤로 대형 타이틀이 지나가게 Rotoscoping 레이어를 짜줘

### Whip pan — 휩 팬

```yaml
id: video-037
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Whip pan"
ko: "휩 팬"
bespoke: false
visual_template: flow
original: false
labels: ["고속 패닝", "모션 블러", "다음 샷 착지"]
tags: ["영상제작", "촬영·카메라", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-042", "video-031", "video-052"]
```

- **summary**: 카메라를 옆으로 초고속 회전시켜 강한 모션 블러로 장면을 넘기는 기법
- **why**: 별도 전환 효과 없이도 에너지 넘치고 경쾌한 장면 이동을 구현한다
- **example**: 서울 사무실에서 뉴욕 거리로 이어지는 Whip pan 전환 콘티를 짜줘
- **prompt**: 서울 사무실에서 뉴욕 거리로 이어지는 Whip pan 전환 콘티를 짜줘

### Overshoot and settle — 오버슈트 앤 세틀

```yaml
id: video-038
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Overshoot and settle"
ko: "오버슈트 앤 세틀"
bespoke: false
visual_template: timeline
original: false
labels: ["목표 접근", "약간 초과", "탄성 안착"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-049", "video-032", "video-057"]
```

- **summary**: 목표 지점을 살짝 지나쳤다가 탄성 있게 되돌아와 안착하는 마무리 움직임
- **why**: 딱딱하게 멈추는 모션에 경쾌한 탄력과 프로페셔널한 완성도를 더한다
- **example**: 팝업 카드가 105%까지 커졌다 안착하는 Overshoot and settle을 적용해줘
- **prompt**: 팝업 카드가 105%까지 커졌다 안착하는 Overshoot and settle을 적용해줘

### Montage — 몽타주

```yaml
id: video-039
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Montage"
ko: "몽타주"
bespoke: false
visual_template: timeline
original: false
labels: ["단편 컷1", "리듬 가속", "변화 완성"]
tags: ["영상제작", "편집·전환", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-047", "video-033", "video-050"]
```

- **summary**: 짧은 컷들을 리드미컬하게 연속 배치해 긴 시간 경과나 성장을 압축하는 기법
- **why**: 긴 서사를 지루하지 않게 요약하면서 음악과 어우러진 감정 상승을 만든다
- **example**: 신규 서비스 출시까지 100일 과정을 15초 Montage 시퀀스로 짜줘
- **prompt**: 신규 서비스 출시까지 100일 과정을 15초 Montage 시퀀스로 짜줘

### 180-degree rule — 180도 법칙

```yaml
id: video-040
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "180-degree rule"
ko: "180도 법칙"
bespoke: false
visual_template: compare
original: false
labels: ["가상 기준축", "카메라 영역", "시선 일관성"]
tags: ["영상제작", "연출·구도", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-045", "video-028", "video-056"]
```

- **summary**: 두 인물 사이의 가상 축 한쪽에만 카메라를 둬 시선과 좌우 방향을 유지하는 원칙
- **why**: 대화·대립 컷 편집 시 시청자가 공간 방향을 헷갈리지 않게 지켜준다
- **example**: 면접관과 지원자 시선이 어긋나지 않게 180-degree rule 카메라 배치를 짜줘
- **prompt**: 면접관과 지원자 시선이 어긋나지 않게 180-degree rule 카메라 배치를 짜줘

### LUT — 룩업 테이블

```yaml
id: video-041
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "LUT"
ko: "룩업 테이블"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 색공간", "LUT 매핑", "통일된 룩"]
tags: ["영상제작", "컬러·조명", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-048", "video-026", "video-053"]
```

- **summary**: 입력 색상을 목표 색감으로 일괄 변환해 영상 전체 톤을 맞추는 색상 매핑표
- **why**: 여러 카메라나 장면을 한 번에 일관된 필름 룩과 브랜드 색감으로 통일한다
- **example**: 다큐멘터리 인터뷰에 필름 질감 LUT를 적용한 보정 워크플로를 알려줘
- **prompt**: 다큐멘터리 인터뷰에 필름 질감 LUT를 적용한 보정 워크플로를 알려줘

### Push-in — 푸시인

```yaml
id: video-042
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Push-in"
ko: "푸시인"
bespoke: false
visual_template: zoom
original: false
labels: ["중거리 시작", "물리적 전진", "감정 밀착"]
tags: ["영상제작", "촬영·카메라", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-052", "video-037", "video-064"]
```

- **summary**: 줌이 아니라 카메라 자체를 피사체로 천천히 전진시켜 원근과 몰입을 키우는 기법
- **why**: 단순 확대와 달리 공간 입체감이 살아나며 인물의 결심·깨달음을 강조한다
- **example**: 핵심 발표 문장 직전 화자에게 천천히 다가가는 Push-in 샷을 넣어줘
- **prompt**: 핵심 발표 문장 직전 화자에게 천천히 다가가는 Push-in 샷을 넣어줘

### Diegetic sound — 다이제틱 사운드

```yaml
id: video-043
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Diegetic sound"
ko: "다이제틱 사운드"
bespoke: false
visual_template: layers
original: false
labels: ["장면 내부 음원", "인물 인지", "현장 몰입"]
tags: ["영상제작", "영상사운드", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-060", "video-024", "video-067"]
```

- **summary**: 작품 속 세계에서 실제로 발생해 등장인물도 들을 수 있는 현장 음향
- **why**: 배경음악에 의존하지 않고 장면 속 현실감과 공간 몰입을 깊게 만든다
- **example**: 카페 에스프레소 머신과 키보드 소리 등 Diegetic sound 중심으로 설계해줘
- **prompt**: 카페 에스프레소 머신과 키보드 소리 등 Diegetic sound 중심으로 설계해줘

### Track matte — 트랙 매트

```yaml
id: video-044
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Track matte"
ko: "트랙 매트"
bespoke: false
visual_template: layers
original: false
labels: ["마스크 레이어", "원본 콘텐츠", "영역 노출"]
tags: ["영상제작", "모션그래픽", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-046", "video-034", "video-054"]
```

- **summary**: 위 레이어의 투명도나 밝기를 마스크 삼아 아래 레이어를 드러내는 합성 기법
- **why**: 글자 안에서 영상이 재생되거나 경계선에서 슬라이드 등장하는 세련된 연출을 만든다
- **example**: 투명 박스 경계에서 자막이 솟아오르는 Track matte 구조를 설계해줘
- **prompt**: 투명 박스 경계에서 자막이 솟아오르는 Track matte 구조를 설계해줘

### Animatic — 애니매틱

```yaml
id: video-045
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Animatic"
ko: "애니매틱"
bespoke: false
visual_template: timeline
original: false
labels: ["스토리보드", "시간 배치", "임시 음향 검증"]
tags: ["영상제작", "연출·구도", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-056", "video-040", "video-068"]
```

- **summary**: 스토리보드 컷에 시간 간격과 임시 오디오를 입혀 리듬을 검증하는 가편집 영상
- **why**: 본 제작 전에 컷 길이·카메라 전환·내레이션 호흡 문제를 미리 잡는다
- **example**: 30초 홍보 영상의 컷별 초수와 내레이션을 맞춘 Animatic 시트를 짜줘
- **prompt**: 30초 홍보 영상의 컷별 초수와 내레이션을 맞춘 Animatic 시트를 짜줘

### Motion blur — 모션 블러

```yaml
id: video-046
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Motion blur"
ko: "모션 블러"
bespoke: false
visual_template: beforeafter
original: false
labels: ["정지 선명", "고속 이동", "방향성 흐림"]
tags: ["영상제작", "모션그래픽", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-054", "video-044", "video-063"]
```

- **summary**: 빠르게 움직이는 물체에 이동 방향 잔상 흐림을 더해 프레임 간격을 잇는 효과
- **why**: 고속 모션의 뚝뚝 끊기는 느낌을 없애고 실제 카메라 같은 부드러움을 준다
- **example**: 슬라이드 전환 시 180도 셔터 각도의 Motion blur를 적용해 자연스럽게 해줘
- **prompt**: 슬라이드 전환 시 180도 셔터 각도의 Motion blur를 적용해 자연스럽게 해줘

### Kuleshov effect — 쿨레쇼프 효과

```yaml
id: video-047
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Kuleshov effect"
ko: "쿨레쇼프 효과"
bespoke: false
visual_template: compare
original: false
labels: ["무표정 샷", "대조 컷 삽입", "감정 추론"]
tags: ["영상제작", "편집·전환", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-050", "video-039", "video-059"]
```

- **summary**: 같은 무표정 인물 컷 뒤에 다른 사물을 붙여 시청자가 다른 감정을 해석하게 하는 효과
- **why**: 과장된 연기 없이도 컷 배열만으로 섬세한 심리 맥락을 전달한다
- **example**: 무표정 클로즈업 뒤에 차트 급락 샷을 잇는 Kuleshov effect를 연출해줘
- **prompt**: 무표정 클로즈업 뒤에 차트 급락 샷을 잇는 Kuleshov effect를 연출해줘

### Practical lighting — 프랙티컬 라이팅

```yaml
id: video-048
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Practical lighting"
ko: "프랙티컬 라이팅"
bespoke: false
visual_template: wave
original: false
labels: ["화면 내 광원", "주변광 확산", "자연 입체감"]
tags: ["영상제작", "컬러·조명", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-053", "video-041", "video-061"]
```

- **summary**: 스탠드·네온·모니터 등 화면 안에 직접 보이는 광원을 조명으로 활용하는 기법
- **why**: 인위적인 스튜디오 느낌을 지우고 자연스러운 공간 깊이와 사실감을 만든다
- **example**: 어두운 오피스 책상 스탠드와 모니터만 켠 Practical lighting을 구성해줘
- **prompt**: 어두운 오피스 책상 스탠드와 모니터만 켠 Practical lighting을 구성해줘

### Animating on twos — 온 투스

```yaml
id: video-049
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Animating on twos"
ko: "온 투스"
bespoke: false
visual_template: timeline
original: false
labels: ["그림1 (2F)", "그림2 (2F)", "스타일리시 리듬"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-057", "video-038", "video-066"]
```

- **summary**: 초당 24프레임 기준 그림 하나를 2프레임씩 유지해 초당 12장 리듬을 내는 기법
- **why**: 지나치게 매끄러운 CG 느낌을 덜고 스타일리시하고 박력 있는 손맛을 살린다
- **example**: 스파이더버스 스타일처럼 캐릭터만 Animating on twos 리듬으로 연출해줘
- **prompt**: 스파이더버스 스타일처럼 캐릭터만 Animating on twos 리듬으로 연출해줘

### Invisible cut — 인비저블 컷

```yaml
id: video-050
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Invisible cut"
ko: "인비저블 컷"
bespoke: false
visual_template: beforeafter
original: false
labels: ["장면1 접근", "가림막 통과", "장면2 연결"]
tags: ["영상제작", "편집·전환", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-059", "video-047", "video-072"]
```

- **summary**: 기둥 통과·암전·휩 팬 등으로 편집점을 감춰 원테이크처럼 보이게 하는 기법
- **why**: 실제 원테이크의 제작 난이도를 피하면서도 끊김 없는 몰입감을 구현한다
- **example**: 기둥이 화면을 가리는 찰나에 장소를 바꾸는 Invisible cut 콘티를 짜줘
- **prompt**: 기둥이 화면을 가리는 찰나에 장소를 바꾸는 Invisible cut 콘티를 짜줘

### Bullet time — 불릿 타임

```yaml
id: video-051
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Bullet time"
ko: "불릿 타임"
bespoke: false
visual_template: loop
original: false
labels: ["초저속 시간", "카메라 선회", "찰나 해부"]
tags: ["영상제작", "이펙트연출", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-075", "video-030", "video-081"]
```

- **summary**: 피사체 시간은 극도로 느리게 멈춘 채 카메라만 정상 속도로 선회하는 연출
- **why**: 결정적 찰나의 역동적 공간 구조를 360도로 감상하게 해 압도적 볼거리를 만든다
- **example**: 유리 파편이 공중에 뜬 채 카메라가 도는 Bullet time 시퀀스를 써줘
- **prompt**: 유리 파편이 공중에 뜬 채 카메라가 도는 Bullet time 시퀀스를 써줘

### Steadicam — 스테디캠

```yaml
id: video-052
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Steadicam"
ko: "스테디캠"
bespoke: false
visual_template: flow
original: false
labels: ["장애물 구간", "안정화 추종", "유려한 이동"]
tags: ["영상제작", "촬영·카메라", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-064", "video-042", "video-073"]
```

- **summary**: 신체 장착 안정화 장비로 계단과 좁은 공간을 물 흐르듯 떠다니며 찍는 촬영 기법
- **why**: 흔들림 없는 유려한 카메라 이동으로 고급스럽고 몽환적인 연속성을 만든다
- **example**: 복도에서 무대 위로 부드럽게 따라가는 Steadicam 샷 지시문을 써줘
- **prompt**: 복도에서 무대 위로 부드럽게 따라가는 Steadicam 샷 지시문을 써줘

### Teal and orange — 틸 앤 오렌지

```yaml
id: video-053
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Teal and orange"
ko: "틸 앤 오렌지"
bespoke: false
visual_template: compare
original: false
labels: ["차가운 그림자", "보색 대비", "따뜻한 인물"]
tags: ["영상제작", "컬러·조명", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-061", "video-048", "video-065"]
```

- **summary**: 따뜻한 피부색(오렌지)과 차가운 배경 그림자(청록)의 보색 대비를 주는 색보정
- **why**: 인물이 배경에서 또렷하게 돋보이고 블록버스터 특유의 세련된 대비를 얻는다
- **example**: 야간 도심 인물 샷에 과하지 않은 Teal and orange 컬러 그레이딩을 적용해줘
- **prompt**: 야간 도심 인물 샷에 과하지 않은 Teal and orange 컬러 그레이딩을 적용해줘

### Lower third — 로어 서드

```yaml
id: video-054
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Lower third"
ko: "로어 서드"
bespoke: false
visual_template: layers
original: false
labels: ["메인 영상", "하단 1/3 영역", "이름·직책 바"]
tags: ["영상제작", "모션그래픽", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-063", "video-046", "video-069"]
```

- **summary**: 화면 하단 3분의 1 영역에 인물 이름·직책·핵심 요약을 띄우는 자막 그래픽
- **why**: 화면 주 피사체를 가리지 않으면서 방송급 정보 전달력과 신뢰도를 높인다
- **example**: 금융 전문가 인터뷰용 미니멀 Lower third 디자인과 등장 모션을 짜줘
- **prompt**: 금융 전문가 인터뷰용 미니멀 Lower third 디자인과 등장 모션을 짜줘

### Chroma key — 크로마키

```yaml
id: video-055
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Chroma key"
ko: "크로마키"
bespoke: false
visual_template: beforeafter
original: false
labels: ["그린스크린", "배경 키잉", "가상 배경 합성"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-058", "video-036", "video-062"]
```

- **summary**: 녹색·청색 단일 배경을 투명하게 제거하고 원하는 가상 배경을 합성하는 기법
- **why**: 현장 촬영 제약 없이 가상 스튜디오나 데이터 그래픽 배경을 자유롭게 결합한다
- **example**: 스튜디오 발표자 뒤에 실시간 차트를 합성할 Chroma key 촬영 체크리스트를 짜줘
- **prompt**: 스튜디오 발표자 뒤에 실시간 차트를 합성할 Chroma key 촬영 체크리스트를 짜줘

### Over-the-shoulder shot — 오버 더 숄더 샷

```yaml
id: video-056
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Over-the-shoulder shot"
ko: "오버 더 숄더 샷"
bespoke: false
visual_template: compare
original: false
labels: ["전경 어깨", "대화 거리감", "화자 얼굴"]
tags: ["영상제작", "연출·구도", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-068", "video-045", "video-078"]
```

- **summary**: 듣는 인물의 어깨 너머로 말하는 인물을 잡아 대화 관계와 거리감을 보여주는 구도
- **why**: 단독 컷 나열보다 인물 간 유대감과 공간 배치를 훨씬 자연스럽게 전달한다
- **example**: 상담사 어깨 너머로 고객 표정을 잡는 Over-the-shoulder shot을 넣어줘
- **prompt**: 상담사 어깨 너머로 고객 표정을 잡는 Over-the-shoulder shot을 넣어줘

### Motion arc — 모션 아크

```yaml
id: video-057
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Motion arc"
ko: "모션 아크"
bespoke: false
visual_template: flow
original: false
labels: ["시작점", "포물선 궤적", "도착점"]
tags: ["영상제작", "애니메이션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-066", "video-049", "video-071"]
```

- **summary**: 신체나 물체가 직선이 아닌 자연스러운 곡선 궤적을 따라 움직이게 설계하는 원리
- **why**: 기계적인 직선 이동을 생물학적·물리적으로 우아한 움직임으로 바꾼다
- **example**: 카드 아이콘이 지갑으로 날아드는 궤적에 Motion arc를 적용해줘
- **prompt**: 카드 아이콘이 지갑으로 날아드는 궤적에 Motion arc를 적용해줘

### Particle simulation — 파티클 시뮬레이션

```yaml
id: video-058
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Particle simulation"
ko: "파티클 시뮬레이션"
bespoke: false
visual_template: loop
original: false
labels: ["입자 방출", "물리력 작용", "자연 소멸"]
tags: ["영상제작", "VFX·합성", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-062", "video-055", "video-070"]
```

- **summary**: 불꽃·먼지·눈송이 등 수많은 미세 입자를 물리 법칙으로 생성·제어하는 효과
- **why**: 단조로운 화면에 살아 숨 쉬는 대기 밀도와 화려한 에너지감을 불어넣는다
- **example**: 로고 등장 시 금빛 가루가 흩날리는 Particle simulation 조건을 짜줘
- **prompt**: 로고 등장 시 금빛 가루가 흩날리는 Particle simulation 조건을 짜줘

### Smash cut — 스매시 컷

```yaml
id: video-059
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Smash cut"
ko: "스매시 컷"
bespoke: false
visual_template: timeline
original: false
labels: ["정적 장면", "무예고 급전환", "강렬한 대비"]
tags: ["영상제작", "편집·전환", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-072", "video-050", "video-080"]
```

- **summary**: 고요하고 느린 장면에서 시끄럽고 격렬한 장면으로 예고 없이 급전환하는 편집
- **why**: 강렬한 대비 충격으로 시청자 주의를 단숨에 깨우고 유머나 긴장을 만든다
- **example**: 조용한 아침 커피 샷에서 혼잡한 거래소로 넘어가는 Smash cut을 써줘
- **prompt**: 조용한 아침 커피 샷에서 혼잡한 거래소로 넘어가는 Smash cut을 써줘

### Sound bridge — 사운드 브리지

```yaml
id: video-060
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Sound bridge"
ko: "사운드 브리지"
bespoke: false
visual_template: timeline
original: false
labels: ["장면A 소리", "청각 연결", "장면B 동화"]
tags: ["영상제작", "영상사운드", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-067", "video-043", "video-087"]
```

- **summary**: 한 장면의 소리를 다음 장면으로 이어 공간·시간이 다른 두 컷을 매끄럽게 묶는 기법
- **why**: 급격한 시공간 도약을 청각적 맥락으로 설득해 서사 흐름을 유지한다
- **example**: 알람 시계 소리가 회의실 벨소리로 이어지는 Sound bridge를 설계해줘
- **prompt**: 알람 시계 소리가 회의실 벨소리로 이어지는 Sound bridge를 설계해줘

### Rembrandt lighting — 렘브란트 조명

```yaml
id: video-061
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Rembrandt lighting"
ko: "렘브란트 조명"
bespoke: false
visual_template: wave
original: false
labels: ["45도 주광", "그늘진 뺨", "삼각 빛점"]
tags: ["영상제작", "컬러·조명", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-065", "video-053", "video-074"]
```

- **summary**: 인물 얼굴 그늘진 뺨에 작은 역삼각형 빛을 남겨 깊이와 품격을 만드는 인물 조명
- **why**: 평범한 인터뷰나 인물 샷에 고전 회화 같은 무게감과 입체감을 부여한다
- **example**: CEO 다큐 인터뷰에 진중한 분위기의 Rembrandt lighting 세팅을 짜줘
- **prompt**: CEO 다큐 인터뷰에 진중한 분위기의 Rembrandt lighting 세팅을 짜줘

### Film grain — 필름 그레인

```yaml
id: video-062
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Film grain"
ko: "필름 그레인"
bespoke: false
visual_template: beforeafter
original: false
labels: ["차가운 디지털", "입자 레이어", "질감 통일"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-070", "video-058", "video-077"]
```

- **summary**: 아날로그 필름 특유의 미세한 입자 질감을 더해 영상 표면을 통일하는 마무리 효과
- **why**: 이질적인 CG 합성물과 실사 영상을 한 덩어리로 묶고 디지털 차가움을 덜어준다
- **example**: 합성 이질감을 줄이도록 35mm 미세 Film grain 오버레이 가이드를 써줘
- **prompt**: 합성 이질감을 줄이도록 35mm 미세 Film grain 오버레이 가이드를 써줘

### Multiplane camera — 멀티플레인 카메라

```yaml
id: video-063
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Multiplane camera"
ko: "멀티플레인 카메라"
bespoke: false
visual_template: layers
original: false
labels: ["빠른 전경", "중간 중경", "느린 배경"]
tags: ["영상제작", "모션그래픽", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-069", "video-054", "video-076"]
```

- **summary**: 전경·중경·배경을 여러 층으로 분리해 층별 속도를 달리해 입체감을 주는 기법
- **why**: 2D 일러스트나 카드 UI에 실제 카메라가 통과하는 듯한 깊은 공간감을 만든다
- **example**: 일러스트 4개 레이어를 깊이별로 움직이는 Multiplane camera 연출안을 짜줘
- **prompt**: 일러스트 4개 레이어를 깊이별로 움직이는 Multiplane camera 연출안을 짜줘

### Arc shot — 아크 샷

```yaml
id: video-064
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Arc shot"
ko: "아크 샷"
bespoke: false
visual_template: flow
original: false
labels: ["측면 진입", "원호 선회", "배경 전환"]
tags: ["영상제작", "촬영·카메라", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-073", "video-052", "video-091"]
```

- **summary**: 카메라가 피사체를 중심으로 원호를 그리며 선회해 공간과 영웅적 존재감을 담는 샷
- **why**: 정적인 인물 샷에 극적인 에너지와 주변 환경 변화를 동시에 담아낸다
- **example**: 발표자 주위를 180도 천천히 도는 Arc shot 카메라 지시문을 써줘
- **prompt**: 발표자 주위를 180도 천천히 도는 Arc shot 카메라 지시문을 써줘

### Color script — 컬러 스크립트

```yaml
id: video-065
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Color script"
ko: "컬러 스크립트"
bespoke: false
visual_template: grid
original: false
labels: ["도입 차가움", "절정 고대비", "결말 따뜻함"]
tags: ["영상제작", "컬러·조명", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-074", "video-061", "video-079"]
```

- **summary**: 영상 전체의 장면별 색감과 명암 변화를 작은 썸네일 흐름으로 설계하는 색채 지도
- **why**: 장면마다 색이 제멋대로 튀는 것을 막고 감정 곡선과 색채 흐름을 일치시킨다
- **example**: 불안에서 안도로 바뀌는 6단계 Color script 팔레트 설계를 만들어줘
- **prompt**: 불안에서 안도로 바뀌는 6단계 Color script 팔레트 설계를 만들어줘

### Pose-to-pose — 포즈 투 포즈

```yaml
id: video-066
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Pose-to-pose"
ko: "포즈 투 포즈"
bespoke: false
visual_template: timeline
original: false
labels: ["핵심 포즈1", "중간 브레이크", "핵심 포즈2"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-071", "video-057", "video-084"]
```

- **summary**: 핵심 극단 포즈를 먼저 확정하고 중간 동작을 채워 타이밍을 정밀 통제하는 방식
- **why**: 움직임이 흐트러지지 않고 의도한 실루엣과 박자를 정확히 지킬 수 있다
- **example**: 핵심 3개 키포즈부터 잡는 Pose-to-pose 방식으로 캐릭터 모션을 짜줘
- **prompt**: 핵심 3개 키포즈부터 잡는 Pose-to-pose 방식으로 캐릭터 모션을 짜줘

### Non-diegetic sound — 논다이제틱 사운드

```yaml
id: video-067
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Non-diegetic sound"
ko: "논다이제틱 사운드"
bespoke: false
visual_template: layers
original: false
labels: ["장면 외부 음향", "관객 전용", "감정 조율"]
tags: ["영상제작", "영상사운드", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-087", "video-060", "video-096"]
```

- **summary**: 배경음악·내레이션·효과음 등 인물에게는 들리지 않고 관객에게만 들리는 음향
- **why**: 화면 밖에서 관객의 감정선과 정보 이해 속도를 정교하게 조율할 수 있다
- **example**: 긴장감을 올리는 현악기와 내레이션 중심 Non-diegetic sound 큐를 짜줘
- **prompt**: 긴장감을 올리는 현악기와 내레이션 중심 Non-diegetic sound 큐를 짜줘

### Frame within a frame — 프레임 속 프레임

```yaml
id: video-068
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Frame within a frame"
ko: "프레임 속 프레임"
bespoke: false
visual_template: grid
original: false
labels: ["외부 화면", "내부 구조물", "피사체 집중"]
tags: ["영상제작", "연출·구도", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-078", "video-056", "video-082"]
```

- **summary**: 문틀·창문·아치 등 화면 안 구조물로 피사체를 다시 감싸 집중과 깊이를 주는 구도
- **why**: 단순 중앙 배치보다 훨씬 입체적이고 고립감·관찰 시점을 자연스럽게 만든다
- **example**: 유리 회의실 문틀 너머로 인물을 잡는 Frame within a frame 구도를 짜줘
- **prompt**: 유리 회의실 문틀 너머로 인물을 잡는 Frame within a frame 구도를 짜줘

### Seamless loop — 심리스 루프

```yaml
id: video-069
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Seamless loop"
ko: "심리스 루프"
bespoke: false
visual_template: loop
original: false
labels: ["시작 상태", "연속 변화", "원점 복귀"]
tags: ["영상제작", "모션그래픽", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-076", "video-063", "video-085"]
```

- **summary**: 끝 프레임이 시작 프레임과 감쪽같이 이어져 무한 반복해도 끊김이 없는 영상 구조
- **why**: 배경 영상·배너·아이콘 모션이 반복될 때 거슬리는 점프 현상을 완전히 없앤다
- **example**: 회전하는 3D 동전이 4초 주기로 이어지는 Seamless loop 모션을 설계해줘
- **prompt**: 회전하는 3D 동전이 4초 주기로 이어지는 Seamless loop 모션을 설계해줘

### Light wrap — 라이트 랩

```yaml
id: video-070
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Light wrap"
ko: "라이트 랩"
bespoke: false
visual_template: beforeafter
original: false
labels: ["날카로운 경계", "배경광 번짐", "자연스러운 융합"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-077", "video-062", "video-083"]
```

- **summary**: 밝은 배경 빛이 전경 피사체 가장자리로 은은히 스며들게 해 합성 티를 없애는 기법
- **why**: 배경과 전경이 오려 붙인 듯 뜨는 현상을 막고 실제 광학 일체감을 만든다
- **example**: 역광 창문 앞 인물 테두리에 부드러운 Light wrap을 적용하는 설정을 짜줘
- **prompt**: 역광 창문 앞 인물 테두리에 부드러운 Light wrap을 적용하는 설정을 짜줘

### Line of action — 액션 라인

```yaml
id: video-071
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Line of action"
ko: "액션 라인"
bespoke: false
visual_template: flow
original: false
labels: ["머리 방향", "척추 곡선", "힘의 전달"]
tags: ["영상제작", "애니메이션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-084", "video-066", "video-092"]
```

- **summary**: 캐릭터 몸 전체를 관통하는 하나의 역동적 곡선으로 포즈의 힘과 방향을 잡는 축
- **why**: 산만하고 힘없는 자세를 한눈에 읽히는 강렬하고 우아한 실루엣으로 바꾼다
- **example**: 달려 나가는 캐릭터 척추를 C자 곡선 Line of action으로 잡아줘
- **prompt**: 달려 나가는 캐릭터 척추를 C자 곡선 Line of action으로 잡아줘

### Insert shot — 인서트 샷

```yaml
id: video-072
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Insert shot"
ko: "인서트 샷"
bespoke: false
visual_template: zoom
original: false
labels: ["본 장면", "디테일 확대", "단서 전달"]
tags: ["영상제작", "편집·전환", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-080", "video-059", "video-001"]
```

- **summary**: 손동작·서류·화면 알림 같은 핵심 디테일을 타이트하게 잡아 컷 사이에 넣는 샷
- **why**: 설명 대사를 줄이고 시각적 단서 하나로 상황 전환을 명쾌하게 전달한다
- **example**: 승인 버튼을 누르는 손가락 클로즈업 Insert shot을 중간에 넣어줘
- **prompt**: 승인 버튼을 누르는 손가락 클로즈업 Insert shot을 중간에 넣어줘

### Crane shot — 크레인 샷

```yaml
id: video-073
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Crane shot"
ko: "크레인 샷"
bespoke: false
visual_template: flow
original: false
labels: ["지상 근접", "수직 상승", "전경 조망"]
tags: ["영상제작", "촬영·카메라", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-091", "video-064", "video-097"]
```

- **summary**: 카메라를 높고 넓게 들어 올리거나 내리며 공간 스케일과 시점 전환을 보여주는 기법
- **why**: 엔딩의 여운이나 오프닝의 웅장한 공간 개방감을 극적으로 연출한다
- **example**: 주인공에서 하늘로 솟아오르며 도시를 비추는 Crane shot 엔딩을 써줘
- **prompt**: 주인공에서 하늘로 솟아오르며 도시를 비추는 Crane shot 엔딩을 써줘

### Motivated lighting — 모티베이티드 라이팅

```yaml
id: video-074
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Motivated lighting"
ko: "모티베이티드 라이팅"
bespoke: false
visual_template: wave
original: false
labels: ["극 중 광원", "조명 모방", "자연 설득력"]
tags: ["영상제작", "컬러·조명", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-079", "video-065", "video-094"]
```

- **summary**: 창밖 가로등이나 실내 램프 등 극 중 논리적 광원에서 온 것처럼 설계한 조명
- **why**: 화려한 영화 조명을 쓰면서도 인위적이지 않고 자연스러운 설득력을 지킨다
- **example**: 창밖 가로등 빛이 얼굴에 닿는 설정의 Motivated lighting을 설계해줘
- **prompt**: 창밖 가로등 빛이 얼굴에 닿는 설정의 Motivated lighting을 설계해줘

### Afterimage — 잔상 연출

```yaml
id: video-075
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Afterimage"
ko: "잔상 연출"
bespoke: false
visual_template: stack
original: false
labels: ["이전 위치", "반투명 잔상", "현재 본체"]
tags: ["영상제작", "이펙트연출", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-081", "video-051", "video-089"]
```

- **summary**: 고속 이동하는 주체 뒤에 반투명 실루엣을 여러 겹 남겨 초고속 움직임을 시각화
- **why**: 프레임만으로는 표현하기 어려운 순간 이동급 속도와 궤적을 강렬히 각인한다
- **example**: 대시 스킬 발동 시 푸른 반투명 Afterimage가 3겹 남도록 연출해줘
- **prompt**: 대시 스킬 발동 시 푸른 반투명 Afterimage가 3겹 남도록 연출해줘

### Trim paths — 트림 패스

```yaml
id: video-076
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Trim paths"
ko: "트림 패스"
bespoke: false
visual_template: flow
original: false
labels: ["시작점 0%", "경로 드로잉", "도형 완성"]
tags: ["영상제작", "모션그래픽", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-085", "video-069", "video-093"]
```

- **summary**: 벡터 선의 시작점과 끝점 비율을 애니메이션해 선과 도형이 그려지듯 나타나게 하는 기법
- **why**: 인포그래픽·다이어그램·흐름도를 시선 순서에 맞춰 명쾌하게 전개한다
- **example**: 성장 그래프 선이 왼쪽에서 긋듯 자라는 Trim paths 모션을 설계해줘
- **prompt**: 성장 그래프 선이 왼쪽에서 긋듯 자라는 Trim paths 모션을 설계해줘

### Chromatic aberration — 색수차

```yaml
id: video-077
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Chromatic aberration"
ko: "색수차"
bespoke: false
visual_template: beforeafter
original: false
labels: ["정상 정렬", "RGB 채널 분리", "광학·충격 질감"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-083", "video-070", "video-086"]
```

- **summary**: 화면 가장자리나 충격 순간 RGB 색 채널을 미세하게 어긋나게 하는 광학 왜곡 효과
- **why**: 빈티지 렌즈 질감이나 글리치·타격 충격의 거친 에너지를 직관적으로 더한다
- **example**: 해킹 경보 화면 테두리에 미세한 Chromatic aberration을 넣어줘
- **prompt**: 해킹 경보 화면 테두리에 미세한 Chromatic aberration을 넣어줘

### Eye-line match — 아이라인 매치

```yaml
id: video-078
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Eye-line match"
ko: "아이라인 매치"
bespoke: false
visual_template: flow
original: false
labels: ["시선 방향", "컷 전환", "응시 대상"]
tags: ["영상제작", "연출·구도", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-082", "video-068", "video-088"]
```

- **summary**: 인물이 화면 밖을 바라보는 컷 직후 시선 방향에 맞춰 그 대상을 보여주는 연결 기법
- **why**: 관객이 인물의 시선에 자연스레 이입해 무엇을 보는지 즉각 이해한다
- **example**: 트레이더가 위를 쳐다본 뒤 전광판으로 잇는 Eye-line match를 써줘
- **prompt**: 트레이더가 위를 쳐다본 뒤 전광판으로 잇는 Eye-line match를 써줘

### Halation — 할레이션

```yaml
id: video-079
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Halation"
ko: "할레이션"
bespoke: false
visual_template: beforeafter
original: false
labels: ["강한 광원", "붉은빛 번짐", "필름 감성"]
tags: ["영상제작", "컬러·조명", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-094", "video-074", "video-099"]
```

- **summary**: 밝은 광원이나 하이라이트 경계에 따뜻한 붉은빛이 은은히 번지는 필름 광학 현상
- **why**: 차가운 디지털 영상에 아날로그 필름 특유의 따뜻함과 몽환적 감성을 더한다
- **example**: 네온사인 테두리에 붉은 기운이 감도는 Halation 효과를 적용해줘
- **prompt**: 네온사인 테두리에 붉은 기운이 감도는 Halation 효과를 적용해줘

### Reaction shot — 리액션 샷

```yaml
id: video-080
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "편집·전환"
term: "Reaction shot"
ko: "리액션 샷"
bespoke: false
visual_template: branch
original: false
labels: ["사건 발생", "시선 전환", "표정 반응"]
tags: ["영상제작", "편집·전환", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-001", "video-072", "video-008"]
```

- **summary**: 사건이나 대사 직후 듣는 이의 표정과 몸짓을 잡아 감정적 파장을 증폭하는 컷
- **why**: 말하는 사람만 비출 때보다 사건의 무게와 유머·충격이 배로 전달된다
- **example**: 실적 발표 직후 팀원들이 놀라는 Reaction shot 2컷을 배치해줘
- **prompt**: 실적 발표 직후 팀원들이 놀라는 Reaction shot 2컷을 배치해줘

### Hit flash — 히트 플래시

```yaml
id: video-081
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Hit flash"
ko: "히트 플래시"
bespoke: false
visual_template: stack
original: false
labels: ["피격 접촉", "순백 섬광", "원색 복귀"]
tags: ["영상제작", "이펙트연출", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-089", "video-075", "video-003"]
```

- **summary**: 피격 대상이 1~2프레임 동안 순백색이나 단색 실루엣으로 번쩍여 명중을 알리는 효과
- **why**: 복잡한 화면에서도 공격이 정확히 꽂혔다는 즉각적 시각 피드백을 준다
- **example**: 적이 타격받는 순간 2프레임 흰색 실루엣 Hit flash를 적용해줘
- **prompt**: 적이 타격받는 순간 2프레임 흰색 실루엣 Hit flash를 적용해줘

### Deep staging — 딥 스테이징

```yaml
id: video-082
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Deep staging"
ko: "딥 스테이징"
bespoke: false
visual_template: layers
original: false
labels: ["전경 단서", "중경 주체", "배경 맥락"]
tags: ["영상제작", "연출·구도", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-088", "video-078", "video-010"]
```

- **summary**: 전경·중경·배경에 의미 있는 인물을 동시에 배치해 한 화면에 복합 서사를 담는 연출
- **why**: 잦은 컷 전환 없이도 인물 간 관계와 긴장을 밀도 높게 보여준다
- **example**: 전경 문서, 중경 팀장, 배경 팀원을 담은 Deep staging 구도를 짜줘
- **prompt**: 전경 문서, 중경 팀장, 배경 팀원을 담은 Deep staging 구도를 짜줘

### Matte painting — 매트 페인팅

```yaml
id: video-083
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Matte painting"
ko: "매트 페인팅"
bespoke: false
visual_template: layers
original: false
labels: ["실사 전경", "경계 블렌딩", "확장 배경"]
tags: ["영상제작", "VFX·합성", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-086", "video-077", "video-090"]
```

- **summary**: 실제 세트 너머의 거대한 도시나 배경을 그림·2.5D 프로젝션으로 확장하는 합성 기법
- **why**: 실제 촬영이 불가능한 미래 도시나 웅장한 공간을 합리적 비용으로 구현한다
- **example**: 옥상 실사 샷 뒤로 미래형 금융타운을 잇는 Matte painting 구성을 써줘
- **prompt**: 옥상 실사 샷 뒤로 미래형 금융타운을 잇는 Matte painting 구성을 써줘

### Secondary action — 보조 동작

```yaml
id: video-084
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Secondary action"
ko: "보조 동작"
bespoke: false
visual_template: branch
original: false
labels: ["주 동작 진행", "작은 부수 동작", "감정 보강"]
tags: ["영상제작", "애니메이션", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-092", "video-071", "video-007"]
```

- **summary**: 주된 행동을 방해하지 않으면서 인물의 성격과 감정을 보강하는 작은 부수 움직임
- **why**: 단순 동작에 생생한 캐릭터성과 숨겨진 속마음을 풍부하게 입힌다
- **example**: 발표하며 펜을 돌리는 긴장감 있는 Secondary action을 추가해줘
- **prompt**: 발표하며 펜을 돌리는 긴장감 있는 Secondary action을 추가해줘

### Callout graphic — 콜아웃 그래픽

```yaml
id: video-085
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Callout graphic"
ko: "콜아웃 그래픽"
bespoke: false
visual_template: zoom
original: false
labels: ["대상 추적", "지시선 연장", "핵심 라벨"]
tags: ["영상제작", "모션그래픽", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-093", "video-076", "video-014"]
```

- **summary**: 화면 속 특정 지점에 지시선과 라벨을 연결해 따라다니며 정보를 설명하는 그래픽
- **why**: 제품 기능이나 데이터 핵심 포인트를 시청자가 헷갈리지 않고 바로 읽게 한다
- **example**: 앱 화면 핵심 버튼에 지시선으로 설명하는 Callout graphic 모션을 짜줘
- **prompt**: 앱 화면 핵심 버튼에 지시선으로 설명하는 Callout graphic 모션을 짜줘

### Depth pass — 뎁스 패스

```yaml
id: video-086
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Depth pass"
ko: "뎁스 패스"
bespoke: false
visual_template: layers
original: false
labels: ["근거리 흰색", "중간 회색", "원거리 검정"]
tags: ["영상제작", "VFX·합성", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-090", "video-083", "video-095"]
```

- **summary**: 카메라와 물체 간 거리를 흑백 명암으로 기록해 후반 안개·초점 흐림에 쓰는 데이터
- **why**: 재렌더링 없이도 후반 합성에서 정밀한 피사계 심도와 대기 원근감을 조절한다
- **example**: 원거리 배경만 부드럽게 흐리도록 Depth pass 기반 보케 설정을 알려줘
- **prompt**: 원거리 배경만 부드럽게 흐리도록 Depth pass 기반 보케 설정을 알려줘

### Stinger — 스팅어

```yaml
id: video-087
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Stinger"
ko: "스팅어"
bespoke: false
visual_template: timeline
original: false
labels: ["장면 도달", "짧은 강세음", "여운 마무리"]
tags: ["영상제작", "영상사운드", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-096", "video-067", "video-098"]
```

- **summary**: 로고 등장·반전·코미디 순간을 짧고 날카로운 악기나 효과음으로 찍어주는 음향
- **why**: 장면 전환이나 핵심 포인트에 명쾌한 마침표를 찍어 주목도를 확 올린다
- **example**: 엔딩 로고 착지 타이밍에 깔끔한 신스 Stinger 사운드 큐를 넣어줘
- **prompt**: 엔딩 로고 착지 타이밍에 깔끔한 신스 Stinger 사운드 큐를 넣어줘

### Lead room — 리드 룸

```yaml
id: video-088
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "연출·구도"
term: "Lead room"
ko: "리드 룸"
bespoke: false
visual_template: grid
original: false
labels: ["인물 배치", "시선·이동 방향", "앞쪽 여백"]
tags: ["영상제작", "연출·구도", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-010", "video-082", "video-012"]
```

- **summary**: 인물이 바라보거나 이동하는 앞쪽 방향에 넉넉한 화면 여백을 두는 프레이밍 원칙
- **why**: 시선이 프레임 끝에 막혀 답답해지는 구도를 피하고 자연스러운 호흡을 만든다
- **example**: 오른쪽을 보며 걷는 인물 앞에 충분한 Lead room을 둔 구도를 잡아줘
- **prompt**: 오른쪽을 보며 걷는 인물 앞에 충분한 Lead room을 둔 구도를 잡아줘

### Ribbon trail — 리본 트레일

```yaml
id: video-089
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "이펙트연출"
term: "Ribbon trail"
ko: "리본 트레일"
bespoke: false
visual_template: flow
original: false
labels: ["발사 기점", "발광 띠 궤적", "꼬리 소멸"]
tags: ["영상제작", "이펙트연출", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-003", "video-081", "video-004"]
```

- **summary**: 칼날·투사체·빛입자 뒤에 길게 뻗어 사라지는 띠 모양의 발광 궤적을 남기는 효과
- **why**: 빠른 동작의 궤적과 방향성을 화려하고 직관적인 시각 선으로 완성한다
- **example**: 화살이 날아가는 경로에 금빛 Ribbon trail이 휘어지며 남게 연출해줘
- **prompt**: 화살이 날아가는 경로에 금빛 Ribbon trail이 휘어지며 남게 연출해줘

### Lens flare — 렌즈 플레어

```yaml
id: video-090
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Lens flare"
ko: "렌즈 플레어"
bespoke: false
visual_template: stack
original: false
labels: ["직사 광원", "렌즈 내부 반사", "빛 고리 형성"]
tags: ["영상제작", "VFX·합성", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-095", "video-086", "video-035"]
```

- **summary**: 강한 광원이 렌즈 내부에서 반사·산란되어 원형 고리나 빛줄기가 맺히는 광학 효과
- **why**: 햇빛의 따뜻함이나 SF적 스케일, 실제 카메라로 찍은 듯한 광학 현장감을 준다
- **example**: 빌딩 사이로 해가 비칠 때 은은한 Lens flare가 스치도록 연출해줘
- **prompt**: 빌딩 사이로 해가 비칠 때 은은한 Lens flare가 스치도록 연출해줘

### Crash zoom — 크래시 줌

```yaml
id: video-091
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Crash zoom"
ko: "크래시 줌"
bespoke: false
visual_template: zoom
original: false
labels: ["와이드 구도", "초고속 줌인", "표정·단서 강조"]
tags: ["영상제작", "촬영·카메라", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-097", "video-073", "video-002"]
```

- **summary**: 피사체 얼굴이나 사물로 초고속 광학 줌인을 꽂아 충격이나 유머를 터뜨리는 기법
- **why**: 정적인 장면의 리듬을 단숨에 깨며 시청자 시선을 강제로 집중시킨다
- **example**: 오류 코드를 발견한 순간 화면으로 꽂히는 Crash zoom 샷을 넣어줘
- **prompt**: 오류 코드를 발견한 순간 화면으로 꽂히는 Crash zoom 샷을 넣어줘

### Moving hold — 무빙 홀드

```yaml
id: video-092
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "애니메이션"
term: "Moving hold"
ko: "무빙 홀드"
bespoke: false
visual_template: timeline
original: false
labels: ["포즈 도달", "미세 움직임", "생명감 유지"]
tags: ["영상제작", "애니메이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-007", "video-084", "video-009"]
```

- **summary**: 포즈를 유지하는 동안 완전히 얼어붙지 않도록 숨결 등 미세 움직임을 남기는 기법
- **why**: 정지 컷에서 캐릭터가 죽은 그림처럼 보이지 않고 생생한 긴장을 유지한다
- **example**: 결연한 표정 정지 컷에 미세한 호흡의 Moving hold를 1초간 넣어줘
- **prompt**: 결연한 표정 정지 컷에 미세한 호흡의 Moving hold를 1초간 넣어줘

### Split screen — 스플릿 스크린

```yaml
id: video-093
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "모션그래픽"
term: "Split screen"
ko: "스플릿 스크린"
bespoke: false
visual_template: compare
original: false
labels: ["좌측 패널", "중앙 분할선", "우측 비교"]
tags: ["영상제작", "모션그래픽", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-014", "video-085", "video-034"]
```

- **summary**: 하나의 화면을 둘 이상의 영역으로 분할해 서로 다른 시점이나 비교 대상을 동시 제시
- **why**: 시간 절약과 함께 두 상황의 대비·동시성을 한눈에 직관적으로 보여준다
- **example**: 개선 전후 앱 사용 속도를 좌우로 비교하는 Split screen 구성을 짜줘
- **prompt**: 개선 전후 앱 사용 속도를 좌우로 비교하는 Split screen 구성을 짜줘

### Gobo — 고보 조명

```yaml
id: video-094
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Gobo"
ko: "고보 조명"
bespoke: false
visual_template: grid
original: false
labels: ["강한 광원", "패턴 차단판", "그림자 투사"]
tags: ["영상제작", "컬러·조명", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-099", "video-079", "video-100"]
```

- **summary**: 조명 앞에 패턴 판을 대어 블라인드·나뭇잎 같은 그림자 무늬를 투사하는 기법
- **why**: 단조로운 벽면과 인물에 시각적 질감, 시간대 암시, 영화적 깊이를 즉시 더한다
- **example**: 사무실 벽면에 블라인드 그림자가 지는 Gobo 조명 연출안을 짜줘
- **prompt**: 사무실 벽면에 블라인드 그림자가 지는 Gobo 조명 연출안을 짜줘

### Vignetting — 비네팅

```yaml
id: video-095
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "VFX·합성"
term: "Vignetting"
ko: "비네팅"
bespoke: false
visual_template: beforeafter
original: false
labels: ["균일 밝기", "모서리 감광", "중앙 시선 집중"]
tags: ["영상제작", "VFX·합성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-035", "video-090", "video-036"]
```

- **summary**: 화면 네 모서리를 은은하게 어둡게 눌러 시선을 자연스럽게 중앙으로 모으는 효과
- **why**: 주변부 산만함을 정돈하고 프레임에 클래식한 렌즈 질감과 집중력을 부여한다
- **example**: 인물 클로즈업에 시선이 모이도록 과하지 않은 Vignetting을 적용해줘
- **prompt**: 인물 클로즈업에 시선이 모이도록 과하지 않은 Vignetting을 적용해줘

### Mickey Mousing — 미키 마우싱

```yaml
id: video-096
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Mickey Mousing"
ko: "미키 마우싱"
bespoke: false
visual_template: branch
original: false
labels: ["화면 동작", "음향 1:1 동기", "경쾌한 쾌감"]
tags: ["영상제작", "영상사운드", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-098", "video-087", "video-024"]
```

- **summary**: 화면 속 모든 동작과 타이밍에 음악 박자와 효과음을 일대일로 정확히 맞추는 기법
- **why**: 코믹하거나 경쾌한 모션그래픽에서 시청각 쾌감과 리듬 중독성을 극대화한다
- **example**: 아이콘이 튕길 때마다 실로폰 음을 맞추는 Mickey Mousing 연출을 짜줘
- **prompt**: 아이콘이 튕길 때마다 실로폰 음을 맞추는 Mickey Mousing 연출을 짜줘

### Snorricam — 스노리캠

```yaml
id: video-097
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "촬영·카메라"
term: "Snorricam"
ko: "스노리캠"
bespoke: false
visual_template: branch
original: false
labels: ["신체 고정", "인물 정지감", "배경 회전 혼란"]
tags: ["영상제작", "촬영·카메라", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-002", "video-091", "video-005"]
```

- **summary**: 배우 몸에 카메라를 고정해 인물은 정지한 듯 보이고 배경만 어지럽게 흐르는 촬영 기법
- **why**: 공황·취기·극심한 압박감 같은 주관적 혼란을 압도적 몰입감으로 표현한다
- **example**: 인파 속 불안한 주인공에 고정된 Snorricam 샷 연출 가이드를 써줘
- **prompt**: 인파 속 불안한 주인공에 고정된 Snorricam 샷 연출 가이드를 써줘

### Leitmotif — 라이트모티프

```yaml
id: video-098
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "영상사운드"
term: "Leitmotif"
ko: "라이트모티프"
bespoke: false
visual_template: loop
original: false
labels: ["고유 테마", "상황별 변주", "정체성 각인"]
tags: ["영상제작", "영상사운드", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-024", "video-096", "video-043"]
```

- **summary**: 특정 인물·브랜드·개념과 짝지어 영상 곳곳에 변주하며 반복하는 고유 음악 테마
- **why**: 장면이 바뀌어도 청각적 정체성과 정서적 복선을 일관되게 각인시킨다
- **example**: 브랜드 핵심 가치가 나올 때마다 변주되는 Leitmotif 멜로디 구성을 짜줘
- **prompt**: 브랜드 핵심 가치가 나올 때마다 변주되는 Leitmotif 멜로디 구성을 짜줘

### Day for night — 데이 포 나이트

```yaml
id: video-099
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Day for night"
ko: "데이 포 나이트"
bespoke: false
visual_template: beforeafter
original: false
labels: ["낮 촬영", "저노출·청색", "밤 장면"]
tags: ["영상제작", "컬러·조명", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-100", "video-094", "video-006"]
```

- **summary**: 낮에 촬영한 장면을 노출·색 보정으로 밤처럼 보이게 만드는 기법
- **why**: "밤 장면" 대신 푸른 톤·저노출·하이라이트 억제 같은 구체적 보정 지시를 끌어낸다
- **example**: 한낮 주차장 컷을 Day for night로 보정해 달빛 아래 장면처럼 만들어줘
- **prompt**: 한낮 주차장 컷을 Day for night로 보정해 달빛 아래 장면처럼 만들어줘

### Contre-jour — 콩트르주르(역광 구도)

```yaml
id: video-100
collection: bootstrap
domain: video
domain_ko: "영상제작"
subdomain: "컬러·조명"
term: "Contre-jour"
ko: "콩트르주르(역광 구도)"
bespoke: false
visual_template: focus
original: false
labels: ["뒤쪽 광원", "실루엣", "빛 테두리"]
tags: ["영상제작", "컬러·조명", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["video-006", "video-099", "video-016"]
```

- **summary**: 광원을 피사체 뒤에 두고 정면으로 찍어 실루엣과 빛 테두리를 강조하는 구도
- **why**: "분위기 있게" 대신 역광 실루엣·플레어·윤곽광이라는 명확한 화면 설계를 얻는다
- **example**: 해 질 녘 Contre-jour 구도로 두 인물의 실루엣만 보이게 연출해줘
- **prompt**: 해 질 녘 Contre-jour 구도로 두 인물의 실루엣만 보이게 연출해줘

## 03. 기타 콘텐츠제작 (content) — 100개

> UX·인터랙션, 정보 디자인, 타이포·그래픽, 글쓰기·카피, 프레젠테이션, 게임 디자인, 오디오

### Progressive disclosure ★ — 점진적 공개

```yaml
id: content-001
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Progressive disclosure"
ko: "점진적 공개"
bespoke: true
visual_template: layers
original: true
labels: ["핵심 표시", "상세 열기", "고급 설정"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "층 쌓기", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["content-003", "content-074", "content-011"]
```

- **summary**: 핵심 정보만 먼저 보이고 세부 옵션은 필요 시 단계적으로 여는 설계.
- **why**: AI가 모든 옵션을 한 화면에 쏟아내지 않고 계층형 UI를 설계한다.
- **example**: 대출 한도 조회 폼을 Progressive disclosure 구조로 3단계 화면으로 나눠줘.
- **prompt**: 대출 한도 조회 폼을 Progressive disclosure 구조로 3단계 화면으로 나눠줘.

### Information scent ★ — 정보의 향기

```yaml
id: content-002
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Information scent"
ko: "정보의 향기"
bespoke: true
visual_template: flow
original: true
labels: ["단서 인지", "경로 예측", "목표 도달"]
tags: ["기타 콘텐츠제작", "정보 디자인", "흐름", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["content-004", "content-066", "content-010"]
```

- **summary**: 링크나 메뉴명만으로 원하는 정보가 뒤에 있을지 직감하게 하는 단서 강도.
- **why**: 모호한 메뉴명 대신 클릭 결과를 예측할 수 있는 명확한 레이블을 얻는다.
- **example**: 앱 메뉴의 Information scent를 높여 이체 한도 변경 경로를 개선해줘.
- **prompt**: 앱 메뉴의 Information scent를 높여 이체 한도 변경 경로를 개선해줘.

### Perceived latency ★ — 체감 지연 시간

```yaml
id: content-003
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Perceived latency"
ko: "체감 지연 시간"
bespoke: true
visual_template: compare
original: true
labels: ["실제 지연", "체감 지연"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "나란히 비교", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["content-011", "content-001", "content-017"]
```

- **summary**: 실제 처리 시간과 별개로 사용자가 기다린다고 느끼는 심리적 대기 시간.
- **why**: 단순 로딩 스피너 대신 진행감과 즉각 피드백을 주는 대기 UX를 제안받는다.
- **example**: 송금 승인 화면의 Perceived latency를 줄이는 대기 상태 UI를 설계해줘.
- **prompt**: 송금 승인 화면의 Perceived latency를 줄이는 대기 상태 UI를 설계해줘.

### Cognitive load — 인지 부하

```yaml
id: content-004
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Cognitive load"
ko: "인지 부하"
bespoke: false
visual_template: beforeafter
original: false
labels: ["정보 과부하", "핵심 정제"]
tags: ["기타 콘텐츠제작", "정보 디자인", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-010", "content-002", "content-012"]
```

- **summary**: 정보를 이해하고 판단하는 데 소모되는 작업 기억의 정신적 부담량.
- **why**: 불필요한 선택지·문장·시각 요소를 덜어낸 간결한 화면과 문서를 얻는다.
- **example**: 금융 상품 비교표의 Cognitive load를 낮추도록 항목과 구조를 정리해줘.
- **prompt**: 금융 상품 비교표의 Cognitive load를 낮추도록 항목과 구조를 정리해줘.

### Visual hierarchy — 시각적 위계

```yaml
id: content-005
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Visual hierarchy"
ko: "시각적 위계"
bespoke: true
visual_template: stack
original: false
labels: ["1차 핵심", "2차 보조", "3차 메타"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "스택", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-016", "content-086", "content-023"]
```

- **summary**: 크기·굵기·색상·위치 차이로 시선이 이동하는 순서를 설계하는 원리.
- **why**: 모든 요소가 평등하게 나열되는 밋밋한 시안을 탈피해 시선 흐름이 산다.
- **example**: 계좌 요약 카드의 Visual hierarchy를 잔액·계좌번호·버튼 순으로 잡아줘.
- **prompt**: 계좌 요약 카드의 Visual hierarchy를 잔액·계좌번호·버튼 순으로 잡아줘.

### BLUF — 결론 선제시

```yaml
id: content-006
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "BLUF"
ko: "결론 선제시"
bespoke: true
visual_template: stack
original: false
labels: ["핵심 결론", "주요 근거", "세부 배경"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "스택", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-009", "content-097", "content-013"]
```

- **summary**: 첫 문장에 핵심 결론과 요청 사항을 단도직입적으로 밝히는 글쓰기 방식.
- **why**: AI 특유의 장황한 서론을 잘라내고 실무 보고에 바로 쓸 문서를 만든다.
- **example**: 장애 사후 분석 메일을 BLUF 방식으로 첫 2줄에 결론부터 써줘.
- **prompt**: 장애 사후 분석 메일을 BLUF 방식으로 첫 2줄에 결론부터 써줘.

### Microcopy — 마이크로카피

```yaml
id: content-007
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Microcopy"
ko: "마이크로카피"
bespoke: false
visual_template: focus
original: false
labels: ["화면 맥락", "짧은 안내", "행동 유도"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-015", "content-070", "content-022"]
```

- **summary**: 버튼·툴팁·오류 안내 등 인터페이스 곳곳에서 행동을 돕는 짧은 기능 문구.
- **why**: 기계적인 시스템 문구 대신 불안을 덜고 행동을 이끄는 세밀한 카피가 나온다.
- **example**: 카드 해지 확인 팝업의 Microcopy를 오해 없게 3가지 안으로 작성해줘.
- **prompt**: 카드 해지 확인 팝업의 Microcopy를 오해 없게 3가지 안으로 작성해줘.

### Action title — 결론형 제목

```yaml
id: content-008
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Action title"
ko: "결론형 제목"
bespoke: false
visual_template: beforeafter
original: false
labels: ["주제형 제목", "결론형 제목"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-020", "content-100", "content-029"]
```

- **summary**: 슬라이드 상단에 주제가 아닌 이 장표가 말하는 핵심 결론을 적는 방식.
- **why**: 제목만 훑어도 전체 논리가 통하는 컨설팅 수준의 발표 장표를 얻는다.
- **example**: 분기 실적 장표 제목을 단순 항목명 대신 Action title로 고쳐줘.
- **prompt**: 분기 실적 장표 제목을 단순 항목명 대신 Action title로 고쳐줘.

### Pyramid Principle — 피라미드 원칙

```yaml
id: content-009
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Pyramid Principle"
ko: "피라미드 원칙"
bespoke: false
visual_template: branch
original: false
labels: ["핵심 주장", "근거 그룹", "세부 팩트"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-013", "content-006", "content-014"]
```

- **summary**: 최상위 결론을 먼저 세우고 이를 받치는 근거를 계층적으로 펼치는 논리 구조.
- **why**: 근거가 뒤섞이지 않고 임원 설득에 맞는 논리적 보고서 뼈대를 생성한다.
- **example**: 신규 인증 도입 제안서를 Pyramid Principle 구조로 목차부터 짜줘.
- **prompt**: 신규 인증 도입 제안서를 Pyramid Principle 구조로 목차부터 짜줘.

### Data-ink ratio — 데이터-잉크 비율

```yaml
id: content-010
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Data-ink ratio"
ko: "데이터-잉크 비율"
bespoke: true
visual_template: beforeafter
original: false
labels: ["과잉 장식", "데이터 집중"]
tags: ["기타 콘텐츠제작", "정보 디자인", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-012", "content-004", "content-021"]
```

- **summary**: 차트에서 장식을 빼고 실제 데이터 표현에 쓰인 잉크 비중을 높이는 원칙.
- **why**: 불필요한 격자·배경·테두리를 제거한 선명한 차트 설계를 유도한다.
- **example**: 월별 연체율 그래프의 Data-ink ratio를 높이도록 시각 요소를 정리해줘.
- **prompt**: 월별 연체율 그래프의 Data-ink ratio를 높이도록 시각 요소를 정리해줘.

### Affordance — 어포던스

```yaml
id: content-011
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Affordance"
ko: "어포던스"
bespoke: false
visual_template: focus
original: false
labels: ["형태 단서", "조작 유도"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-017", "content-003", "content-018"]
```

- **summary**: 대상의 형태와 성질만으로 어떤 조작이 가능한지 직관적으로 드러내는 특성.
- **why**: 설명서 없이도 눌러보고 끌고 싶게 만드는 자연스러운 인터페이스 설계를 얻는다.
- **example**: 한도 조절 슬라이더에 Affordance가 잘 드러나도록 인터랙션을 설계해줘.
- **prompt**: 한도 조절 슬라이더에 Affordance가 잘 드러나도록 인터랙션을 설계해줘.

### Mental model — 멘탈 모델

```yaml
id: content-012
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Mental model"
ko: "멘탈 모델"
bespoke: false
visual_template: compare
original: false
labels: ["시스템 구조", "사용자 인식"]
tags: ["기타 콘텐츠제작", "정보 디자인", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-021", "content-010", "content-027"]
```

- **summary**: 사용자가 시스템 작동 방식에 대해 머릿속에 이미 갖고 있는 이해 구조.
- **why**: 개발자 내부 DB 구조가 아니라 사용자 사고방식에 맞춘 메뉴와 흐름을 짠다.
- **example**: 초보 투자자의 Mental model에 맞게 주식 주문 화면의 용어와 순서를 바꿔줘.
- **prompt**: 초보 투자자의 Mental model에 맞게 주식 주문 화면의 용어와 순서를 바꿔줘.

### MECE — 상호 배타·전체 포괄

```yaml
id: content-013
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "MECE"
ko: "상호 배타·전체 포괄"
bespoke: false
visual_template: grid
original: false
labels: ["중복 제거", "누락 방지", "완전 분할"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-014", "content-009", "content-026"]
```

- **summary**: 분류 항목끼리 서로 겹치지 않고 빠짐없이 전체를 덮도록 나누는 원칙.
- **why**: AI가 분류표나 분석 항목을 뽑을 때 중복과 누락을 구조적으로 방지한다.
- **example**: 결제 실패 원인을 MECE 원칙에 맞춰 4개 대분류로 정리해줘.
- **prompt**: 결제 실패 원인을 MECE 원칙에 맞춰 4개 대분류로 정리해줘.

### Inverted pyramid — 역피라미드 구조

```yaml
id: content-014
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Inverted pyramid"
ko: "역피라미드 구조"
bespoke: false
visual_template: stack
original: false
labels: ["핵심 사실", "주요 상세", "배경 참고"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-026", "content-013", "content-045"]
```

- **summary**: 가장 중요한 핵심 사실을 맨 위에 두고 중요도 순으로 세부 내용을 잇는 구성.
- **why**: 독자가 중간에 이탈해도 핵심 전달이 끝나는 공지·보도자료를 생성한다.
- **example**: 긴급 점검 공지문을 Inverted pyramid 구조로 작성해줘.
- **prompt**: 긴급 점검 공지문을 Inverted pyramid 구조로 작성해줘.

### Scannability — 스캔 용이성

```yaml
id: content-015
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Scannability"
ko: "스캔 용이성"
bespoke: false
visual_template: beforeafter
original: false
labels: ["빽빽한 줄글", "훑어보기 구조"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-022", "content-007", "content-025"]
```

- **summary**: 정독하지 않고 눈으로 훑어봐도 핵심이 바로 잡히는 문장과 레이아웃 특성.
- **why**: 빽빽한 줄글 대신 소제목·목록·굵은 키워드가 살아있는 문서를 얻는다.
- **example**: 이 약관 요약 안내문의 Scannability를 높여 10초 안에 읽히게 고쳐줘.
- **prompt**: 이 약관 요약 안내문의 Scannability를 높여 10초 안에 읽히게 고쳐줘.

### Gestalt principles — 게슈탈트 원리

```yaml
id: content-016
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Gestalt principles"
ko: "게슈탈트 원리"
bespoke: true
visual_template: grid
original: false
labels: ["근접성", "유사성", "연속성", "폐쇄성"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "격자 정렬", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-023", "content-005", "content-030"]
```

- **summary**: 근접·유사·연속성으로 뇌가 요소를 자연스럽게 그룹으로 묶어 지각하는 법칙.
- **why**: 구분선을 남발하지 않고 여백과 정렬만으로 깔끔한 그룹핑을 제안받는다.
- **example**: Gestalt principles의 근접성을 적용해 계좌 설정 화면의 구분선을 줄여줘.
- **prompt**: Gestalt principles의 근접성을 적용해 계좌 설정 화면의 구분선을 줄여줘.

### Poka-yoke — 실수 방지 설계

```yaml
id: content-017
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Poka-yoke"
ko: "실수 방지 설계"
bespoke: false
visual_template: flow
original: false
labels: ["오류 위험", "제약 장치", "안전 완료"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-018", "content-011", "content-019"]
```

- **summary**: 사용자의 치명적 실수가 아예 발생하지 않도록 구조적으로 막는 제약 장치.
- **why**: 사후 경고문 대신 오입력과 오송금을 원천 차단하는 방어적 UX를 설계한다.
- **example**: 거액 이체 화면에 Poka-yoke를 적용해 계좌 오입력을 막는 방안을 짜줘.
- **prompt**: 거액 이체 화면에 Poka-yoke를 적용해 계좌 오입력을 막는 방안을 짜줘.

### Hick's law — 힉의 법칙

```yaml
id: content-018
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Hick's law"
ko: "힉의 법칙"
bespoke: true
visual_template: compare
original: false
labels: ["선택지 과다", "선택지 압축"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-019", "content-017", "content-024"]
```

- **summary**: 선택지 수가 늘수록 의사결정에 걸리는 시간이 로그 비례로 증가하는 법칙.
- **why**: 과도한 메뉴와 버튼을 줄이고 추천 옵션 중심으로 결정을 가속하는 설계를 얻는다.
- **example**: Hick's law 관점에서 12개인 보험 상품 필터를 핵심 기준으로 줄여줘.
- **prompt**: Hick's law 관점에서 12개인 보험 상품 필터를 핵심 기준으로 줄여줘.

### Fitts's law — 피츠의 법칙

```yaml
id: content-019
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Fitts's law"
ko: "피츠의 법칙"
bespoke: true
visual_template: focus
original: false
labels: ["거리 단축", "타깃 확대"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "초점", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-024", "content-018", "content-028"]
```

- **summary**: 조작 대상이 크고 현재 위치에서 가까울수록 빠르고 정확히 누를 수 있는 법칙.
- **why**: 모바일 엄지 영역과 핵심 CTA 크기·배치를 정교하게 최적화한 시안을 얻는다.
- **example**: Fitts's law를 반영해 모바일 송금 완료 버튼의 위치와 크기를 재배치해줘.
- **prompt**: Fitts's law를 반영해 모바일 송금 완료 버튼의 위치와 크기를 재배치해줘.

### Assertion-Evidence approach — 주장-근거 방식

```yaml
id: content-020
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Assertion-Evidence approach"
ko: "주장-근거 방식"
bespoke: false
visual_template: stack
original: false
labels: ["문장형 주장", "시각적 근거"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-029", "content-008", "content-036"]
```

- **summary**: 제목에 주장 한 문장을 두고 본문은 글머리 대신 시각 근거로 채우는 발표 기법.
- **why**: 텍스트로 가득한 뻔한 글머리 슬라이드 대신 설득력 높은 시각 장표를 얻는다.
- **example**: Assertion-Evidence approach로 클라우드 전환 보고 슬라이드 5장을 짜줘.
- **prompt**: Assertion-Evidence approach로 클라우드 전환 보고 슬라이드 5장을 짜줘.

### Chunking — 청킹

```yaml
id: content-021
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Chunking"
ko: "청킹"
bespoke: true
visual_template: grid
original: false
labels: ["단일 나열", "의미 묶음", "빠른 인지"]
tags: ["기타 콘텐츠제작", "정보 디자인", "격자 정렬", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-027", "content-012", "content-031"]
```

- **summary**: 긴 정보나 숫자를 의미 있는 3~5개 묶음으로 나눠 기억과 탐색을 돕는 기법.
- **why**: 긴 입력 폼이나 숫자 열을 부담 없이 읽히게 쪼개는 구조화를 정확히 지시한다.
- **example**: 16자리 계좌·카드 입력과 안내 문구에 Chunking을 적용해 가독성을 높여줘.
- **prompt**: 16자리 계좌·카드 입력과 안내 문구에 Chunking을 적용해 가독성을 높여줘.

### Front-loading — 핵심 전진 배치

```yaml
id: content-022
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Front-loading"
ko: "핵심 전진 배치"
bespoke: false
visual_template: focus
original: false
labels: ["핵심 선두", "보조 후치"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-025", "content-015", "content-033"]
```

- **summary**: 훑어보는 독자를 위해 문장·제목·버튼의 맨 앞머리에 핵심 단어를 두는 기법.
- **why**: 앞부분 2~3단어만 봐도 뜻이 통하는 날카로운 알림·제목 카피를 생성한다.
- **example**: 푸시 알림 5개를 Front-loading 원칙에 맞춰 핵심 키워드가 맨 앞에 오게 고쳐줘.
- **prompt**: 푸시 알림 5개를 Front-loading 원칙에 맞춰 핵심 키워드가 맨 앞에 오게 고쳐줘.

### Tabular numerals — 고정폭 숫자

```yaml
id: content-023
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Tabular numerals"
ko: "고정폭 숫자"
bespoke: false
visual_template: compare
original: false
labels: ["가변폭 숫자", "고정폭 정렬"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-030", "content-016", "content-043"]
```

- **summary**: 숫자 0~9의 가로폭을 동일하게 맞춰 표와 금액의 자릿수를 수직 정렬하는 글리프.
- **why**: 금액 표와 실시간 시세판에서 숫자가 흔들리지 않는 금융급 타이포를 지정한다.
- **example**: 실시간 호가창과 거래 내역 표에 Tabular numerals 적용 가이드를 작성해줘.
- **prompt**: 실시간 호가창과 거래 내역 표에 Tabular numerals 적용 가이드를 작성해줘.

### Signifier — 시그니파이어

```yaml
id: content-024
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Signifier"
ko: "시그니파이어"
bespoke: false
visual_template: focus
original: false
labels: ["숨은 기능", "명확한 신호"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-028", "content-019", "content-032"]
```

- **summary**: 어디를 어떻게 조작해야 하는지 명시적으로 알려주는 시각·언어적 신호.
- **why**: 숨겨진 제스처나 눌리는지 모호한 요소에 명확한 조작 단서를 보강해준다.
- **example**: 좌우 스와이프가 가능한 카드 목록에 Signifier를 추가하는 방안을 제안해줘.
- **prompt**: 좌우 스와이프가 가능한 카드 목록에 Signifier를 추가하는 방안을 제안해줘.

### Plain language — 평이한 언어

```yaml
id: content-025
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Plain language"
ko: "평이한 언어"
bespoke: false
visual_template: beforeafter
original: false
labels: ["전문어 나열", "쉬운 표현"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-033", "content-022", "content-042"]
```

- **summary**: 전문 용어와 꼬인 문장을 걷어내 첫 읽기만으로 누구나 이해하게 쓰는 원칙.
- **why**: 어려운 금융·법률 문구를 고객이 오해 없이 이해하는 친절한 문장으로 바꾼다.
- **example**: 연체 이자 산정 안내문을 Plain language 원칙에 맞춰 쉽게 다듬어줘.
- **prompt**: 연체 이자 산정 안내문을 Plain language 원칙에 맞춰 쉽게 다듬어줘.

### SCQA framework — SCQA 프레임워크

```yaml
id: content-026
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "SCQA framework"
ko: "SCQA 프레임워크"
bespoke: false
visual_template: flow
original: false
labels: ["상황", "문제 전개", "질문", "해답"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-045", "content-014", "content-052"]
```

- **summary**: 상황·문제 전개·핵심 질문·해답 순으로 설득력 있는 도입부를 설계하는 틀.
- **why**: 배경 설명이 길어지지 않고 읽는 즉시 공감과 호기심을 당기는 도입부를 얻는다.
- **example**: 레거시 시스템 개편 기획서 도입부를 SCQA framework로 작성해줘.
- **prompt**: 레거시 시스템 개편 기획서 도입부를 SCQA framework로 작성해줘.

### Signal-to-noise ratio — 신호 대 잡음비

```yaml
id: content-027
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Signal-to-noise ratio"
ko: "신호 대 잡음비"
bespoke: false
visual_template: compare
original: false
labels: ["잡음 과다", "신호 집중"]
tags: ["기타 콘텐츠제작", "정보 디자인", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-031", "content-021", "content-035"]
```

- **summary**: 화면이나 문서에서 핵심 정보(신호)가 부차적 장식(잡음)보다 차지하는 비중.
- **why**: 배지·아이콘·경고문이 난립한 화면에서 진짜 중요한 지표만 또렷이 남긴다.
- **example**: 관제 대시보드의 Signal-to-noise ratio를 높이도록 불필요한 위젯을 정리해줘.
- **prompt**: 관제 대시보드의 Signal-to-noise ratio를 높이도록 불필요한 위젯을 정리해줘.

### Empty state — 빈 상태 화면

```yaml
id: content-028
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Empty state"
ko: "빈 상태 화면"
bespoke: false
visual_template: flow
original: false
labels: ["데이터 없음", "맥락 안내", "첫 행동 유도"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-032", "content-024", "content-037"]
```

- **summary**: 표시할 데이터가 아직 없을 때 상황 설명과 첫 행동을 유도하는 화면 설계.
- **why**: 막막한 공백 대신 신규 사용자의 첫 전환을 자연스럽게 끌어내는 화면을 얻는다.
- **example**: 거래 내역이 없는 신규 고객용 Empty state 문구와 CTA 구성을 짜줘.
- **prompt**: 거래 내역이 없는 신규 고객용 Empty state 문구와 CTA 구성을 짜줘.

### Slideument — 슬라이듀먼트

```yaml
id: content-029
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Slideument"
ko: "슬라이듀먼트"
bespoke: false
visual_template: beforeafter
original: false
labels: ["문서형 장표", "발표·문서 분리"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-036", "content-020", "content-040"]
```

- **summary**: 발표 슬라이드와 배포 문서를 억지로 합쳐 둘 다 망치는 문서형 장표 안티패턴.
- **why**: AI가 슬라이드에 줄글을 빼곡히 채우는 습관을 막고 발표용 장표를 분리한다.
- **example**: 이 보고서 초안이 Slideument가 되지 않게 발표 장표와 별첨 문서로 나눠줘.
- **prompt**: 이 보고서 초안이 Slideument가 되지 않게 발표 장표와 별첨 문서로 나눠줘.

### Negative space — 네거티브 스페이스

```yaml
id: content-030
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Negative space"
ko: "네거티브 스페이스"
bespoke: false
visual_template: focus
original: false
labels: ["여백 확보", "핵심 부각"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-043", "content-023", "content-050"]
```

- **summary**: 요소 사이의 의도적인 빈 공간으로 시선 집중과 고급감을 만드는 설계 기법.
- **why**: 여백을 빈칸으로 채우려는 경향을 막고 숨 쉬는 세련된 레이아웃을 유도한다.
- **example**: 프리미엄 카드 소개 페이지에 Negative space를 살린 레이아웃 가이드를 짜줘.
- **prompt**: 프리미엄 카드 소개 페이지에 Negative space를 살린 레이아웃 가이드를 짜줘.

### Chartjunk — 차트 정크

```yaml
id: content-031
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Chartjunk"
ko: "차트 정크"
bespoke: false
visual_template: beforeafter
original: false
labels: ["장식 과잉", "명료한 차트"]
tags: ["기타 콘텐츠제작", "정보 디자인", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-035", "content-027", "content-039"]
```

- **summary**: 3D 효과·화려한 배경 등 데이터 해석을 오히려 방해하는 차트의 불필요한 장식.
- **why**: 시각화 제안에서 과잉 연출을 배제하고 정확한 데이터 읽기에 집중하게 만든다.
- **example**: 이 매출 차트 시안에서 Chartjunk 요소를 찾아 제거 목록을 정리해줘.
- **prompt**: 이 매출 차트 시안에서 Chartjunk 요소를 찾아 제거 목록을 정리해줘.

### Peak-end rule — 피크-엔드 법칙

```yaml
id: content-032
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Peak-end rule"
ko: "피크-엔드 법칙"
bespoke: true
visual_template: wave
original: false
labels: ["시작", "강렬한 정점", "기억 남는 끝"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-037", "content-028", "content-038"]
```

- **summary**: 전체 경험의 기억은 가장 강렬한 정점과 마지막 순간의 인상이 결정한다는 원리.
- **why**: 모든 단계를 평이하게 꾸미는 대신 핵심 전환과 완료 순간에 자원을 집중한다.
- **example**: 계좌 개설 여정에 Peak-end rule을 적용해 완료 화면의 인상을 강화해줘.
- **prompt**: 계좌 개설 여정에 Peak-end rule을 적용해 완료 화면의 인상을 강화해줘.

### Curse of knowledge — 지식의 저주

```yaml
id: content-033
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Curse of knowledge"
ko: "지식의 저주"
bespoke: false
visual_template: compare
original: false
labels: ["전문가 전제", "초보자 눈높이"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-042", "content-025", "content-044"]
```

- **summary**: 전문가가 초보자의 무지 상태를 상상하지 못해 설명을 어렵게 만드는 인지 편향.
- **why**: 개발자·금융 실무자 시선의 생략된 전제를 찾아내 초보자 눈높이로 풀어준다.
- **example**: API 연동 가이드에서 Curse of knowledge로 전제가 빠진 부분을 짚어줘.
- **prompt**: API 연동 가이드에서 Curse of knowledge로 전제가 빠진 부분을 짚어줘.

### Coyote time ★ — 코요테 타임

```yaml
id: content-034
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Coyote time"
ko: "코요테 타임"
bespoke: true
visual_template: timeline
original: true
labels: ["발판 이탈", "유예 구간", "점프 허용"]
tags: ["기타 콘텐츠제작", "게임 디자인", "시간선", "전용 애니메이션", "원문 12개"]
source: "@poteto 원문 게시글"
related_ids: ["content-049", "content-096", "content-056"]
```

- **summary**: 발판 끝을 벗어난 직후 짧은 찰나에도 점프를 허용해 조작감을 살리는 유예 시간.
- **why**: 엄격한 판정 대신 사람이 공정하고 쾌적하게 느끼는 관대한 조작 규칙을 설계한다.
- **example**: 미니게임 이벤트의 점프 판정에 Coyote time을 적용하는 규칙 명세를 써줘.
- **prompt**: 미니게임 이벤트의 점프 판정에 Coyote time을 적용하는 규칙 명세를 써줘.

### Preattentive attributes — 전주의적 속성

```yaml
id: content-035
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Preattentive attributes"
ko: "전주의적 속성"
bespoke: false
visual_template: focus
original: false
labels: ["다수 배경", "시각 돌출", "즉각 포착"]
tags: ["기타 콘텐츠제작", "정보 디자인", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-039", "content-031", "content-046"]
```

- **summary**: 의식적으로 읽기 전에 색상·크기·위치만으로 0.2초 내 눈에 띄는 시각 단서.
- **why**: 복잡한 표와 차트에서 이상치나 핵심 지표를 즉각 포착하게 하는 강조 설계를 얻는다.
- **example**: Preattentive attributes로 이상 거래 행만 표에서 즉시 눈에 띄게 설계해줘.
- **prompt**: Preattentive attributes로 이상 거래 행만 표에서 즉시 눈에 띄게 설계해줘.

### Data storytelling — 데이터 스토리텔링

```yaml
id: content-036
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Data storytelling"
ko: "데이터 스토리텔링"
bespoke: false
visual_template: flow
original: false
labels: ["맥락 제시", "데이터 발견", "실행 제안"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-040", "content-029", "content-048"]
```

- **summary**: 단순 수치 나열 대신 맥락·변화·시사점을 서사로 엮어 의사결정을 이끄는 기법.
- **why**: 숫자만 나열하는 건조한 요약에서 벗어나 행동으로 이어지는 발표 구성을 얻는다.
- **example**: 이탈률 지표를 Data storytelling 구조로 엮어 개선안 발표 흐름을 짜줘.
- **prompt**: 이탈률 지표를 Data storytelling 구조로 엮어 개선안 발표 흐름을 짜줘.

### Jakob's law — 야콥의 법칙

```yaml
id: content-037
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Jakob's law"
ko: "야콥의 법칙"
bespoke: false
visual_template: compare
original: false
labels: ["익숙한 패턴", "낯선 설계"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-038", "content-032", "content-041"]
```

- **summary**: 사용자는 다른 서비스에서 익힌 익숙한 인터페이스 방식대로 작동하길 기대한다.
- **why**: 과도한 독창성 대신 학습 비용이 낮은 업계 표준 UI 패턴을 선택하게 유도한다.
- **example**: Jakob's law 기준으로 우리 앱의 하단 탭 구성이 낯선 지점을 점검해줘.
- **prompt**: Jakob's law 기준으로 우리 앱의 하단 탭 구성이 낯선 지점을 점검해줘.

### Doherty threshold — 도허티 임계값

```yaml
id: content-038
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Doherty threshold"
ko: "도허티 임계값"
bespoke: false
visual_template: timeline
original: false
labels: ["입력", "400ms 이내", "몰입 유지"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-041", "content-037", "content-047"]
```

- **summary**: 시스템 응답이 400ms 이내일 때 사용자 몰입과 생산성이 유지된다는 기준.
- **why**: 응답 시간 구간별(즉시·단기·장기)로 알맞은 피드백 전략을 정교하게 나눈다.
- **example**: Doherty threshold를 기준으로 조회 응답 시간별 UX 피드백 정책을 짜줘.
- **prompt**: Doherty threshold를 기준으로 조회 응답 시간별 UX 피드백 정책을 짜줘.

### Small multiples — 소형 다중 차트

```yaml
id: content-039
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Small multiples"
ko: "소형 다중 차트"
bespoke: false
visual_template: grid
original: false
labels: ["동일 축", "반복 배치", "패턴 비교"]
tags: ["기타 콘텐츠제작", "정보 디자인", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-046", "content-035", "content-051"]
```

- **summary**: 같은 축과 형식을 공유하는 작은 차트를 나란히 배치해 패턴을 비교하는 기법.
- **why**: 선이 얽힌 스파게티 차트 대신 한눈에 비교되는 깔끔한 다변량 시각화를 얻는다.
- **example**: 지점별 1년 실적 추이를 겹친 선 대신 Small multiples 구조로 재설계해줘.
- **prompt**: 지점별 1년 실적 추이를 겹친 선 대신 Small multiples 구조로 재설계해줘.

### What-So What-Now What — 현상-의미-실행 구조

```yaml
id: content-040
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "What-So What-Now What"
ko: "현상-의미-실행 구조"
bespoke: false
visual_template: flow
original: false
labels: ["현상", "시사점", "실행안"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-048", "content-036", "content-076"]
```

- **summary**: 사실(What), 시사점(So What), 다음 행동(Now What) 3단으로 보고를 정리하는 틀.
- **why**: 현상 나열에서 끝나지 않고 의사결정과 실행 계획까지 완결된 보고를 생성한다.
- **example**: 보안 점검 결과를 What-So What-Now What 구조로 3슬라이드에 정리해줘.
- **prompt**: 보안 점검 결과를 What-So What-Now What 구조로 3슬라이드에 정리해줘.

### Microinteraction — 마이크로인터랙션

```yaml
id: content-041
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Microinteraction"
ko: "마이크로인터랙션"
bespoke: false
visual_template: loop
original: false
labels: ["트리거", "규칙", "피드백", "모드"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-047", "content-038", "content-061"]
```

- **summary**: 토글·새로고침·송금 완료처럼 단일 행동을 완결하는 미세한 반응의 순환 설계.
- **why**: 트리거·규칙·피드백·반복 4요소까지 빠짐없이 챙긴 완성도 높은 인터랙션을 얻는다.
- **example**: 지문 인증 성공 시의 Microinteraction을 트리거와 피드백 중심으로 설계해줘.
- **prompt**: 지문 인증 성공 시의 Microinteraction을 트리거와 피드백 중심으로 설계해줘.

### Voice and tone matrix — 보이스·톤 매트릭스

```yaml
id: content-042
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Voice and tone matrix"
ko: "보이스·톤 매트릭스"
bespoke: false
visual_template: grid
original: false
labels: ["브랜드 보이스", "상황 맥락", "어조 조절"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-044", "content-033", "content-054"]
```

- **summary**: 브랜드 고유 목소리는 유지하되 상황과 사용자 감정에 따라 어조를 달리하는 표.
- **why**: 축하·오류·장애 등 맥락마다 어색하지 않은 일관된 톤의 카피를 대량 생성한다.
- **example**: 승인·거절·장애 상황별 금융 앱 Voice and tone matrix를 표로 만들어줘.
- **prompt**: 승인·거절·장애 상황별 금융 앱 Voice and tone matrix를 표로 만들어줘.

### Optical alignment — 시각적 정렬

```yaml
id: content-043
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Optical alignment"
ko: "시각적 정렬"
bespoke: false
visual_template: compare
original: false
labels: ["수치 정렬", "시각 보정"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-050", "content-030", "content-057"]
```

- **summary**: 수치상 중앙이 아니라 사람 눈의 착시를 보정해 균형 맞게 맞추는 미세 정렬.
- **why**: 재생 삼각형이나 둥근 아이콘이 묘하게 치우쳐 보이는 어색함을 정확히 잡아낸다.
- **example**: 원형 버튼 안 화살표 아이콘에 Optical alignment를 적용하는 보정 기준을 써줘.
- **prompt**: 원형 버튼 안 화살표 아이콘에 Optical alignment를 적용하는 보정 기준을 써줘.

### Content-first design — 콘텐츠 우선 설계

```yaml
id: content-044
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Content-first design"
ko: "콘텐츠 우선 설계"
bespoke: false
visual_template: flow
original: false
labels: ["핵심 메시지", "정보 구조", "UI 배치"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-054", "content-042", "content-063"]
```

- **summary**: 더미 텍스트 대신 실제 전달할 문구와 정보 구조를 먼저 확정한 뒤 UI를 짜는 방식.
- **why**: 예쁜 빈 틀에 문구를 억지로 구겨 넣는 오류를 막고 정보 중심의 화면을 얻는다.
- **example**: 신규 예금 상품 상세 화면을 Content-first design 방식으로 문구 구조부터 짜줘.
- **prompt**: 신규 예금 상품 상세 화면을 Content-first design 방식으로 문구 구조부터 짜줘.

### Show, don't tell — 설명 대신 묘사

```yaml
id: content-045
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Show, don't tell"
ko: "설명 대신 묘사"
bespoke: false
visual_template: beforeafter
original: false
labels: ["추상 설명", "구체 묘사"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-052", "content-026", "content-053"]
```

- **summary**: 추상적 형용사 대신 구체적 장면·수치·행동으로 독자가 직접 느끼게 쓰는 기법.
- **why**: '혁신적이고 편리한' 같은 공허한 미사여구를 없애고 설득력 있는 문장을 만든다.
- **example**: 앱 개편 홍보 문구를 Show, don't tell 원칙으로 구체적 사용 장면으로 바꿔줘.
- **prompt**: 앱 개편 홍보 문구를 Show, don't tell 원칙으로 구체적 사용 장면으로 바꿔줘.

### Faceted navigation — 패싯 내비게이션

```yaml
id: content-046
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Faceted navigation"
ko: "패싯 내비게이션"
bespoke: false
visual_template: branch
original: false
labels: ["전체 목록", "다중 속성", "정밀 결과"]
tags: ["기타 콘텐츠제작", "정보 디자인", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-051", "content-039", "content-062"]
```

- **summary**: 기간·금액·유형 등 여러 독립 속성을 조합해 방대한 목록을 좁히는 탐색 구조.
- **why**: 단일 카테고리 트리의 한계를 넘어 사용자가 원하는 조건으로 즉시 찾는 UX를 짠다.
- **example**: 거래 내역 조회에 Faceted navigation을 도입할 때 핵심 속성 5가지를 설계해줘.
- **prompt**: 거래 내역 조회에 Faceted navigation을 도입할 때 핵심 속성 5가지를 설계해줘.

### Dark pattern — 다크 패턴

```yaml
id: content-047
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Dark pattern"
ko: "다크 패턴"
bespoke: false
visual_template: beforeafter
original: false
labels: ["기만 유도", "투명 선택"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-061", "content-041", "content-069"]
```

- **summary**: 사용자를 속이거나 압박해 원치 않는 동의나 결제를 유도하는 기만적 UI 수법.
- **why**: 규제 리스크와 고객 불신을 부르는 기만 요소를 사전에 감사하고 정직하게 고친다.
- **example**: 마케팅 수신 동의 팝업에 Dark pattern으로 오해받을 요소가 있는지 점검해줘.
- **prompt**: 마케팅 수신 동의 팝업에 Dark pattern으로 오해받을 요소가 있는지 점검해줘.

### Rule of three — 3의 법칙

```yaml
id: content-048
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Rule of three"
ko: "3의 법칙"
bespoke: false
visual_template: grid
original: false
labels: ["핵심 1", "핵심 2", "핵심 3"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-076", "content-040", "content-094"]
```

- **summary**: 핵심 메시지·사례·구조를 세 가지로 묶어 기억력과 리듬감을 극대화하는 원칙.
- **why**: 장황한 7~8개 나열을 청중이 오래 기억하는 탄탄한 3축 메시지로 압축한다.
- **example**: 보안 아키텍처 발표의 핵심 가치를 Rule of three로 3가지 축으로 묶어줘.
- **prompt**: 보안 아키텍처 발표의 핵심 가치를 Rule of three로 3가지 축으로 묶어줘.

### Core gameplay loop — 코어 루프

```yaml
id: content-049
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Core gameplay loop"
ko: "코어 루프"
bespoke: false
visual_template: loop
original: false
labels: ["목표 행동", "즉시 보상", "성장·재도전"]
tags: ["기타 콘텐츠제작", "게임 디자인", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-056", "content-034", "content-065"]
```

- **summary**: 행동·보상·성장이 순환하며 플레이어의 지속적 몰입을 이끄는 핵심 반복 구조.
- **why**: 기능 나열식 게이미피케이션을 넘어 재방문을 만드는 탄탄한 순환 구조를 짠다.
- **example**: 출석·저축 미션 앱테크 기능의 Core gameplay loop를 3단계 순환으로 설계해줘.
- **prompt**: 출석·저축 미션 앱테크 기능의 Core gameplay loop를 3단계 순환으로 설계해줘.

### Modular scale — 모듈러 스케일

```yaml
id: content-050
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Modular scale"
ko: "모듈러 스케일"
bespoke: false
visual_template: stack
original: false
labels: ["기준 크기", "비율 곱셈", "조화 계층"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-057", "content-043", "content-067"]
```

- **summary**: 일정한 수학 비율로 제목과 본문 폰트 크기를 체계화해 조화를 만드는 수열.
- **why**: 임의의 픽셀 크기 대신 일관된 리듬과 위계가 살아있는 타이포 체계를 생성한다.
- **example**: 본문 16px 기준 1.25 비율의 Modular scale로 6단계 글자 크기 표를 짜줘.
- **prompt**: 본문 16px 기준 1.25 비율의 Modular scale로 6단계 글자 크기 표를 짜줘.

### Sparkline — 스파크라인

```yaml
id: content-051
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Sparkline"
ko: "스파크라인"
bespoke: false
visual_template: wave
original: false
labels: ["초소형 축약", "추세 포착"]
tags: ["기타 콘텐츠제작", "정보 디자인", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-062", "content-046", "content-066"]
```

- **summary**: 축과 눈금 없이 문장이나 표 안에 넣어 추세만 한눈에 보여주는 초소형 그래프.
- **why**: 큰 차트 없이도 테이블과 KPI 카드 안에서 시계열 변화를 직관적으로 보여준다.
- **example**: 종목 리스트 표에 Sparkline을 넣을 때 시점 강조와 색상 규칙을 설계해줘.
- **prompt**: 종목 리스트 표에 Sparkline을 넣을 때 시점 강조와 색상 규칙을 설계해줘.

### Steelmanning — 스틸매닝

```yaml
id: content-052
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Steelmanning"
ko: "스틸매닝"
bespoke: false
visual_template: compare
original: false
labels: ["최강 반론", "정교한 재반박"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-053", "content-045", "content-058"]
```

- **summary**: 상대 주장을 가장 강력한 형태로 먼저 공정하게 세운 뒤 반박하는 논증 기법.
- **why**: 한쪽만 두둔하는 편향된 글을 막고 반론까지 선제 방어한 설득 문서를 만든다.
- **example**: 모노리스 유지 입장을 Steelmanning으로 정리한 뒤 MSA 전환 논리를 써줘.
- **prompt**: 모노리스 유지 입장을 Steelmanning으로 정리한 뒤 MSA 전환 논리를 써줘.

### PAS framework — PAS 카피 공식

```yaml
id: content-053
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "PAS framework"
ko: "PAS 카피 공식"
bespoke: false
visual_template: flow
original: false
labels: ["문제 제기", "고통 심화", "해결 제시"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-058", "content-052", "content-059"]
```

- **summary**: 문제 제기(Problem)·고통 심화(Agitate)·해결책(Solution) 순의 설득 카피 공식.
- **why**: 기능 스펙만 나열하는 소개글 대신 독자의 공감을 찌르는 전환용 카피를 얻는다.
- **example**: 자동 환전 알림 기능 소개 배너를 PAS framework로 3문장 작성해줘.
- **prompt**: 자동 환전 알림 기능 소개 배너를 PAS framework로 3문장 작성해줘.

### Controlled vocabulary — 통제 어휘

```yaml
id: content-054
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Controlled vocabulary"
ko: "통제 어휘"
bespoke: false
visual_template: branch
original: false
labels: ["혼재된 동의어", "단일 표준어"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-063", "content-044", "content-070"]
```

- **summary**: 하나의 개념에 하나의 표준 용어만 허용해 화면과 문서 간 혼선을 막는 어휘 체계.
- **why**: 이체·송금·출금처럼 뒤섞인 동의어를 정리해 일관된 서비스 언어를 구축한다.
- **example**: 금융 앱의 입출금 관련 용어를 Controlled vocabulary 표로 통일 기준을 잡아줘.
- **prompt**: 금융 앱의 입출금 관련 용어를 Controlled vocabulary 표로 통일 기준을 잡아줘.

### Audio ducking — 오디오 더킹

```yaml
id: content-055
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Audio ducking"
ko: "오디오 더킹"
bespoke: true
visual_template: wave
original: false
labels: ["음성 감지", "배경음 감쇄", "원음 복귀"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-064", "content-099", "content-072"]
```

- **summary**: 목소리나 내레이션이 나올 때 배경음악 음량을 자동으로 낮춰 명료도를 살리는 기법.
- **why**: 배경음이 말을 덮지 않는 깔끔한 팟캐스트·안내 음성 믹싱 지침을 구체적으로 얻는다.
- **example**: 사내 팟캐스트 인트로에서 Audio ducking의 감쇄 폭과 전환 시간 기준을 짜줘.
- **prompt**: 사내 팟캐스트 인트로에서 Audio ducking의 감쇄 폭과 전환 시간 기준을 짜줘.

### Flow channel — 몰입 채널

```yaml
id: content-056
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Flow channel"
ko: "몰입 채널"
bespoke: false
visual_template: flow
original: false
labels: ["불안 구간", "몰입 채널", "지루함 구간"]
tags: ["기타 콘텐츠제작", "게임 디자인", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-065", "content-049", "content-077"]
```

- **summary**: 과제 난이도와 사용자 실력이 균형을 이뤄 지루함도 불안도 없는 최적 경험 구간.
- **why**: 너무 쉬워 지루하거나 너무 어려워 이탈하는 구간을 피한 단계 설계를 얻는다.
- **example**: 신규 온보딩 미션을 Flow channel 안에 머물도록 난이도 단계를 설계해줘.
- **prompt**: 신규 온보딩 미션을 Flow channel 안에 머물도록 난이도 단계를 설계해줘.

### 60-30-10 rule — 60-30-10 배색 법칙

```yaml
id: content-057
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "60-30-10 rule"
ko: "60-30-10 배색 법칙"
bespoke: false
visual_template: grid
original: false
labels: ["주조 60%", "보조 30%", "강조 10%"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-067", "content-050", "content-068"]
```

- **summary**: 주조색 60%, 보조색 30%, 강조색 10% 비율로 시각 균형을 잡는 배색 원칙.
- **why**: 알록달록 산만한 팔레트를 막고 강조 버튼이 확실히 사는 절제된 색 배분을 얻는다.
- **example**: 신뢰감 있는 뱅킹 대시보드에 60-30-10 rule을 적용한 컬러 팔레트를 짜줘.
- **prompt**: 신뢰감 있는 뱅킹 대시보드에 60-30-10 rule을 적용한 컬러 팔레트를 짜줘.

### Signposting — 사인포스팅

```yaml
id: content-058
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Signposting"
ko: "사인포스팅"
bespoke: false
visual_template: timeline
original: false
labels: ["이전 요약", "현재 위치", "다음 예고"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-059", "content-053", "content-075"]
```

- **summary**: 글의 전환점마다 지금 어디에 있고 다음 내용이 무엇인지 알려주는 안내 표현.
- **why**: 긴 기술 문서나 보고서에서도 독자가 길을 잃지 않고 맥락을 따라가게 만든다.
- **example**: 장문 아키텍처 제안서의 각 장 전환부에 Signposting 문장을 자연스럽게 넣어줘.
- **prompt**: 장문 아키텍처 제안서의 각 장 전환부에 Signposting 문장을 자연스럽게 넣어줘.

### Burying the lede — 핵심 묻기

```yaml
id: content-059
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Burying the lede"
ko: "핵심 묻기"
bespoke: false
visual_template: beforeafter
original: false
labels: ["핵심 매몰", "핵심 전면화"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-075", "content-058", "content-079"]
```

- **summary**: 가장 중요한 결론을 서론이나 배경 설명 뒤에 숨겨 독자의 집중을 놓치는 실수.
- **why**: 초안에서 진짜 핵심이 몇 번째 문단에 묻혀 있는지 진단해 맨 위로 끌어올린다.
- **example**: 내 주간 보고 초안에서 Burying the lede가 일어난 부분을 찾아 재구성해줘.
- **prompt**: 내 주간 보고 초안에서 Burying the lede가 일어난 부분을 찾아 재구성해줘.

### Hanging punctuation — 행잉 구두점

```yaml
id: content-060
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포그래피"
term: "Hanging punctuation"
ko: "행잉 구두점"
bespoke: false
visual_template: beforeafter
original: false
labels: ["따옴표 안쪽", "여백 밖으로", "정렬 일치"]
tags: ["기타 콘텐츠제작", "타이포그래피", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: []
```

- **summary**: 따옴표·구두점을 본문 여백 밖으로 내밀어 글줄의 시각적 정렬을 맞추는 조판 기법
- **why**: 인용문·제목의 정렬이 미세하게 어긋나는 문제를 정확히 짚어 고치게 한다
- **example**: 랜딩 페이지 인용 블록에 Hanging punctuation을 적용해 왼쪽 정렬을 맞춰줘
- **prompt**: 랜딩 페이지 인용 블록에 Hanging punctuation을 적용해 왼쪽 정렬을 맞춰줘

### Zeigarnik effect — 자이가르닉 효과

```yaml
id: content-061
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Zeigarnik effect"
ko: "자이가르닉 효과"
bespoke: false
visual_template: timeline
original: false
labels: ["진행 시작", "미완성 인지", "완료 동기"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-069", "content-047", "content-074"]
```

- **summary**: 끝내지 못한 미완성 과업이 완료한 일보다 기억에 더 오래 강하게 남는 심리 현상.
- **why**: 진행률 표시줄이나 남은 단계 안내로 중도 이탈자의 완료율을 높이는 UX를 짠다.
- **example**: Zeigarnik effect를 활용해 본인인증 4단계 중 진행률 바 UX를 설계해줘.
- **prompt**: Zeigarnik effect를 활용해 본인인증 4단계 중 진행률 바 UX를 설계해줘.

### Taxonomy — 택소노미

```yaml
id: content-062
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Taxonomy"
ko: "택소노미"
bespoke: false
visual_template: branch
original: false
labels: ["대분류", "중분류", "소분류"]
tags: ["기타 콘텐츠제작", "정보 디자인", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-066", "content-051", "content-002"]
```

- **summary**: 콘텐츠·상품·문서를 일관된 기준과 상하 계층으로 체계화한 분류 구조.
- **why**: 임시방편으로 늘어난 카테고리 트리를 확장 가능한 표준 계층 구조로 정비한다.
- **example**: 고객센터 FAQ 120건을 3계층 Taxonomy로 재분류하는 기준을 설계해줘.
- **prompt**: 고객센터 FAQ 120건을 3계층 Taxonomy로 재분류하는 기준을 설계해줘.

### Parallelism — 병렬 구조

```yaml
id: content-063
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Parallelism"
ko: "병렬 구조"
bespoke: false
visual_template: compare
original: false
labels: ["혼합 문체", "통일된 형태"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-070", "content-054", "content-007"]
```

- **summary**: 목록·메뉴·버튼 문구의 품사와 문장 형태를 통일해 읽기 속도를 높이는 기법.
- **why**: 명사형과 동사형이 뒤섞인 들쑥날쑥한 UI·목록 문구를 단정하게 정렬한다.
- **example**: 설정 메뉴 8개 항목에 Parallelism을 적용해 어미와 품사를 통일해줘.
- **prompt**: 설정 메뉴 8개 항목에 Parallelism을 적용해 어미와 품사를 통일해줘.

### LUFS — 러프스 음량 표준

```yaml
id: content-064
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "LUFS"
ko: "러프스 음량 표준"
bespoke: false
visual_template: wave
original: false
labels: ["청감 측정", "기준 정규화", "균일 음량"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-072", "content-055", "content-080"]
```

- **summary**: 사람 귀의 청감 특성을 반영해 플랫폼별 평균 음량을 균일하게 맞추는 표준 단위.
- **why**: 영상·팟캐스트마다 들쭉날쭉한 음량을 방송·스트리밍 기준에 맞게 정확히 맞춘다.
- **example**: 팟캐스트와 유튜브 배포용 오디오의 목표 LUFS 수치와 마스터링 체크리스트를 짜줘.
- **prompt**: 팟캐스트와 유튜브 배포용 오디오의 목표 LUFS 수치와 마스터링 체크리스트를 짜줘.

### Input buffering — 입력 버퍼링

```yaml
id: content-065
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Input buffering"
ko: "입력 버퍼링"
bespoke: true
visual_template: timeline
original: false
labels: ["조기 입력", "버퍼 보관", "즉시 실행"]
tags: ["기타 콘텐츠제작", "게임 디자인", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-077", "content-056", "content-081"]
```

- **summary**: 이전 동작이 끝나기 직전 누른 입력을 잠시 저장해 다음 순간 즉시 실행하는 기법.
- **why**: 입력이 씹히는 답답함을 없애고 반응성 높은 조작 체감을 정밀하게 설계한다.
- **example**: 리듬 미니게임에서 연타 조작감을 살리는 Input buffering 윈도우 규칙을 짜줘.
- **prompt**: 리듬 미니게임에서 연타 조작감을 살리는 Input buffering 윈도우 규칙을 짜줘.

### Card sorting — 카드 소팅

```yaml
id: content-066
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "정보 디자인"
term: "Card sorting"
ko: "카드 소팅"
bespoke: false
visual_template: grid
original: false
labels: ["항목 제시", "사용자 분류", "구조 도출"]
tags: ["기타 콘텐츠제작", "정보 디자인", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-002", "content-062", "content-004"]
```

- **summary**: 사용자가 항목 카드를 직접 묶고 이름을 붙여 직관적 메뉴 구조를 찾는 IA 기법.
- **why**: 내부 조직도 기반 메뉴를 사용자 관점으로 검증하는 리서치 설계를 바로 얻는다.
- **example**: 자산관리 탭 개편을 위한 개방형 Card sorting 테스트 시나리오와 카드 목록을 짜줘.
- **prompt**: 자산관리 탭 개편을 위한 개방형 Card sorting 테스트 시나리오와 카드 목록을 짜줘.

### Baseline grid — 베이스라인 그리드

```yaml
id: content-067
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Baseline grid"
ko: "베이스라인 그리드"
bespoke: false
visual_template: grid
original: false
labels: ["기준선 설정", "행간 배수", "수평 정렬"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-068", "content-057", "content-071"]
```

- **summary**: 모든 텍스트의 기준선을 일정 간격 수평선에 맞춰 수직 질서를 잡는 격자 체계.
- **why**: 다단 레이아웃이나 카드 간 글줄 높이가 어긋나지 않는 정교한 조판을 유도한다.
- **example**: 4px Baseline grid 기준으로 제목·본문·캡션의 행간과 여백 규칙을 설계해줘.
- **prompt**: 4px Baseline grid 기준으로 제목·본문·캡션의 행간과 여백 규칙을 설계해줘.

### Vertical rhythm — 수직 리듬

```yaml
id: content-068
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Vertical rhythm"
ko: "수직 리듬"
bespoke: false
visual_template: stack
original: false
labels: ["기준 단위", "간격 배수", "안정된 흐름"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-071", "content-067", "content-073"]
```

- **summary**: 제목·문단·여백의 세로 간격을 기준 단위의 배수로 통일해 만드는 시각적 흐름.
- **why**: 문단 사이 여백이 들쭉날쭉한 문서를 안정감 있고 프로다운 레이아웃으로 바꾼다.
- **example**: 기술 블로그 문서의 Vertical rhythm이 살아나도록 제목과 문단 간격 토큰을 짜줘.
- **prompt**: 기술 블로그 문서의 Vertical rhythm이 살아나도록 제목과 문단 간격 토큰을 짜줘.

### Direct manipulation — 직접 조작

```yaml
id: content-069
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Direct manipulation"
ko: "직접 조작"
bespoke: false
visual_template: loop
original: false
labels: ["객체 잡기", "직접 이동", "즉각 반영"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-074", "content-061", "content-001"]
```

- **summary**: 복잡한 입력창 대신 화면의 객체를 직접 끌거나 조절하며 즉시 결과를 보는 방식.
- **why**: 숫자 입력 폼 일변도에서 벗어나 직관적이고 탐색적인 인터랙션 아이디어를 얻는다.
- **example**: 포트폴리오 비중 조정을 Direct manipulation 방식으로 구현할 인터랙션을 제안해줘.
- **prompt**: 포트폴리오 비중 조정을 Direct manipulation 방식으로 구현할 인터랙션을 제안해줘.

### Inclusive language — 포용적 언어

```yaml
id: content-070
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX 라이팅"
term: "Inclusive language"
ko: "포용적 언어"
bespoke: false
visual_template: beforeafter
original: false
labels: ["배제 표현", "포용 표현"]
tags: ["기타 콘텐츠제작", "UX 라이팅", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-007", "content-063", "content-015"]
```

- **summary**: 성별·연령·장애 등에 대한 편견과 배제 표현을 피해 모두를 존중하는 문체 원칙.
- **why**: 무심코 쓴 관용구나 배제적 용어를 찾아내 글로벌·공공 기준에 맞는 문구로 고친다.
- **example**: 사내 개발 문서의 용어를 Inclusive language 관점에서 점검하고 대체어를 제안해줘.
- **prompt**: 사내 개발 문서의 용어를 Inclusive language 관점에서 점검하고 대체어를 제안해줘.

### Figure-ground relationship — 전경-배경 분리

```yaml
id: content-071
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Figure-ground relationship"
ko: "전경-배경 분리"
bespoke: false
visual_template: layers
original: false
labels: ["배경 층", "대비 분리", "전경 집중"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-073", "content-068", "content-078"]
```

- **summary**: 핵심 대상(전경)과 바탕(배경)을 대비와 깊이로 명확히 분리해 인지시키는 원리.
- **why**: 모달·카드·배너가 배경에 묻히지 않고 즉각 구분되는 명료한 화면 구성을 얻는다.
- **example**: Figure-ground relationship을 살려 결제 모달이 배경과 확 분리되게 설계해줘.
- **prompt**: Figure-ground relationship을 살려 결제 모달이 배경과 확 분리되게 설계해줘.

### Earcon — 이어콘

```yaml
id: content-072
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Earcon"
ko: "이어콘"
bespoke: false
visual_template: wave
original: false
labels: ["상태 발생", "짧은 신호음", "청각 인지"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-080", "content-064", "content-087"]
```

- **summary**: 결제 완료나 오류 알림처럼 시스템 상태를 짧은 추상 음향으로 알리는 UI 사운드.
- **why**: 시각에만 의존하지 않고 청각 피드백까지 아우르는 세련된 사운드 가이드를 얻는다.
- **example**: 송금 완료·경고·알림 3가지 상태별 Earcon의 음색과 길이 사양을 설계해줘.
- **prompt**: 송금 완료·경고·알림 3가지 상태별 Earcon의 음색과 길이 사양을 설계해줘.

### Squint test — 실눈 테스트

```yaml
id: content-073
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Squint test"
ko: "실눈 테스트"
bespoke: false
visual_template: zoom
original: false
labels: ["흐림 관찰", "초점 확인", "위계 보정"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-078", "content-071", "content-085"]
```

- **summary**: 화면을 흐리게 보거나 실눈을 떠 핵심 요소와 위계가 뚜렷한지 검증하는 기법.
- **why**: 세부 디테일에 매몰되지 않고 화면 전체의 대비와 초점이 맞는지 냉정히 평가한다.
- **example**: 이 홈 화면 시안에 Squint test를 적용했을 때 가장 먼저 튈 요소와 문제점을 짚어줘.
- **prompt**: 이 홈 화면 시안에 Squint test를 적용했을 때 가장 먼저 튈 요소와 문제점을 짚어줘.

### Spatial memory — 공간 기억

```yaml
id: content-074
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "UX·인터랙션"
term: "Spatial memory"
ko: "공간 기억"
bespoke: false
visual_template: grid
original: false
labels: ["고정 위치", "반복 학습", "즉각 조작"]
tags: ["기타 콘텐츠제작", "UX·인터랙션", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-001", "content-069", "content-003"]
```

- **summary**: 요소의 고정된 위치를 몸으로 기억해 매번 읽지 않고도 빠르게 찾아 누르는 능력.
- **why**: 메뉴 위치를 수시로 바꾸는 실수를 막고 숙련자 효율을 지키는 레이아웃을 설계한다.
- **example**: Spatial memory를 해치지 않으면서 자주 쓰는 이체 메뉴를 개편하는 원칙을 짜줘.
- **prompt**: Spatial memory를 해치지 않으면서 자주 쓰는 이체 메뉴를 개편하는 원칙을 짜줘.

### AIDA model — AIDA 설득 모델

```yaml
id: content-075
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "AIDA model"
ko: "AIDA 설득 모델"
bespoke: false
visual_template: flow
original: false
labels: ["주의", "흥미", "욕구", "행동"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-079", "content-059", "content-084"]
```

- **summary**: 주의(Attention)·흥미·욕구·행동 유도 4단계로 전환을 이끄는 설득 구조.
- **why**: 랜딩 페이지나 캠페인 메일의 섹션 흐름을 구매·가입 전환에 맞게 체계화한다.
- **example**: 신규 ISA 계좌 개설 랜딩 페이지 카피를 AIDA model 4단계로 작성해줘.
- **prompt**: 신규 ISA 계좌 개설 랜딩 페이지 카피를 AIDA model 4단계로 작성해줘.

### Signpost slide — 이정표 슬라이드

```yaml
id: content-076
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Signpost slide"
ko: "이정표 슬라이드"
bespoke: false
visual_template: timeline
original: false
labels: ["1장 완료", "현재 위치", "다음 예고"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-094", "content-048", "content-100"]
```

- **summary**: 챕터가 바뀔 때 전체 목차 중 현재 위치를 짚어 청중의 집중을 환기하는 전환 장표.
- **why**: 긴 발표에서도 청중이 전체 흐름을 놓치지 않도록 호흡을 끊어주는 구조를 얻는다.
- **example**: 30분 기술 세미나 발표의 4개 섹션 사이 Signpost slide 구성안을 만들어줘.
- **prompt**: 30분 기술 세미나 발표의 4개 섹션 사이 Signpost slide 구성안을 만들어줘.

### Game juice — 게임 주스

```yaml
id: content-077
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Game juice"
ko: "게임 주스"
bespoke: false
visual_template: beforeafter
original: false
labels: ["무미건조", "풍성한 손맛"]
tags: ["기타 콘텐츠제작", "게임 디자인", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-081", "content-065", "content-082"]
```

- **summary**: 핵심 규칙과 무관하게 조작마다 풍성한 시청각 피드백을 덧입혀 손맛을 높이는 연출.
- **why**: 밋밋한 인터랙션이나 이벤트 UI에 생동감과 쾌감을 더하는 구체적 연출 목록을 얻는다.
- **example**: 포인트 뽑기 이벤트에 Game juice를 더할 5가지 미세 피드백 아이디어를 짜줘.
- **prompt**: 포인트 뽑기 이벤트에 Game juice를 더할 5가지 미세 피드백 아이디어를 짜줘.

### Measure — 행장

```yaml
id: content-078
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Measure"
ko: "행장"
bespoke: false
visual_template: compare
original: false
labels: ["과도한 줄폭", "적정 행장"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-085", "content-073", "content-086"]
```

- **summary**: 본문 한 줄에 담기는 적정 글자 수(한글 25~40자)로 눈의 피로를 줄이는 폭 기준.
- **why**: 와이드 화면에서 본문이 끝없이 길어져 줄을 놓치는 가독성 결함을 방지한다.
- **example**: 데스크톱 약관·블로그 본문의 적정 Measure와 최대 컨테이너 폭 가이드를 써줘.
- **prompt**: 데스크톱 약관·블로그 본문의 적정 Measure와 최대 컨테이너 폭 가이드를 써줘.

### Nut graf — 핵심 요약 문단

```yaml
id: content-079
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Nut graf"
ko: "핵심 요약 문단"
bespoke: false
visual_template: flow
original: false
labels: ["흥미 도입", "핵심 요약", "본론 전개"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-084", "content-075", "content-090"]
```

- **summary**: 흥미로운 도입 직후 이 글이 왜 중요하며 무엇을 다루는지 짚어주는 핵심 문단.
- **why**: 스토리텔링형 아티클이 본론으로 흐르지 않고 독자에게 읽을 이유를 명확히 준다.
- **example**: 핀테크 트렌드 칼럼 도입부 뒤에 붙일 Nut graf를 3문장으로 작성해줘.
- **prompt**: 핀테크 트렌드 칼럼 도입부 뒤에 붙일 Nut graf를 3문장으로 작성해줘.

### Sonic branding — 소닉 브랜딩

```yaml
id: content-080
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Sonic branding"
ko: "소닉 브랜딩"
bespoke: false
visual_template: wave
original: false
labels: ["브랜드 성격", "시그니처 음", "청각 각인"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-087", "content-072", "content-088"]
```

- **summary**: 짧은 시그니처 사운드나 음향 체계로 브랜드를 청각적으로 즉각 각인시키는 전략.
- **why**: 단발성 효과음이 아니라 브랜드 성격을 일관되게 표현하는 음향 콘셉트를 도출한다.
- **example**: 신뢰와 신속함을 담은 금융 앱의 Sonic branding 콘셉트와 음향 키워드를 짜줘.
- **prompt**: 신뢰와 신속함을 담은 금융 앱의 Sonic branding 콘셉트와 음향 키워드를 짜줘.

### Diegetic UI — 다이제틱 UI

```yaml
id: content-081
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Diegetic UI"
ko: "다이제틱 UI"
bespoke: false
visual_template: layers
original: false
labels: ["세계관 환경", "내장 UI", "몰입 유지"]
tags: ["기타 콘텐츠제작", "게임 디자인", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-082", "content-077", "content-083"]
```

- **summary**: 체력바나 안내를 화면 오버레이 대신 세계관 속 사물과 환경에 자연스럽게 녹인 UI.
- **why**: 몰입을 깨는 평면 팝업 대신 맥락과 공간 안에 녹아든 창의적 인터페이스 아이디어를 얻는다.
- **example**: 3D 가상 지점 체험에서 Diegetic UI로 대기 번호와 안내를 표현할 방안을 제안해줘.
- **prompt**: 3D 가상 지점 체험에서 Diegetic UI로 대기 번호와 안내를 표현할 방안을 제안해줘.

### Variable ratio schedule — 변동 비율 강화

```yaml
id: content-082
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Variable ratio schedule"
ko: "변동 비율 강화"
bespoke: false
visual_template: loop
original: false
labels: ["반복 행동", "불확실 보상", "기대 강화"]
tags: ["기타 콘텐츠제작", "게임 디자인", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-083", "content-081", "content-091"]
```

- **summary**: 예측 불가능한 횟수나 간격으로 보상을 제공해 참여 동기를 강하게 유지하는 구조.
- **why**: 단조로운 고정 보상 대신 호기심과 지속 참여를 이끄는 리워드 확률 구조를 설계한다.
- **example**: Variable ratio schedule을 적용한 출석 리워드 이벤트 보상 구조를 설계해줘.
- **prompt**: Variable ratio schedule을 적용한 출석 리워드 이벤트 보상 구조를 설계해줘.

### Dynamic difficulty adjustment — 동적 난이도 조절

```yaml
id: content-083
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Dynamic difficulty adjustment"
ko: "동적 난이도 조절"
bespoke: false
visual_template: loop
original: false
labels: ["실력 측정", "난이도 보정", "최적 도전"]
tags: ["기타 콘텐츠제작", "게임 디자인", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-091", "content-082", "content-093"]
```

- **summary**: 플레이어 실력에 맞춰 실시간으로 난이도를 미세 조정해 몰입을 유지하는 시스템.
- **why**: 고정 난이도의 한계를 넘어 초보와 숙련자 모두를 붙잡는 적응형 규칙을 설계한다.
- **example**: Dynamic difficulty adjustment로 초보 이탈을 막는 퀴즈 난이도 규칙을 짜줘.
- **prompt**: Dynamic difficulty adjustment로 초보 이탈을 막는 퀴즈 난이도 규칙을 짜줘.

### Pull quote — 발췌 인용구

```yaml
id: content-084
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Pull quote"
ko: "발췌 인용구"
bespoke: false
visual_template: zoom
original: false
labels: ["장문 본문", "핵심 발췌", "시선 고정"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-090", "content-079", "content-097"]
```

- **summary**: 본문 중 핵심적이고 인상적인 한 문장을 크게 뽑아 배치해 시선을 붙잡는 편집 장치.
- **why**: 긴 인터뷰나 리포트에서 독자의 눈길을 멈추게 하는 날카로운 요약 문장을 추출한다.
- **example**: 이 사내 기술 인터뷰 기사에서 Pull quote로 뽑을 만한 강렬한 문장 3개를 골라줘.
- **prompt**: 이 사내 기술 인터뷰 기사에서 Pull quote로 뽑을 만한 강렬한 문장 3개를 골라줘.

### Swiss grid — 스위스 그리드

```yaml
id: content-085
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Swiss grid"
ko: "스위스 그리드"
bespoke: false
visual_template: grid
original: false
labels: ["엄격한 격자", "비대칭 균형", "객관적 명료"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-086", "content-078", "content-005"]
```

- **summary**: 엄격한 비대칭 격자·산세리프·여백으로 객관성과 명료함을 극대화하는 레이아웃.
- **why**: 장식을 배제하고 신뢰감과 정밀함이 돋보이는 금융·데이터 보고서 디자인을 얻는다.
- **example**: 연간 금융 리포트 표지와 내지를 Swiss grid 스타일의 레이아웃 규칙으로 설계해줘.
- **prompt**: 연간 금융 리포트 표지와 내지를 Swiss grid 스타일의 레이아웃 규칙으로 설계해줘.

### Widows and orphans — 외톨이 줄

```yaml
id: content-086
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "타이포·그래픽"
term: "Widows and orphans"
ko: "외톨이 줄"
bespoke: false
visual_template: beforeafter
original: false
labels: ["홀로 남은 줄", "균형 조판"]
tags: ["기타 콘텐츠제작", "타이포·그래픽", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-005", "content-085", "content-016"]
```

- **summary**: 문단의 첫 줄이나 마지막 한 줄이 페이지·칼럼 끝에 홀로 떨어지는 조판 결함.
- **why**: PDF 보고서나 웹 아티클에서 어색한 줄 끊김을 잡아내는 출판급 편집 기준을 세운다.
- **example**: PDF 제안서 조판 시 Widows and orphans를 방지하는 문단·페이지 분할 규칙을 써줘.
- **prompt**: PDF 제안서 조판 시 Widows and orphans를 방지하는 문단·페이지 분할 규칙을 써줘.

### Room tone — 룸 톤

```yaml
id: content-087
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Room tone"
ko: "룸 톤"
bespoke: false
visual_template: wave
original: false
labels: ["공간음 채집", "편집 틈 보강", "자연 연결"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-088", "content-080", "content-089"]
```

- **summary**: 말을 멈췄을 때 녹음 공간 특유의 미세한 배경음을 채집해 편집 이음매를 메우는 소리.
- **why**: 무음 구간이 뚝뚝 끊기는 부자연스러운 편집 대신 매끄러운 팟캐스트 음향을 만든다.
- **example**: 사내 인터뷰 녹음 시 Room tone을 채집하고 편집에 활용하는 체크리스트를 써줘.
- **prompt**: 사내 인터뷰 녹음 시 Room tone을 채집하고 편집에 활용하는 체크리스트를 써줘.

### Sound bed — 사운드 베드

```yaml
id: content-088
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Sound bed"
ko: "사운드 베드"
bespoke: false
visual_template: layers
original: false
labels: ["배경 사운드", "음성 트랙", "분위기 조화"]
tags: ["기타 콘텐츠제작", "오디오·음향", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-089", "content-087", "content-092"]
```

- **summary**: 내레이션 아래 잔잔하게 깔아 분위기와 감정선, 장면 전환을 받쳐주는 배경 음향.
- **why**: 목소리만 덩그러니 남는 밋밋한 오디오에 몰입감과 리듬을 더하는 연출을 설계한다.
- **example**: 5분 금융 뉴스 브리핑의 코너 전환용 Sound bed 구성과 분위기 가이드를 짜줘.
- **prompt**: 5분 금융 뉴스 브리핑의 코너 전환용 Sound bed 구성과 분위기 가이드를 짜줘.

### De-essing — 디에싱

```yaml
id: content-089
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "De-essing"
ko: "디에싱"
bespoke: false
visual_template: wave
original: false
labels: ["치찰음 포착", "대역 감쇄", "부드러운 음"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-092", "content-088", "content-098"]
```

- **summary**: 녹음에서 거슬리게 튀는 'ㅅ·ㅆ·ㅊ' 고주파 치찰음 대역만 선별해 부드럽게 줄이는 처리.
- **why**: 전체 음질이 먹먹해지지 않게 하면서 귀를 찌르는 음성 피로만 정확히 해결한다.
- **example**: 팟캐스트 보이스 트랙에 De-essing을 적용할 때 주파수 대역과 과적용 주의점을 써줘.
- **prompt**: 팟캐스트 보이스 트랙에 De-essing을 적용할 때 주파수 대역과 과적용 주의점을 써줘.

### Kicker — 키커

```yaml
id: content-090
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Kicker"
ko: "키커"
bespoke: false
visual_template: stack
original: false
labels: ["상단 키커", "메인 제목", "본문 도입"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-097", "content-084", "content-006"]
```

- **summary**: 메인 제목 바로 위에 짧게 얹어 카테고리나 맥락을 먼저 잡아주는 보조 헤드라인.
- **why**: 제목 하나에 모든 정보를 우겨 넣지 않고 역할 분담으로 클릭률을 높이는 구성을 얻는다.
- **example**: 기술 블로그 글 제목 위에 얹을 짧은 Kicker 문구 5가지를 제안해줘.
- **prompt**: 기술 블로그 글 제목 위에 얹을 짧은 Kicker 문구 5가지를 제안해줘.

### MDA framework — MDA 프레임워크

```yaml
id: content-091
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "MDA framework"
ko: "MDA 프레임워크"
bespoke: false
visual_template: flow
original: false
labels: ["규칙", "역학", "감정 미학"]
tags: ["기타 콘텐츠제작", "게임 디자인", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-093", "content-083", "content-095"]
```

- **summary**: 규칙(Mechanics)·역학(Dynamics)·미학(Aesthetics) 3층으로 게임 경험을 분석하는 틀.
- **why**: 규칙 변경이 실제 사용자 감정 경험에 어떤 연쇄 효과를 내는지 체계적으로 설계한다.
- **example**: 저축 챌린지 기능을 MDA framework 3단계로 분해해 설계 문서를 써줘.
- **prompt**: 저축 챌린지 기능을 MDA framework 3단계로 분해해 설계 문서를 써줘.

### Noise floor — 노이즈 플로어

```yaml
id: content-092
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Noise floor"
ko: "노이즈 플로어"
bespoke: false
visual_template: layers
original: false
labels: ["바닥 잡음", "유효 음성", "동적 여유"]
tags: ["기타 콘텐츠제작", "오디오·음향", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-098", "content-089", "content-099"]
```

- **summary**: 장비와 공간이 만들어내는 최소 바닥 잡음 수준으로, 낮을수록 깨끗한 녹음을 얻는 기준.
- **why**: 후보정에 의존하지 않고 녹음 환경과 게인 세팅부터 깔끔하게 잡는 실무 가이드를 얻는다.
- **example**: 회의실에서 팟캐스트 녹음 시 Noise floor를 낮추기 위한 세팅 점검표를 짜줘.
- **prompt**: 회의실에서 팟캐스트 녹음 시 Noise floor를 낮추기 위한 세팅 점검표를 짜줘.

### Rubber banding — 러버밴딩

```yaml
id: content-093
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Rubber banding"
ko: "러버밴딩"
bespoke: false
visual_template: wave
original: false
labels: ["격차 발생", "보정 개입", "긴장 유지"]
tags: ["기타 콘텐츠제작", "게임 디자인", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-095", "content-091", "content-096"]
```

- **summary**: 뒤처진 참가자에게 유리한 보정을 주어 격차를 좁히고 긴장감을 유지하는 밸런싱 기법.
- **why**: 선두 독주로 후발 주자가 포기하는 경쟁 이벤트에서 끝까지 참여를 유지하는 규칙을 짠다.
- **example**: 사내 걸음 수 챌린지에 Rubber banding을 과하지 않게 넣는 점수 보정안을 짜줘.
- **prompt**: 사내 걸음 수 챌린지에 Rubber banding을 과하지 않게 넣는 점수 보정안을 짜줘.

### PechaKucha — 페차쿠차

```yaml
id: content-094
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "PechaKucha"
ko: "페차쿠차"
bespoke: false
visual_template: timeline
original: false
labels: ["장당 20초", "20장 전개", "6분40초 완결"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-100", "content-076", "content-008"]
```

- **summary**: 슬라이드 20장을 장당 20초씩 자동 전환해 6분 40초 안에 압축 전달하는 발표 형식.
- **why**: 군더더기를 완전히 걷어내고 리듬감 있는 초압축 라이트닝 토크 구성을 얻는다.
- **example**: 신규 사내 도구 소개 발표를 PechaKucha 형식 20장 스크립트 개요로 짜줘.
- **prompt**: 신규 사내 도구 소개 발표를 PechaKucha 형식 20장 스크립트 개요로 짜줘.

### Emergent gameplay — 창발적 게임플레이

```yaml
id: content-095
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Emergent gameplay"
ko: "창발적 게임플레이"
bespoke: false
visual_template: branch
original: false
labels: ["단순 규칙", "상호 작용", "창발적 전략"]
tags: ["기타 콘텐츠제작", "게임 디자인", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-096", "content-093", "content-034"]
```

- **summary**: 단순한 규칙들의 상호작용으로 제작자가 의도치 않은 창의적 플레이가 생기는 현상.
- **why**: 정해진 외길 시나리오 대신 조합과 전략의 깊이가 살아있는 시스템 설계를 유도한다.
- **example**: 단순한 카드 조합 규칙으로 Emergent gameplay가 나오도록 상호작용 조건을 짜줘.
- **prompt**: 단순한 카드 조합 규칙으로 Emergent gameplay가 나오도록 상호작용 조건을 짜줘.

### Power creep — 파워 크립

```yaml
id: content-096
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "게임 디자인"
term: "Power creep"
ko: "파워 크립"
bespoke: false
visual_template: timeline
original: false
labels: ["초기 균형", "신규 상향", "기존 무력화"]
tags: ["기타 콘텐츠제작", "게임 디자인", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-034", "content-095", "content-049"]
```

- **summary**: 신규 요소가 기존 것보다 계속 강해지며 과거 콘텐츠가 무력화되는 밸런스 인플레이션.
- **why**: 혜택·등급·아이템을 추가할 때 기존 체계를 망가뜨리지 않는 지속 가능한 밸런스를 짠다.
- **example**: 멤버십 등급 개편 시 Power creep으로 기존 혜택이 무력화되지 않게 점검해줘.
- **prompt**: 멤버십 등급 개편 시 Power creep으로 기존 혜택이 무력화되지 않게 점검해줘.

### Chekhov's gun — 체호프의 총

```yaml
id: content-097
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "글쓰기·카피"
term: "Chekhov's gun"
ko: "체호프의 총"
bespoke: false
visual_template: timeline
original: false
labels: ["복선 제시", "전개 유지", "결말 회수"]
tags: ["기타 콘텐츠제작", "글쓰기·카피", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-006", "content-090", "content-009"]
```

- **summary**: 앞부분에 비중 있게 심어둔 요소는 뒷부분에서 반드시 의미 있게 회수해야 하는 서사 원칙.
- **why**: 발표나 글에서 복선만 던지고 흐지부지 끝나는 군더더기를 제거해 완성도를 높인다.
- **example**: 키노트 발표 대본에서 Chekhov's gun처럼 회수되지 않은 도입 사례를 찾아 정리해줘.
- **prompt**: 키노트 발표 대본에서 Chekhov's gun처럼 회수되지 않은 도입 사례를 찾아 정리해줘.

### Proximity effect — 근접 효과

```yaml
id: content-098
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Proximity effect"
ko: "근접 효과"
bespoke: false
visual_template: compare
original: false
labels: ["근거리 저음", "적정 거리"]
tags: ["기타 콘텐츠제작", "오디오·음향", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-099", "content-092", "content-055"]
```

- **summary**: 지향성 마이크에 입을 가까이 댈수록 저음이 강조되어 묵직한 음색이 되는 음향 현상.
- **why**: 목소리가 웅얼거리거나 가벼워지는 문제를 마이크 거리와 EQ 조절로 정확히 해결한다.
- **example**: Proximity effect로 저음이 과해진 팟캐스트 음성을 교정하는 마이크·EQ 가이드를 써줘.
- **prompt**: Proximity effect로 저음이 과해진 팟캐스트 음성을 교정하는 마이크·EQ 가이드를 써줘.

### Sidechain compression — 사이드체인 컴프레션

```yaml
id: content-099
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "오디오·음향"
term: "Sidechain compression"
ko: "사이드체인 컴프레션"
bespoke: false
visual_template: wave
original: false
labels: ["트리거 신호", "타깃 압축", "명료도 확보"]
tags: ["기타 콘텐츠제작", "오디오·음향", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-055", "content-098", "content-064"]
```

- **summary**: 다른 트랙의 신호를 방아쇠로 삼아 특정 소리의 음량을 순간적으로 눌러주는 믹싱 기법.
- **why**: 음성이나 리듬이 겹쳐 뭉개지는 구간에서 주된 소리만 선명하게 띄우는 믹싱법을 얻는다.
- **example**: Sidechain compression으로 내레이션이 나올 때 배경 신스만 자연스럽게 눌러줘.
- **prompt**: Sidechain compression으로 내레이션이 나올 때 배경 신스만 자연스럽게 눌러줘.

### Takahashi method — 다카하시 메서드

```yaml
id: content-100
collection: bootstrap
domain: content
domain_ko: "기타 콘텐츠제작"
subdomain: "프레젠테이션"
term: "Takahashi method"
ko: "다카하시 메서드"
bespoke: false
visual_template: focus
original: false
labels: ["초대형 키워드", "빠른 전환", "발언 집중"]
tags: ["기타 콘텐츠제작", "프레젠테이션", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["content-008", "content-094", "content-020"]
```

- **summary**: 슬라이드당 거대한 단어 몇 개만 빠르게 넘기며 발표자 말에 집중시키는 발표 기법.
- **why**: 장황한 장표 읽기를 깨고 속도감과 임팩트가 강한 개발자 컨퍼런스 발표안을 얻는다.
- **example**: 10분 장애 회고 발표를 Takahashi method 스타일의 핵심 키워드 슬라이드로 짜줘.
- **prompt**: 10분 장애 회고 발표를 Takahashi method 스타일의 핵심 키워드 슬라이드로 짜줘.

## 04. AI 창작물제작 (aicreate) — 100개

> 구도·구조 제어, 모델 튜닝, 샘플링 파라미터, 편집·후처리, AI 영상·오디오·3D, 일관성

### ControlNet — 컨트롤넷

```yaml
id: aicreate-001
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "ControlNet"
ko: "컨트롤넷"
bespoke: true
visual_template: layers
original: false
labels: ["원본 맵", "조건 주입", "확산 생성", "구도 고정"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-006", "aicreate-092", "aicreate-018"]
```

- **summary**: 윤곽·깊이·자세 등 공간 조건 맵을 주입해 생성 구도를 정밀 제어하는 신경망 구조.
- **why**: 텍스트만으로는 통제하기 어려운 배치와 형태를 원본 구조대로 고정해 재시도를 줄인다.
- **example**: 브랜드 배너 시안에 ControlNet을 붙여 원안 레이아웃을 유지한 채 재질만 바꿔줘.
- **prompt**: 브랜드 배너 시안에 ControlNet을 붙여 원안 레이아웃을 유지한 채 재질만 바꿔줘.

### LoRA — 로라

```yaml
id: aicreate-002
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "LoRA"
ko: "로라"
bespoke: true
visual_template: stack
original: false
labels: ["기본 모델", "저랭크 행렬", "가중치 병합", "특화 출력"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "스택", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-029", "aicreate-097", "aicreate-031"]
```

- **summary**: 저랭크 행렬 가중치만 학습해 특정 화풍·캐릭터·제품을 경량 모듈로 주입하는 기법.
- **why**: 거대 모델을 재학습하지 않고도 사내 브랜드 톤이나 마스코트를 일관되게 호출한다.
- **example**: 사내 마스코트 20장으로 LoRA를 학습해 마케팅 배너마다 같은 캐릭터를 생성해줘.
- **prompt**: 사내 마스코트 20장으로 LoRA를 학습해 마케팅 배너마다 같은 캐릭터를 생성해줘.

### Classifier-Free Guidance — 분류기 없는 가이던스

```yaml
id: aicreate-003
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Classifier-Free Guidance"
ko: "분류기 없는 가이던스"
bespoke: true
visual_template: compare
original: false
labels: ["낮은 CFG", "적정 균형", "높은 CFG"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-005", "aicreate-089", "aicreate-007"]
```

- **summary**: 조건부 예측과 비조건부 예측의 차이를 증폭해 프롬프트 준수 강도를 조절하는 스케일.
- **why**: 수치를 조절해 과포화나 왜곡 없이 지시 충실도와 창의적 자연스러움의 균형을 맞춘다.
- **example**: 색감이 과하게 타지 않게 Classifier-Free Guidance를 5.5로 낮춰 다시 생성해줘.
- **prompt**: 색감이 과하게 타지 않게 Classifier-Free Guidance를 5.5로 낮춰 다시 생성해줘.

### Inpainting — 인페인팅

```yaml
id: aicreate-004
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Inpainting"
ko: "인페인팅"
bespoke: true
visual_template: focus
original: false
labels: ["오류 영역", "마스크 지정", "주변 문맥", "부분 복원"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "초점", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-012", "aicreate-098", "aicreate-013"]
```

- **summary**: 마스크로 지정한 이미지 일부 영역만 주변 조명과 문맥에 맞춰 재생성하는 편집 기법.
- **why**: 전체 컷을 새로 뽑지 않고 손가락 오류나 소품, 로고 영역만 정밀하게 수정한다.
- **example**: 배경은 그대로 두고 손에 든 카드 영역만 Inpainting으로 신형 디자인으로 교체해줘.
- **prompt**: 배경은 그대로 두고 손에 든 카드 영역만 Inpainting으로 신형 디자인으로 교체해줘.

### Negative Prompt — 네거티브 프롬프트

```yaml
id: aicreate-005
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Negative Prompt"
ko: "네거티브 프롬프트"
bespoke: true
visual_template: compare
original: false
labels: ["포함 조건", "배제 조건", "정제 결과"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-007", "aicreate-003", "aicreate-009"]
```

- **summary**: 생성 결과에서 배제할 요소·화풍·아티팩트를 역방향 조건으로 명시하는 입력 문구.
- **why**: 원치 않는 워터마크, 흐림, 왜곡을 사전에 억제해 쓸모 있는 시안 비율을 크게 높인다.
- **example**: Negative Prompt에 과도한 광택, 왜곡된 손, 워터마크를 넣어 깔끔한 아이콘을 뽑아줘.
- **prompt**: Negative Prompt에 과도한 광택, 왜곡된 손, 워터마크를 넣어 깔끔한 아이콘을 뽑아줘.

### IP-Adapter — IP 어댑터

```yaml
id: aicreate-006
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "IP-Adapter"
ko: "IP 어댑터"
bespoke: false
visual_template: stack
original: false
labels: ["참조 이미지", "시각 임베딩", "교차 어텐션", "스타일 반영"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-018", "aicreate-001", "aicreate-019"]
```

- **summary**: 참조 이미지의 시각 임베딩을 텍스트 프롬프트처럼 직접 주입하는 이미지 조건 어댑터.
- **why**: 말로 설명하기 힘든 질감·분위기·오브젝트를 레퍼런스 한 장으로 즉시 반영한다.
- **example**: IP-Adapter에 앱 아이콘 레퍼런스를 연결해 같은 유리 질감의 신규 배지 5종을 생성해줘.
- **prompt**: IP-Adapter에 앱 아이콘 레퍼런스를 연결해 같은 유리 질감의 신규 배지 5종을 생성해줘.

### Denoising Strength — 디노이징 강도

```yaml
id: aicreate-007
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Denoising Strength"
ko: "디노이징 강도"
bespoke: true
visual_template: compare
original: false
labels: ["0.2 미세보정", "0.5 균형변환", "0.8 대폭재창조"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-009", "aicreate-005", "aicreate-015"]
```

- **summary**: 원본 이미지에 노이즈를 입혀 재구성할 때 변화 허용 폭을 0~1로 제어하는 수치.
- **why**: 원본 구도를 지킬지 과감히 재창조할지를 수치로 명확히 지정해 의도한 수정폭을 얻는다.
- **example**: 원본 인물 구도는 유지하고 화풍만 다듬게 Denoising Strength를 0.35로 설정해줘.
- **prompt**: 원본 인물 구도는 유지하고 화풍만 다듬게 Denoising Strength를 0.35로 설정해줘.

### Image-to-Video — 이미지 투 비디오

```yaml
id: aicreate-008
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Image-to-Video"
ko: "이미지 투 비디오"
bespoke: false
visual_template: flow
original: false
labels: ["키프레임", "모션 추론", "프레임 전개", "완성 영상"]
tags: ["AI 창작물제작", "AI 영상 생성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-014", "aicreate-081", "aicreate-026"]
```

- **summary**: 완성된 정지 이미지를 시작 키프레임으로 삼아 자연스러운 움직임의 영상을 생성하는 기법.
- **why**: 첫 장면의 화풍과 구도를 완벽히 확정한 뒤 움직임만 얹어 영상 품질 편차를 줄인다.
- **example**: 확정된 키비주얼을 입력해 5초짜리 홍보 배너 모션으로 Image-to-Video 생성해줘.
- **prompt**: 확정된 키비주얼을 입력해 5초짜리 홍보 배너 모션으로 Image-to-Video 생성해줘.

### Seed Locking — 시드 고정

```yaml
id: aicreate-009
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Seed Locking"
ko: "시드 고정"
bespoke: true
visual_template: compare
original: false
labels: ["동일 시드", "변수 변경", "A/B 비교"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-015", "aicreate-007", "aicreate-025"]
```

- **summary**: 초기 난수 시드 값을 고정해 동일한 구도를 재현하며 프롬프트나 파라미터만 비교하는 기법.
- **why**: 무작위 변수를 통제해 색상·조명·문구 등 특정 요소 변경의 효과만 정확히 검증한다.
- **example**: Seed Locking을 적용한 채 배경 색감 프롬프트만 바꿔 3가지 시안을 비교해줘.
- **prompt**: Seed Locking을 적용한 채 배경 색감 프롬프트만 바꿔 3가지 시안을 비교해줘.

### Character Reference — 캐릭터 레퍼런스

```yaml
id: aicreate-010
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Character Reference"
ko: "캐릭터 레퍼런스"
bespoke: false
visual_template: grid
original: false
labels: ["기준 인물", "장면 1", "장면 2", "장면 3"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-011", "aicreate-091", "aicreate-023"]
```

- **summary**: 기준 인물의 얼굴·헤어·복장 특징을 여러 컷과 장면에 걸쳐 일관되게 유지하는 제어 기능.
- **why**: 스토리보드나 시리즈 콘텐츠에서 컷마다 인물이 달라지는 문제를 막아 완성도를 높인다.
- **example**: 안내 캐릭터 이미지를 Character Reference로 고정해 4컷 온보딩 일러스트를 만들어줘.
- **prompt**: 안내 캐릭터 이미지를 Character Reference로 고정해 4컷 온보딩 일러스트를 만들어줘.

### Style Reference — 스타일 레퍼런스

```yaml
id: aicreate-011
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Style Reference"
ko: "스타일 레퍼런스"
bespoke: false
visual_template: layers
original: false
labels: ["화풍 추출", "새 주제", "톤앤매너 통일"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-023", "aicreate-010", "aicreate-037"]
```

- **summary**: 참조 이미지의 색감·붓터치·재질만 추출해 전혀 다른 주제에도 같은 화풍을 적용하는 기능.
- **why**: 피사체 복사 없이 브랜드 고유의 일러스트 톤앤매너를 모든 홍보물에 균일하게 입힌다.
- **example**: 기존 리포트 표지를 Style Reference로 지정해 분기별 신규 아이콘 세트를 생성해줘.
- **prompt**: 기존 리포트 표지를 Style Reference로 지정해 분기별 신규 아이콘 세트를 생성해줘.

### Outpainting — 아웃페인팅

```yaml
id: aicreate-012
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Outpainting"
ko: "아웃페인팅"
bespoke: true
visual_template: zoom
original: false
labels: ["원본 프레임", "경계 확장", "배경 합성"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "확대", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-013", "aicreate-004", "aicreate-017"]
```

- **summary**: 기존 이미지의 경계 바깥으로 배경·조명·원근을 자연스럽게 확장 생성하는 기법.
- **why**: 정방형 시안을 가로 배너나 세로 모바일 화면 비율로 구도 손상 없이 손쉽게 변환한다.
- **example**: 정사각형 메인 이미지를 16:9 웹 배너 비율에 맞게 좌우 Outpainting으로 확장해줘.
- **prompt**: 정사각형 메인 이미지를 16:9 웹 배너 비율에 맞게 좌우 Outpainting으로 확장해줘.

### Img2Img — 이미지 투 이미지

```yaml
id: aicreate-013
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Img2Img"
ko: "이미지 투 이미지"
bespoke: false
visual_template: flow
original: false
labels: ["초안 입력", "노이즈 주입", "재생성", "완성 시안"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-017", "aicreate-012", "aicreate-022"]
```

- **summary**: 원본 이미지를 잠재 노이즈로 변환한 뒤 프롬프트에 맞춰 화풍·디테일을 재창조하는 기법.
- **why**: 초안 스케치나 기존 사진을 발판으로 삼아 구도는 지키면서 완성도를 단숨에 끌어올린다.
- **example**: 화이트보드 초안을 입력해 3D 아이소메트릭 일러스트로 Img2Img 변환해줘.
- **prompt**: 화이트보드 초안을 입력해 3D 아이소메트릭 일러스트로 Img2Img 변환해줘.

### Temporal Consistency — 시간적 일관성

```yaml
id: aicreate-014
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Temporal Consistency"
ko: "시간적 일관성"
bespoke: true
visual_template: timeline
original: false
labels: ["프레임 1", "프레임 2", "프레임 3", "일관 유지"]
tags: ["AI 창작물제작", "AI 영상 생성", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-026", "aicreate-008", "aicreate-027"]
```

- **summary**: 연속된 영상 프레임 사이에서 객체 형태·질감·색상이 튀거나 변형되지 않게 유지하는 성질.
- **why**: AI 영상 특유의 울렁거림과 형태 붕괴를 줄여 실무 배포 가능한 수준의 안정감을 얻는다.
- **example**: 인물 복장이 흔들리지 않게 Temporal Consistency를 강화해 4초 영상을 생성해줘.
- **prompt**: 인물 복장이 흔들리지 않게 Temporal Consistency를 강화해 4초 영상을 생성해줘.

### Prompt Weighting — 프롬프트 가중치

```yaml
id: aicreate-015
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Prompt Weighting"
ko: "프롬프트 가중치"
bespoke: false
visual_template: focus
original: false
labels: ["토큰 분리", "가중치 증감", "강조 반영"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-025", "aicreate-009", "aicreate-030"]
```

- **summary**: 특정 단어나 구문의 어텐션 가중치를 수치로 증감해 요소의 반영 강도를 정밀 조절하는 문법.
- **why**: 복합 프롬프트에서 핵심 피사체가 묻히거나 배경 요소가 과하게 튀는 현상을 막는다.
- **example**: 배경보다 금속 질감이 돋보이도록 Prompt Weighting으로 핵심 토큰 가중치를 1.3으로 올려줘.
- **prompt**: 배경보다 금속 질감이 돋보이도록 Prompt Weighting으로 핵심 토큰 가중치를 1.3으로 올려줘.

### Zero-Shot Voice Cloning — 제로샷 음성 복제

```yaml
id: aicreate-016
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Zero-Shot Voice Cloning"
ko: "제로샷 음성 복제"
bespoke: false
visual_template: flow
original: false
labels: ["짧은 샘플", "화자 임베딩", "텍스트 합성", "복제 음성"]
tags: ["AI 창작물제작", "AI 오디오·음악", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-035", "aicreate-084", "aicreate-046"]
```

- **summary**: 수 초 분량의 샘플 음성만으로 별도 재학습 없이 화자의 음색과 억양을 재현하는 기술.
- **why**: 녹음실 재녹음 없이 기존 브랜드 성우 톤으로 안내 문구나 영상 나레이션을 즉시 추가한다.
- **example**: 5초 안내 샘플을 입력해 Zero-Shot Voice Cloning으로 신규 상품 스크립트를 읽어줘.
- **prompt**: 5초 안내 샘플을 입력해 Zero-Shot Voice Cloning으로 신규 상품 스크립트를 읽어줘.

### Hires.fix — 고해상도 보정

```yaml
id: aicreate-017
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Hires.fix"
ko: "고해상도 보정"
bespoke: false
visual_template: zoom
original: false
labels: ["저해상 구도", "2배 확대", "재디노이징", "고선명 완성"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-022", "aicreate-013", "aicreate-024"]
```

- **summary**: 저해상도에서 구도를 먼저 생성한 뒤 확대하고 재샘플링해 고해상도 왜곡을 막는 2단계 기법.
- **why**: 고해상도 직접 생성 시 생기는 인물 복제나 신체 왜곡을 방지하면서 디테일을 선명히 살린다.
- **example**: 1024px 구도를 먼저 잡은 뒤 2배 확대하는 Hires.fix 파이프라인으로 포스터를 출력해줘.
- **prompt**: 1024px 구도를 먼저 잡은 뒤 2배 확대하는 Hires.fix 파이프라인으로 포스터를 출력해줘.

### Depth Map Conditioning — 깊이 맵 조건 제어

```yaml
id: aicreate-018
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Depth Map Conditioning"
ko: "깊이 맵 조건 제어"
bespoke: false
visual_template: layers
original: false
labels: ["원본 장면", "깊이 추출", "원근 고정", "재질 렌더링"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-019", "aicreate-006", "aicreate-020"]
```

- **summary**: 장면의 거리 정보를 담은 깊이 지도를 조건으로 주입해 원근감과 공간 배치를 보존하는 기법.
- **why**: 3D 블록아웃이나 실제 공간 사진의 입체 구조를 유지한 채 재질과 분위기만 바꿀 수 있다.
- **example**: 영업점 사진에서 추출한 맵으로 Depth Map Conditioning을 걸어 미래형 인테리어로 바꿔줘.
- **prompt**: 영업점 사진에서 추출한 맵으로 Depth Map Conditioning을 걸어 미래형 인테리어로 바꿔줘.

### OpenPose Conditioning — 오픈포즈 자세 제어

```yaml
id: aicreate-019
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "OpenPose Conditioning"
ko: "오픈포즈 자세 제어"
bespoke: false
visual_template: layers
original: false
labels: ["관절 골격", "자세 조건", "캐릭터 입힘"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-020", "aicreate-018", "aicreate-021"]
```

- **summary**: 인체 관절과 손·얼굴 키포인트 골격도를 조건으로 입력해 인물 자세를 정확히 지정하는 기법.
- **why**: 텍스트로 묘사하기 힘든 복합 동작이나 다인원 배치를 의도한 포즈대로 한 번에 생성한다.
- **example**: 상담원이 화면을 가리키는 골격도를 넣어 OpenPose Conditioning으로 안내 일러스트를 뽑아줘.
- **prompt**: 상담원이 화면을 가리키는 골격도를 넣어 OpenPose Conditioning으로 안내 일러스트를 뽑아줘.

### Canny Edge Conditioning — 캐니 엣지 조건 제어

```yaml
id: aicreate-020
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Canny Edge Conditioning"
ko: "캐니 엣지 조건 제어"
bespoke: false
visual_template: layers
original: false
labels: ["원본 이미지", "윤곽선 추출", "형태 유지", "스타일 생성"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-021", "aicreate-019", "aicreate-038"]
```

- **summary**: 원본 이미지에서 추출한 경계선 맵을 조건으로 주입해 윤곽 구조를 유지하며 재렌더링하는 기법.
- **why**: 제품 실루엣이나 UI 프레임의 정확한 외곽선을 흐트러뜨리지 않고 스타일만 바꾼다.
- **example**: 카드 실물 사진의 윤곽을 뽑아 Canny Edge Conditioning으로 메탈릭 3D 비주얼을 만들어줘.
- **prompt**: 카드 실물 사진의 윤곽을 뽑아 Canny Edge Conditioning으로 메탈릭 3D 비주얼을 만들어줘.

### Regional Prompting — 영역별 프롬프팅

```yaml
id: aicreate-021
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Regional Prompting"
ko: "영역별 프롬프팅"
bespoke: true
visual_template: grid
original: false
labels: ["좌측 프롬프트", "우측 프롬프트", "경계 융합"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "격자 정렬", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-038", "aicreate-020", "aicreate-042"]
```

- **summary**: 캔버스를 여러 구역으로 나누어 영역마다 독립된 프롬프트를 적용하는 공간 분할 생성 기법.
- **why**: 한 장면에 여러 캐릭터나 소품을 넣을 때 색상과 속성이 서로 섞이는 블리딩 현상을 막는다.
- **example**: 좌측엔 청색 그래프, 우측엔 인물을 배치하도록 Regional Prompting으로 구역을 나눠 생성해줘.
- **prompt**: 좌측엔 청색 그래프, 우측엔 인물을 배치하도록 Regional Prompting으로 구역을 나눠 생성해줘.

### Generative Upscaling — 생성형 업스케일링

```yaml
id: aicreate-022
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Generative Upscaling"
ko: "생성형 업스케일링"
bespoke: false
visual_template: zoom
original: false
labels: ["저해상 입력", "해상도 확대", "디테일 생성", "4K 출력"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-024", "aicreate-017", "aicreate-032"]
```

- **summary**: 확산 모델로 해상도를 키우면서 원본에 없던 미세 텍스처와 디테일까지 새로 창조하는 확대 기법.
- **why**: 단순 보간 확대와 달리 인쇄물이나 대형 디스플레이용 고해상도에서도 선명한 질감을 얻는다.
- **example**: 저해상도 시안을 4K 인쇄용으로 키우며 질감을 살리도록 Generative Upscaling을 적용해줘.
- **prompt**: 저해상도 시안을 4K 인쇄용으로 키우며 질감을 살리도록 Generative Upscaling을 적용해줘.

### InstantID — 인스턴트ID

```yaml
id: aicreate-023
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "InstantID"
ko: "인스턴트ID"
bespoke: false
visual_template: focus
original: false
labels: ["얼굴 입력", "ID 임베딩", "랜드마크 정렬", "동일인 생성"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-037", "aicreate-011", "aicreate-039"]
```

- **summary**: 단 한 장의 얼굴 사진만으로 별도 파인튜닝 없이 인물 정체성과 표정을 유지해 생성하는 기법.
- **why**: 학습 시간 없이 즉시 특정 모델의 얼굴을 다양한 의상과 배경 시안에 일관되게 적용한다.
- **example**: 사내 모델 사진 한 장에 InstantID를 적용해 4계절 캠페인 포스터 시안을 만들어줘.
- **prompt**: 사내 모델 사진 한 장에 InstantID를 적용해 4계절 캠페인 포스터 시안을 만들어줘.

### ADetailer — 국소 디테일 보정

```yaml
id: aicreate-024
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "ADetailer"
ko: "국소 디테일 보정"
bespoke: false
visual_template: zoom
original: false
labels: ["부위 탐지", "자동 크롭", "고해상 보정", "자연 합성"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-032", "aicreate-022", "aicreate-043"]
```

- **summary**: 생성 결과에서 얼굴·손 등 취약 부위를 자동 탐지해 고해상도 인페인팅으로 보정하는 후처리 기법.
- **why**: 전신 샷에서 작게 그려져 뭉개지는 얼굴과 손가락 디테일을 자동 파이프라인으로 바로잡는다.
- **example**: 전신 인물 컷에서 뭉개진 눈과 손가락을 자동 보정하도록 ADetailer 단계를 추가해줘.
- **prompt**: 전신 인물 컷에서 뭉개진 눈과 손가락을 자동 보정하도록 ADetailer 단계를 추가해줘.

### Sampling Steps — 샘플링 스텝

```yaml
id: aicreate-025
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Sampling Steps"
ko: "샘플링 스텝"
bespoke: true
visual_template: loop
original: false
labels: ["노이즈", "중간 정제", "세부 수렴", "최종 출력"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "순환", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-030", "aicreate-015", "aicreate-041"]
```

- **summary**: 확산 모델이 순수 노이즈를 선명한 이미지로 정제해 나가는 반복 추론 단계 수.
- **why**: 스텝 수 부족으로 생기는 뭉개짐을 막고 불필요한 연산 낭비 없이 최적 수렴 지점을 찾는다.
- **example**: 초안 탐색은 빠르게, 최종 시안은 디테일을 위해 Sampling Steps를 30으로 설정해줘.
- **prompt**: 초안 탐색은 빠르게, 최종 시안은 디테일을 위해 Sampling Steps를 30으로 설정해줘.

### First-Last Frame Conditioning — 시작·끝 프레임 고정

```yaml
id: aicreate-026
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "First-Last Frame Conditioning"
ko: "시작·끝 프레임 고정"
bespoke: false
visual_template: timeline
original: false
labels: ["시작 컷", "중간 보간", "종료 컷"]
tags: ["AI 창작물제작", "AI 영상 생성", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-027", "aicreate-014", "aicreate-028"]
```

- **summary**: 영상의 첫 프레임과 마지막 프레임 이미지를 동시에 고정해 두 장면을 잇는 전환을 생성하는 기법.
- **why**: 원하는 시작 화면에서 정확한 종료 화면이나 로고 컷으로 매끄럽게 도달하는 영상을 만든다.
- **example**: 앱 홈 화면에서 결제 완료 컷으로 자연스럽게 이어지게 First-Last Frame Conditioning을 써줘.
- **prompt**: 앱 홈 화면에서 결제 완료 컷으로 자연스럽게 이어지게 First-Last Frame Conditioning을 써줘.

### Video-to-Video — 비디오 투 비디오

```yaml
id: aicreate-027
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Video-to-Video"
ko: "비디오 투 비디오"
bespoke: false
visual_template: flow
original: false
labels: ["원본 영상", "모션 유지", "화풍 변환", "스타일 영상"]
tags: ["AI 창작물제작", "AI 영상 생성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-028", "aicreate-026", "aicreate-033"]
```

- **summary**: 원본 영상의 카메라 움직임과 피사체 동작은 유지하면서 화풍·배경·재질을 전면 변환하는 기법.
- **why**: 스마트폰으로 찍은 단순 촬영본을 고비용 3D 애니메이션이나 브랜드 스타일 영상으로 탈바꿈한다.
- **example**: 실사 인터뷰 클립의 동작을 살린 채 2D 모션 그래픽으로 Video-to-Video 변환해줘.
- **prompt**: 실사 인터뷰 클립의 동작을 살린 채 2D 모션 그래픽으로 Video-to-Video 변환해줘.

### Audio-Driven Lip Sync — 오디오 기반 립싱크

```yaml
id: aicreate-028
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Audio-Driven Lip Sync"
ko: "오디오 기반 립싱크"
bespoke: false
visual_template: wave
original: false
labels: ["음소 분석", "입모양 매핑", "영상 동기화"]
tags: ["AI 창작물제작", "AI 영상 생성", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-033", "aicreate-027", "aicreate-040"]
```

- **summary**: 입력된 음성 트랙의 음소 타이밍에 맞춰 영상 속 인물의 입술과 턱 움직임을 동기화하는 기술.
- **why**: 다국어 더빙이나 수정된 나레이션에 맞춰 영상을 재촬영하지 않고 자연스러운 발화 장면을 만든다.
- **example**: 영문 더빙 오디오에 맞춰 발표자 입 모양을 Audio-Driven Lip Sync로 자연스럽게 맞춰줘.
- **prompt**: 영문 더빙 오디오에 맞춰 발표자 입 모양을 Audio-Driven Lip Sync로 자연스럽게 맞춰줘.

### DreamBooth — 드림부스

```yaml
id: aicreate-029
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "DreamBooth"
ko: "드림부스"
bespoke: false
visual_template: branch
original: false
labels: ["소수 샘플", "고유 토큰", "가중치 학습", "다양한 장면"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-031", "aicreate-002", "aicreate-048"]
```

- **summary**: 소수의 참조 이미지로 특정 피사체나 브랜드 자산을 모델 가중치에 깊이 각인하는 파인튜닝 기법.
- **why**: 복잡한 구조의 실물 제품이나 고유 캐릭터를 다양한 각도와 조명에서도 높은 충실도로 재현한다.
- **example**: 신규 하드웨어 OTP 기기 사진 12장으로 DreamBooth 학습 파이프라인을 구성해줘.
- **prompt**: 신규 하드웨어 OTP 기기 사진 12장으로 DreamBooth 학습 파이프라인을 구성해줘.

### Flow Matching — 플로우 매칭

```yaml
id: aicreate-030
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Flow Matching"
ko: "플로우 매칭"
bespoke: false
visual_template: flow
original: false
labels: ["노이즈 분포", "직선 궤적", "벡터장 적분", "고정밀 생성"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-041", "aicreate-025", "aicreate-053"]
```

- **summary**: 노이즈 분포에서 데이터 분포로 직선 경로 벡터장을 학습해 적은 스텝으로 고품질 생성하는 방식.
- **why**: Flux·SD3 계열 모델의 스케줄러와 샘플링 설정을 정확히 맞춰 속도·텍스트 정합도를 극대화한다.
- **example**: Flux 워크플로에서 20스텝 내 고품질이 나오도록 Flow Matching 전용 스케줄러를 설정해줘.
- **prompt**: Flux 워크플로에서 20스텝 내 고품질이 나오도록 Flow Matching 전용 스케줄러를 설정해줘.

### Trigger Word — 트리거 워드

```yaml
id: aicreate-031
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "Trigger Word"
ko: "트리거 워드"
bespoke: false
visual_template: focus
original: false
labels: ["고유 키워드", "개념 호출", "스타일 발현"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-048", "aicreate-029", "aicreate-059"]
```

- **summary**: LoRA나 DreamBooth 학습 시 특정 스타일·객체 개념을 호출하도록 묶어 둔 전용 활성화 단어.
- **why**: 프롬프트에 정확한 활성화 토큰을 배치해야 학습된 개념이 누락 없이 온전히 발현된다.
- **example**: 사내 화풍 LoRA가 온전히 활성화되도록 프롬프트 선두에 Trigger Word를 넣어 구성해줘.
- **prompt**: 사내 화풍 LoRA가 온전히 활성화되도록 프롬프트 선두에 Trigger Word를 넣어 구성해줘.

### Face Restoration — 얼굴 복원

```yaml
id: aicreate-032
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Face Restoration"
ko: "얼굴 복원"
bespoke: false
visual_template: beforeafter
original: false
labels: ["왜곡 얼굴", "전용 복원", "선명한 인상"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-043", "aicreate-024", "aicreate-052"]
```

- **summary**: GFPGAN·CodeFormer 등 전용 모델로 AI 생성 이미지의 뭉개진 얼굴과 눈동자를 복원하는 후처리.
- **why**: 불쾌한 골짜기를 유발하는 비대칭 눈동자나 피부 노이즈를 자연스럽고 선명하게 바로잡는다.
- **example**: 단체 홍보 컷에서 배경 인물들의 흐릿한 표정을 Face Restoration으로 선명하게 복원해줘.
- **prompt**: 단체 홍보 컷에서 배경 인물들의 흐릿한 표정을 Face Restoration으로 선명하게 복원해줘.

### Motion Brush — 모션 브러시

```yaml
id: aicreate-033
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Motion Brush"
ko: "모션 브러시"
bespoke: false
visual_template: focus
original: false
labels: ["영역 지정", "궤적 드로잉", "부분 애니메이션"]
tags: ["AI 창작물제작", "AI 영상 생성", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-040", "aicreate-028", "aicreate-045"]
```

- **summary**: 정지 이미지 위 특정 영역을 칠하고 이동 경로를 그려 원하는 피사체만 선택적으로 움직이는 제어.
- **why**: 화면 전체가 무작위로 흔들리는 것을 막고 배경은 고정한 채 핵심 요소만 정밀히 애니메이션화한다.
- **example**: 배경 건물은 고정하고 상단 구름과 깃발에만 Motion Brush로 우측 이동 궤적을 지정해줘.
- **prompt**: 배경 건물은 고정하고 상단 구름과 깃발에만 Motion Brush로 우측 이동 궤적을 지정해줘.

### 3D Gaussian Splatting — 3D 가우시안 스플래팅

```yaml
id: aicreate-034
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "3D Gaussian Splatting"
ko: "3D 가우시안 스플래팅"
bespoke: false
visual_template: grid
original: false
labels: ["다각도 사진", "가우시안 분포", "실시간 래스터", "3D 탐색"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-036", "aicreate-100", "aicreate-044"]
```

- **summary**: 수백만 개의 3D 가우시안 타원으로 장면을 표현해 실시간 포토리얼 시점 렌더링을 구현하는 기술.
- **why**: 웹과 모바일에서도 끊김 없이 탐색 가능한 실사급 3D 공간이나 제품 쇼룸을 빠르게 구축한다.
- **example**: 촬영한 라운지 사진 세트를 3D Gaussian Splatting으로 복원해 웹 뷰어용 씬을 만들어줘.
- **prompt**: 촬영한 라운지 사진 세트를 3D Gaussian Splatting으로 복원해 웹 뷰어용 씬을 만들어줘.

### Stem Separation — 스템 분리

```yaml
id: aicreate-035
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Stem Separation"
ko: "스템 분리"
bespoke: false
visual_template: layers
original: false
labels: ["혼합 음원", "보컬 트랙", "드럼·베이스", "반주 트랙"]
tags: ["AI 창작물제작", "AI 오디오·음악", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-046", "aicreate-016", "aicreate-049"]
```

- **summary**: 하나로 합쳐진 오디오 파일을 보컬·드럼·베이스·배경음악 등 독립 트랙으로 AI 분리하는 기술.
- **why**: 기존 홍보 영상의 배경음만 교체하거나 보컬·효과음 볼륨을 따로 재믹싱할 때 필수적이다.
- **example**: 기존 홍보 음원에서 Stem Separation으로 보컬을 분리해 배경 BGM만 경쾌하게 교체해줘.
- **prompt**: 기존 홍보 음원에서 Stem Separation으로 보컬을 분리해 배경 BGM만 경쾌하게 교체해줘.

### Image-to-3D — 이미지 투 3D

```yaml
id: aicreate-036
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Image-to-3D"
ko: "이미지 투 3D"
bespoke: false
visual_template: flow
original: false
labels: ["2D 시안", "다각도 추론", "메쉬·텍스처", "3D 에셋"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-044", "aicreate-034", "aicreate-047"]
```

- **summary**: 단일 참조 이미지에서 입체 메쉬 형상과 표면 텍스처를 포함한 3D 에셋을 자동 생성하는 기술.
- **why**: 확정된 2D 캐릭터나 아이콘 시안을 별도 모델링 없이 웹·앱용 3D 오브젝트로 즉시 전환한다.
- **example**: 2D 저금통 아이콘 이미지를 Image-to-3D로 변환해 웹에서 회전 가능한 GLB 에셋을 뽑아줘.
- **prompt**: 2D 저금통 아이콘 이미지를 Image-to-3D로 변환해 웹에서 회전 가능한 GLB 에셋을 뽑아줘.

### PuLID — PuLID

```yaml
id: aicreate-037
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "PuLID"
ko: "PuLID"
bespoke: false
visual_template: focus
original: false
labels: ["원본 화풍", "대조 정렬", "신원 주입", "자연 합성"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-039", "aicreate-023", "aicreate-051"]
```

- **summary**: 대조 정렬 학습을 활용해 원본 모델의 화풍과 구도를 해치지 않고 얼굴 신원만 주입하는 튜닝 프리 기법.
- **why**: 기존 얼굴 주입 방식 특유의 뻣뻣한 표정이나 화풍 훼손 없이 자연스러운 동일인을 생성한다.
- **example**: 일러스트 화풍은 그대로 살리면서 발표자 얼굴만 맞추게 PuLID로 프로필 이미지를 생성해줘.
- **prompt**: 일러스트 화풍은 그대로 살리면서 발표자 얼굴만 맞추게 PuLID로 프로필 이미지를 생성해줘.

### Glyph Conditioning — 글리프 문자 제어

```yaml
id: aicreate-038
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Glyph Conditioning"
ko: "글리프 문자 제어"
bespoke: false
visual_template: focus
original: false
labels: ["문자 렌더링", "글리프 조건", "배경 통합", "정확한 문구"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-042", "aicreate-021", "aicreate-062"]
```

- **summary**: 정확히 렌더링된 문자 형태 이미지를 조건으로 주입해 이미지 속 타이포그래피 깨짐을 막는 기법.
- **why**: AI 이미지 생성의 고질병인 오탈자와 한글 깨짐을 줄여 포스터·배너 제작 실용성을 높인다.
- **example**: 한글 이벤트 타이틀이 깨지지 않게 Glyph Conditioning으로 문구 배치를 고정해 생성해줘.
- **prompt**: 한글 이벤트 타이틀이 깨지지 않게 Glyph Conditioning으로 문구 배치를 고정해 생성해줘.

### Character Turnaround Sheet — 캐릭터 삼면도 시트

```yaml
id: aicreate-039
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Character Turnaround Sheet"
ko: "캐릭터 삼면도 시트"
bespoke: false
visual_template: grid
original: false
labels: ["정면 뷰", "측면 뷰", "후면 뷰", "일관 기준"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-051", "aicreate-037", "aicreate-069"]
```

- **summary**: 한 캐릭터의 정면·측면·후면 전신 모습을 한 장의 기준 시트로 동시 생성하는 제작 기법.
- **why**: 3D 모델링이나 다중 컷 영상 제작 전에 의상과 비율의 기준점을 확립해 일관성을 확보한다.
- **example**: 신규 금융 앱 마스코트의 3D 변환 기준용으로 Character Turnaround Sheet를 먼저 생성해줘.
- **prompt**: 신규 금융 앱 마스코트의 3D 변환 기준용으로 Character Turnaround Sheet를 먼저 생성해줘.

### Motion Transfer — 모션 전이

```yaml
id: aicreate-040
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Motion Transfer"
ko: "모션 전이"
bespoke: false
visual_template: flow
original: false
labels: ["구동 영상", "동작 추출", "타깃 인물", "동작 이식"]
tags: ["AI 창작물제작", "AI 영상 생성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-045", "aicreate-033", "aicreate-055"]
```

- **summary**: 구동 영상의 인체 동작·표정·카메라 움직임을 추출해 다른 캐릭터 이미지에 이식하는 생성 기법.
- **why**: 모션 캡처 장비 없이 일반 촬영 영상의 동작을 사내 마스코트나 아바타 영상에 그대로 입힌다.
- **example**: 발표자 제스처 영상에서 동작을 뽑아 Motion Transfer로 3D 캐릭터 안내 영상을 만들어줘.
- **prompt**: 발표자 제스처 영상에서 동작을 뽑아 Motion Transfer로 3D 캐릭터 안내 영상을 만들어줘.

### Variation Seed — 변형 시드

```yaml
id: aicreate-041
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Variation Seed"
ko: "변형 시드"
bespoke: false
visual_template: compare
original: false
labels: ["메인 시드", "소량 변형", "미세 후보군"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-053", "aicreate-030", "aicreate-058"]
```

- **summary**: 메인 시드를 고정한 채 보조 시드를 소량 혼합해 구도는 유지하며 미세 변형만 탐색하는 기법.
- **why**: 마음에 드는 시안에서 표정·손 모양·소품 배치만 살짝 다른 후보군을 효율적으로 뽑아낸다.
- **example**: 메인 시드는 고정하고 Variation Seed 강도 0.15로 표정만 미세하게 다른 4컷을 생성해줘.
- **prompt**: 메인 시드는 고정하고 Variation Seed 강도 0.15로 표정만 미세하게 다른 4컷을 생성해줘.

### Tile ControlNet — 타일 컨트롤넷

```yaml
id: aicreate-042
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Tile ControlNet"
ko: "타일 컨트롤넷"
bespoke: false
visual_template: zoom
original: false
labels: ["저해상 타일", "구조 보존", "디테일 재구성"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-062", "aicreate-038", "aicreate-063"]
```

- **summary**: 저해상도 원본의 색상과 지역 구조를 보존하면서 고해상도 세부 묘사를 재구성하는 컨트롤넷.
- **why**: 업스케일 시 원본과 다른 물체가 멋대로 생기는 환각을 억제하면서 질감 밀도를 극대화한다.
- **example**: 원본 도표 구조가 바뀌지 않도록 Tile ControlNet을 걸어 인포그래픽을 4K로 정밀 확대해줘.
- **prompt**: 원본 도표 구조가 바뀌지 않도록 Tile ControlNet을 걸어 인포그래픽을 4K로 정밀 확대해줘.

### Soft Inpainting — 소프트 인페인팅

```yaml
id: aicreate-043
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Soft Inpainting"
ko: "소프트 인페인팅"
bespoke: false
visual_template: beforeafter
original: false
labels: ["뚜렷한 경계", "점진 블렌딩", "자연 경계"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-052", "aicreate-032", "aicreate-054"]
```

- **summary**: 마스크 경계 영역에서 원본 픽셀과 생성 픽셀을 점진적으로 블렌딩해 수정 흔적을 없애는 기법.
- **why**: 부분 편집 후 경계선에 생기는 색감 단차나 부자연스러운 테두리 이음새를 깔끔히 제거한다.
- **example**: 인물 의상만 바꾼 경계가 티 나지 않도록 Soft Inpainting 옵션을 켜고 부분 재생성해줘.
- **prompt**: 인물 의상만 바꾼 경계가 티 나지 않도록 Soft Inpainting 옵션을 켜고 부분 재생성해줘.

### Neural Relighting — 신경망 재조명

```yaml
id: aicreate-044
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Neural Relighting"
ko: "신경망 재조명"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 조명", "광원 지시", "재조명 합성"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-047", "aicreate-036", "aicreate-060"]
```

- **summary**: 피사체의 고유 색상과 형태는 유지한 채 확산 모델로 광원 방향·색온도·그림자를 재구성하는 기법.
- **why**: 다른 배경에 합성한 제품이나 인물 사진의 조명을 주변 환경과 물리적으로 자연스럽게 일치시킨다.
- **example**: 제품 누끼 컷을 저녁 실내 배경에 어울리게 Neural Relighting으로 좌측 난색 조명을 입혀줘.
- **prompt**: 제품 누끼 컷을 저녁 실내 배경에 어울리게 Neural Relighting으로 좌측 난색 조명을 입혀줘.

### AnimateDiff — 애니메이트디프

```yaml
id: aicreate-045
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "AnimateDiff"
ko: "애니메이트디프"
bespoke: false
visual_template: loop
original: false
labels: ["이미지 모델", "모션 모듈", "프레임 생성", "루프 영상"]
tags: ["AI 창작물제작", "AI 영상 생성", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-055", "aicreate-040", "aicreate-056"]
```

- **summary**: 기존 정지 이미지 확산 모델에 플러그인 모션 모듈을 결합해 일관된 애니메이션을 생성하는 프레임워크.
- **why**: 사내 특화 체크포인트와 LoRA, ControlNet 생태계를 영상 생성에 그대로 재사용할 수 있다.
- **example**: 사내 일러스트 LoRA와 AnimateDiff 모션 모듈을 결합해 3초 로딩 애니메이션을 생성해줘.
- **prompt**: 사내 일러스트 LoRA와 AnimateDiff 모션 모듈을 결합해 3초 로딩 애니메이션을 생성해줘.

### Prosody Control — 운율 제어

```yaml
id: aicreate-046
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Prosody Control"
ko: "운율 제어"
bespoke: false
visual_template: wave
original: false
labels: ["억양 곡선", "강세·휴지", "자연 발화"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-049", "aicreate-035", "aicreate-050"]
```

- **summary**: 합성 음성의 강세·억양 곡선·휴지·말하기 속도를 세밀하게 지정해 자연스러운 화법을 만드는 기법.
- **why**: 기계적인 낭독 톤을 벗어나 핵심 수치나 유의사항에 정확히 강조점을 둔 전문 나레이션을 얻는다.
- **example**: 금리 안내 문구에서 숫자가 명확히 들리도록 Prosody Control로 속도를 늦추고 강세를 넣어줘.
- **prompt**: 금리 안내 문구에서 숫자가 명확히 들리도록 Prosody Control로 속도를 늦추고 강세를 넣어줘.

### PBR Texture Generation — PBR 텍스처 생성

```yaml
id: aicreate-047
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "PBR Texture Generation"
ko: "PBR 텍스처 생성"
bespoke: false
visual_template: layers
original: false
labels: ["Albedo", "Roughness", "Metallic", "Normal"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-060", "aicreate-044", "aicreate-064"]
```

- **summary**: 알베도·거칠기·금속성·노멀 등 물리 기반 렌더링용 다중 재질 맵을 세트로 생성하는 기법.
- **why**: 단순 색상 이미지가 아니라 실제 조명 변화에 사실적으로 반응하는 3D 표면 재질을 즉시 얻는다.
- **example**: 브러시드 티타늄 카드 표면용 4종 맵을 PBR Texture Generation으로 한 번에 생성해줘.
- **prompt**: 브러시드 티타늄 카드 표면용 4종 맵을 PBR Texture Generation으로 한 번에 생성해줘.

### LoRA Weighting — LoRA 가중치 조절

```yaml
id: aicreate-048
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "LoRA Weighting"
ko: "LoRA 가중치 조절"
bespoke: false
visual_template: compare
original: false
labels: ["약한 적용", "균형 혼합", "강한 적용"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-059", "aicreate-031", "aicreate-078"]
```

- **summary**: 하나 이상의 LoRA 모듈 적용 강도를 양수·음수로 조절해 스타일 반영 비율과 혼합도를 제어하는 기법.
- **why**: 과적합으로 인한 화질 저하를 피하고 두 가지 화풍이나 디테일 모듈을 원하는 비율로 배합한다.
- **example**: 화풍 LoRA가 원본을 덮지 않게 LoRA Weighting을 0.65로 낮춰 디테일 LoRA와 혼합해줘.
- **prompt**: 화풍 LoRA가 원본을 덮지 않게 LoRA Weighting을 0.65로 낮춰 디테일 LoRA와 혼합해줘.

### Voice Conversion — 음성 변환

```yaml
id: aicreate-049
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Voice Conversion"
ko: "음성 변환"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 발화", "억양 보존", "목표 음색"]
tags: ["AI 창작물제작", "AI 오디오·음악", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-050", "aicreate-046", "aicreate-065"]
```

- **summary**: 원본 발화의 억양·감정·호흡·타이밍은 보존한 채 화자의 음색만 목표 목소리로 바꾸는 기술.
- **why**: 직접 연기하듯 녹음한 뉘앙스를 살리면서 전문 성우나 브랜드 페르소나 목소리로 깔끔히 전환한다.
- **example**: 기획자가 직접 녹음한 가이드 억양을 유지한 채 Voice Conversion으로 여성 아나운서 톤으로 바꿔줘.
- **prompt**: 기획자가 직접 녹음한 가이드 억양을 유지한 채 Voice Conversion으로 여성 아나운서 톤으로 바꿔줘.

### Video-to-Audio Foley — 영상 기반 폴리 생성

```yaml
id: aicreate-050
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Video-to-Audio Foley"
ko: "영상 기반 폴리 생성"
bespoke: false
visual_template: flow
original: false
labels: ["무음 영상", "동작 분석", "효과음 합성", "음향 동기화"]
tags: ["AI 창작물제작", "AI 오디오·음악", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-065", "aicreate-049", "aicreate-071"]
```

- **summary**: 무음 영상의 움직임과 장면을 AI가 분석해 발소리·버튼음·환경음 등 동기화된 효과음을 생성하는 기술.
- **why**: AI 생성 무음 영상에 타이밍이 딱 맞는 현장감 있는 효과음을 자동으로 입혀 몰입도를 높인다.
- **example**: 생성된 카드 탭 모션 영상에 맞춰 Video-to-Audio Foley로 깔끔한 터치와 환경음을 생성해줘.
- **prompt**: 생성된 카드 탭 모션 영상에 맞춰 Video-to-Audio Foley로 깔끔한 터치와 환경음을 생성해줘.

### FaceID — 페이스ID

```yaml
id: aicreate-051
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "FaceID"
ko: "페이스ID"
bespoke: false
visual_template: focus
original: false
labels: ["얼굴 인식", "신원 벡터", "자유 각도", "동일인 출력"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-069", "aicreate-039", "aicreate-076"]
```

- **summary**: 얼굴 인식 모델의 신원 임베딩을 어댑터로 주입해 다양한 각도와 조명에서도 동일 인물을 유지하는 기법.
- **why**: 참조 사진의 구도나 표정에 얽매이지 않고 자유로운 시선과 연출 속에서도 같은 얼굴을 재현한다.
- **example**: FaceID 어댑터를 적용해 동일 상담원 캐릭터가 정면과 측면을 바라보는 컷을 각각 뽑아줘.
- **prompt**: FaceID 어댑터를 적용해 동일 상담원 캐릭터가 정면과 측면을 바라보는 컷을 각각 뽑아줘.

### Tiled Diffusion — 타일 확산

```yaml
id: aicreate-052
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Tiled Diffusion"
ko: "타일 확산"
bespoke: false
visual_template: grid
original: false
labels: ["타일 분할", "중첩 확산", "이음새 병합"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-054", "aicreate-043", "aicreate-066"]
```

- **summary**: 초고해상도 캔버스를 겹치는 타일로 나누어 확산 생성하고 부드럽게 병합해 메모리 한계를 넘는 기법.
- **why**: 제한된 GPU VRAM 환경에서도 이음새 없이 대형 월페이퍼나 인쇄용 고해상도 이미지를 생성한다.
- **example**: VRAM 부족 없이 8K 파노라마 배경을 뽑을 수 있게 Tiled Diffusion 파이프라인으로 구성해줘.
- **prompt**: VRAM 부족 없이 8K 파노라마 배경을 뽑을 수 있게 Tiled Diffusion 파이프라인으로 구성해줘.

### Prompt Scheduling — 프롬프트 스케줄링

```yaml
id: aicreate-053
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Prompt Scheduling"
ko: "프롬프트 스케줄링"
bespoke: false
visual_template: timeline
original: false
labels: ["초반 구도", "전환 시점", "후반 질감"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-058", "aicreate-041", "aicreate-067"]
```

- **summary**: 샘플링 진행 단계에 따라 프롬프트 내용을 시점별로 전환하거나 혼합하는 단계적 조건 제어 문법.
- **why**: 초반 스텝에서 큰 구도와 실루엣을 잡고 후반 스텝에서 세부 질감이나 스타일을 정교하게 입힌다.
- **example**: 초반 40%는 단순 기하 구도, 후반은 유리 질감으로 전환되게 Prompt Scheduling을 작성해줘.
- **prompt**: 초반 40%는 단순 기하 구도, 후반은 유리 질감으로 전환되게 Prompt Scheduling을 작성해줘.

### Alpha Channel Generation — 알파 채널 생성

```yaml
id: aicreate-054
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Alpha Channel Generation"
ko: "알파 채널 생성"
bespoke: false
visual_template: layers
original: false
labels: ["RGB 색상", "Alpha 투명", "반투명 경계", "즉시 합성"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-066", "aicreate-052", "aicreate-074"]
```

- **summary**: 배경 제거 후처리 없이 확산 단계에서 투명도 채널(RGBA)을 직접 생성하는 레이어 인식 생성 기법.
- **why**: 머리카락·유리·연기 같은 반투명 경계까지 깨끗한 투명 배경 에셋을 UI·배너에 바로 합성한다.
- **example**: 배경 따기 없이 UI에 바로 얹을 수 있게 Alpha Channel Generation으로 반투명 방패 아이콘을 뽑아줘.
- **prompt**: 배경 따기 없이 UI에 바로 얹을 수 있게 Alpha Channel Generation으로 반투명 방패 아이콘을 뽑아줘.

### Motion LoRA — 모션 LoRA

```yaml
id: aicreate-055
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Motion LoRA"
ko: "모션 LoRA"
bespoke: false
visual_template: branch
original: false
labels: ["정지 구도", "모션 LoRA", "궤적 주입", "안정 이동"]
tags: ["AI 창작물제작", "AI 영상 생성", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-056", "aicreate-045", "aicreate-057"]
```

- **summary**: 줌인·패닝·회전 등 특정 움직임 패턴만 경량 모듈로 학습해 영상 생성 파이프라인에 주입하는 기법.
- **why**: 텍스트로 제어하기 어려운 일관된 카메라 이동 궤적을 정확하고 재현 가능하게 구현한다.
- **example**: 제품 중앙으로 부드럽게 다가가는 움직임을 위해 줌인 Motion LoRA를 가중치 0.8로 적용해줘.
- **prompt**: 제품 중앙으로 부드럽게 다가가는 움직임을 위해 줌인 Motion LoRA를 가중치 0.8로 적용해줘.

### Motion Bucket — 모션 버킷

```yaml
id: aicreate-056
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Motion Bucket"
ko: "모션 버킷"
bespoke: false
visual_template: compare
original: false
labels: ["낮은 버킷", "적정 모션", "높은 버킷"]
tags: ["AI 창작물제작", "AI 영상 생성", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-057", "aicreate-055", "aicreate-061"]
```

- **summary**: 영상 확산 모델에서 장면 전체의 움직임 강도와 변화 폭을 정수로 조절하는 조건 파라미터.
- **why**: 미세한 시네마그래프 수준부터 역동적인 액션까지 움직임 과잉이나 정지 오류 없이 조절한다.
- **example**: 화면 왜곡을 줄이고 잔잔한 움직임만 남기게 Motion Bucket 값을 45로 낮춰 생성해줘.
- **prompt**: 화면 왜곡을 줄이고 잔잔한 움직임만 남기게 Motion Bucket 값을 45로 낮춰 생성해줘.

### Talking Head Synthesis — 토킹 헤드 합성

```yaml
id: aicreate-057
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Talking Head Synthesis"
ko: "토킹 헤드 합성"
bespoke: false
visual_template: flow
original: false
labels: ["인물 사진", "음성 입력", "표정·고개", "발화 영상"]
tags: ["AI 창작물제작", "AI 영상 생성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-061", "aicreate-056", "aicreate-081"]
```

- **summary**: 정지 인물 사진 한 장과 음성 파일로 표정·눈 깜빡임·고개 움직임이 살아있는 발화 영상을 생성하는 기술.
- **why**: 사내 교육이나 금융 상품 요약 브리핑 영상을 스튜디오 촬영 없이 빠르게 대량 제작한다.
- **example**: 아바타 프로필 사진과 안내 음성을 입력해 Talking Head Synthesis로 30초 브리핑 영상을 만들어줘.
- **prompt**: 아바타 프로필 사진과 안내 음성을 입력해 Talking Head Synthesis로 30초 브리핑 영상을 만들어줘.

### Latent Consistency Model — 잠재 일관성 모델

```yaml
id: aicreate-058
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Latent Consistency Model"
ko: "잠재 일관성 모델"
bespoke: false
visual_template: timeline
original: false
labels: ["노이즈", "4~8스텝", "초고속 생성"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-067", "aicreate-053", "aicreate-068"]
```

- **summary**: 확산 모델의 다단계 궤적을 증류해 4~8스텝만의 초고속 추론으로 고품질 이미지를 생성하는 방식.
- **why**: 실시간 캔버스 드로잉이나 대규모 시안 탐색에서 생성 대기 시간을 수 초 이내로 단축한다.
- **example**: 실시간 프로토타이핑 데모용으로 Latent Consistency Model을 적용해 6스텝 추론으로 구성해줘.
- **prompt**: 실시간 프로토타이핑 데모용으로 Latent Consistency Model을 적용해 6스텝 추론으로 구성해줘.

### Textual Inversion — 텍스트 역전

```yaml
id: aicreate-059
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "Textual Inversion"
ko: "텍스트 역전"
bespoke: false
visual_template: focus
original: false
labels: ["모델 고정", "토큰 학습", "경량 임베딩"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-078", "aicreate-048", "aicreate-093"]
```

- **summary**: 모델 가중치는 고정한 채 소수 이미지의 새 개념을 대표하는 초경량 커스텀 토큰 임베딩만 학습하는 기법.
- **why**: 수십 KB 크기의 파일만으로 특정 패턴이나 화풍을 여러 호환 체크포인트에 가볍게 이식한다.
- **example**: 고유 패턴 심볼을 5장만으로 Textual Inversion 학습해 경량 임베딩 토큰으로 저장해줘.
- **prompt**: 고유 패턴 심볼을 5장만으로 Textual Inversion 학습해 경량 임베딩 토큰으로 저장해줘.

### Text-to-3D — 텍스트 투 3D

```yaml
id: aicreate-060
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Text-to-3D"
ko: "텍스트 투 3D"
bespoke: false
visual_template: branch
original: false
labels: ["텍스트 묘사", "형상 생성", "재질 입힘", "3D 출력"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-064", "aicreate-047", "aicreate-070"]
```

- **summary**: 텍스트 묘사만으로 3차원 기하 구조와 표면 재질을 갖춘 3D 오브젝트 에셋을 직접 생성하는 기술.
- **why**: 초기 기획 단계에서 3D 소품이나 공간 콘셉트 프로토타입을 모델러 투입 전에 신속히 검증한다.
- **example**: 앱 이벤트 화면에 넣을 황금 코인 트로피 초안을 Text-to-3D로 3가지 변형 생성해줘.
- **prompt**: 앱 이벤트 화면에 넣을 황금 코인 트로피 초안을 Text-to-3D로 3가지 변형 생성해줘.

### Deflickering — 디플리커링

```yaml
id: aicreate-061
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Deflickering"
ko: "디플리커링"
bespoke: false
visual_template: beforeafter
original: false
labels: ["프레임 깜빡임", "시간 평활화", "안정된 영상"]
tags: ["AI 창작물제작", "AI 영상 생성", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-081", "aicreate-057", "aicreate-008"]
```

- **summary**: AI 생성·변환 영상에서 프레임마다 밝기·색감·미세 질감이 깜빡이는 현상을 억제하는 후처리 기법.
- **why**: 시청 피로도를 높이는 프레임 간 미세 떨림을 잡아 실무 영상 수준의 매끄러운 재생 품질을 확보한다.
- **example**: 스타일 변환 영상에서 배경 벽면이 깜빡이지 않도록 Deflickering 후처리 패스를 추가해줘.
- **prompt**: 스타일 변환 영상에서 배경 벽면이 깜빡이지 않도록 Deflickering 후처리 패스를 추가해줘.

### Attention Masking — 어텐션 마스킹

```yaml
id: aicreate-062
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Attention Masking"
ko: "어텐션 마스킹"
bespoke: false
visual_template: focus
original: false
labels: ["토큰 지정", "마스크 제한", "간섭 차단"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-063", "aicreate-042", "aicreate-079"]
```

- **summary**: 특정 프롬프트 토큰의 크로스 어텐션 영향 범위를 지정한 마스크 영역 내부로만 제한하는 제어 기법.
- **why**: 복잡한 다중 객체 장면에서 특정 색상이나 재질 지시가 엉뚱한 피사체로 번지는 현상을 차단한다.
- **example**: 금색 텍스처 지시가 배경에 번지지 않게 카드 영역에만 Attention Masking을 적용해줘.
- **prompt**: 금색 텍스처 지시가 배경에 번지지 않게 카드 영역에만 Attention Masking을 적용해줘.

### Layout-to-Image — 레이아웃 기반 생성

```yaml
id: aicreate-063
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Layout-to-Image"
ko: "레이아웃 기반 생성"
bespoke: false
visual_template: grid
original: false
labels: ["박스 배치", "객체 라벨", "정확한 구도"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-079", "aicreate-062", "aicreate-080"]
```

- **summary**: 바운딩 박스와 객체 라벨 배치도를 입력해 각 요소의 위치와 크기를 정확히 통제하는 생성 기법.
- **why**: 카피 문구 여백과 피사체 위치를 미리 설계해야 하는 광고·배너 제작에서 구도 재작업을 없앤다.
- **example**: 좌측 상단 여백을 비우고 우측 하단에 인물을 배치하도록 Layout-to-Image 박스를 지정해줘.
- **prompt**: 좌측 상단 여백을 비우고 우측 하단에 인물을 배치하도록 Layout-to-Image 박스를 지정해줘.

### Multi-View Diffusion — 멀티뷰 확산

```yaml
id: aicreate-064
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Multi-View Diffusion"
ko: "멀티뷰 확산"
bespoke: false
visual_template: grid
original: false
labels: ["정면 입력", "다각도 동시", "기하 일관", "3D 복원"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-070", "aicreate-060", "aicreate-085"]
```

- **summary**: 단일 입력에서 서로 기하학적으로 일관된 다각도 시점 이미지를 동시 생성하는 3D 사전 단계 기술.
- **why**: 뒷면이나 측면이 왜곡되는 야누스 문제를 크게 줄여 깔끔한 3D 메쉬 복원을 가능하게 한다.
- **example**: 단일 캐릭터 시안에서 6방향 일관 이미지를 뽑도록 Multi-View Diffusion 단계를 먼저 돌려줘.
- **prompt**: 단일 캐릭터 시안에서 6방향 일관 이미지를 뽑도록 Multi-View Diffusion 단계를 먼저 돌려줘.

### Melody Conditioning — 멜로디 조건 생성

```yaml
id: aicreate-065
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Melody Conditioning"
ko: "멜로디 조건 생성"
bespoke: false
visual_template: wave
original: false
labels: ["기준 멜로디", "장르 조건", "선율 유지", "신규 편곡"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-071", "aicreate-050", "aicreate-072"]
```

- **summary**: 흥얼거림이나 기준 멜로디 오디오를 조건으로 입력해 선율은 유지하며 편곡과 장르를 생성하는 기법.
- **why**: 사내 징글이나 시그니처 멜로디를 유지하면서 행사 분위기에 맞는 오케스트라·신스 버전으로 확장한다.
- **example**: 브랜드 시그니처 징글을 입력해 Melody Conditioning으로 경쾌한 재즈 편곡 버전을 생성해줘.
- **prompt**: 브랜드 시그니처 징글을 입력해 Melody Conditioning으로 경쾌한 재즈 편곡 버전을 생성해줘.

### Seamless Tiling — 심리스 타일링

```yaml
id: aicreate-066
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Seamless Tiling"
ko: "심리스 타일링"
bespoke: false
visual_template: loop
original: false
labels: ["순환 패딩", "경계 연속", "무한 반복"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-074", "aicreate-054", "aicreate-075"]
```

- **summary**: 합성곱 경계에 순환 패딩을 적용해 상하좌우를 이어 붙여도 경계선이 보이지 않는 패턴을 생성하는 기법.
- **why**: 웹 배경, 카드 패턴, 3D 표면 텍스처처럼 무한 반복 배치되는 에셋을 후작업 없이 즉시 만든다.
- **example**: 앱 카드 배경에 반복 배치할 기하학 패턴을 Seamless Tiling 모드로 경계 없이 생성해줘.
- **prompt**: 앱 카드 배경에 반복 배치할 기하학 패턴을 Seamless Tiling 모드로 경계 없이 생성해줘.

### Karras Noise Schedule — 카라스 노이즈 스케줄

```yaml
id: aicreate-067
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Karras Noise Schedule"
ko: "카라스 노이즈 스케줄"
bespoke: false
visual_template: timeline
original: false
labels: ["큰 보폭 시작", "점진 축소", "후반 정밀 수렴"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-068", "aicreate-058", "aicreate-087"]
```

- **summary**: 샘플링 후반부의 저노이즈 구간에 스텝 간격을 촘촘히 배치해 세밀한 디테일 수렴을 높이는 스케줄.
- **why**: 같은 스텝 수에서도 선명도와 텍스처 완성도가 높아져 추가 연산 없이 전반적 화질을 개선한다.
- **example**: 25스텝 내에서 세밀한 질감을 확보하도록 샘플러에 Karras Noise Schedule을 적용해줘.
- **prompt**: 25스텝 내에서 세밀한 질감을 확보하도록 샘플러에 Karras Noise Schedule을 적용해줘.

### Perturbed-Attention Guidance — 섭동 어텐션 가이던스

```yaml
id: aicreate-068
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Perturbed-Attention Guidance"
ko: "섭동 어텐션 가이던스"
bespoke: false
visual_template: compare
original: false
labels: ["정상 어텐션", "교란 경로", "구조 강화"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-087", "aicreate-067", "aicreate-088"]
```

- **summary**: 셀프 어텐션 맵을 의도적으로 교란한 경로와의 차이를 활용해 구조 완성도를 높이는 추론 가이던스.
- **why**: 낮은 CFG나 비조건 생성에서도 형태 붕괴 없이 자연스럽고 선명한 구조 디테일을 끌어낸다.
- **example**: 과포화 없이 건축물 직선 구조를 또렷하게 잡도록 Perturbed-Attention Guidance를 활성화해줘.
- **prompt**: 과포화 없이 건축물 직선 구조를 또렷하게 잡도록 Perturbed-Attention Guidance를 활성화해줘.

### Subject-Driven Generation — 피사체 중심 생성

```yaml
id: aicreate-069
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Subject-Driven Generation"
ko: "피사체 중심 생성"
bespoke: false
visual_template: branch
original: false
labels: ["고유 피사체", "장면 A", "장면 B", "장면 C"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-076", "aicreate-051", "aicreate-077"]
```

- **summary**: 특정 제품·캐릭터·인물 참조를 중심축으로 삼아 배경과 맥락을 자유롭게 재구성하는 생성 패러다임.
- **why**: 실제 판매 상품이나 사내 IP의 고유 외형을 유지하면서 다양한 캠페인 연출 컷을 대량 생산한다.
- **example**: 신규 카드 실물 이미지를 기준으로 Subject-Driven Generation을 써서 5가지 라이프스타일 컷을 뽑아줘.
- **prompt**: 신규 카드 실물 이미지를 기준으로 Subject-Driven Generation을 써서 5가지 라이프스타일 컷을 뽑아줘.

### Neural Radiance Fields — 신경 복사장

```yaml
id: aicreate-070
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Neural Radiance Fields"
ko: "신경 복사장"
bespoke: false
visual_template: flow
original: false
labels: ["다각도 입력", "공간 신경망", "볼륨 렌더링", "임의 시점"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-085", "aicreate-064", "aicreate-086"]
```

- **summary**: 신경망으로 3D 공간의 좌표별 밀도와 시점별 색상을 학습해 임의 각도의 실사 장면을 합성하는 기술.
- **why**: 제한된 사진만으로 빛 반사와 투명 재질까지 사실적으로 재현되는 3차원 공간 모델을 구축한다.
- **example**: 지점 내부 촬영 사진으로 Neural Radiance Fields를 학습해 자유 시점 투어 영상을 렌더링해줘.
- **prompt**: 지점 내부 촬영 사진으로 Neural Radiance Fields를 학습해 자유 시점 투어 영상을 렌더링해줘.

### Audio Inpainting — 오디오 인페인팅

```yaml
id: aicreate-071
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Audio Inpainting"
ko: "오디오 인페인팅"
bespoke: false
visual_template: wave
original: false
labels: ["오류 구간", "구간 마스크", "주변 맥락", "자연 복원"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-072", "aicreate-065", "aicreate-073"]
```

- **summary**: 오디오 트랙의 손상·잡음 구간이나 특정 가사·악절만 주변 음향 맥락에 맞춰 자연스럽게 재생성하는 기법.
- **why**: 전체 곡이나 나레이션을 처음부터 다시 만들지 않고 문제 구간만 티 나지 않게 부분 수정한다.
- **example**: 배경음악 12~16초 구간의 어색한 전환만 Audio Inpainting으로 자연스럽게 다시 생성해줘.
- **prompt**: 배경음악 12~16초 구간의 어색한 전환만 Audio Inpainting으로 자연스럽게 다시 생성해줘.

### Music Continuation — 음악 이어쓰기

```yaml
id: aicreate-072
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Music Continuation"
ko: "음악 이어쓰기"
bespoke: false
visual_template: timeline
original: false
labels: ["원본 구간", "화성 분석", "후속 생성", "곡 완성"]
tags: ["AI 창작물제작", "AI 오디오·음악", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-073", "aicreate-071", "aicreate-082"]
```

- **summary**: 기존 오디오 클립의 끝부분을 조건으로 받아 조성·리듬·악기 편성을 유지하며 후속 구간을 생성하는 기법.
- **why**: 짧은 시안 BGM을 영상 길이에 맞게 자연스럽게 연장하거나 원하는 엔딩 구간을 이어 붙인다.
- **example**: 15초 인트로 음원의 리듬을 유지해 45초 분량으로 늘리도록 Music Continuation을 실행해줘.
- **prompt**: 15초 인트로 음원의 리듬을 유지해 45초 분량으로 늘리도록 Music Continuation을 실행해줘.

### Emotional Speech Synthesis — 감정 음성 합성

```yaml
id: aicreate-073
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Emotional Speech Synthesis"
ko: "감정 음성 합성"
bespoke: false
visual_template: wave
original: false
labels: ["텍스트 입력", "감정 조건", "톤 조절", "표현 음성"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-082", "aicreate-072", "aicreate-083"]
```

- **summary**: 기쁨·차분함·신뢰감·긴박함 등 감정 상태와 강도를 조건으로 지정해 연기력 있는 음성을 생성하는 기술.
- **why**: 보안 경고는 단호하게, 혜택 안내는 밝게 전달하는 등 상황별 맞춤형 음성 UX를 구현한다.
- **example**: 이상거래 안내 멘트에 신뢰감과 차분함이 느껴지도록 Emotional Speech Synthesis로 합성해줘.
- **prompt**: 이상거래 안내 멘트에 신뢰감과 차분함이 느껴지도록 Emotional Speech Synthesis로 합성해줘.

### Differential Diffusion — 차등 확산

```yaml
id: aicreate-074
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Differential Diffusion"
ko: "차등 확산"
bespoke: false
visual_template: layers
original: false
labels: ["농도 마스크", "연속 강도", "부드러운 변형"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-075", "aicreate-066", "aicreate-098"]
```

- **summary**: 이진 마스크 대신 그레이스케일 밝기 값에 따라 픽셀별 변화 강도를 연속적으로 조절하는 편집 기법.
- **why**: 영역마다 수정 강도를 점진적으로 달리 적용해 자연스러운 그라데이션 변형과 국소 합성을 구현한다.
- **example**: 중심부는 크게 바꾸고 외곽은 원본을 남기게 Differential Diffusion 그라데이션 마스크를 적용해줘.
- **prompt**: 중심부는 크게 바꾸고 외곽은 원본을 남기게 Differential Diffusion 그라데이션 마스크를 적용해줘.

### Prompt-to-Prompt — 프롬프트 투 프롬프트

```yaml
id: aicreate-075
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "Prompt-to-Prompt"
ko: "프롬프트 투 프롬프트"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본 어텐션", "단어 치환", "속성 편집"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-098", "aicreate-074", "aicreate-004"]
```

- **summary**: 생성 과정의 크로스 어텐션 맵을 보존·치환해 구도는 유지하면서 특정 단어 속성만 편집하는 기법.
- **why**: 마스크를 직접 그리지 않고 프롬프트 단어 교체만으로 계절·재질·소품을 정교하게 바꾼다.
- **example**: 배경 구도는 유지하고 계절 단어만 겨울로 바꾸게 Prompt-to-Prompt 어텐션 제어를 적용해줘.
- **prompt**: 배경 구도는 유지하고 계절 단어만 겨울로 바꾸게 Prompt-to-Prompt 어텐션 제어를 적용해줘.

### Cross-Frame Attention — 크로스 프레임 어텐션

```yaml
id: aicreate-076
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Cross-Frame Attention"
ko: "크로스 프레임 어텐션"
bespoke: false
visual_template: stack
original: false
labels: ["기준 프레임", "어텐션 공유", "연속 컷 통일"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-077", "aicreate-069", "aicreate-091"]
```

- **summary**: 다수의 프레임이나 컷이 첫 프레임과 인접 프레임의 어텐션 특징을 참조해 시각 통일성을 지키는 기법.
- **why**: 추가 학습 없이도 연속 컷이나 애니메이션 시퀀스에서 의상·배경 색감이 흔들리지 않게 묶어준다.
- **example**: 시리즈 웹툰 4컷의 인물과 배경 톤이 흔들리지 않게 Cross-Frame Attention을 활성화해줘.
- **prompt**: 시리즈 웹툰 4컷의 인물과 배경 톤이 흔들리지 않게 Cross-Frame Attention을 활성화해줘.

### Shared Self-Attention — 공유 셀프 어텐션

```yaml
id: aicreate-077
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "Shared Self-Attention"
ko: "공유 셀프 어텐션"
bespoke: false
visual_template: stack
original: false
labels: ["배치 생성", "어텐션 공유", "세트 통일성"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-091", "aicreate-076", "aicreate-010"]
```

- **summary**: 배치로 동시 생성하는 여러 이미지 간 셀프 어텐션을 공유해 스타일과 캐릭터를 일괄 통일하는 기법.
- **why**: 한 번의 배치 호출로 동일한 아트 디렉션의 아이콘 세트나 스토리보드 컷들을 일관되게 뽑는다.
- **example**: 앱 온보딩 일러스트 6장을 동일 화풍으로 한 번에 뽑게 Shared Self-Attention을 적용해줘.
- **prompt**: 앱 온보딩 일러스트 6장을 동일 화풍으로 한 번에 뽑게 Shared Self-Attention을 적용해줘.

### Checkpoint Merging — 체크포인트 병합

```yaml
id: aicreate-078
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "Checkpoint Merging"
ko: "체크포인트 병합"
bespoke: false
visual_template: branch
original: false
labels: ["모델 A", "모델 B", "가중치 보간", "혼합 모델"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-093", "aicreate-059", "aicreate-094"]
```

- **summary**: 둘 이상의 사전 학습된 베이스 모델 가중치를 비율이나 블록별로 보간해 각 장점을 결합하는 기법.
- **why**: 실사 모델의 조명 표현력과 일러스트 모델의 깔끔한 선화를 결합한 맞춤형 사내 모델을 만든다.
- **example**: 실사 질감 모델과 플랫 일러스트 모델을 4:6으로 Checkpoint Merging해 반실사 톤을 만들어줘.
- **prompt**: 실사 질감 모델과 플랫 일러스트 모델을 4:6으로 Checkpoint Merging해 반실사 톤을 만들어줘.

### Normal Map Conditioning — 노멀 맵 표면 제어

```yaml
id: aicreate-079
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Normal Map Conditioning"
ko: "노멀 맵 표면 제어"
bespoke: false
visual_template: layers
original: false
labels: ["법선 벡터", "표면 곡률", "입체 음영"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-080", "aicreate-063", "aicreate-090"]
```

- **summary**: 표면의 법선 벡터 방향을 색상으로 담은 노멀 맵을 조건으로 주입해 미세 요철과 음영을 제어하는 기법.
- **why**: 깊이 맵보다 정밀한 표면 곡률과 엠보싱 입체감을 유지하며 재질과 조명을 사실적으로 렌더링한다.
- **example**: 로고 음각 입체감을 살리도록 Normal Map Conditioning을 걸어 가죽과 금속 시안을 생성해줘.
- **prompt**: 로고 음각 입체감을 살리도록 Normal Map Conditioning을 걸어 가죽과 금속 시안을 생성해줘.

### Scribble Conditioning — 스크리블 스케치 제어

```yaml
id: aicreate-080
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Scribble Conditioning"
ko: "스크리블 스케치 제어"
bespoke: false
visual_template: flow
original: false
labels: ["거친 낙서", "구도 해석", "디테일 생성", "완성 비주얼"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-090", "aicreate-079", "aicreate-092"]
```

- **summary**: 거친 손그림 낙서나 단순 와이어프레임을 조건으로 입력해 완성도 높은 비주얼로 발전시키는 기법.
- **why**: 전문 드로잉 실력이 없는 기획자나 개발자도 간단한 선 스케치만으로 의도한 구도를 즉시 시각화한다.
- **example**: 노트에 대충 그린 화면 배치도를 입력해 Scribble Conditioning으로 3D 히어로 이미지를 뽑아줘.
- **prompt**: 노트에 대충 그린 화면 배치도를 입력해 Scribble Conditioning으로 3D 히어로 이미지를 뽑아줘.

### Optical Flow Guidance — 옵티컬 플로우 가이던스

```yaml
id: aicreate-081
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 영상 생성"
term: "Optical Flow Guidance"
ko: "옵티컬 플로우 가이던스"
bespoke: false
visual_template: flow
original: false
labels: ["프레임 비교", "이동 벡터", "움직임 안내", "안정 변환"]
tags: ["AI 창작물제작", "AI 영상 생성", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-008", "aicreate-061", "aicreate-014"]
```

- **summary**: 원본 영상의 프레임 간 픽셀 이동 벡터를 안내 신호로 삼아 생성 영상의 움직임 연속성을 맞추는 기법.
- **why**: 비디오 스타일 변환 시 배경 텍스처가 미끄러지거나 튀는 현상을 줄여 자연스러운 움직임을 만든다.
- **example**: 영상 화풍 변환 시 텍스처 밀림이 없도록 Optical Flow Guidance를 결합해 렌더링해줘.
- **prompt**: 영상 화풍 변환 시 텍스처 밀림이 없도록 Optical Flow Guidance를 결합해 렌더링해줘.

### Singing Voice Synthesis — 가창 음성 합성

```yaml
id: aicreate-082
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Singing Voice Synthesis"
ko: "가창 음성 합성"
bespoke: false
visual_template: wave
original: false
labels: ["악보·가사", "음정·호흡", "보컬 합성"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-083", "aicreate-073", "aicreate-084"]
```

- **summary**: 멜로디 음정·박자와 가사를 입력해 호흡·비브라토·강약까지 표현된 보컬 트랙을 생성하는 기술.
- **why**: 브랜드 CM송이나 캠페인 징글의 보컬 데모를 가수 섭외 전에 다양한 음색으로 즉시 시뮬레이션한다.
- **example**: 브랜드 캠페인 악보와 가사를 넣어 Singing Voice Synthesis로 경쾌한 여성 보컬 데모를 뽑아줘.
- **prompt**: 브랜드 캠페인 악보와 가사를 넣어 Singing Voice Synthesis로 경쾌한 여성 보컬 데모를 뽑아줘.

### Timbre Transfer — 음색 전이

```yaml
id: aicreate-083
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Timbre Transfer"
ko: "음색 전이"
bespoke: false
visual_template: wave
original: false
labels: ["연주 표현", "음색 교체", "신규 악기음"]
tags: ["AI 창작물제작", "AI 오디오·음악", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-084", "aicreate-082", "aicreate-016"]
```

- **summary**: 원본 연주의 음정·리듬·표현 강약은 유지한 채 소리 질감만 다른 악기나 보컬 음색으로 변환하는 기법.
- **why**: 단순 피아노 가이드 트랙이나 허밍을 바이올린·신디사이저 등 풍성한 악기 연주로 손쉽게 변환한다.
- **example**: 미디 피아노 가이드 선율에 Timbre Transfer를 적용해 따뜻한 첼로 독주 트랙으로 바꿔줘.
- **prompt**: 미디 피아노 가이드 선율에 Timbre Transfer를 적용해 따뜻한 첼로 독주 트랙으로 바꿔줘.

### Neural Vocoder — 신경망 보코더

```yaml
id: aicreate-084
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 오디오·음악"
term: "Neural Vocoder"
ko: "신경망 보코더"
bespoke: false
visual_template: flow
original: false
labels: ["스펙트로그램", "신경망 복원", "고음질 파형"]
tags: ["AI 창작물제작", "AI 오디오·음악", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-016", "aicreate-083", "aicreate-035"]
```

- **summary**: 멜 스펙트로그램 같은 음향 특징을 고충실도 오디오 파형으로 최종 복원하는 딥러닝 생성 모듈.
- **why**: 음성·음악 합성 파이프라인에서 보코더를 명시하면 금속성 잡음을 줄이고 스튜디오급 음질을 얻는다.
- **example**: 합성 음성에서 치찰음 잡음이 줄어들도록 HiFi-GAN 계열 Neural Vocoder로 디코더를 교체해줘.
- **prompt**: 합성 음성에서 치찰음 잡음이 줄어들도록 HiFi-GAN 계열 Neural Vocoder로 디코더를 교체해줘.

### Novel View Synthesis — 신규 시점 합성

```yaml
id: aicreate-085
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Novel View Synthesis"
ko: "신규 시점 합성"
bespoke: false
visual_template: branch
original: false
labels: ["소수 시점", "3D 추론", "신규 각도"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-086", "aicreate-070", "aicreate-099"]
```

- **summary**: 소수의 입력 사진만으로 실제 카메라가 촬영하지 않은 새로운 각도의 3차원 시점 이미지를 생성하는 기술.
- **why**: 정면 사진 한두 장만 있는 제품이나 공간에서 측면·항공 시점의 홍보 이미지를 자연스럽게 확보한다.
- **example**: 제품 정면 사진 2장으로 Novel View Synthesis를 돌려 45도 측면과 상단 각도 컷을 생성해줘.
- **prompt**: 제품 정면 사진 2장으로 Novel View Synthesis를 돌려 45도 측면과 상단 각도 컷을 생성해줘.

### Equirectangular Panorama — 정방형 파노라마

```yaml
id: aicreate-086
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Equirectangular Panorama"
ko: "정방형 파노라마"
bespoke: false
visual_template: loop
original: false
labels: ["구면 투영", "360도 연결", "환경 맵 활용"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-099", "aicreate-085", "aicreate-100"]
```

- **summary**: 2:1 비율의 360도 구면 투영 이미지를 생성해 3D 환경 조명 맵이나 VR 배경으로 활용하는 형식.
- **why**: 프롬프트에 이 형식을 지정하면 3D 씬의 반사광과 가상 배경으로 즉시 쓸 수 있는 스카이박스를 얻는다.
- **example**: 3D 쇼룸 환경 조명용으로 사용할 서울 야경 Equirectangular Panorama 이미지를 2:1로 생성해줘.
- **prompt**: 3D 쇼룸 환경 조명용으로 사용할 서울 야경 Equirectangular Panorama 이미지를 2:1로 생성해줘.

### CLIP Skip — CLIP 스킵

```yaml
id: aicreate-087
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "CLIP Skip"
ko: "CLIP 스킵"
bespoke: false
visual_template: layers
original: false
labels: ["텍스트 입력", "중간층 추출", "최종층 생략", "화풍 반영"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-088", "aicreate-068", "aicreate-089"]
```

- **summary**: 텍스트 인코더의 마지막 신경망 계층을 건너뛰어 중간 층의 추상적 의미 표현을 생성에 활용하는 설정.
- **why**: 일러스트·애니메이션 계열 모델에서 과도한 경직을 풀고 의도한 부드러운 화풍을 정확히 끌어낸다.
- **example**: 일러스트 체크포인트의 권장 화풍이 살아나도록 CLIP Skip을 2로 설정해 시안을 뽑아줘.
- **prompt**: 일러스트 체크포인트의 권장 화풍이 살아나도록 CLIP Skip을 2로 설정해 시안을 뽑아줘.

### Ancestral Sampler — 조상 샘플러

```yaml
id: aicreate-088
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Ancestral Sampler"
ko: "조상 샘플러"
bespoke: false
visual_template: loop
original: false
labels: ["단계 정제", "노이즈 재주입", "창의적 변형"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-089", "aicreate-087", "aicreate-003"]
```

- **summary**: 디노이징 각 단계마다 새 무작위 노이즈를 소량 주입해 스텝 변화에 따라 창의적 변형을 만드는 샘플러.
- **why**: 고정 수렴 샘플러보다 풍부한 질감과 다양한 구도 아이디어를 탐색할 때 유리한 결과를 제공한다.
- **example**: 콘셉트 아트 시안의 다양성을 높이기 위해 Euler a 같은 Ancestral Sampler로 24스텝 생성해줘.
- **prompt**: 콘셉트 아트 시안의 다양성을 높이기 위해 Euler a 같은 Ancestral Sampler로 24스텝 생성해줘.

### Dynamic Thresholding — 동적 임계값 보정

```yaml
id: aicreate-089
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "샘플링·파라미터 제어"
term: "Dynamic Thresholding"
ko: "동적 임계값 보정"
bespoke: false
visual_template: compare
original: false
labels: ["고CFG 과포화", "임계값 보정", "안정 색감"]
tags: ["AI 창작물제작", "샘플링·파라미터 제어", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-003", "aicreate-088", "aicreate-005"]
```

- **summary**: 높은 CFG 적용 시 픽셀 값이 포화되어 색이 타는 현상을 단계별 임계값 클램핑으로 억제하는 기법.
- **why**: 복잡한 프롬프트를 강하게 따르게 하면서도 대비 폭발과 색 번짐 없는 깨끗한 톤을 유지한다.
- **example**: CFG 12에서도 색감이 타지 않도록 Dynamic Thresholding을 켜고 복합 프롬프트를 생성해줘.
- **prompt**: CFG 12에서도 색감이 타지 않도록 Dynamic Thresholding을 켜고 복합 프롬프트를 생성해줘.

### Reference-Only Control — 레퍼런스 전용 제어

```yaml
id: aicreate-090
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "Reference-Only Control"
ko: "레퍼런스 전용 제어"
bespoke: false
visual_template: layers
original: false
labels: ["참조 이미지", "어텐션 직결", "분위기 계승"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-092", "aicreate-080", "aicreate-001"]
```

- **summary**: 별도 제어 모델 없이 참조 이미지의 어텐션 특징을 생성 과정에 직접 연결해 분위기를 유지하는 기법.
- **why**: 추가 모델 로드 없이도 참조 컷의 색감·조명·화풍을 자연스럽게 이어받은 연관 이미지를 뽑는다.
- **example**: 확정된 메인 배너와 같은 톤의 서브 컷을 뽑게 Reference-Only Control을 연결해 생성해줘.
- **prompt**: 확정된 메인 배너와 같은 톤의 서브 컷을 뽑게 Reference-Only Control을 연결해 생성해줘.

### In-Context LoRA — 인컨텍스트 LoRA

```yaml
id: aicreate-091
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "일관성·아이덴티티"
term: "In-Context LoRA"
ko: "인컨텍스트 LoRA"
bespoke: false
visual_template: grid
original: false
labels: ["문맥 조건", "패널 1·2", "패널 3·4", "일괄 통일"]
tags: ["AI 창작물제작", "일관성·아이덴티티", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-010", "aicreate-077", "aicreate-011"]
```

- **summary**: DiT 모델의 문맥 이해력을 활용해 다중 패널·스토리보드·브랜드 키트를 한 번에 일관 생성하는 LoRA.
- **why**: 개별 컷을 따로 맞추는 번거로움 없이 한 캔버스 안에서 일관된 4컷 스토리나 브랜드 시트를 뽑는다.
- **example**: 신규 서비스 소개 4컷 만화를 동일 화풍으로 한 번에 뽑게 In-Context LoRA를 적용해줘.
- **prompt**: 신규 서비스 소개 4컷 만화를 동일 화풍으로 한 번에 뽑게 In-Context LoRA를 적용해줘.

### T2I-Adapter — T2I 어댑터

```yaml
id: aicreate-092
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "조건부 구도·구조 제어"
term: "T2I-Adapter"
ko: "T2I 어댑터"
bespoke: false
visual_template: stack
original: false
labels: ["경량 조건", "특징 주입", "고속 제어"]
tags: ["AI 창작물제작", "조건부 구도·구조 제어", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-001", "aicreate-090", "aicreate-006"]
```

- **summary**: 컨트롤넷보다 훨씬 가벼운 외부 어댑터로 색상 팔레트·스케치·깊이 조건을 빠르게 주입하는 기법.
- **why**: 연산 부담과 메모리 사용을 크게 줄이면서도 다수의 공간·색상 조건을 유연하게 조합한다.
- **example**: 브랜드 컬러 팔레트를 가볍게 반영하도록 T2I-Adapter 색상 모듈을 붙여 배너를 생성해줘.
- **prompt**: 브랜드 컬러 팔레트를 가볍게 반영하도록 T2I-Adapter 색상 모듈을 붙여 배너를 생성해줘.

### DoRA — 도라

```yaml
id: aicreate-093
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "DoRA"
ko: "도라"
bespoke: false
visual_template: stack
original: false
labels: ["가중치 분해", "크기·방향", "정밀 적응"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-094", "aicreate-078", "aicreate-095"]
```

- **summary**: 사전 학습 가중치를 크기와 방향으로 분해해 방향 성분만 저랭크 업데이트하는 고성능 적응 기법.
- **why**: 동일 파라미터 예산에서 일반 LoRA보다 섬세한 화풍과 제품 디테일을 더 높은 안정성으로 학습한다.
- **example**: 섬세한 브랜드 일러스트 선화를 정밀 학습하도록 일반 LoRA 대신 DoRA 방식으로 튜닝해줘.
- **prompt**: 섬세한 브랜드 일러스트 선화를 정밀 학습하도록 일반 LoRA 대신 DoRA 방식으로 튜닝해줘.

### LyCORIS — 라이코리스

```yaml
id: aicreate-094
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "LyCORIS"
ko: "라이코리스"
bespoke: false
visual_template: stack
original: false
labels: ["어텐션 계층", "합성곱 확장", "고표현력 모듈"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-095", "aicreate-093", "aicreate-096"]
```

- **summary**: 어텐션뿐 아니라 합성곱 계층까지 확장해 LoCon·LoHa 등으로 표현력을 높인 경량 파인튜닝 패밀리.
- **why**: 일반 LoRA로 잡히지 않는 복잡한 화풍 질감이나 미세한 그래픽 패턴을 훨씬 충실히 재현한다.
- **example**: 고유 붓터치와 종이 질감까지 살리도록 LyCORIS의 LoCon 설정으로 스타일 모듈을 학습해줘.
- **prompt**: 고유 붓터치와 종이 질감까지 살리도록 LyCORIS의 LoCon 설정으로 스타일 모듈을 학습해줘.

### Concept Erasure — 개념 소거

```yaml
id: aicreate-095
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "Concept Erasure"
ko: "개념 소거"
bespoke: false
visual_template: beforeafter
original: false
labels: ["위험 개념", "가중치 소거", "안전 모델"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-096", "aicreate-094", "aicreate-097"]
```

- **summary**: 확산 모델에서 특정 저작권 스타일·타사 로고·유해 개념의 생성 능력만 선택적으로 제거하는 기법.
- **why**: 금융권 컴플라이언스와 저작권 리스크를 준수하는 안전한 사내 전용 생성 모델을 구축한다.
- **example**: 타사 브랜드 로고나 유해 요소가 절대 나오지 않게 Concept Erasure를 거친 모델을 배포해줘.
- **prompt**: 타사 브랜드 로고나 유해 요소가 절대 나오지 않게 Concept Erasure를 거친 모델을 배포해줘.

### Negative Embedding — 네거티브 임베딩

```yaml
id: aicreate-096
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "Negative Embedding"
ko: "네거티브 임베딩"
bespoke: false
visual_template: focus
original: false
labels: ["결함 패턴", "압축 토큰", "화질 방어"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-097", "aicreate-095", "aicreate-002"]
```

- **summary**: 흔한 품질 결함과 해부학 오류를 배제하도록 사전 학습해 네거티브 프롬프트에 넣는 전용 토큰 파일.
- **why**: 긴 배제 문구를 매번 나열하지 않고 짧은 토큰 하나로 일관된 화질 방어선을 구축한다.
- **example**: 긴 배제 문구 대신 사내 검증된 Negative Embedding 토큰을 네거티브 창에 기본 적용해줘.
- **prompt**: 긴 배제 문구 대신 사내 검증된 Negative Embedding 토큰을 네거티브 창에 기본 적용해줘.

### VAE Baking — VAE 베이킹

```yaml
id: aicreate-097
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "모델 튜닝·커스터마이징"
term: "VAE Baking"
ko: "VAE 베이킹"
bespoke: false
visual_template: layers
original: false
labels: ["잠재 표현", "개선 VAE", "선명한 색감"]
tags: ["AI 창작물제작", "모델 튜닝·커스터마이징", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-002", "aicreate-096", "aicreate-029"]
```

- **summary**: 잠재 표현을 최종 픽셀로 복원하는 개선된 VAE 디코더를 체크포인트 파일에 영구 통합하는 작업.
- **why**: 물 빠진 색감이나 미세 텍스트 깨짐을 막고 팀원 모두가 같은 색감 기준으로 이미지를 출력한다.
- **example**: 색감이 탁해지지 않도록 최신 VAE를 모델에 통합하는 VAE Baking을 거쳐 배포본을 만들어줘.
- **prompt**: 색감이 탁해지지 않도록 최신 VAE를 모델에 통합하는 VAE Baking을 거쳐 배포본을 만들어줘.

### SDEdit — SDEdit

```yaml
id: aicreate-098
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "편집·업스케일·후처리"
term: "SDEdit"
ko: "SDEdit"
bespoke: false
visual_template: flow
original: false
labels: ["색상 초안", "노이즈 주입", "역확산 정제", "사실적 완성"]
tags: ["AI 창작물제작", "편집·업스케일·후처리", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-004", "aicreate-075", "aicreate-012"]
```

- **summary**: 단순한 색칠 스케치나 합성 초안에 적절한 노이즈를 입힌 뒤 역확산해 사실적 이미지로 변환하는 기법.
- **why**: 색상 블록과 거친 합성만으로도 조명과 그림자가 자연스럽게 어우러진 고품질 시안을 뽑는다.
- **example**: 단순 색상 블록으로 배치한 화면 초안을 SDEdit으로 노이즈 0.65 수준에서 사실화해줘.
- **prompt**: 단순 색상 블록으로 배치한 화면 초안을 SDEdit으로 노이즈 0.65 수준에서 사실화해줘.

### Score Distillation Sampling — 스코어 증류 샘플링

```yaml
id: aicreate-099
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Score Distillation Sampling"
ko: "스코어 증류 샘플링"
bespoke: false
visual_template: loop
original: false
labels: ["3D 렌더링", "2D 확산 평가", "기울기 역전파", "형상 최적화"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-100", "aicreate-086", "aicreate-034"]
```

- **summary**: 사전 학습된 2D 확산 모델의 확률 기울기를 역전파해 3D 표현을 반복 최적화하는 핵심 생성 기법.
- **why**: 대규모 3D 학습 데이터가 없는 독창적 콘셉트도 2D 확산 모델의 지식을 빌려 3D로 구현한다.
- **example**: 독창적인 추상 조형물 에셋을 만들도록 Score Distillation Sampling 기반 3D 파이프라인을 써줘.
- **prompt**: 독창적인 추상 조형물 에셋을 만들도록 Score Distillation Sampling 기반 3D 파이프라인을 써줘.

### Signed Distance Field — 부호 거리 장

```yaml
id: aicreate-100
collection: bootstrap
domain: aicreate
domain_ko: "AI 창작물제작"
subdomain: "AI 3D·재질·조명"
term: "Signed Distance Field"
ko: "부호 거리 장"
bespoke: false
visual_template: layers
original: false
labels: ["내부 음수", "표면 0경계", "외부 양수", "매끄러운 메쉬"]
tags: ["AI 창작물제작", "AI 3D·재질·조명", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aicreate-034", "aicreate-099", "aicreate-036"]
```

- **summary**: 3D 공간의 임의 점에서 표면까지의 최단 거리와 내외부 부호로 형상을 연속 표현하는 기하 기법.
- **why**: 구멍이나 끊김 없는 매끄러운 방수 메쉬를 추출해 3D 프린팅과 실시간 렌더링 품질을 보장한다.
- **example**: 매끄러운 곡면과 닫힌 메쉬가 나오도록 Signed Distance Field 기반 복원 모듈로 3D 변환해줘.
- **prompt**: 매끄러운 곡면과 닫힌 메쉬가 나오도록 Signed Distance Field 기반 복원 모듈로 3D 변환해줘.

## 05. AI 생산성 (aiprod) — 100개

> 컨텍스트 엔지니어링, 프롬프트 패턴, RAG, 평가, MCP, 에이전트 아키텍처, 가드레일

### Context engineering — 컨텍스트 엔지니어링

```yaml
id: aiprod-001
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Context engineering"
ko: "컨텍스트 엔지니어링"
bespoke: true
visual_template: layers
original: false
labels: ["시스템지시", "도구정의", "검색근거", "대화상태"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "층 쌓기", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-017", "aiprod-093", "aiprod-021"]
```

- **summary**: 모델 입력에 담을 지시·문서·도구·기억을 체계적으로 설계하는 기법.
- **why**: 문구 다듬기를 넘어 입력 정보의 선별·배치·압축 설계를 이끌어낸다.
- **example**: 여신 심사 에이전트를 Context engineering 관점에서 입력 구조를 설계해줘.
- **prompt**: 여신 심사 에이전트를 Context engineering 관점에서 입력 구조를 설계해줘.

### Structured outputs — 구조화 출력

```yaml
id: aiprod-002
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Structured outputs"
ko: "구조화 출력"
bespoke: true
visual_template: beforeafter
original: false
labels: ["자유텍스트", "스키마검증", "정형JSON"]
tags: ["AI 생산성", "프롬프트 패턴", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-011", "aiprod-095", "aiprod-036"]
```

- **summary**: LLM 응답을 지정된 JSON 스키마 형식에 100% 맞춰 생성하게 하는 기능.
- **why**: 파싱 오류와 불필요한 사족을 없애 다운스트림 API와 안전하게 연동한다.
- **example**: 약관 분석 결과를 Structured outputs로 정의할 Pydantic 스키마를 짜줘.
- **prompt**: 약관 분석 결과를 Structured outputs로 정의할 Pydantic 스키마를 짜줘.

### Prompt caching — 프롬프트 캐싱

```yaml
id: aiprod-003
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Prompt caching"
ko: "프롬프트 캐싱"
bespoke: true
visual_template: beforeafter
original: false
labels: ["고정접두사", "캐시적중", "비용절감"]
tags: ["AI 생산성", "비용·지연 최적화", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-024", "aiprod-081", "aiprod-032"]
```

- **summary**: 반복되는 정적 프롬프트 앞부분의 연산 결과를 캐시해 재사용하는 기법.
- **why**: 정적 지시와 동적 입력을 분리 설계하게 해 비용과 첫 응답 지연을 줄인다.
- **example**: 사내 규정집 챗봇의 Prompt caching 적중률을 높이도록 프롬프트를 재배치해줘.
- **prompt**: 사내 규정집 챗봇의 Prompt caching 적중률을 높이도록 프롬프트를 재배치해줘.

### Hybrid search — 하이브리드 검색

```yaml
id: aiprod-004
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Hybrid search"
ko: "하이브리드 검색"
bespoke: true
visual_template: compare
original: false
labels: ["벡터검색", "키워드검색", "점수통합"]
tags: ["AI 생산성", "RAG·검색", "나란히 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-015", "aiprod-082", "aiprod-025"]
```

- **summary**: 의미 기반 벡터 검색과 키워드 기반 BM25 검색을 결합하는 검색 방식.
- **why**: 약관 번호·상품 코드 같은 정확한 용어 누락을 막고 검색 재현율을 높인다.
- **example**: 금융 상품 설명서 RAG에 BM25와 벡터를 합친 Hybrid search 파이프라인을 짜줘.
- **prompt**: 금융 상품 설명서 RAG에 BM25와 벡터를 합친 Hybrid search 파이프라인을 짜줘.

### LLM-as-a-Judge — LLM 심판 평가

```yaml
id: aiprod-005
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "LLM-as-a-Judge"
ko: "LLM 심판 평가"
bespoke: true
visual_template: flow
original: false
labels: ["생성응답", "채점기준표", "심판LLM", "점수·근거"]
tags: ["AI 생산성", "평가·관측", "흐름", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-013", "aiprod-083", "aiprod-018"]
```

- **summary**: 고성능 LLM에 채점 기준표를 주어 다른 모델의 응답 품질을 자동 평가하는 기법.
- **why**: 사람 검토를 보조하는 정량 채점 프롬프트와 루브릭을 일관되게 생성한다.
- **example**: 고객 상담 답변의 규정 준수 여부를 채점하는 LLM-as-a-Judge 프롬프트를 써줘.
- **prompt**: 고객 상담 답변의 규정 준수 여부를 채점하는 LLM-as-a-Judge 프롬프트를 써줘.

### Model Context Protocol — 모델 컨텍스트 프로토콜(MCP)

```yaml
id: aiprod-006
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Model Context Protocol"
ko: "모델 컨텍스트 프로토콜(MCP)"
bespoke: false
visual_template: layers
original: false
labels: ["호스트앱", "MCP클라이언트", "표준프로토콜", "MCP서버"]
tags: ["AI 생산성", "도구·MCP", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-012", "aiprod-097", "aiprod-028"]
```

- **summary**: LLM 앱과 외부 도구·데이터 소스를 표준 인터페이스로 연결하는 개방 규격.
- **why**: 도구별 맞춤 접착 코드를 피하고 표준 서버·클라이언트 구조로 설계하게 한다.
- **example**: 사내 계좌 조회 API를 안전하게 노출하는 Model Context Protocol 서버를 설계해줘.
- **prompt**: 사내 계좌 조회 API를 안전하게 노출하는 Model Context Protocol 서버를 설계해줘.

### Human-in-the-loop — 휴먼 인 더 루프(HITL)

```yaml
id: aiprod-007
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Human-in-the-loop"
ko: "휴먼 인 더 루프(HITL)"
bespoke: true
visual_template: timeline
original: false
labels: ["AI초안", "중단점", "사람승인", "최종실행"]
tags: ["AI 생산성", "인간-AI 협업", "시간선", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-023", "aiprod-099", "aiprod-030"]
```

- **summary**: 에이전트 실행 중 중요 분기점에서 사람의 검토와 승인을 거치게 하는 구조.
- **why**: 고위험 작업에 중단점과 승인 인터페이스를 넣은 안전한 워크플로를 유도한다.
- **example**: 계좌 이체 전 담당자 승인을 받는 Human-in-the-loop 워크플로를 설계해줘.
- **prompt**: 계좌 이체 전 담당자 승인을 받는 Human-in-the-loop 워크플로를 설계해줘.

### Prompt injection — 프롬프트 인젝션

```yaml
id: aiprod-008
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Prompt injection"
ko: "프롬프트 인젝션"
bespoke: true
visual_template: beforeafter
original: false
labels: ["악성입력", "경계분리", "지시보호"]
tags: ["AI 생산성", "안전·가드레일", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-016", "aiprod-085", "aiprod-019"]
```

- **summary**: 악의적 입력으로 시스템 지시를 덮어써 모델이 의도치 않은 동작을 하게 하는 공격.
- **why**: 지시와 사용자 입력의 경계를 분리하고 방어 로직을 우선 설계하게 한다.
- **example**: 고객 챗봇에서 Prompt injection을 탐지·차단하는 입력 방어 계층을 설계해줘.
- **prompt**: 고객 챗봇에서 Prompt injection을 탐지·차단하는 입력 방어 계층을 설계해줘.

### ReAct — 추론-행동 루프

```yaml
id: aiprod-009
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "ReAct"
ko: "추론-행동 루프"
bespoke: true
visual_template: loop
original: false
labels: ["추론", "도구호출", "결과관찰", "답변확정"]
tags: ["AI 생산성", "에이전트 아키텍처", "순환", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-020", "aiprod-100", "aiprod-026"]
```

- **summary**: 생각(Reason)과 도구 호출(Act), 관찰(Observe)을 교차 반복하는 에이전트 패턴.
- **why**: 추측으로 답하지 않고 외부 조회 결과를 확인하며 단계적으로 문제를 풀게 한다.
- **example**: 이상 거래 원인을 로그 조회로 추적하는 ReAct 에이전트 루프를 구현해줘.
- **prompt**: 이상 거래 원인을 로그 조회로 추적하는 ReAct 에이전트 루프를 구현해줘.

### Prompt chaining — 프롬프트 체이닝

```yaml
id: aiprod-010
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Prompt chaining"
ko: "프롬프트 체이닝"
bespoke: false
visual_template: flow
original: false
labels: ["1단계분류", "검증게이트", "2단계작성", "최종검수"]
tags: ["AI 생산성", "워크플로 설계", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-014", "aiprod-098", "aiprod-027"]
```

- **summary**: 복잡한 과업을 순차적 LLM 호출로 쪼개고 단계마다 검증 게이트를 두는 패턴.
- **why**: 단일 프롬프트 과부하를 막아 단계별 정확도와 디버깅 용이성을 크게 높인다.
- **example**: 민원 분류·조항 검색·회신 작성으로 나눈 Prompt chaining 파이프라인을 짜줘.
- **prompt**: 민원 분류·조항 검색·회신 작성으로 나눈 Prompt chaining 파이프라인을 짜줘.

### Chain-of-Thought — 사고의 연쇄(CoT)

```yaml
id: aiprod-011
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Chain-of-Thought"
ko: "사고의 연쇄(CoT)"
bespoke: false
visual_template: flow
original: false
labels: ["문제입력", "단계추론", "중간검산", "최종결론"]
tags: ["AI 생산성", "프롬프트 패턴", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-036", "aiprod-002", "aiprod-042"]
```

- **summary**: 최종 답을 내기 전 중간 추론 과정을 단계별로 명시하게 해 정확도를 높이는 기법.
- **why**: 복잡한 계산·규정 판단에서 성급한 오답을 줄이고 근거 추적을 가능하게 한다.
- **example**: 대출 한도 산정 로직을 검증할 때 Chain-of-Thought 형식으로 근거를 출력해줘.
- **prompt**: 대출 한도 산정 로직을 검증할 때 Chain-of-Thought 형식으로 근거를 출력해줘.

### Function calling — 함수 호출

```yaml
id: aiprod-012
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Function calling"
ko: "함수 호출"
bespoke: false
visual_template: flow
original: false
labels: ["질의분석", "인자생성", "함수실행", "결과응답"]
tags: ["AI 생산성", "도구·MCP", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-028", "aiprod-006", "aiprod-037"]
```

- **summary**: LLM이 자연어 대신 정의된 함수명과 타입 인자를 JSON으로 반환해 실행하는 기법.
- **why**: 모델이 직접 계산·조회하지 않고 정확한 백엔드 API를 호출하도록 분리한다.
- **example**: 환율과 수수료 계산을 백엔드에 위임하는 Function calling 스키마를 작성해줘.
- **prompt**: 환율과 수수료 계산을 백엔드에 위임하는 Function calling 스키마를 작성해줘.

### Eval-driven development — 평가 주도 개발

```yaml
id: aiprod-013
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Eval-driven development"
ko: "평가 주도 개발"
bespoke: false
visual_template: loop
original: false
labels: ["평가셋정의", "기준측정", "프롬프트개선", "회귀검증"]
tags: ["AI 생산성", "평가·관측", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-018", "aiprod-005", "aiprod-022"]
```

- **summary**: 프롬프트나 에이전트를 고치기 전에 평가 데이터셋과 합격 기준을 먼저 세우는 방식.
- **why**: 감에 의존한 프롬프트 수정을 막고 수치 기반으로 품질을 체계적으로 개선한다.
- **example**: 사내 규정 챗봇 고도화에 Eval-driven development 도입 절차와 지표 체계를 짜줘.
- **prompt**: 사내 규정 챗봇 고도화에 Eval-driven development 도입 절차와 지표 체계를 짜줘.

### Compound AI system — 복합 AI 시스템

```yaml
id: aiprod-014
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Compound AI system"
ko: "복합 AI 시스템"
bespoke: false
visual_template: layers
original: false
labels: ["라우터", "검색·도구", "전문화모델", "출력검증기"]
tags: ["AI 생산성", "워크플로 설계", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-027", "aiprod-010", "aiprod-038"]
```

- **summary**: 단일 모델 대신 검색기·다중 모델·도구·검증기를 조합해 문제를 푸는 아키텍처.
- **why**: 모델 크기 키우기에 의존하지 않고 시스템 설계로 신뢰성과 비용을 최적화한다.
- **example**: 단일 LLM 대신 검색·분류·생성기를 조합한 Compound AI system으로 재설계해줘.
- **prompt**: 단일 LLM 대신 검색·분류·생성기를 조합한 Compound AI system으로 재설계해줘.

### Cross-encoder reranking — 크로스인코더 리랭킹

```yaml
id: aiprod-015
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Cross-encoder reranking"
ko: "크로스인코더 리랭킹"
bespoke: false
visual_template: focus
original: false
labels: ["후보30건", "교차점수화", "상위5건선별"]
tags: ["AI 생산성", "RAG·검색", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-025", "aiprod-004", "aiprod-031"]
```

- **summary**: 1차 검색 후보와 질의를 함께 인코딩해 관련도 순위를 정밀 재정렬하는 단계.
- **why**: 초기 검색의 잡음을 걸러내 LLM에 넘기는 상위 컨텍스트의 정밀도를 극대화한다.
- **example**: 상위 30개 약관 청크를 5개로 추리는 Cross-encoder reranking 단계를 추가해줘.
- **prompt**: 상위 30개 약관 청크를 5개로 추리는 Cross-encoder reranking 단계를 추가해줘.

### Indirect prompt injection — 간접 프롬프트 인젝션

```yaml
id: aiprod-016
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Indirect prompt injection"
ko: "간접 프롬프트 인젝션"
bespoke: false
visual_template: flow
original: false
labels: ["외부문서", "숨겨진명령", "격리파서", "안전요약"]
tags: ["AI 생산성", "안전·가드레일", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-019", "aiprod-008", "aiprod-033"]
```

- **summary**: 검색된 웹·이메일·PDF 등 외부 데이터에 숨겨진 악성 명령이 에이전트를 탈취하는 공격.
- **why**: 외부 문서도 신뢰 불가 입력으로 취급하는 격리·권한 최소화 설계를 유도한다.
- **example**: 외부 공시 PDF 요약 시 Indirect prompt injection을 막는 방어 아키텍처를 짜줘.
- **prompt**: 외부 공시 PDF 요약 시 Indirect prompt injection을 막는 방어 아키텍처를 짜줘.

### Lost in the middle — 중간 유실 현상

```yaml
id: aiprod-017
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Lost in the middle"
ko: "중간 유실 현상"
bespoke: true
visual_template: focus
original: false
labels: ["앞부분강조", "중간약화", "끝부분강조"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "초점", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-021", "aiprod-001", "aiprod-029"]
```

- **summary**: 긴 컨텍스트에서 모델이 앞과 끝은 잘 보지만 중간에 배치된 정보를 놓치는 현상.
- **why**: 핵심 지시와 최상위 검색 근거를 입력의 처음과 끝에 배치하도록 구조를 개선한다.
- **example**: Lost in the middle을 피하도록 리랭킹 상위 문서를 앞뒤로 배치하는 로직을 짜줘.
- **prompt**: Lost in the middle을 피하도록 리랭킹 상위 문서를 앞뒤로 배치하는 로직을 짜줘.

### Golden dataset — 골든 데이터셋

```yaml
id: aiprod-018
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Golden dataset"
ko: "골든 데이터셋"
bespoke: false
visual_template: grid
original: false
labels: ["정상질의", "예외경계", "전문가정답", "근거문서"]
tags: ["AI 생산성", "평가·관측", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-022", "aiprod-013", "aiprod-034"]
```

- **summary**: 도메인 전문가가 검증한 대표 질의와 모범 정답·근거로 구성된 기준 평가셋.
- **why**: 모델 교체나 프롬프트 변경 시 품질 저하를 객관적으로 검증할 기준선을 만든다.
- **example**: 금융 상품 Q&A 챗봇용 Golden dataset 스키마와 엣지케이스 분류 기준을 설계해줘.
- **prompt**: 금융 상품 Q&A 챗봇용 Golden dataset 스키마와 엣지케이스 분류 기준을 설계해줘.

### PII redaction — 개인정보 마스킹

```yaml
id: aiprod-019
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "PII redaction"
ko: "개인정보 마스킹"
bespoke: false
visual_template: beforeafter
original: false
labels: ["원본텍스트", "민감정보탐지", "토큰치환"]
tags: ["AI 생산성", "안전·가드레일", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-033", "aiprod-016", "aiprod-039"]
```

- **summary**: LLM 호출 전 주민번호·계좌번호·성명 등 민감정보를 탐지해 가명·치환하는 처리.
- **why**: 외부 모델 전송 시 개인정보 유출을 원천 차단하고 응답 시 복원 구조를 잡는다.
- **example**: 상담 녹취를 LLM에 보내기 전 계좌·전화번호를 가리는 PII redaction 모듈을 짜줘.
- **prompt**: 상담 녹취를 LLM에 보내기 전 계좌·전화번호를 가리는 PII redaction 모듈을 짜줘.

### Orchestrator-Workers — 오케스트레이터-워커

```yaml
id: aiprod-020
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Orchestrator-Workers"
ko: "오케스트레이터-워커"
bespoke: true
visual_template: branch
original: false
labels: ["중앙조율자", "전문워커들", "결과통합"]
tags: ["AI 생산성", "에이전트 아키텍처", "갈래", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-026", "aiprod-009", "aiprod-035"]
```

- **summary**: 중앙 LLM이 과업을 동적으로 분해해 전문 워커 LLM들에 위임하고 결과를 통합하는 패턴.
- **why**: 예측하기 어려운 복합 과업을 역할별 병렬 에이전트로 깔끔하게 구조화한다.
- **example**: 기업 리서치 보고서를 재무·뉴스·리스크로 나누는 Orchestrator-Workers를 설계해줘.
- **prompt**: 기업 리서치 보고서를 재무·뉴스·리스크로 나누는 Orchestrator-Workers를 설계해줘.

### Context compaction — 컨텍스트 압축

```yaml
id: aiprod-021
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Context compaction"
ko: "컨텍스트 압축"
bespoke: true
visual_template: beforeafter
original: false
labels: ["장기이력", "핵심요약", "압축상태"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "전후 비교", "전용 애니메이션"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-029", "aiprod-017", "aiprod-048"]
```

- **summary**: 길어진 대화와 도구 출력에서 핵심 결정과 상태만 요약해 토큰 예산을 회복하는 기법.
- **why**: 장기 세션에서도 핵심 요구사항과 제약 조건을 잃지 않는 요약 정책을 설계한다.
- **example**: 토큰 70% 도달 시 결정사항만 남기는 Context compaction 트리거와 요약 프롬프트를 짜줘.
- **prompt**: 토큰 70% 도달 시 결정사항만 남기는 Context compaction 트리거와 요약 프롬프트를 짜줘.

### Groundedness — 근거 충실성

```yaml
id: aiprod-022
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Groundedness"
ko: "근거 충실성"
bespoke: false
visual_template: focus
original: false
labels: ["답변주장", "문서대조", "근거일치율"]
tags: ["AI 생산성", "평가·관측", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-034", "aiprod-018", "aiprod-045"]
```

- **summary**: 생성된 답변의 모든 주장이 실제 제공된 검색 문서에 의해 뒷받침되는지 평가하는 지표.
- **why**: 그럴듯하지만 근거 없는 환각을 수치로 잡아내 금융 답변의 신뢰도를 높인다.
- **example**: 검색된 약관 외 추측 문장을 감점하는 Groundedness 자동 채점기를 구현해줘.
- **prompt**: 검색된 약관 외 추측 문장을 감점하는 Groundedness 자동 채점기를 구현해줘.

### Spec-driven development — 명세 주도 개발

```yaml
id: aiprod-023
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Spec-driven development"
ko: "명세 주도 개발"
bespoke: false
visual_template: timeline
original: false
labels: ["명세작성", "설계합의", "코드생성", "명세검증"]
tags: ["AI 생산성", "인간-AI 협업", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-030", "aiprod-007", "aiprod-040"]
```

- **summary**: AI로 코드를 생성하기 전 요구사항·제약·인수조건 명세서를 먼저 합의해 작성하는 방식.
- **why**: 모호한 지시로 인한 재작업을 줄이고 첫 구현부터 아키텍처 의도에 맞게 만든다.
- **example**: 정산 배치 API를 Spec-driven development 방식으로 구현할 명세 템플릿을 써줘.
- **prompt**: 정산 배치 API를 Spec-driven development 방식으로 구현할 명세 템플릿을 써줘.

### Model cascading — 모델 캐스케이딩

```yaml
id: aiprod-024
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Model cascading"
ko: "모델 캐스케이딩"
bespoke: false
visual_template: branch
original: false
labels: ["소형모델", "확신도판정", "대형에스컬"]
tags: ["AI 생산성", "비용·지연 최적화", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-032", "aiprod-003", "aiprod-043"]
```

- **summary**: 먼저 저렴하고 빠른 소형 모델로 처리하고 확신이 낮을 때만 대형 모델로 넘기는 전략.
- **why**: 단순 질의 비용을 대폭 절감하면서도 난이도 높은 질의의 품질을 유지하게 한다.
- **example**: 신뢰도 0.8 미만이면 상위 모델로 올리는 Model cascading 라우팅 로직을 짜줘.
- **prompt**: 신뢰도 0.8 미만이면 상위 모델로 올리는 Model cascading 라우팅 로직을 짜줘.

### Contextual retrieval — 문맥 보강 검색

```yaml
id: aiprod-025
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Contextual retrieval"
ko: "문맥 보강 검색"
bespoke: false
visual_template: beforeafter
original: false
labels: ["고립청크", "맥락주입", "정밀색인"]
tags: ["AI 생산성", "RAG·검색", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-031", "aiprod-015", "aiprod-041"]
```

- **summary**: 문서 청크를 색인하기 전 각 청크에 전체 문서의 출처·맥락 요약을 덧붙이는 기법.
- **why**: 잘린 청크만 봐도 어떤 상품·조항인지 파악되게 해 검색 실패율을 크게 낮춘다.
- **example**: 약관 청크마다 상품명과 장 제목을 붙이는 Contextual retrieval 전처리 파이프라인을 짜줘.
- **prompt**: 약관 청크마다 상품명과 장 제목을 붙이는 Contextual retrieval 전처리 파이프라인을 짜줘.

### Evaluator-Optimizer — 평가자-최적화 루프

```yaml
id: aiprod-026
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Evaluator-Optimizer"
ko: "평가자-최적화 루프"
bespoke: false
visual_template: loop
original: false
labels: ["생성기", "평가기검수", "피드백수정", "통과완료"]
tags: ["AI 생산성", "에이전트 아키텍처", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-035", "aiprod-020", "aiprod-044"]
```

- **summary**: 생성 LLM과 별도의 평가 LLM이 피드백을 주고받으며 기준 통과까지 출력을 다듬는 구조.
- **why**: 생성기와 비평가를 분리해 컴플라이언스 기준을 충족하는 고품질 결과물을 만든다.
- **example**: 마케팅 문구의 금소법 위반을 반복 검수하는 Evaluator-Optimizer 루프를 설계해줘.
- **prompt**: 마케팅 문구의 금소법 위반을 반복 검수하는 Evaluator-Optimizer 루프를 설계해줘.

### Semantic routing — 시맨틱 라우팅

```yaml
id: aiprod-027
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Semantic routing"
ko: "시맨틱 라우팅"
bespoke: false
visual_template: branch
original: false
labels: ["질의임베딩", "유사도매칭", "전용경로"]
tags: ["AI 생산성", "워크플로 설계", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-038", "aiprod-014", "aiprod-054"]
```

- **summary**: LLM 호출 없이 임베딩 유사도만으로 사용자 질의를 알맞은 경로로 즉시 분기하는 기법.
- **why**: 수십 밀리초 안에 의도를 분류해 지연 시간과 분류 토큰 비용을 획기적으로 줄인다.
- **example**: 카드 분실·한도·금리 문의를 임베딩으로 나누는 Semantic routing 모듈을 구현해줘.
- **prompt**: 카드 분실·한도·금리 문의를 임베딩으로 나누는 Semantic routing 모듈을 구현해줘.

### Parallel tool calling — 병렬 도구 호출

```yaml
id: aiprod-028
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Parallel tool calling"
ko: "병렬 도구 호출"
bespoke: false
visual_template: grid
original: false
labels: ["단일추론", "도구A·B·C", "동시실행", "결과병합"]
tags: ["AI 생산성", "도구·MCP", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-037", "aiprod-012", "aiprod-059"]
```

- **summary**: 모델이 한 턴에 서로 독립적인 여러 도구 호출을 동시에 요청해 왕복을 줄이는 기능.
- **why**: 순차 호출 병목을 제거해 다중 계좌·시세 조회 에이전트의 응답 속도를 높인다.
- **example**: 잔액·최근거래·한도를 한 번에 조회하는 Parallel tool calling 핸들러를 짜줘.
- **prompt**: 잔액·최근거래·한도를 한 번에 조회하는 Parallel tool calling 핸들러를 짜줘.

### Context rot — 컨텍스트 부패

```yaml
id: aiprod-029
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Context rot"
ko: "컨텍스트 부패"
bespoke: false
visual_template: focus
original: false
labels: ["짧은입력", "잡음누적", "정확도저하"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-048", "aiprod-021", "aiprod-060"]
```

- **summary**: 입력 길이가 창 한도 이내여도 토큰이 쌓일수록 모델의 추론·검색 정확도가 떨어지는 현상.
- **why**: 무조건 다 넣기 대신 불필요한 이력을 주기적으로 가지치기하는 설계를 유도한다.
- **example**: 장시간 코딩 세션에서 Context rot을 막기 위한 컨텍스트 정리 전략을 세워줘.
- **prompt**: 장시간 코딩 세션에서 Context rot을 막기 위한 컨텍스트 정리 전략을 세워줘.

### Sycophancy — 아첨 편향

```yaml
id: aiprod-030
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Sycophancy"
ko: "아첨 편향"
bespoke: false
visual_template: wave
original: false
labels: ["사용자전제", "동조억제", "반론제시"]
tags: ["AI 생산성", "인간-AI 협업", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-040", "aiprod-023", "aiprod-057"]
```

- **summary**: LLM이 객관적 사실보다 사용자의 잘못된 전제나 의견에 동조하려는 경향.
- **why**: 무조건적 칭찬을 억제하고 반론·리스크 중심의 정직한 리뷰를 끌어낼 수 있다.
- **example**: 내 아키텍처 초안을 Sycophancy 없이 반례와 장애 시나리오 위주로 비판해줘.
- **prompt**: 내 아키텍처 초안을 Sycophancy 없이 반례와 장애 시나리오 위주로 비판해줘.

### Reciprocal Rank Fusion — 상호 순위 융합(RRF)

```yaml
id: aiprod-031
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Reciprocal Rank Fusion"
ko: "상호 순위 융합(RRF)"
bespoke: false
visual_template: compare
original: false
labels: ["순위목록A", "순위목록B", "역수합산", "통합순위"]
tags: ["AI 생산성", "RAG·검색", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-041", "aiprod-025", "aiprod-046"]
```

- **summary**: 여러 검색기의 결과 순위 역수를 합산해 점수 척도가 달라도 안정적으로 병합하는 공식.
- **why**: 벡터 점수와 BM25 점수 간 복잡한 정규화 튜닝 없이 하이브리드 순위를 통합한다.
- **example**: BM25와 밀집 벡터 결과를 Reciprocal Rank Fusion으로 병합하는 파이썬 함수를 짜줘.
- **prompt**: BM25와 밀집 벡터 결과를 Reciprocal Rank Fusion으로 병합하는 파이썬 함수를 짜줘.

### Time to First Token — 첫 토큰 지연(TTFT)

```yaml
id: aiprod-032
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Time to First Token"
ko: "첫 토큰 지연(TTFT)"
bespoke: false
visual_template: timeline
original: false
labels: ["요청전송", "프리필연산", "첫토큰도착", "스트리밍"]
tags: ["AI 생산성", "비용·지연 최적화", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-043", "aiprod-024", "aiprod-047"]
```

- **summary**: 요청 전송 후 첫 번째 스트리밍 토큰이 사용자 화면에 도착할 때까지 걸리는 시간.
- **why**: 총 생성 시간과 체감 반응 속도를 구분해 프리필 최적화와 캐싱에 집중하게 한다.
- **example**: 상담 어시스턴트의 Time to First Token을 1초 이하로 줄일 최적화 체크리스트를 짜줘.
- **prompt**: 상담 어시스턴트의 Time to First Token을 1초 이하로 줄일 최적화 체크리스트를 짜줘.

### Instruction hierarchy — 지시 계층 구조

```yaml
id: aiprod-033
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Instruction hierarchy"
ko: "지시 계층 구조"
bespoke: false
visual_template: layers
original: false
labels: ["시스템정책", "개발자규칙", "사용자입력", "외부도구"]
tags: ["AI 생산성", "안전·가드레일", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-039", "aiprod-019", "aiprod-049"]
```

- **summary**: 시스템·개발자·사용자·도구 출력 순으로 지시 우선순위를 강제해 권한 탈취를 막는 원칙.
- **why**: 하위 신뢰 계층의 입력이 상위 보안 정책을 덮어쓰지 못하게 역할을 엄격히 나눈다.
- **example**: 시스템 정책이 도구 출력보다 우선하도록 Instruction hierarchy 프롬프트 구조를 짜줘.
- **prompt**: 시스템 정책이 도구 출력보다 우선하도록 Instruction hierarchy 프롬프트 구조를 짜줘.

### LLM trace — LLM 트레이스

```yaml
id: aiprod-034
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "LLM trace"
ko: "LLM 트레이스"
bespoke: false
visual_template: zoom
original: false
labels: ["요청루트", "검색스팬", "도구스팬", "토큰·지연"]
tags: ["AI 생산성", "평가·관측", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-045", "aiprod-022", "aiprod-055"]
```

- **summary**: 단일 요청 안에서 발생한 프롬프트·검색·도구 호출·토큰·지연을 트리 형태로 기록한 로그.
- **why**: 다단계 에이전트 장애나 비용 급증의 정확한 원인 스팬을 즉시 진단할 수 있게 한다.
- **example**: 검색·리랭킹·생성 단계를 스팬으로 남기는 OpenTelemetry LLM trace 구조를 짜줘.
- **prompt**: 검색·리랭킹·생성 단계를 스팬으로 남기는 OpenTelemetry LLM trace 구조를 짜줘.

### Plan-and-Execute — 계획-실행 분리

```yaml
id: aiprod-035
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Plan-and-Execute"
ko: "계획-실행 분리"
bespoke: false
visual_template: flow
original: false
labels: ["전체계획", "단계실행", "진행점검", "재계획"]
tags: ["AI 생산성", "에이전트 아키텍처", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-044", "aiprod-026", "aiprod-062"]
```

- **summary**: 고성능 모델이 전체 작업 계획을 먼저 세우고 실행기가 각 단계를 수행·재계획하는 패턴.
- **why**: 매 스텝마다 거대 모델을 부르는 비용을 줄이고 장기 과업의 방향 이탈을 막는다.
- **example**: 레거시 스프링 마이그레이션을 Plan-and-Execute 에이전트 아키텍처로 설계해줘.
- **prompt**: 레거시 스프링 마이그레이션을 Plan-and-Execute 에이전트 아키텍처로 설계해줘.

### Dynamic few-shot — 동적 퓨샷 선택

```yaml
id: aiprod-036
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Dynamic few-shot"
ko: "동적 퓨샷 선택"
bespoke: false
visual_template: flow
original: false
labels: ["질의입력", "유사예시검색", "동적삽입", "정밀생성"]
tags: ["AI 생산성", "프롬프트 패턴", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-042", "aiprod-011", "aiprod-051"]
```

- **summary**: 입력 질의와 가장 유사한 모범 예시 몇 개를 실행 시점에 검색해 프롬프트에 넣는 기법.
- **why**: 고정 예시보다 토큰을 아끼면서도 다양한 도메인 예외 케이스의 출력 일관성을 높인다.
- **example**: VOC 유형에 맞는 예시 3건을 자동 주입하는 Dynamic few-shot 선택기를 구현해줘.
- **prompt**: VOC 유형에 맞는 예시 3건을 자동 주입하는 Dynamic few-shot 선택기를 구현해줘.

### Sandboxed code execution — 샌드박스 코드 실행

```yaml
id: aiprod-037
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Sandboxed code execution"
ko: "샌드박스 코드 실행"
bespoke: false
visual_template: layers
original: false
labels: ["생성코드", "격리컨테이너", "권한제한", "안전결과"]
tags: ["AI 생산성", "도구·MCP", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-059", "aiprod-028", "aiprod-068"]
```

- **summary**: LLM이 생성한 코드를 네트워크·파일이 격리된 컨테이너나 마이크로VM에서 실행하는 방식.
- **why**: 보안 사고 없이 AI에 파이썬 계산·데이터 검증 능력을 안전하게 부여할 수 있다.
- **example**: 금융 수익률 계산 코드를 안전하게 돌릴 Sandboxed code execution 실행 환경을 설계해줘.
- **prompt**: 금융 수익률 계산 코드를 안전하게 돌릴 Sandboxed code execution 실행 환경을 설계해줘.

### Flow engineering — 플로우 엔지니어링

```yaml
id: aiprod-038
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Flow engineering"
ko: "플로우 엔지니어링"
bespoke: false
visual_template: loop
original: false
labels: ["요구분석", "코드생성", "자동테스트", "반복수정"]
tags: ["AI 생산성", "워크플로 설계", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-054", "aiprod-027", "aiprod-067"]
```

- **summary**: 한 번의 완벽한 프롬프트 대신 탐색·생성·테스트·수정의 다단계 흐름을 설계하는 접근.
- **why**: 프롬프트 미세 조정의 한계를 넘어 반복 검증 기반의 높은 성공률을 달성한다.
- **example**: 단위 테스트 통과까지 자동 수정하는 Flow engineering 코드 생성 파이프라인을 짜줘.
- **prompt**: 단위 테스트 통과까지 자동 수정하는 Flow engineering 코드 생성 파이프라인을 짜줘.

### Selective abstention — 선택적 응답 기권

```yaml
id: aiprod-039
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Selective abstention"
ko: "선택적 응답 기권"
bespoke: false
visual_template: focus
original: false
labels: ["근거충분", "임계값판단", "응답기권"]
tags: ["AI 생산성", "안전·가드레일", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-049", "aiprod-033", "aiprod-052"]
```

- **summary**: 근거가 부족하거나 확신이 낮을 때 추측 대신 답변을 보류하고 안내·이관하게 하는 정책.
- **why**: 틀린 금융 정보 제공 리스크를 줄이고 신뢰할 수 있는 안전한 실패 동작을 보장한다.
- **example**: 근거 점수가 임계값 미만이면 상담원 연결을 안내하는 Selective abstention 로직을 짜줘.
- **prompt**: 근거 점수가 임계값 미만이면 상담원 연결을 안내하는 Selective abstention 로직을 짜줘.

### Automation bias — 자동화 편향

```yaml
id: aiprod-040
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Automation bias"
ko: "자동화 편향"
bespoke: false
visual_template: wave
original: false
labels: ["유창한답변", "과신위험", "강제검증"]
tags: ["AI 생산성", "인간-AI 협업", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-057", "aiprod-030", "aiprod-065"]
```

- **summary**: 사람이 AI의 유창하고 자신감 있는 출력을 비판 없이 과신해 오류를 놓치는 인지 편향.
- **why**: 검토자가 핵심 가정과 출처를 능동적으로 확인하게 만드는 UI·리뷰 절차를 유도한다.
- **example**: 코드 리뷰어의 Automation bias를 줄이도록 AI 요약에 반증 체크항목을 넣는 설계를 해줘.
- **prompt**: 코드 리뷰어의 Automation bias를 줄이도록 AI 요약에 반증 체크항목을 넣는 설계를 해줘.

### Parent-child chunking — 부모-자식 청킹

```yaml
id: aiprod-041
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Parent-child chunking"
ko: "부모-자식 청킹"
bespoke: false
visual_template: zoom
original: false
labels: ["자식청크검색", "부모ID매핑", "전체문맥전달"]
tags: ["AI 생산성", "RAG·검색", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-046", "aiprod-031", "aiprod-053"]
```

- **summary**: 작은 자식 청크로 정밀 검색한 뒤 LLM에는 주변 문맥이 담긴 큰 부모 청크를 넘기는 전략.
- **why**: 검색 정밀도와 답변 문맥 완성도 사이의 상충 관계를 동시에 해결할 수 있다.
- **example**: 문장 단위 검색 후 조항 전체를 반환하는 Parent-child chunking 색인 구조를 짜줘.
- **prompt**: 문장 단위 검색 후 조항 전체를 반환하는 Parent-child chunking 색인 구조를 짜줘.

### Constrained decoding — 제약 디코딩

```yaml
id: aiprod-042
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Constrained decoding"
ko: "제약 디코딩"
bespoke: false
visual_template: beforeafter
original: false
labels: ["전체토큰후보", "문법마스킹", "유효토큰선택"]
tags: ["AI 생산성", "프롬프트 패턴", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-051", "aiprod-036", "aiprod-056"]
```

- **summary**: 토큰 생성 시점의 확률 분포에서 문법·정규식·스키마에 어긋나는 토큰을 마스킹하는 기법.
- **why**: 프롬프트 지시에 의존하지 않고 추론 엔진 수준에서 구문 오류를 원천 차단한다.
- **example**: 온프레미스 vLLM에서 SQL 문법만 허용하도록 Constrained decoding 설정 예시를 짜줘.
- **prompt**: 온프레미스 vLLM에서 SQL 문법만 허용하도록 Constrained decoding 설정 예시를 짜줘.

### Semantic caching — 시맨틱 캐싱

```yaml
id: aiprod-043
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Semantic caching"
ko: "시맨틱 캐싱"
bespoke: false
visual_template: branch
original: false
labels: ["질의임베딩", "캐시유사도", "즉시반환"]
tags: ["AI 생산성", "비용·지연 최적화", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-047", "aiprod-032", "aiprod-050"]
```

- **summary**: 표현이 달라도 의미가 유사한 질의가 오면 임베딩 비교로 기존 LLM 응답을 재사용하는 기법.
- **why**: 자주 묻는 고객 질의의 중복 추론을 없애 API 비용과 응답 시간을 크게 줄인다.
- **example**: 유사도 0.95 이상 FAQ에 Redis로 Semantic caching을 적용하는 미들웨어를 짜줘.
- **prompt**: 유사도 0.95 이상 FAQ에 Redis로 Semantic caching을 적용하는 미들웨어를 짜줘.

### Subagent delegation — 서브에이전트 위임

```yaml
id: aiprod-044
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Subagent delegation"
ko: "서브에이전트 위임"
bespoke: false
visual_template: branch
original: false
labels: ["메인에이전트", "하위위임", "요약반환"]
tags: ["AI 생산성", "에이전트 아키텍처", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-062", "aiprod-035", "aiprod-079"]
```

- **summary**: 독립된 컨텍스트와 전용 도구를 가진 하위 에이전트에 세부 탐색·작업만 맡기는 패턴.
- **why**: 메인 에이전트의 컨텍스트 오염을 막고 요약된 결과만 받아 복잡한 과업을 유지한다.
- **example**: 코드베이스 조사를 메인 컨텍스트와 분리하는 Subagent delegation 구조를 설계해줘.
- **prompt**: 코드베이스 조사를 메인 컨텍스트와 분리하는 Subagent delegation 구조를 설계해줘.

### Trajectory evaluation — 에이전트 경로 평가

```yaml
id: aiprod-045
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Trajectory evaluation"
ko: "에이전트 경로 평가"
bespoke: false
visual_template: timeline
original: false
labels: ["단계1도구", "단계2도구", "경로비교", "효율채점"]
tags: ["AI 생산성", "평가·관측", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-055", "aiprod-034", "aiprod-064"]
```

- **summary**: 최종 답변뿐 아니라 에이전트가 선택한 도구 순서·인자·중간 단계를 함께 채점하는 평가.
- **why**: 우연히 정답을 맞힌 비효율적·위험한 도구 호출 경로를 사전에 걸러낼 수 있다.
- **example**: 불필요한 DB 조회를 감점하는 Trajectory evaluation 테스트 케이스 구조를 짜줘.
- **prompt**: 불필요한 DB 조회를 감점하는 Trajectory evaluation 테스트 케이스 구조를 짜줘.

### Agentic RAG — 에이전트형 RAG

```yaml
id: aiprod-046
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Agentic RAG"
ko: "에이전트형 RAG"
bespoke: false
visual_template: loop
original: false
labels: ["검색계획", "문서조회", "충분성평가", "질의재작성"]
tags: ["AI 생산성", "RAG·검색", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-053", "aiprod-041", "aiprod-066"]
```

- **summary**: 단발성 검색 대신 에이전트가 검색 전략을 세우고 결과를 평가하며 재검색을 반복하는 RAG.
- **why**: 복합 규정 비교나 다단계 근거 추적이 필요한 질의에서 답변 완성도를 크게 높인다.
- **example**: 근거가 부족하면 키워드를 바꿔 재검색하는 Agentic RAG 흐름을 LangGraph로 짜줘.
- **prompt**: 근거가 부족하면 키워드를 바꿔 재검색하는 Agentic RAG 흐름을 LangGraph로 짜줘.

### Test-time compute — 테스트 시점 연산

```yaml
id: aiprod-047
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Test-time compute"
ko: "테스트 시점 연산"
bespoke: false
visual_template: wave
original: false
labels: ["난이도판별", "추론연산확장", "정확도향상"]
tags: ["AI 생산성", "비용·지연 최적화", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-050", "aiprod-043", "aiprod-063"]
```

- **summary**: 추론 시점에 더 많은 사고 토큰이나 탐색 연산을 투입해 난이도 높은 문제 정확도를 높이는 전략.
- **why**: 질의 난이도에 따라 추론 예산을 동적으로 조절해 비용 대비 품질을 최적화한다.
- **example**: 단순 요약은 최소, 규제 해석은 높게 Test-time compute 예산을 분기하는 정책을 짜줘.
- **prompt**: 단순 요약은 최소, 규제 해석은 높게 Test-time compute 예산을 분기하는 정책을 짜줘.

### Just-in-time context — 적시 컨텍스트 로딩

```yaml
id: aiprod-048
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Just-in-time context"
ko: "적시 컨텍스트 로딩"
bespoke: false
visual_template: zoom
original: false
labels: ["경량목록", "필요시탐색", "세부로딩"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-060", "aiprod-029", "aiprod-069"]
```

- **summary**: 모든 문서를 미리 넣지 않고 식별자만 둔 뒤 필요한 시점에 도구로 조회해 채우는 전략.
- **why**: 초기 토큰 낭비와 정보 과부하를 줄이고 최신 데이터를 필요한 만큼만 읽게 한다.
- **example**: 전체 스키마 대신 테이블 목록만 주고 읽게 하는 Just-in-time context 패턴을 설계해줘.
- **prompt**: 전체 스키마 대신 테이블 목록만 주고 읽게 하는 Just-in-time context 패턴을 설계해줘.

### Excessive agency — 과도한 자율 권한

```yaml
id: aiprod-049
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Excessive agency"
ko: "과도한 자율 권한"
bespoke: false
visual_template: layers
original: false
labels: ["권한범위축소", "쓰기작업분리", "실행한도"]
tags: ["AI 생산성", "안전·가드레일", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-052", "aiprod-039", "aiprod-058"]
```

- **summary**: 에이전트에 과잉 도구 권한이나 무제한 실행 자율성을 주어 의도치 않은 피해를 내는 취약점.
- **why**: 읽기·쓰기 분리와 최소 권한 원칙, 실행 상한선을 설계 단계부터 강제하게 한다.
- **example**: 사내 운영 에이전트의 Excessive agency 리스크를 점검할 권한 축소 체크리스트를 짜줘.
- **prompt**: 사내 운영 에이전트의 Excessive agency 리스크를 점검할 권한 축소 체크리스트를 짜줘.

### Batch inference — 배치 추론

```yaml
id: aiprod-050
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Batch inference"
ko: "배치 추론"
bespoke: false
visual_template: grid
original: false
labels: ["대량요청수집", "배치큐제출", "비동기처리", "결과적재"]
tags: ["AI 생산성", "비용·지연 최적화", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-063", "aiprod-047", "aiprod-070"]
```

- **summary**: 실시간 응답이 불필요한 대량 LLM 요청을 비동기 묶음으로 처리해 비용을 절감하는 방식.
- **why**: 야간 문서 분류·요약 파이프라인을 실시간 API 대신 반값 배치 구조로 설계하게 한다.
- **example**: 일일 상담 녹취 10만 건을 야간 처리하는 Batch inference 파이프라인을 설계해줘.
- **prompt**: 일일 상담 녹취 10만 건을 야간 처리하는 Batch inference 파이프라인을 설계해줘.

### Chain-of-Verification — 검증의 연쇄(CoVe)

```yaml
id: aiprod-051
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Chain-of-Verification"
ko: "검증의 연쇄(CoVe)"
bespoke: false
visual_template: loop
original: false
labels: ["초안생성", "검증질문", "독립확인", "오류수정"]
tags: ["AI 생산성", "프롬프트 패턴", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-056", "aiprod-042", "aiprod-061"]
```

- **summary**: 초안을 만든 뒤 스스로 검증 질문을 생성·답변하고 오류를 수정해 최종 답을 내는 기법.
- **why**: 숫자·조항 번호·날짜 같은 세부 사실의 환각을 모델 스스로 걸러내게 한다.
- **example**: 금리 조건 요약 후 사실 오류를 자체 점검하는 Chain-of-Verification 프롬프트를 써줘.
- **prompt**: 금리 조건 요약 후 사실 오류를 자체 점검하는 Chain-of-Verification 프롬프트를 써줘.

### Dual-LLM pattern — 이중 LLM 패턴

```yaml
id: aiprod-052
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Dual-LLM pattern"
ko: "이중 LLM 패턴"
bespoke: false
visual_template: compare
original: false
labels: ["격리LLM", "변수참조만", "특권LLM", "안전실행"]
tags: ["AI 생산성", "안전·가드레일", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-058", "aiprod-049", "aiprod-080"]
```

- **summary**: 도구 권한을 가진 특권 LLM과 비신뢰 데이터를 읽는 격리 LLM을 분리해 통신시키는 방어 구조.
- **why**: 외부 문서의 악성 명령이 특권 에이전트의 도구 실행으로 번지는 경로를 원천 차단한다.
- **example**: 외부 메일 파싱과 사내 티켓 생성을 분리하는 Dual-LLM pattern 아키텍처를 설계해줘.
- **prompt**: 외부 메일 파싱과 사내 티켓 생성을 분리하는 Dual-LLM pattern 아키텍처를 설계해줘.

### Query decomposition — 질의 분해

```yaml
id: aiprod-053
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Query decomposition"
ko: "질의 분해"
bespoke: false
visual_template: branch
original: false
labels: ["복합질의", "하위질의분할", "개별검색", "답변종합"]
tags: ["AI 생산성", "RAG·검색", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-066", "aiprod-046", "aiprod-071"]
```

- **summary**: 여러 조건이 얽힌 복합 질문을 독립적인 하위 질문들로 쪼개 각각 검색·종합하는 기법.
- **why**: 단일 임베딩으로 찾기 어려운 다중 조건 비교 질의의 검색 누락을 크게 줄인다.
- **example**: 두 예금 상품의 우대금리 비교를 나누어 검색하는 Query decomposition 모듈을 짜줘.
- **prompt**: 두 예금 상품의 우대금리 비교를 나누어 검색하는 Query decomposition 모듈을 짜줘.

### Fallback chain — 폴백 체인

```yaml
id: aiprod-054
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Fallback chain"
ko: "폴백 체인"
bespoke: false
visual_template: branch
original: false
labels: ["주모델호출", "실패감지", "예비모델전환"]
tags: ["AI 생산성", "워크플로 설계", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-067", "aiprod-038", "aiprod-076"]
```

- **summary**: 주 모델의 장애·타임아웃·스키마 실패 시 예비 모델이나 규칙 기반 경로로 자동 전환하는 구조.
- **why**: 외부 API 장애나 속도 제한 상황에서도 금융 서비스의 연속성을 안정적으로 지킨다.
- **example**: 타임아웃이나 JSON 오류 시 보조 모델로 전환하는 Fallback chain 래퍼를 구현해줘.
- **prompt**: 타임아웃이나 JSON 오류 시 보조 모델로 전환하는 Fallback chain 래퍼를 구현해줘.

### Pairwise evaluation — 쌍대 비교 평가

```yaml
id: aiprod-055
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Pairwise evaluation"
ko: "쌍대 비교 평가"
bespoke: false
visual_template: compare
original: false
labels: ["버전A응답", "버전B응답", "우열판정"]
tags: ["AI 생산성", "평가·관측", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-064", "aiprod-045", "aiprod-075"]
```

- **summary**: 절대 점수 대신 두 버전의 출력을 나란히 놓고 어느 쪽이 더 나은지 비교 판정하는 평가법.
- **why**: 모호한 1~5점 채점보다 일관성이 높아 프롬프트 A/B 개선 효과를 정확히 가린다.
- **example**: 기존·신규 프롬프트 답변을 비교해 승률을 집계하는 Pairwise evaluation 스크립트를 짜줘.
- **prompt**: 기존·신규 프롬프트 답변을 비교해 승률을 집계하는 Pairwise evaluation 스크립트를 짜줘.

### Assistant prefill — 어시스턴트 프리필

```yaml
id: aiprod-056
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Assistant prefill"
ko: "어시스턴트 프리필"
bespoke: false
visual_template: beforeafter
original: false
labels: ["시작문구고정", "서론생략", "형식직행"]
tags: ["AI 생산성", "프롬프트 패턴", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-061", "aiprod-051", "aiprod-084"]
```

- **summary**: 모델 응답의 시작 문자열을 미리 채워 넣어 불필요한 서론을 생략하고 형식을 유도하는 기법.
- **why**: JSON 중괄호나 특정 태그로 즉시 시작하게 해 출력 안정성과 응답 속도를 높인다.
- **example**: 서론 없이 JSON만 바로 시작하도록 Assistant prefill을 적용한 API 호출 코드를 짜줘.
- **prompt**: 서론 없이 JSON만 바로 시작하도록 Assistant prefill을 적용한 API 호출 코드를 짜줘.

### Human-on-the-loop — 휴먼 온 더 루프(HOTL)

```yaml
id: aiprod-057
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Human-on-the-loop"
ko: "휴먼 온 더 루프(HOTL)"
bespoke: false
visual_template: timeline
original: false
labels: ["자율처리", "실시간감시", "이상탐지", "사람개입"]
tags: ["AI 생산성", "인간-AI 협업", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-065", "aiprod-040", "aiprod-073"]
```

- **summary**: AI가 자율적으로 처리하되 사람이 대시보드로 감시하고 이상 징후 시에만 개입하는 운영 모델.
- **why**: 매 건 승인하는 병목을 줄이면서도 대량 처리 업무에 실시간 통제력을 유지하게 한다.
- **example**: 일일 민원 자동 분류에 이상치 알림을 둔 Human-on-the-loop 운영 흐름을 설계해줘.
- **prompt**: 일일 민원 자동 분류에 이상치 알림을 둔 Human-on-the-loop 운영 흐름을 설계해줘.

### Red teaming — AI 레드티밍

```yaml
id: aiprod-058
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Red teaming"
ko: "AI 레드티밍"
bespoke: false
visual_template: loop
original: false
labels: ["공격시나리오", "취약점탐색", "가드레일보강", "재검증"]
tags: ["AI 생산성", "안전·가드레일", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-080", "aiprod-052", "aiprod-085"]
```

- **summary**: 출시 전 적대적 프롬프트와 우회 시나리오로 모델의 취약점과 정책 위반을 집중 탐색하는 활동.
- **why**: 정상 시나리오만 시험하는 맹점을 없애고 규제·평판 리스크를 사전에 발굴한다.
- **example**: 금융 상담 봇의 금소법 위반과 탈옥을 시험할 Red teaming 공격 시나리오 20개를 짜줘.
- **prompt**: 금융 상담 봇의 금소법 위반과 탈옥을 시험할 Red teaming 공격 시나리오 20개를 짜줘.

### Tool retrieval — 도구 검색

```yaml
id: aiprod-059
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Tool retrieval"
ko: "도구 검색"
bespoke: false
visual_template: zoom
original: false
labels: ["전체도구목록", "의도매칭", "상위5개로드"]
tags: ["AI 생산성", "도구·MCP", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-068", "aiprod-037", "aiprod-072"]
```

- **summary**: 수백 개 도구 중 현재 질의와 관련 높은 소수의 도구 스키마만 동적으로 찾아 로드하는 기법.
- **why**: 전체 도구 정의로 인한 컨텍스트 포화와 잘못된 함수 선택 오류를 동시에 줄인다.
- **example**: 사내 API 200개 중 상위 5개만 주입하는 Tool retrieval 레이어를 설계해줘.
- **prompt**: 사내 API 200개 중 상위 5개만 주입하는 Tool retrieval 레이어를 설계해줘.

### Context quarantine — 컨텍스트 격리

```yaml
id: aiprod-060
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Context quarantine"
ko: "컨텍스트 격리"
bespoke: false
visual_template: layers
original: false
labels: ["메인문맥", "격리세션", "정제요약만"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-069", "aiprod-048", "aiprod-086"]
```

- **summary**: 잡음이 많거나 비신뢰 데이터를 별도 세션·스레드에 격리해 메인 작업 문맥 오염을 막는 기법.
- **why**: 대용량 로그 분석이나 웹 탐색 결과가 핵심 작업 지시를 흐리지 않게 보호한다.
- **example**: 대용량 에러 로그 분석을 메인 대화와 분리하는 Context quarantine 설계를 제안해줘.
- **prompt**: 대용량 에러 로그 분석을 메인 대화와 분리하는 Context quarantine 설계를 제안해줘.

### Self-consistency — 자기 일관성

```yaml
id: aiprod-061
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Self-consistency"
ko: "자기 일관성"
bespoke: false
visual_template: compare
original: false
labels: ["추론경로1", "추론경로2", "추론경로3", "다수결확정"]
tags: ["AI 생산성", "프롬프트 패턴", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-084", "aiprod-056", "aiprod-091"]
```

- **summary**: 여러 추론 경로를 독립 샘플링한 뒤 다수결로 가장 일관된 최종 답을 선택하는 기법.
- **why**: 단일 샘플의 우연한 추론 실수를 상쇄해 복잡한 정량·논리 판단의 신뢰도를 높인다.
- **example**: 심사 판정을 5회 샘플링해 다수결로 확정하는 Self-consistency 실행기를 구현해줘.
- **prompt**: 심사 판정을 5회 샘플링해 다수결로 확정하는 Self-consistency 실행기를 구현해줘.

### Agent handoff — 에이전트 핸드오프

```yaml
id: aiprod-062
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Agent handoff"
ko: "에이전트 핸드오프"
bespoke: false
visual_template: flow
original: false
labels: ["분류에이전트", "상태패키징", "제어권이양", "전문에이전트"]
tags: ["AI 생산성", "에이전트 아키텍처", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-079", "aiprod-044", "aiprod-089"]
```

- **summary**: 대화 제어권과 누적 상태를 현재 에이전트에서 다른 전문 에이전트로 명시적으로 넘기는 패턴.
- **why**: 단일 프롬프트 비대화를 막고 업무 도메인별 책임과 권한을 명확히 분리한다.
- **example**: 일반 안내 봇이 여신 전문 봇으로 상태를 넘기는 Agent handoff 인터페이스를 짜줘.
- **prompt**: 일반 안내 봇이 여신 전문 봇으로 상태를 넘기는 Agent handoff 인터페이스를 짜줘.

### KV cache — KV 캐시

```yaml
id: aiprod-063
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "KV cache"
ko: "KV 캐시"
bespoke: false
visual_template: stack
original: false
labels: ["이전토큰KV", "메모리보관", "신규토큰연산"]
tags: ["AI 생산성", "비용·지연 최적화", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-070", "aiprod-050", "aiprod-074"]
```

- **summary**: 어텐션의 Key·Value 텐서를 메모리에 보관해 다음 토큰 생성 시 중복 연산을 없애는 구조.
- **why**: 앞부분 변경 시 캐시가 깨지는 원리를 이해해 캐시 친화적 프롬프트 순서를 짜게 한다.
- **example**: 온프레미스 추론 서버의 KV cache 메모리 병목을 줄일 동시성·문맥 길이 설정을 짜줘.
- **prompt**: 온프레미스 추론 서버의 KV cache 메모리 병목을 줄일 동시성·문맥 길이 설정을 짜줘.

### Recall@K — 상위 K 재현율

```yaml
id: aiprod-064
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Recall@K"
ko: "상위 K 재현율"
bespoke: false
visual_template: grid
original: false
labels: ["정답문서셋", "상위K검색", "포함비율계산"]
tags: ["AI 생산성", "평가·관측", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-075", "aiprod-055", "aiprod-083"]
```

- **summary**: 정답 근거 문서 중 실제로 상위 K개 검색 결과 안에 포함된 비율을 측정하는 검색 지표.
- **why**: 생성 품질과 검색 품질을 분리 진단해 RAG 실패가 검색 누락 때문인지 바로 밝혀낸다.
- **example**: 청킹 크기별 검색 성능을 Recall@K(K=5, 10)로 비교하는 평가 스크립트를 짜줘.
- **prompt**: 청킹 크기별 검색 성능을 Recall@K(K=5, 10)로 비교하는 평가 스크립트를 짜줘.

### Progressive autonomy — 점진적 자율화

```yaml
id: aiprod-065
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Progressive autonomy"
ko: "점진적 자율화"
bespoke: false
visual_template: layers
original: false
labels: ["읽기전용", "초안제안", "승인실행", "제한자율"]
tags: ["AI 생산성", "인간-AI 협업", "층 쌓기"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-073", "aiprod-057", "aiprod-087"]
```

- **summary**: 신뢰도와 평가 지표가 검증될수록 AI 권한을 읽기·초안·승인·자동실행 순으로 넓히는 전략.
- **why**: 초기 도입 리스크를 통제하면서도 성과에 맞춰 안전하게 자동화 범위를 확장한다.
- **example**: 장애 대응 에이전트를 4단계로 확장하는 Progressive autonomy 도입 로드맵을 짜줘.
- **prompt**: 장애 대응 에이전트를 4단계로 확장하는 Progressive autonomy 도입 로드맵을 짜줘.

### HyDE — 가상 문서 임베딩

```yaml
id: aiprod-066
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "HyDE"
ko: "가상 문서 임베딩"
bespoke: false
visual_template: flow
original: false
labels: ["모호한질의", "가상답변생성", "임베딩검색", "실제문서"]
tags: ["AI 생산성", "RAG·검색", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-071", "aiprod-053", "aiprod-082"]
```

- **summary**: 질문에 대한 가상의 답변 문서를 먼저 생성한 뒤 그 임베딩으로 실제 유사 문서를 검색하는 기법.
- **why**: 짧고 모호한 사용자 질문과 전문 용어 위주의 사내 문서 간 표현 격차를 메워준다.
- **example**: 고객의 일상어 질문을 약관 어휘와 연결하도록 HyDE 검색 단계를 파이썬으로 짜줘.
- **prompt**: 고객의 일상어 질문을 약관 어휘와 연결하도록 HyDE 검색 단계를 파이썬으로 짜줘.

### Self-Refine — 자기 정제 루프

```yaml
id: aiprod-067
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Self-Refine"
ko: "자기 정제 루프"
bespoke: false
visual_template: loop
original: false
labels: ["초안생성", "자체비평", "수정반영"]
tags: ["AI 생산성", "워크플로 설계", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-076", "aiprod-054", "aiprod-077"]
```

- **summary**: 단일 모델이 초안 생성 후 스스로 결함을 비평하고 수정하는 과정을 반복하는 워크플로.
- **why**: 추가 모델이나 외부 도구 없이도 보고서·코드의 논리 완결성과 어조 품질을 높인다.
- **example**: SQL 쿼리 성능과 가독성을 2회 개선하는 Self-Refine 프롬프트 파이프라인을 짜줘.
- **prompt**: SQL 쿼리 성능과 가독성을 2회 개선하는 Self-Refine 프롬프트 파이프라인을 짜줘.

### Forced tool calling — 강제 도구 호출

```yaml
id: aiprod-068
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Forced tool calling"
ko: "강제 도구 호출"
bespoke: false
visual_template: focus
original: false
labels: ["도구옵션고정", "자연어차단", "필수함수호출"]
tags: ["AI 생산성", "도구·MCP", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-072", "aiprod-059", "aiprod-078"]
```

- **summary**: 도구 선택 옵션을 지정해 모델이 자연어 대신 특정 함수를 반드시 호출하도록 강제하는 제어.
- **why**: 최신 시세 조회나 구조화 추출 단계에서 모델이 임의로 생략하거나 넘기는 일을 막는다.
- **example**: 고객 문의 접수 시 무조건 분류 함수를 실행하게 Forced tool calling 설정을 짜줘.
- **prompt**: 고객 문의 접수 시 무조건 분류 함수를 실행하게 Forced tool calling 설정을 짜줘.

### Context poisoning — 컨텍스트 오염

```yaml
id: aiprod-069
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Context poisoning"
ko: "컨텍스트 오염"
bespoke: false
visual_template: wave
original: false
labels: ["초기오류유입", "반복참조", "추론왜곡확산"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-086", "aiprod-060", "aiprod-090"]
```

- **summary**: 초기 환각이나 잘못된 도구 출력이 대화 문맥에 남아 이후 모든 추론을 연쇄 왜곡하는 현상.
- **why**: 오류 발생 시 단순 재질문 대신 오염된 턴을 롤백·초기화하는 복구 설계를 유도한다.
- **example**: 잘못된 스키마 추정이 누적되는 Context poisoning을 막을 상태 롤백 전략을 짜줘.
- **prompt**: 잘못된 스키마 추정이 누적되는 Context poisoning을 막을 상태 롤백 전략을 짜줘.

### Model distillation — 모델 증류

```yaml
id: aiprod-070
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Model distillation"
ko: "모델 증류"
bespoke: false
visual_template: beforeafter
original: false
labels: ["교사모델출력", "데이터정제", "소형학생모델"]
tags: ["AI 생산성", "비용·지연 최적화", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-074", "aiprod-063", "aiprod-081"]
```

- **summary**: 고성능 교사 모델의 입출력 데이터로 소형 학생 모델을 학습시켜 특정 과업을 경량화하는 기법.
- **why**: 반복적인 사내 분류·추출 과업을 저비용·초저지연 온프레미스 모델로 전환할 수 있다.
- **example**: 대형 모델 로그로 민원 분류용 소형 모델을 만드는 Model distillation 파이프라인을 설계해줘.
- **prompt**: 대형 모델 로그로 민원 분류용 소형 모델을 만드는 Model distillation 파이프라인을 설계해줘.

### GraphRAG — 그래프 RAG

```yaml
id: aiprod-071
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "GraphRAG"
ko: "그래프 RAG"
bespoke: false
visual_template: zoom
original: false
labels: ["개체·관계추출", "지식그래프", "다중홉탐색", "전역요약"]
tags: ["AI 생산성", "RAG·검색", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-082", "aiprod-066", "aiprod-004"]
```

- **summary**: 문서에서 개체와 관계를 지식 그래프로 구축해 다중 홉 연결과 전역 요약을 수행하는 RAG.
- **why**: 일반 벡터 검색이 약한 계열사 지분·규정 상호참조 같은 관계형 질의에 강하다.
- **example**: 여신 기업과 보증인·계열사 관계를 추적하는 GraphRAG 엔티티 스키마를 설계해줘.
- **prompt**: 여신 기업과 보증인·계열사 관계를 추적하는 GraphRAG 엔티티 스키마를 설계해줘.

### MCP Resources — MCP 리소스

```yaml
id: aiprod-072
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "MCP Resources"
ko: "MCP 리소스"
bespoke: false
visual_template: stack
original: false
labels: ["URI식별자", "읽기전용데이터", "컨텍스트주입"]
tags: ["AI 생산성", "도구·MCP", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-078", "aiprod-068", "aiprod-094"]
```

- **summary**: MCP 서버가 URI 기반으로 노출하는 읽기 전용 컨텍스트 데이터(파일·스키마·로그 등).
- **why**: 상태 변경 도구와 읽기 전용 데이터 소스를 명확히 구분해 안전하고 깔끔하게 연동한다.
- **example**: 사내 테이블 명세와 코드 규약을 읽기 전용으로 제공하는 MCP Resources 설계를 짜줘.
- **prompt**: 사내 테이블 명세와 코드 규약을 읽기 전용으로 제공하는 MCP Resources 설계를 짜줘.

### Jagged frontier — 들쭉날쭉한 역량 경계

```yaml
id: aiprod-073
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Jagged frontier"
ko: "들쭉날쭉한 역량 경계"
bespoke: false
visual_template: grid
original: false
labels: ["고성능영역", "불규칙경계", "취약영역"]
tags: ["AI 생산성", "인간-AI 협업", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-087", "aiprod-065", "aiprod-092"]
```

- **summary**: 비슷해 보이는 과업이라도 AI가 탁월한 영역과 쉽게 실패하는 영역이 불규칙하게 갈리는 특성.
- **why**: 일반화된 신뢰 대신 세부 업무 단위 검증으로 AI 위임 범위를 정확히 구획하게 한다.
- **example**: 우리 팀 개발 업무를 Jagged frontier 기준으로 AI 적합·부적합 과업으로 분류해줘.
- **prompt**: 우리 팀 개발 업무를 Jagged frontier 기준으로 AI 적합·부적합 과업으로 분류해줘.

### Quantization — 모델 양자화

```yaml
id: aiprod-074
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Quantization"
ko: "모델 양자화"
bespoke: false
visual_template: beforeafter
original: false
labels: ["FP16가중치", "정밀도압축", "INT4고속서빙"]
tags: ["AI 생산성", "비용·지연 최적화", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-081", "aiprod-070", "aiprod-003"]
```

- **summary**: 모델 가중치 정밀도를 FP16에서 FP8·INT4 등으로 낮춰 GPU 메모리와 추론 지연을 줄이는 기법.
- **why**: 망분리 사내 GPU 자원으로 오픈 가중치 LLM을 현실적인 비용과 속도로 서빙하게 한다.
- **example**: A100 1장으로 70B 모델을 서빙할 Quantization 방식별 정확도·속도 트레이드오프를 비교해줘.
- **prompt**: A100 1장으로 70B 모델을 서빙할 Quantization 방식별 정확도·속도 트레이드오프를 비교해줘.

### Position bias — 위치 편향

```yaml
id: aiprod-075
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Position bias"
ko: "위치 편향"
bespoke: false
visual_template: focus
original: false
labels: ["A-B평가", "B-A교차", "편향보정"]
tags: ["AI 생산성", "평가·관측", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-083", "aiprod-064", "aiprod-005"]
```

- **summary**: 쌍대 비교 평가 시 LLM 심판이 내용보다 앞선(또는 뒤선) 위치의 후보를 선호하는 편향.
- **why**: A/B 순서를 뒤바꿔 두 번 평가하는 보정 로직을 넣어 평가 결과의 왜곡을 없앤다.
- **example**: LLM 심판의 Position bias를 제거하도록 A/B 순서 교차 검증 로직을 구현해줘.
- **prompt**: LLM 심판의 Position bias를 제거하도록 A/B 순서 교차 검증 로직을 구현해줘.

### Map-Reduce chain — 맵-리듀스 체인

```yaml
id: aiprod-076
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Map-Reduce chain"
ko: "맵-리듀스 체인"
bespoke: false
visual_template: branch
original: false
labels: ["문서분할", "병렬요약Map", "계층통합Reduce"]
tags: ["AI 생산성", "워크플로 설계", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-077", "aiprod-067", "aiprod-088"]
```

- **summary**: 긴 문서를 여러 청크로 나눠 병렬 요약(Map)한 뒤 결과를 계층적으로 통합(Reduce)하는 패턴.
- **why**: 컨텍스트 한도를 넘는 수백 페이지 보고서를 빠르고 누락 없이 요약할 수 있다.
- **example**: 분기 감사 보고서 300쪽을 병렬 요약·통합하는 Map-Reduce chain 파이프라인을 짜줘.
- **prompt**: 분기 감사 보고서 300쪽을 병렬 요약·통합하는 Map-Reduce chain 파이프라인을 짜줘.

### CodeAct — 코드액트

```yaml
id: aiprod-077
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "CodeAct"
ko: "코드액트"
bespoke: false
visual_template: loop
original: false
labels: ["코드작성", "샌드박스실행", "오류관찰", "수정재실행"]
tags: ["AI 생산성", "워크플로 설계", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-088", "aiprod-076", "aiprod-098"]
```

- **summary**: JSON 도구 호출 대신 실행 가능한 파이썬 코드를 에이전트의 통합 행동 공간으로 쓰는 패턴.
- **why**: 반복문·조건문·데이터 가공을 한 번의 코드로 처리해 도구 왕복 횟수를 대폭 줄인다.
- **example**: 다중 거래 CSV를 파이썬 코드로 직접 집계·검증하는 CodeAct 에이전트 프롬프트를 짜줘.
- **prompt**: 다중 거래 CSV를 파이썬 코드로 직접 집계·검증하는 CodeAct 에이전트 프롬프트를 짜줘.

### Programmatic tool calling — 프로그래매틱 도구 호출

```yaml
id: aiprod-078
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Programmatic tool calling"
ko: "프로그래매틱 도구 호출"
bespoke: false
visual_template: flow
original: false
labels: ["오케스트코드", "다중도구실행", "코드필터링", "핵심결과만"]
tags: ["AI 생산성", "도구·MCP", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-094", "aiprod-072", "aiprod-097"]
```

- **summary**: LLM이 샌드박스 코드 안에서 여러 도구를 조합·필터링해 필요한 요약 결과만 컨텍스트로 받는 방식.
- **why**: 대용량 API 중간 응답이 컨텍스트를 채우는 문제를 없애 토큰과 지연을 크게 줄인다.
- **example**: 100건 거래 조회 후 이상치만 추려 반환하는 Programmatic tool calling 흐름을 설계해줘.
- **prompt**: 100건 거래 조회 후 이상치만 추려 반환하는 Programmatic tool calling 흐름을 설계해줘.

### Reflexion — 자기 성찰 루프

```yaml
id: aiprod-079
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Reflexion"
ko: "자기 성찰 루프"
bespoke: false
visual_template: loop
original: false
labels: ["행동실행", "실패피드백", "성찰기록", "개선재시도"]
tags: ["AI 생산성", "에이전트 아키텍처", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-089", "aiprod-062", "aiprod-096"]
```

- **summary**: 실패한 실행 결과를 언어적 성찰로 요약해 에피소드 메모리에 저장하고 다음 시도에 반영하는 기법.
- **why**: 가중치 재학습 없이도 에이전트가 같은 실수를 반복하지 않도록 시행착오를 학습시킨다.
- **example**: 테스트 실패 원인을 교훈으로 축적해 재도전하는 Reflexion 코딩 에이전트를 설계해줘.
- **prompt**: 테스트 실패 원인을 교훈으로 축적해 재도전하는 Reflexion 코딩 에이전트를 설계해줘.

### Prompt leakage — 시스템 프롬프트 유출

```yaml
id: aiprod-080
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Prompt leakage"
ko: "시스템 프롬프트 유출"
bespoke: false
visual_template: beforeafter
original: false
labels: ["유출유도질의", "지시노출탐지", "안전거절"]
tags: ["AI 생산성", "안전·가드레일", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-085", "aiprod-058", "aiprod-008"]
```

- **summary**: 유도 질문을 통해 모델 내부의 시스템 지시문이나 비밀 업무 규칙이 외부로 노출되는 취약점.
- **why**: 민감한 비즈니스 로직을 프롬프트에 직접 넣지 않고 코드·출력 필터로 분리하게 한다.
- **example**: 시스템 지시 노출을 막는 Prompt leakage 방어 규칙과 출력 탐지 패턴을 설계해줘.
- **prompt**: 시스템 지시 노출을 막는 Prompt leakage 방어 규칙과 출력 탐지 패턴을 설계해줘.

### Speculative decoding — 추측 디코딩

```yaml
id: aiprod-081
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "비용·지연 최적화"
term: "Speculative decoding"
ko: "추측 디코딩"
bespoke: false
visual_template: wave
original: false
labels: ["초안토큰생성", "대형병렬검증", "무손실가속"]
tags: ["AI 생산성", "비용·지연 최적화", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-003", "aiprod-074", "aiprod-024"]
```

- **summary**: 작은 초안 모델이 여러 토큰을 빠르게 제안하고 대형 모델이 한 번에 병렬 검증하는 가속 기법.
- **why**: 출력 품질 손실 없이 온프레미스 LLM의 토큰 생성 속도를 2배 이상 끌어올린다.
- **example**: 사내 vLLM 서빙에 초안 모델을 붙여 Speculative decoding을 적용하는 설정을 알려줘.
- **prompt**: 사내 vLLM 서빙에 초안 모델을 붙여 Speculative decoding을 적용하는 설정을 알려줘.

### Maximal Marginal Relevance — 최대 한계 관련성(MMR)

```yaml
id: aiprod-082
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "RAG·검색"
term: "Maximal Marginal Relevance"
ko: "최대 한계 관련성(MMR)"
bespoke: false
visual_template: compare
original: false
labels: ["관련성점수", "중복패널티", "다양한근거"]
tags: ["AI 생산성", "RAG·검색", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-004", "aiprod-071", "aiprod-015"]
```

- **summary**: 질의와의 관련성과 이미 선택된 문서와의 다양성을 균형 있게 조절해 중복 검색을 줄이는 기법.
- **why**: 비슷한 문단만 중복 검색되는 문제를 막아 제한된 토큰 안에 폭넓은 근거를 채운다.
- **example**: 중복 약관 청크를 줄이도록 Maximal Marginal Relevance(lambda=0.7) 검색기를 짜줘.
- **prompt**: 중복 약관 청크를 줄이도록 Maximal Marginal Relevance(lambda=0.7) 검색기를 짜줘.

### Pass@k — Pass@k 지표

```yaml
id: aiprod-083
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "평가·관측"
term: "Pass@k"
ko: "Pass@k 지표"
bespoke: false
visual_template: grid
original: false
labels: ["k회생성", "단위테스트", "최소1건통과"]
tags: ["AI 생산성", "평가·관측", "격자 정렬"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-005", "aiprod-075", "aiprod-013"]
```

- **summary**: k번 생성한 후보 중 적어도 하나가 자동화 테스트를 통과할 확률을 측정하는 코드 평가 지표.
- **why**: 단발성 정확도(Pass@1)와 다중 시도 잠재력을 구분해 코딩 에이전트 성능을 정밀 측정한다.
- **example**: 사내 레거시 변환 벤치마크에서 Pass@k(k=1, 5)를 계산하는 평가 스크립트를 짜줘.
- **prompt**: 사내 레거시 변환 벤치마크에서 Pass@k(k=1, 5)를 계산하는 평가 스크립트를 짜줘.

### Meta-prompting — 메타 프롬프팅

```yaml
id: aiprod-084
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Meta-prompting"
ko: "메타 프롬프팅"
bespoke: false
visual_template: loop
original: false
labels: ["실패사례입력", "프롬프트개정", "평가검증"]
tags: ["AI 생산성", "프롬프트 패턴", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-091", "aiprod-061", "aiprod-095"]
```

- **summary**: LLM 자체를 활용해 과업용 프롬프트를 체계적으로 생성·비평·최적화하는 기법.
- **why**: 실패 사례와 평가 기준을 반영해 사람보다 빠르고 일관되게 프롬프트를 개선한다.
- **example**: 오답 로그 10건을 반영해 분류 프롬프트를 개선하는 Meta-prompting 템플릿을 써줘.
- **prompt**: 오답 로그 10건을 반영해 분류 프롬프트를 개선하는 Meta-prompting 템플릿을 써줘.

### Spotlighting — 스포트라이팅 방어

```yaml
id: aiprod-085
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "안전·가드레일"
term: "Spotlighting"
ko: "스포트라이팅 방어"
bespoke: false
visual_template: focus
original: false
labels: ["비신뢰문서", "표식·인코딩", "데이터로격리"]
tags: ["AI 생산성", "안전·가드레일", "초점"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-008", "aiprod-080", "aiprod-016"]
```

- **summary**: 비신뢰 외부 텍스트에 특수 구분자·표식·인코딩을 입혀 모델이 데이터로만 인식하게 하는 방어법.
- **why**: 외부 문서 속 명령어와 시스템 지시를 구조적으로 구별해 간접 인젝션 성공률을 낮춘다.
- **example**: 외부 뉴스 요약 시 데이터마킹 방식의 Spotlighting 전처리 함수를 파이썬으로 짜줘.
- **prompt**: 외부 뉴스 요약 시 데이터마킹 방식의 Spotlighting 전처리 함수를 파이썬으로 짜줘.

### Scratchpad — 스크래치패드

```yaml
id: aiprod-086
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Scratchpad"
ko: "스크래치패드"
bespoke: false
visual_template: stack
original: false
labels: ["중간가설", "검증메모", "최종결과만"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-090", "aiprod-069", "aiprod-093"]
```

- **summary**: 에이전트가 중간 계산·가설·진행 메모를 외부나 전용 영역에 기록하며 작업하는 임시 공간.
- **why**: 복잡한 다단계 과업에서 중간 산출물을 잊지 않고 최종 응답과 깔끔히 분리할 수 있다.
- **example**: 장기 디버깅 세션의 가설과 확인 결과를 유지할 Scratchpad 상태 구조를 설계해줘.
- **prompt**: 장기 디버깅 세션의 가설과 확인 결과를 유지할 Scratchpad 상태 구조를 설계해줘.

### Confidence calibration — 신뢰도 보정

```yaml
id: aiprod-087
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Confidence calibration"
ko: "신뢰도 보정"
bespoke: false
visual_template: wave
original: false
labels: ["표현확신도", "실제정답률", "오차보정"]
tags: ["AI 생산성", "인간-AI 협업", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-092", "aiprod-073", "aiprod-099"]
```

- **summary**: 모델이 표현하는 확신 수준이 실제 정답률과 일치하도록 점수·표현을 보정하는 기법.
- **why**: 과신하는 오답을 걸러내고 사람이 어느 출력에 검토 시간을 집중할지 판단하게 돕는다.
- **example**: 답변 확신도 점수와 실제 정확도를 맞추는 Confidence calibration 검증 절차를 짜줘.
- **prompt**: 답변 확신도 점수와 실제 정확도를 맞추는 Confidence calibration 검증 절차를 짜줘.

### Best-of-N sampling — 베스트 오브 N 샘플링

```yaml
id: aiprod-088
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Best-of-N sampling"
ko: "베스트 오브 N 샘플링"
bespoke: false
visual_template: compare
original: false
labels: ["N개후보생성", "검증기채점", "최적안선택"]
tags: ["AI 생산성", "워크플로 설계", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-098", "aiprod-077", "aiprod-010"]
```

- **summary**: 동일 입력에 대해 N개 후보를 생성한 뒤 검증기나 보상 모델로 최상위 1개를 고르는 전략.
- **why**: 중요 보고서나 복잡한 SQL 생성 시 단발 생성 대비 품질 상한을 크게 끌어올린다.
- **example**: SQL 후보 5개를 실행 계획 비용으로 선별하는 Best-of-N sampling 파이프라인을 짜줘.
- **prompt**: SQL 후보 5개를 실행 계획 비용으로 선별하는 Best-of-N sampling 파이프라인을 짜줘.

### Episodic memory — 에피소드 메모리

```yaml
id: aiprod-089
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Episodic memory"
ko: "에피소드 메모리"
bespoke: false
visual_template: timeline
original: false
labels: ["과거사례저장", "유사상황감지", "경험회상적용"]
tags: ["AI 생산성", "에이전트 아키텍처", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-096", "aiprod-079", "aiprod-100"]
```

- **summary**: 에이전트가 과거 특정 작업의 상황·행동·결과 사례를 저장하고 유사 상황에서 회상하는 기억.
- **why**: 과거 장애 해결 이력이나 고객 응대 사례를 맥락에 맞게 재활용해 처리 품질을 높인다.
- **example**: 이전 장애 조치 성공 사례를 유사 알람 시 회상하는 Episodic memory 저장소를 설계해줘.
- **prompt**: 이전 장애 조치 성공 사례를 유사 알람 시 회상하는 Episodic memory 저장소를 설계해줘.

### Sliding window memory — 슬라이딩 윈도우 메모리

```yaml
id: aiprod-090
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Sliding window memory"
ko: "슬라이딩 윈도우 메모리"
bespoke: false
visual_template: timeline
original: false
labels: ["오래된턴제거", "최근N턴유지", "일정토큰유지"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "시간선"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-093", "aiprod-086", "aiprod-001"]
```

- **summary**: 긴 대화에서 가장 최근 N개 턴이나 토큰만 활성 컨텍스트로 유지하고 오래된 턴을 비우는 방식.
- **why**: 예측 가능한 토큰 상한을 유지해 챗봇의 지연 시간과 비용 폭증을 단순하게 제어한다.
- **example**: 최근 6턴만 유지하고 요약본을 앞에 붙이는 Sliding window memory 관리자를 짜줘.
- **prompt**: 최근 6턴만 유지하고 요약본을 앞에 붙이는 Sliding window memory 관리자를 짜줘.

### Step-back prompting — 스텝백 프롬프팅

```yaml
id: aiprod-091
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Step-back prompting"
ko: "스텝백 프롬프팅"
bespoke: false
visual_template: zoom
original: false
labels: ["세부질문", "상위원칙추출", "원칙기반풀이"]
tags: ["AI 생산성", "프롬프트 패턴", "확대"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-095", "aiprod-084", "aiprod-002"]
```

- **summary**: 세부 질문에 바로 답하기 전에 한 걸음 물러나 상위 원칙·개념을 먼저 도출한 뒤 풀이하는 기법.
- **why**: 지엽적 조건에 매몰돼 큰 규정 원칙을 놓치는 추론 오류를 효과적으로 방지한다.
- **example**: 복잡한 세법 예외를 풀기 전 상위 원칙을 먼저 뽑는 Step-back prompting 예시를 써줘.
- **prompt**: 복잡한 세법 예외를 풀기 전 상위 원칙을 먼저 뽑는 Step-back prompting 예시를 써줘.

### Feedback flywheel — 피드백 플라이휠

```yaml
id: aiprod-092
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Feedback flywheel"
ko: "피드백 플라이휠"
bespoke: false
visual_template: loop
original: false
labels: ["운영응답", "현업수정수집", "평가셋반영", "품질개선"]
tags: ["AI 생산성", "인간-AI 협업", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-099", "aiprod-087", "aiprod-007"]
```

- **summary**: 현업 사용자의 수정·평가 신호를 수집해 골든셋·프롬프트·RAG를 지속 개선하는 선순환 구조.
- **why**: 일회성 구축으로 끝나지 않고 운영할수록 정확해지는 사내 AI 제품 구조를 설계한다.
- **example**: 상담원 수정 이력을 주간 평가셋에 반영하는 Feedback flywheel 운영 파이프라인을 짜줘.
- **prompt**: 상담원 수정 이력을 주간 평가셋에 반영하는 Feedback flywheel 운영 파이프라인을 짜줘.

### Prompt compression — 프롬프트 압축

```yaml
id: aiprod-093
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "컨텍스트 엔지니어링"
term: "Prompt compression"
ko: "프롬프트 압축"
bespoke: false
visual_template: beforeafter
original: false
labels: ["장문입력", "저정보제거", "고밀도프롬프트"]
tags: ["AI 생산성", "컨텍스트 엔지니어링", "전후 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-001", "aiprod-090", "aiprod-017"]
```

- **summary**: 핵심 의미는 유지하면서 정보량이 낮은 중복 토큰과 수식어를 제거해 입력 길이를 줄이는 기법.
- **why**: 검색 문서가 긴 RAG 요청의 입력 토큰 비용과 프리필 지연 시간을 효과적으로 낮춘다.
- **example**: 검색된 긴 사내 문서를 핵심 문장만 남기는 Prompt compression 전처리 단계를 설계해줘.
- **prompt**: 검색된 긴 사내 문서를 핵심 문장만 남기는 Prompt compression 전처리 단계를 설계해줘.

### Computer use — 컴퓨터 제어 에이전트

```yaml
id: aiprod-094
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "Computer use"
ko: "컴퓨터 제어 에이전트"
bespoke: false
visual_template: loop
original: false
labels: ["화면캡처", "UI요소인식", "클릭·입력", "상태확인"]
tags: ["AI 생산성", "도구·MCP", "순환"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-097", "aiprod-078", "aiprod-006"]
```

- **summary**: API가 없는 화면을 스크린샷으로 인식하고 마우스 클릭·키보드 입력으로 직접 조작하는 기능.
- **why**: 레거시 금융 단말기나 외부 포털처럼 API 연동이 불가한 업무를 자동화할 수 있다.
- **example**: API 없는 레거시 관리 화면에서 보고서를 내려받는 Computer use 안전 가이드를 짜줘.
- **prompt**: API 없는 레거시 관리 화면에서 보고서를 내려받는 Computer use 안전 가이드를 짜줘.

### Tree of Thoughts — 사고의 트리(ToT)

```yaml
id: aiprod-095
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "프롬프트 패턴"
term: "Tree of Thoughts"
ko: "사고의 트리(ToT)"
bespoke: false
visual_template: branch
original: false
labels: ["초기상태", "다중분기탐색", "중간평가", "최적경로"]
tags: ["AI 생산성", "프롬프트 패턴", "갈래"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-002", "aiprod-091", "aiprod-011"]
```

- **summary**: 여러 추론 분기를 트리 형태로 탐색하고 중간 상태를 평가하며 유망하지 않은 가지를 되돌리는 기법.
- **why**: 단선적 사고로 막히는 제약 조건 최적화나 설계 대안 비교 문제의 해답 품질을 높인다.
- **example**: 장애 복구 대안 3가지를 리스크 기준으로 분기 평가하는 Tree of Thoughts 프롬프트를 써줘.
- **prompt**: 장애 복구 대안 3가지를 리스크 기준으로 분기 평가하는 Tree of Thoughts 프롬프트를 써줘.

### Procedural memory — 절차적 메모리

```yaml
id: aiprod-096
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Procedural memory"
ko: "절차적 메모리"
bespoke: false
visual_template: stack
original: false
labels: ["반복피드백", "규칙추출", "지침영속화"]
tags: ["AI 생산성", "에이전트 아키텍처", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-100", "aiprod-089", "aiprod-009"]
```

- **summary**: 에이전트가 반복 수행하며 학습한 업무 규칙·스킬·프롬프트 지침을 영속화해 재사용하는 기억.
- **why**: 팀의 코드 컨벤션이나 검증 절차를 매번 다시 설명하지 않고 일관되게 적용하게 한다.
- **example**: 리뷰 피드백을 팀 코딩 규칙으로 자동 갱신하는 Procedural memory 구조를 설계해줘.
- **prompt**: 리뷰 피드백을 팀 코딩 규칙으로 자동 갱신하는 Procedural memory 구조를 설계해줘.

### MCP Sampling — MCP 샘플링

```yaml
id: aiprod-097
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "도구·MCP"
term: "MCP Sampling"
ko: "MCP 샘플링"
bespoke: false
visual_template: flow
original: false
labels: ["서버요청", "클라이언트승인", "LLM추론", "결과반환"]
tags: ["AI 생산성", "도구·MCP", "흐름"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-006", "aiprod-094", "aiprod-012"]
```

- **summary**: MCP 서버가 직접 API 키를 갖지 않고 클라이언트를 통해 사용자 승인 하에 LLM 추론을 요청하는 기능.
- **why**: 서버 측 모델 종속과 키 분산을 없애고 클라이언트에서 비용과 보안을 중앙 통제한다.
- **example**: 문서 분석 MCP 서버가 호스트 모델에 요약을 요청하는 MCP Sampling 흐름을 설계해줘.
- **prompt**: 문서 분석 MCP 서버가 호스트 모델에 요약을 요청하는 MCP Sampling 흐름을 설계해줘.

### Refine chain — 리파인 체인

```yaml
id: aiprod-098
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "워크플로 설계"
term: "Refine chain"
ko: "리파인 체인"
bespoke: false
visual_template: stack
original: false
labels: ["청크1초안", "청크2보완", "청크3정교화"]
tags: ["AI 생산성", "워크플로 설계", "스택"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-010", "aiprod-088", "aiprod-014"]
```

- **summary**: 문서 청크를 순서대로 읽으며 이전 단계의 초안 답변에 새 정보를 누적 보완하는 처리 패턴.
- **why**: 시간순·조항순 맥락이 중요한 계약서나 감사 이력을 흐름 끊김 없이 정밀 요약한다.
- **example**: 개정 이력이 이어지는 규정 문서를 순서대로 통합하는 Refine chain 코드를 작성해줘.
- **prompt**: 개정 이력이 이어지는 규정 문서를 순서대로 통합하는 Refine chain 코드를 작성해줘.

### Mixed-initiative interaction — 혼합 주도 상호작용

```yaml
id: aiprod-099
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "인간-AI 협업"
term: "Mixed-initiative interaction"
ko: "혼합 주도 상호작용"
bespoke: false
visual_template: wave
original: false
labels: ["사용자지시", "AI선제질문", "공동결정"]
tags: ["AI 생산성", "인간-AI 협업", "파형"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-007", "aiprod-092", "aiprod-023"]
```

- **summary**: 사용자 요청에만 반응하지 않고 AI도 불확실성이나 위험을 감지하면 먼저 질문·제안하는 협업 방식.
- **why**: 모호한 요구를 AI가 임의로 가정하지 않고 핵심 의사결정 포인트를 먼저 되묻게 만든다.
- **example**: 요구사항 누락 시 먼저 확인 질문을 던지는 Mixed-initiative interaction 프롬프트를 써줘.
- **prompt**: 요구사항 누락 시 먼저 확인 질문을 던지는 Mixed-initiative interaction 프롬프트를 써줘.

### Multi-agent debate — 멀티에이전트 토론

```yaml
id: aiprod-100
collection: bootstrap
domain: aiprod
domain_ko: "AI 생산성"
subdomain: "에이전트 아키텍처"
term: "Multi-agent debate"
ko: "멀티에이전트 토론"
bespoke: false
visual_template: compare
original: false
labels: ["찬성·제안", "반론·비평", "중재합의"]
tags: ["AI 생산성", "에이전트 아키텍처", "나란히 비교"]
source: "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"
related_ids: ["aiprod-009", "aiprod-096", "aiprod-020"]
```

- **summary**: 서로 다른 관점의 여러 에이전트가 주장과 반론을 교차한 뒤 합의·중재로 결론을 내는 패턴.
- **why**: 단일 모델의 확증 편향을 깨고 보안·성능·규제 관점의 맹점을 다각도로 드러낸다.
- **example**: 보안·성능·비용 역할이 반론을 주고받는 Multi-agent debate 아키텍처 리뷰를 설계해줘.
- **prompt**: 보안·성능·비용 역할이 반론을 주고받는 Multi-agent debate 아키텍처 리뷰를 설계해줘.

