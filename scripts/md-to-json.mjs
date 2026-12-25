import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MD_PATH = path.join(ROOT, "GLOSSARY.md");
const OUT_SRC = path.join(ROOT, "src", "data", "glossary.json");
const OUT_PUB = path.join(ROOT, "public", "data", "glossary.json");

function parseYamlValue(raw) {
  const v = raw.trim();
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?\d+$/.test(v)) return Number(v);
  if (v.startsWith("[") && v.endsWith("]")) {
    return JSON.parse(v);
  }
  if (v.startsWith('"') && v.endsWith('"')) {
    return JSON.parse(v);
  }
  return v;
}

function parseFrontmatter(md) {
  const match = md.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error("Missing YAML frontmatter in GLOSSARY.md");
  const fmLines = match[1].split("\n");
  const meta = { domains: [] };
  let inDomains = false;
  let curDomain = null;

  for (const line of fmLines) {
    if (!line.trim()) continue;
    if (line.startsWith("domains:")) {
      inDomains = true;
      continue;
    }
    if (inDomains) {
      if (line.startsWith("  - ")) {
        if (curDomain) meta.domains.push(curDomain);
        curDomain = {};
        const kv = line.slice(4).split(/:\s(.+)/);
        curDomain[kv[0].trim()] = parseYamlValue(kv[1]);
      } else if (line.startsWith("    ")) {
        const kv = line.trim().split(/:\s(.+)/);
        curDomain[kv[0].trim()] = parseYamlValue(kv[1]);
      } else {
        if (curDomain) {
          meta.domains.push(curDomain);
          curDomain = null;
        }
        inDomains = false;
        const kv = line.split(/:\s(.+)/);
        meta[kv[0].trim()] = parseYamlValue(kv[1]);
      }
    } else {
      const kv = line.split(/:\s(.+)/);
      meta[kv[0].trim()] = parseYamlValue(kv[1]);
    }
  }
  if (curDomain) meta.domains.push(curDomain);
  return { meta, body: md.slice(match[0].length) };
}

function parseTerms(body) {
  const blocks = body.split(/\n###\s+/).slice(1);
  const terms = [];

  for (const block of blocks) {
    const yamlMatch = block.match(/```yaml\n([\s\S]*?)\n```/);
    if (!yamlMatch) {
      throw new Error("Missing yaml metadata block in term section: " + block.slice(0, 60));
    }
    const term = {};
    for (const line of yamlMatch[1].split("\n")) {
      if (!line.trim()) continue;
      const idx = line.indexOf(":");
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      term[key] = parseYamlValue(val);
    }

    const afterYaml = block.slice(yamlMatch.index + yamlMatch[0].length);
    const fields = ["summary", "why", "as_is", "to_be", "prompt"];
    for (const f of fields) {
      const re = new RegExp(`^- \\*\\*${f}\\*\\*:\\s*(.+)$`, "m");
      const m = afterYaml.match(re);
      if (!m || !m[1].trim()) {
        throw new Error(`Missing required field '${f}' for term '${term.id}'`);
      }
      term[f] = m[1].trim();
    }

    terms.push(term);
  }
  return terms;
}

const md = fs.readFileSync(MD_PATH, "utf8");
const { meta, body } = parseFrontmatter(md);
const terms = parseTerms(body);

// Strict Validation
const EXPECTED_COUNT = 360;
if (terms.length !== EXPECTED_COUNT) {
  throw new Error(`Expected ${EXPECTED_COUNT} terms, got ${terms.length}`);
}

const idSet = new Set();
const termSet = new Set();
const domainCounts = new Map();
const requiredStrFields = ["id", "domain", "subdomain", "term", "ko", "visual_archetype", "leverage", "summary", "why", "as_is", "to_be", "prompt"];

for (const t of terms) {
  for (const f of requiredStrFields) {
    if (typeof t[f] !== "string" || !t[f].trim()) {
      throw new Error(`Empty/invalid required field '${f}' on term '${t.id}'`);
    }
  }
  if (typeof t.has_as_is_to_be !== "boolean") {
    throw new Error(`has_as_is_to_be must be boolean on '${t.id}'`);
  }
  if (!["high", "medium"].includes(t.leverage)) {
    throw new Error(`Invalid leverage '${t.leverage}' on '${t.id}'`);
  }
  if (!Array.isArray(t.tags) || t.tags.length === 0) {
    throw new Error(`tags must be non-empty array on '${t.id}'`);
  }
  if (!Array.isArray(t.related_ids)) {
    throw new Error(`related_ids must be array on '${t.id}'`);
  }
  if (idSet.has(t.id)) throw new Error(`Duplicate id: ${t.id}`);
  if (termSet.has(t.term.toLowerCase())) throw new Error(`Duplicate term: ${t.term}`);
  idSet.add(t.id);
  termSet.add(t.term.toLowerCase());
  domainCounts.set(t.domain, (domainCounts.get(t.domain) || 0) + 1);
}

for (const t of terms) {
  for (const rid of t.related_ids) {
    if (!idSet.has(rid)) {
      throw new Error(`Broken related_id '${rid}' on term '${t.id}'`);
    }
  }
}

const asIsToBeCount = terms.filter(t => t.has_as_is_to_be).length;
if (meta.total_terms !== terms.length) {
  throw new Error(`Frontmatter total_terms (${meta.total_terms}) !== parsed (${terms.length})`);
}
if (meta.as_is_to_be_count !== asIsToBeCount) {
  throw new Error(`Frontmatter as_is_to_be_count (${meta.as_is_to_be_count}) !== parsed (${asIsToBeCount})`);
}

const output = {
  meta: {
    schema_version: meta.schema_version,
    title: meta.title,
    updated_at: meta.updated_at,
    total_terms: terms.length,
    as_is_to_be_count: asIsToBeCount,
    domains: meta.domains
  },
  terms
};

fs.mkdirSync(path.dirname(OUT_SRC), { recursive: true });
fs.mkdirSync(path.dirname(OUT_PUB), { recursive: true });
const jsonStr = JSON.stringify(output, null, 2) + "\n";
fs.writeFileSync(OUT_SRC, jsonStr, "utf8");
fs.writeFileSync(OUT_PUB, jsonStr, "utf8");

const bespokeCount = new Set(terms.map(t => t.visual_archetype).filter(a => a.startsWith("bespoke-"))).size;
const archCount = new Set(terms.map(t => t.visual_archetype).filter(a => a.startsWith("arch-"))).size;

console.log(`[sync:ssot] OK — ${terms.length} terms, 0 duplicates, ${asIsToBeCount} AS-IS/TO-BE, ${bespokeCount} bespoke + ${archCount} archetypes`);
console.log("[sync:ssot] Domain counts:", Object.fromEntries(domainCounts));

// ---------------------------------------------------------------------------
// Bootstrap collection (BOOTSTRAP_GLOSSARY.md, 500 terms) + hub-wide checks
// ---------------------------------------------------------------------------
const BOOT_MD_PATH = path.join(ROOT, "BOOTSTRAP_GLOSSARY.md");
const BOOT_OUT_SRC = path.join(ROOT, "src", "data", "bootstrap-glossary.json");
const BOOT_OUT_PUB = path.join(ROOT, "public", "data", "bootstrap-glossary.json");
const BOOT_EXPECTED = 500;
const BOOT_DOMAINS = ["prog", "video", "content", "aicreate", "aiprod"];
const BOOT_TEMPLATES = ["timeline", "beforeafter", "flow", "layers", "loop", "compare", "zoom", "grid", "branch", "wave", "stack", "focus"];

function parseBootstrapTerms(body) {
  const blocks = body.split(/\n###\s+/).slice(1);
  const out = [];
  for (const block of blocks) {
    const yamlMatch = block.match(/```yaml\n([\s\S]*?)\n```/);
    if (!yamlMatch) throw new Error("[bootstrap] Missing yaml metadata block: " + block.slice(0, 60));
    const term = {};
    for (const line of yamlMatch[1].split("\n")) {
      if (!line.trim()) continue;
      const idx = line.indexOf(":");
      term[line.slice(0, idx).trim()] = parseYamlValue(line.slice(idx + 1).trim());
    }
    const afterYaml = block.slice(yamlMatch.index + yamlMatch[0].length);
    for (const f of ["summary", "why", "example", "prompt"]) {
      const m = afterYaml.match(new RegExp(`^- \\*\\*${f}\\*\\*:\\s*(.+)$`, "m"));
      if (!m || !m[1].trim()) throw new Error(`[bootstrap] Missing required field '${f}' for term '${term.id}'`);
      term[f] = m[1].trim();
    }
    term.definition = term.summary;
    out.push(term);
  }
  return out;
}

const bootMd = fs.readFileSync(BOOT_MD_PATH, "utf8");
const boot = parseFrontmatter(bootMd);
const bootTerms = parseBootstrapTerms(boot.body);
const bootMeta = boot.meta;

if (bootTerms.length !== BOOT_EXPECTED) throw new Error(`[bootstrap] Expected ${BOOT_EXPECTED} terms, got ${bootTerms.length}`);
if (bootMeta.collection !== "bootstrap") throw new Error("[bootstrap] Frontmatter collection must be \"bootstrap\"");

const bootIds = new Set();
const bootNames = new Set();
const bootDomainCounts = new Map();
const bootStrFields = ["id", "collection", "domain", "domain_ko", "subdomain", "term", "ko", "visual_template", "source", "summary", "why", "example", "prompt"];
for (const t of bootTerms) {
  for (const f of bootStrFields) {
    if (typeof t[f] !== "string" || !t[f].trim()) throw new Error(`[bootstrap] Empty/invalid required field '${f}' on term '${t.id}'`);
  }
  if (t.collection !== "bootstrap") throw new Error(`[bootstrap] collection must be bootstrap on '${t.id}'`);
  if (!BOOT_DOMAINS.includes(t.domain)) throw new Error(`[bootstrap] Unknown domain '${t.domain}' on '${t.id}'`);
  if (!BOOT_TEMPLATES.includes(t.visual_template)) throw new Error(`[bootstrap] Unknown visual_template '${t.visual_template}' on '${t.id}'`);
  if (typeof t.bespoke !== "boolean") throw new Error(`[bootstrap] bespoke must be boolean on '${t.id}'`);
  if (typeof t.original !== "boolean") throw new Error(`[bootstrap] original must be boolean on '${t.id}'`);
  if (!Array.isArray(t.labels) || t.labels.length < 2 || t.labels.some((l) => typeof l !== "string" || !l.trim())) {
    throw new Error(`[bootstrap] labels must be an array of 2+ strings on '${t.id}'`);
  }
  if (!Array.isArray(t.tags) || t.tags.length === 0) throw new Error(`[bootstrap] tags must be non-empty array on '${t.id}'`);
  if (!Array.isArray(t.related_ids)) throw new Error(`[bootstrap] related_ids must be array on '${t.id}'`);
  if (bootIds.has(t.id)) throw new Error(`[bootstrap] Duplicate id: ${t.id}`);
  if (bootNames.has(t.term.toLowerCase())) throw new Error(`[bootstrap] Duplicate term: ${t.term}`);
  bootIds.add(t.id);
  bootNames.add(t.term.toLowerCase());
  bootDomainCounts.set(t.domain, (bootDomainCounts.get(t.domain) || 0) + 1);
}
for (const t of bootTerms) {
  for (const rid of t.related_ids) {
    if (!bootIds.has(rid)) throw new Error(`[bootstrap] Broken related_id '${rid}' on term '${t.id}'`);
  }
}
for (const d of bootMeta.domains) {
  if ((bootDomainCounts.get(d.key) || 0) !== d.count) {
    throw new Error(`[bootstrap] Domain '${d.key}' count mismatch: frontmatter ${d.count}, parsed ${bootDomainCounts.get(d.key) || 0}`);
  }
}
const bootBespoke = bootTerms.filter((t) => t.bespoke).length;
const bootOriginal = bootTerms.filter((t) => t.original).length;
if (bootMeta.total_terms !== bootTerms.length) throw new Error("[bootstrap] Frontmatter total_terms mismatch");
if (bootMeta.bespoke_count !== bootBespoke) throw new Error(`[bootstrap] Frontmatter bespoke_count (${bootMeta.bespoke_count}) !== parsed (${bootBespoke})`);
if (bootMeta.original_count !== bootOriginal) throw new Error("[bootstrap] Frontmatter original_count mismatch");

// Hub-wide: 360 + 500 = 860, no duplicate ids across collections
const hubIds = new Set(terms.map((t) => t.id));
for (const t of bootTerms) {
  if (hubIds.has(t.id)) throw new Error(`[hub] Duplicate id across collections: ${t.id}`);
  hubIds.add(t.id);
}
const hubDomainKeys = new Set([...meta.domains.map((d) => d.key), ...bootMeta.domains.map((d) => d.key)]);
if (hubDomainKeys.size !== meta.domains.length + bootMeta.domains.length) throw new Error("[hub] Domain keys collide across collections");
if (hubIds.size !== 860) throw new Error(`[hub] Expected 860 unique terms, got ${hubIds.size}`);

const bootOutput = {
  meta: {
    schema_version: bootMeta.schema_version,
    title: bootMeta.title,
    collection: bootMeta.collection,
    updated_at: bootMeta.updated_at,
    total_terms: bootTerms.length,
    bespoke_count: bootBespoke,
    template_count: bootTerms.length - bootBespoke,
    original_count: bootOriginal,
    source: bootMeta.source,
    domains: bootMeta.domains
  },
  terms: bootTerms
};
const bootJson = JSON.stringify(bootOutput, null, 2) + "\n";
fs.writeFileSync(BOOT_OUT_SRC, bootJson, "utf8");
fs.writeFileSync(BOOT_OUT_PUB, bootJson, "utf8");

console.log(`[sync:ssot] OK — bootstrap ${bootTerms.length} terms, 0 duplicates, ${bootBespoke} bespoke + ${bootTerms.length - bootBespoke} template visuals, ${bootOriginal} original`);
console.log("[sync:ssot] Bootstrap domain counts:", Object.fromEntries(bootDomainCounts));
console.log(`[sync:ssot] HUB OK — ${terms.length} UX/UI + ${bootTerms.length} bootstrap = ${hubIds.size} terms, 0 duplicate ids, ${hubDomainKeys.size} domains`);
