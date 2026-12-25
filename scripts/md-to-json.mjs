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
