#!/usr/bin/env python3
"""Generate BOOTSTRAP_GLOSSARY.md (SSOT) from the original 부트스트래핑 용어집 500 JSON.

Usage: python3 scripts/build-bootstrap-md.py [source.json]
Default source: /workspace/glossary/[용어집]-bootstrap-glossary.json
The generated markdown is the SSOT; scripts/md-to-json.mjs converts it back to JSON.
"""
import json, sys, os, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "/workspace/glossary/[용어집]-bootstrap-glossary.json"
OUT = os.path.join(ROOT, "BOOTSTRAP_GLOSSARY.md")
FENCE = chr(96) * 3

FIELDS = [
    ("prog", "프로그래밍", "분산 시스템, 운영·SRE, 동시성, 아키텍처, 성능, 보안, 테스트, 타입·정형 검증"),
    ("video", "영상제작", "촬영·카메라, 편집·전환, 컬러·조명, 애니메이션, 연출·구도, 모션그래픽, 사운드, VFX"),
    ("content", "기타 콘텐츠제작", "UX·인터랙션, 정보 디자인, 타이포·그래픽, 글쓰기·카피, 프레젠테이션, 게임 디자인, 오디오"),
    ("aicreate", "AI 창작물제작", "구도·구조 제어, 모델 튜닝, 샘플링 파라미터, 편집·후처리, AI 영상·오디오·3D, 일관성"),
    ("aiprod", "AI 생산성", "컨텍스트 엔지니어링, 프롬프트 패턴, RAG, 평가, MCP, 에이전트 아키텍처, 가드레일"),
]
TPL_KO = {"timeline": "시간선", "beforeafter": "전후 비교", "flow": "흐름", "layers": "층 쌓기", "loop": "순환", "compare": "나란히 비교", "zoom": "확대", "grid": "격자 정렬", "branch": "갈래", "wave": "파형", "stack": "스택", "focus": "초점"}

data = json.load(open(SRC, encoding="utf-8"))
terms = data["terms"]
assert len(terms) == 500, len(terms)
by_field = collections.defaultdict(list)
for t in terms:
    by_field[t["field"]].append(t)

def q(s):
    return json.dumps(s, ensure_ascii=False)

def related(t):
    group = [x["id"] for x in by_field[t["field"]] if x["sub"] == t["sub"]]
    if len(group) < 2:
        return []
    i = group.index(t["id"])
    out = []
    for off in (1, -1, 2):
        c = group[(i + off) % len(group)]
        if c != t["id"] and c not in out:
            out.append(c)
        if len(out) == 3:
            break
    return out

L = []
L.append("---")
L.append('schema_version: "1.0.0"')
L.append('title: "부트스트래핑 용어집 500 — AI 지시용 핵심 용어 SSOT"')
L.append('collection: "bootstrap"')
L.append('updated_at: "2026-12-25"')
L.append("total_terms: 500")
L.append("bespoke_count: %d" % sum(1 for t in terms if t["bespoke"]))
L.append("original_count: %d" % sum(1 for t in terms if t["original"]))
L.append("source: " + q(data.get("source", "")))
L.append("domains:")
for key, ko, desc in FIELDS:
    L.append("  - key: " + key)
    L.append("    ko: " + q(ko))
    L.append("    count: %d" % len(by_field[key]))
    L.append("    description: " + q(desc))
L.append("---")
L.append("")
L.append("# 부트스트래핑 용어집 500 (SSOT)")
L.append("")
L.append('> "learn new words. you can only ask for what you can imagine" — @poteto (' + data.get("source", "") + ")")
L.append("")
L.append("> **Single Source of Truth (SSOT)**: 이 마크다운은 통합 허브의 부트스트래핑 카드 데이터(src/data/bootstrap-glossary.json, public/data/bootstrap-glossary.json)의 유일한 원본입니다.")
L.append("> npm run sync:ssot 로 GLOSSARY.md(UX/UI 360)와 함께 손실 없이 JSON으로 변환되며, 다른 AI 세션에 이 파일 하나만 넘겨도 바로 활용할 수 있습니다.")
L.append("")
L.append("## 메타데이터 규격")
L.append("")
L.append("- 문서 상단 YAML Frontmatter: schema_version, title, collection, updated_at, total_terms, bespoke_count, original_count, source, domains")
L.append("- 용어별 yaml 블록: id, collection, domain, domain_ko, subdomain, term, ko, bespoke(전용 애니메이션 여부), visual_template(12종 템플릿 개념도), original(@poteto 원문 12개), labels(개념도 단계 라벨), tags, source, related_ids")
L.append("- 용어별 본문: summary(정의), why(품질이 오르는 이유), example(프롬프트 예), prompt(복사해 쓰는 AI 지시문, example과 동일)")
L.append("- ★ 표시는 @poteto 원문 게시글에 나온 12개 용어입니다.")
L.append("")

for n, (key, ko, desc) in enumerate(FIELDS, 1):
    items = by_field[key]
    L.append("## %02d. %s (%s) — %d개" % (n, ko, key, len(items)))
    L.append("")
    L.append("> " + desc)
    L.append("")
    for t in items:
        star = " ★" if t["original"] else ""
        L.append("### %s%s — %s" % (t["term"], star, t["ko"]))
        L.append("")
        tags = [ko, t["sub"], TPL_KO.get(t["template"], t["template"])]
        if t["bespoke"]:
            tags.append("전용 애니메이션")
        if t["original"]:
            tags.append("원문 12개")
        L.append(FENCE + "yaml")
        L.append("id: " + t["id"])
        L.append("collection: bootstrap")
        L.append("domain: " + key)
        L.append("domain_ko: " + q(ko))
        L.append("subdomain: " + q(t["sub"]))
        L.append("term: " + q(t["term"]))
        L.append("ko: " + q(t["ko"]))
        L.append("bespoke: " + ("true" if t["bespoke"] else "false"))
        L.append("visual_template: " + t["template"])
        L.append("original: " + ("true" if t["original"] else "false"))
        L.append("labels: " + json.dumps(t["labels"], ensure_ascii=False))
        L.append("tags: " + json.dumps(tags, ensure_ascii=False))
        L.append("source: " + q("@poteto 원문 게시글" if t["original"] else "부트스트래핑 용어집 500 (agy Gemini 4 Neon 초안 + 사실 확인)"))
        L.append("related_ids: " + json.dumps(related(t), ensure_ascii=False))
        L.append(FENCE)
        L.append("")
        L.append("- **summary**: " + t["definition"])
        L.append("- **why**: " + t["why"])
        L.append("- **example**: " + t["example"])
        L.append("- **prompt**: " + t["example"])
        L.append("")

open(OUT, "w", encoding="utf-8").write("\n".join(L) + "\n")
print("wrote", OUT, len(terms))
