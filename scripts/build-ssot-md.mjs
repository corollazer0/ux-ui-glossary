import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAINS_DIR = path.join(ROOT, "scripts", "domains");
const OUT_MD = path.join(ROOT, "GLOSSARY.md");

const DOMAIN_META = [
  { key: "layout", ko: "레이아웃·공간 시스템", file: "01-layout.json", desc: "8pt 그리드, 근접성, 종횡비, CLS 방지, 반응형 공간 구조" },
  { key: "hierarchy", ko: "시각 계층·타이포그래피", file: "02-hierarchy.json", desc: "좌측 테두리 제거, 덜어내기, 크기·굵기·명도 3중 위계, 고정폭 숫자, 한글 줄바꿈" },
  { key: "surface", ko: "색상·표면·깊이감", file: "03-surface.json", desc: "의미 토큰, 60-30-10 배색, 표면 고도, 다크모드, 소프트 그림자·헤어라인" },
  { key: "navigation", ko: "내비게이션·정보구조", file: "04-navigation.json", desc: "행 전체 클릭, 정보의 냄새, 점진적 공개, 패싯 필터링, 커맨드 팔레트" },
  { key: "forms", ko: "폼·입력·검증", file: "05-forms.json", desc: "인라인 검증, 상단 고정 라벨, 마스킹, 스마트 기본값, 인라인 콤보박스" },
  { key: "overlays", ko: "모달·오버레이·피드백", file: "06-overlays.json", desc: "중첩 모달 금지, Undo 토스트, 팝오버, 사이드 드로어, 빈 상태, 장애 격리" },
  { key: "loading", ko: "로딩·체감 속도", file: "07-loading.json", desc: "단일 일치 스켈레톤, 낙관적 UI, 체감 지연, 스트리밍, SWR 캐싱" },
  { key: "motion", ko: "마이크로인터랙션·모션", file: "08-motion.json", desc: "스프링 물리, 이징 곡선, 100~300ms 예산, 모션 축소 설정, 촉각 피드백" },
  { key: "copy", ko: "마이크로카피·UX 라이팅", file: "09-copy.json", desc: "군더더기 삭제, 직설 명사 카피, 동사+목적어 CTA, 저엔트로피 프롬프트" },
  { key: "mobile", ko: "모바일·터치 패턴", file: "10-mobile.json", desc: "하단 고정 바, 엄지 영역, 44px 터치 타겟, Safe Area, 100dvh, 바텀 시트" },
  { key: "a11y", ko: "접근성·포용 설계", file: "11-a11y.json", desc: "포커스 링, ARIA Live, WCAG AA 대비, 시맨틱 랜드마크, 키보드 안전성" },
  { key: "psychology", ko: "UX 법칙·인지심리·전환 전략", file: "12-psychology.json", desc: "피츠·힉·제이콥·밀러·테슬러 법칙, 도허티 임계값, 자이가르닉, 피크-엔드" }
];

const allTerms = [];
const byDomain = new Map();

for (const d of DOMAIN_META) {
  const filePath = path.join(DOMAINS_DIR, d.file);
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
  byDomain.set(d.key, raw);
  for (const t of raw) allTerms.push(t);
}

// Validate & normalize related_ids so every related_id references an existing id
const idSet = new Set(allTerms.map(t => t.id));
let fixedRefs = 0;
for (const t of allTerms) {
  const valid = (t.related_ids || []).filter(rid => idSet.has(rid) && rid !== t.id);
  if (valid.length !== (t.related_ids || []).length) {
    fixedRefs += (t.related_ids || []).length - valid.length;
  }
  // If fewer than 2 valid refs, supplement from same domain
  if (valid.length < 2) {
    const siblings = byDomain.get(t.domain).filter(s => s.id !== t.id && !valid.includes(s.id));
    while (valid.length < 2 && siblings.length > 0) {
      valid.push(siblings.shift().id);
    }
  }
  t.related_ids = valid;
}

const asIsToBeCount = allTerms.filter(t => t.has_as_is_to_be).length;
const updatedAt = "2026-12-25";

function yamlStr(s) {
  return JSON.stringify(String(s ?? ""));
}

const lines = [];
lines.push("---");
lines.push(`schema_version: "1.0.0"`);
lines.push(`title: "UX/UI 동적 용어집 360 — AI 프롬프트 엔트로피 최소화 SSOT"`);
lines.push(`updated_at: "${updatedAt}"`);
lines.push(`total_terms: ${allTerms.length}`);
lines.push(`as_is_to_be_count: ${asIsToBeCount}`);
lines.push("domains:");
for (const d of DOMAIN_META) {
  const list = byDomain.get(d.key);
  lines.push(`  - key: ${d.key}`);
  lines.push(`    ko: ${yamlStr(d.ko)}`);
  lines.push(`    count: ${list.length}`);
  lines.push(`    description: ${yamlStr(d.desc)}`);
}
lines.push("---");
lines.push("");
lines.push("# UX/UI 동적 용어집 360 (SSOT)");
lines.push("");
lines.push("> **Single Source of Truth (SSOT)**: 이 마크다운 파일은 웹페이지 카드 데이터(`src/data/glossary.json`, `public/data/glossary.json`)의 유일한 원본입니다.");
lines.push("> 다른 AI 세션에 이 파일 하나만 컨텍스트로 넘기거나, `npm run sync:ssot`로 손실 없이 JSON으로 변환할 수 있습니다.");
lines.push("");

for (let i = 0; i < DOMAIN_META.length; i++) {
  const d = DOMAIN_META[i];
  const list = byDomain.get(d.key);
  lines.push(`## ${String(i + 1).padStart(2, "0")}. ${d.ko} (\`${d.key}\`) — ${list.length}개`);
  lines.push("");
  lines.push(`> ${d.desc}`);
  lines.push("");

  for (const t of list) {
    lines.push(`### ${t.term} — ${t.ko}`);
    lines.push("");
    lines.push("```yaml");
    lines.push(`id: ${t.id}`);
    lines.push(`domain: ${t.domain}`);
    lines.push(`subdomain: ${yamlStr(t.subdomain)}`);
    lines.push(`term: ${yamlStr(t.term)}`);
    lines.push(`ko: ${yamlStr(t.ko)}`);
    lines.push(`has_as_is_to_be: ${t.has_as_is_to_be}`);
    lines.push(`visual_archetype: ${t.visual_archetype}`);
    lines.push(`leverage: ${t.leverage}`);
    lines.push(`source: ${yamlStr(t.source || "")}`);
    lines.push(`tags: [${t.tags.map(yamlStr).join(", ")}]`);
    lines.push(`related_ids: [${t.related_ids.map(yamlStr).join(", ")}]`);
    lines.push("```");
    lines.push("");
    lines.push(`- **summary**: ${t.summary}`);
    lines.push(`- **why**: ${t.why}`);
    lines.push(`- **as_is**: ${t.as_is}`);
    lines.push(`- **to_be**: ${t.to_be}`);
    lines.push(`- **prompt**: ${t.prompt}`);
    lines.push("");
  }
}

fs.writeFileSync(OUT_MD, lines.join("\n"), "utf8");
console.log(`Built GLOSSARY.md: ${allTerms.length} terms, ${asIsToBeCount} has_as_is_to_be, fixedRefs=${fixedRefs}`);
