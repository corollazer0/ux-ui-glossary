# UX/UI 동적 용어집 360 (SSOT + Interactive Web App)

> **목적:** AI 에이전트에게 UI/UX를 지시할 때 모호한 형용사("깔끔하게", "모던하게") 대신 **정확한 UX/UI 전문 용어**를 사용해 프롬프트 엔트로피를 최소화하고 결과물 품질을 극대화하기 위한 지식 허브입니다.

- **라이브 웹페이지 (GitHub Pages):** https://corollazer0.github.io/ux-ui-glossary/
- **SSOT 마크다운 원본:** [`GLOSSARY.md`](./GLOSSARY.md)
- **자동 생성 JSON 데이터:** [`public/data/glossary.json`](./public/data/glossary.json)

---

## 저장소 핵심 구성 (2대 산출물)

1. **SSOT 마크다운 (`GLOSSARY.md`)**
   - 12개 분야 × 30개 = **총 360개** UX/UI 전략·방법론·패턴·인지심리 용어 수록
   - 다른 AI 세션에 `GLOSSARY.md` 파일 하나만 컨텍스트로 넘겨 즉시 활용 가능
   - 문서 상단 YAML Frontmatter + 용어별 고정 규격 메타데이터 블록으로 **무손실 JSON 변환** 보장
2. **인터랙티브 동적 그래픽 카드 웹앱 (`src/` → GitHub Pages)**
   - **AS-IS ↔ TO-BE 동적 비교 (286개):** 카드 안에서 기존 문제(AS-IS)와 개선(TO-BE)을 직접 눌러 비교(또는 자동 재생)
   - **15개 플래그십 전용 컴포넌트 + 20개 파라미터화 시각 아키타입:** 360개 모든 카드가 용어별 미니 UI 목업 렌더링
   - **원클릭 AI 프롬프트 복사:** 모든 카드에 즉시 붙여넣기 가능한 한·영 혼합 지시 스니펫 탑재

---

## SSOT 메타데이터 스키마

### 문서 레벨 Frontmatter (`GLOSSARY.md`)
- `schema_version`: 스키마 버전 (`"1.0.0"`)
- `title`: 문서 제목
- `updated_at`: 최근 수정일 (`YYYY-MM-DD`)
- `total_terms`: 총 용어 개수 (`360`)
- `as_is_to_be_count`: AS-IS/TO-BE 비교 대상 개수 (`286`)
- `domains`: 12개 도메인 목록 (`key`, `ko`, `count`, `description`)

### 용어별 필수 메타데이터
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

---

## SSOT 동기화 및 빌드 워크플로

```bash
# 1. GLOSSARY.md -> src/data/glossary.json & public/data/glossary.json 변환 + 엄격 검증
npm run sync:ssot

# 2. 로컬 개발 서버 실행
npm run dev

# 3. SSOT 동기화 + TypeScript 검사 + 프로덕션 빌드
npm run build
```

`scripts/md-to-json.mjs`는 매 빌드 전에 다음 항목을 자동 검증합니다:
- 정확히 360개 용어 존재 (12개 분야 × 30개)
- `id` 및 `term` 중복 0건
- 모든 필수 메타데이터 필드 비어 있지 않음
- `related_ids`의 모든 참조 ID 실존 여부
- Frontmatter 집계값(`total_terms`, `as_is_to_be_count`) 일치 여부
