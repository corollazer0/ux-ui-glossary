# AI 프롬프트 용어집 허브 860 (UX·UI 360 + 부트스트래핑 500)

> **목적:** AI 에이전트에게 디지털 프로덕트·영상·콘텐츠 작업을 지시할 때 모호한 형용사("깔끔하게", "모던하게") 대신 **정확한 전문 용어**를 사용해 프롬프트 엔트로피를 최소화하고, 머릿속에 상상한 결과를 글로 명확히 지시하기 위한 지식 허브입니다.

- **라이브 웹페이지 (GitHub Pages):** https://corollazer0.github.io/ux-ui-glossary/
  - 전체: https://corollazer0.github.io/ux-ui-glossary/
  - UX·UI 동적 카드만: https://corollazer0.github.io/ux-ui-glossary/#uxui
  - 부트스트래핑 용어집만: https://corollazer0.github.io/ux-ui-glossary/#bootstrap
- **SSOT 마크다운 원본**
  - [`GLOSSARY.md`](./GLOSSARY.md) — UX·UI 360개 (12개 분야 × 30개)
  - [`BOOTSTRAP_GLOSSARY.md`](./BOOTSTRAP_GLOSSARY.md) — 부트스트래핑 500개 (5개 분야 × 100개)
- **자동 생성 JSON 데이터**
  - [`public/data/glossary.json`](./public/data/glossary.json) · https://corollazer0.github.io/ux-ui-glossary/data/glossary.json
  - [`public/data/bootstrap-glossary.json`](./public/data/bootstrap-glossary.json) · https://corollazer0.github.io/ux-ui-glossary/data/bootstrap-glossary.json

---

## 저장소 핵심 구성

1. **SSOT 마크다운 2개**
   - `GLOSSARY.md`: UX/UI 전략·방법론·패턴·인지심리 용어 360개
   - `BOOTSTRAP_GLOSSARY.md`: 프로그래밍 · 영상제작 · 기타 콘텐츠제작 · AI 창작물제작 · AI 생산성 각 100개, 총 500개 (@poteto "learn new words" 게시글에서 출발한 부트스트래핑 용어집)
   - 다른 AI 세션에 마크다운 파일 하나만 컨텍스트로 넘겨 즉시 활용 가능
   - 문서 상단 YAML Frontmatter + 용어별 고정 규격 메타데이터 블록으로 **무손실 JSON 변환** 보장
2. **통합 인터랙티브 카드 웹앱 (`src/` → GitHub Pages)**
   - 상단 컬렉션 전환: `전체 (860)` · `UX·UI 동적 카드 (360)` · `부트스트래핑 용어집 (500)`
   - 분야 필터는 선택한 컬렉션에 맞춰 17 / 12 / 5개로 바뀌고, 검색은 860개 전체(영문·한국어·하위 분류·태그·정의)에서 동작
   - **UX·UI 360개:** AS-IS ↔ TO-BE 동적 비교 286개, 15개 플래그십 전용 컴포넌트 + 20개 파라미터화 시각 아키타입
   - **부트스트래핑 500개:** 65개 전용(bespoke) 개념도 애니메이션 + 435개 12종 템플릿 개념도(시간선·전후 비교·흐름·층 쌓기·순환·나란히 비교·확대·격자 정렬·갈래·파형·스택·초점). 기존 「부트스트래핑 용어집 500」 페이지의 그래픽을 그대로 이식
   - 모든 카드에 원클릭 AI 프롬프트 복사

---

## SSOT 메타데이터 스키마

### `GLOSSARY.md` (UX·UI 360)

문서 Frontmatter: `schema_version`, `title`, `updated_at`, `total_terms` (360), `as_is_to_be_count` (286), `domains` (12개: `key`, `ko`, `count`, `description`)

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 고유 kebab-case 식별자 |
| `domain` | string | 12개 도메인 키 중 하나 |
| `subdomain` | string | 세부 하위 분류 |
| `term` | string | 영문 표준 용어 |
| `ko` | string | 한국어 표기 |
| `has_as_is_to_be` | boolean | AS-IS ↔ TO-BE 전후 비교 핵심 여부 |
| `visual_archetype` | string | 15개 `bespoke-*` 또는 20개 `arch-*` 시각화 ID |
| `leverage` | `"high" \| "medium"` | 프롬프트 파급력 등급 |
| `source` | string | 1차 출처 (WCAG, Nielsen, gokhan, Apple HIG 등) |
| `tags` | string[] | 한·영 검색용 태그 |
| `related_ids` | string[] | 연관 용어 ID 목록 (실존 ID 검증) |
| `summary` / `why` | string | 핵심 정의 및 프롬프트 효용 |
| `as_is` / `to_be` | string | 전후 상태 대조 설명 |
| `prompt` | string | 복사해 바로 쓰는 AI 지시 스니펫 |

### `BOOTSTRAP_GLOSSARY.md` (부트스트래핑 500)

문서 Frontmatter: `schema_version`, `title`, `collection` (`"bootstrap"`), `updated_at`, `total_terms` (500), `bespoke_count` (65), `original_count` (12), `source`, `domains` (5개: `prog`, `video`, `content`, `aicreate`, `aiprod`)

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | `{분야}-{번호}` 식별자 (예: `prog-001`), 허브 전체에서 고유 |
| `collection` | `"bootstrap"` | 컬렉션 구분 |
| `domain` / `domain_ko` | string | 분야 키와 한국어 이름 |
| `subdomain` | string | 세부 하위 분류 |
| `term` / `ko` | string | 원어 용어와 한국어 표기 |
| `bespoke` | boolean | 전용 개념도 애니메이션 여부 (65개) |
| `visual_template` | string | 12종 템플릿 개념도 키 |
| `original` | boolean | @poteto 원문 게시글의 12개 용어 여부 (★) |
| `labels` | string[] | 개념도 단계 라벨 (2~4개) |
| `tags` | string[] | 검색용 태그 |
| `source` | string | 출처 |
| `related_ids` | string[] | 같은 하위 분류의 연관 용어 |
| `summary` | string | 정의 (JSON에는 `definition`으로도 함께 기록) |
| `why` | string | 이 용어를 쓰면 품질이 오르는 이유 |
| `example` / `prompt` | string | 프롬프트 예 / 복사해 쓰는 AI 지시문 |

---

## SSOT 동기화 및 빌드 워크플로

```bash
# 1. GLOSSARY.md + BOOTSTRAP_GLOSSARY.md -> JSON 변환 + 엄격 검증
npm run sync:ssot

# 2. 로컬 개발 서버 실행
npm run dev

# 3. SSOT 동기화 + TypeScript 검사 + 프로덕션 빌드
npm run build

# (선택) 원본 JSON에서 BOOTSTRAP_GLOSSARY.md 재생성
python3 scripts/build-bootstrap-md.py "/workspace/glossary/[용어집]-bootstrap-glossary.json"
```

`scripts/md-to-json.mjs`는 매 빌드 전에 다음 항목을 자동 검증합니다:
- UX·UI 정확히 360개, 부트스트래핑 정확히 500개
- 허브 전체 860개에서 `id` 중복 0건, 컬렉션 사이 분야 키 충돌 0건
- 모든 필수 메타데이터 필드 비어 있지 않음
- `related_ids`의 모든 참조 ID 실존 여부
- Frontmatter 집계값(`total_terms`, `as_is_to_be_count`, `bespoke_count`, `original_count`, 분야별 `count`) 일치 여부

JSON 파일은 생성물이지만 빌드 재현성을 위해 저장소에도 커밋합니다. 내용을 고칠 때는 반드시 마크다운(SSOT)을 수정한 뒤 `npm run sync:ssot`를 실행하세요.
