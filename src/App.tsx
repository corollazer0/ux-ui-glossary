import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, Check, ExternalLink, FileCode2, FileText, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import rawGlossary from "./data/glossary.json";
import rawBootstrap from "./data/bootstrap-glossary.json";
import { BootstrapData, BootstrapTerm, CollectionKey, GlossaryData, GlossaryTerm, HubItem, ViewMode } from "./types";
import { BootstrapCard } from "./components/bootstrap/BootstrapCard";
import { BootstrapDetailModal } from "./components/bootstrap/BootstrapDetailModal";
import { TermCard } from "./components/TermCard";
import { TermDetailModal } from "./components/TermDetailModal";

const glossary = rawGlossary as GlossaryData;
const bootstrap = rawBootstrap as BootstrapData;
const UX_COUNT = glossary.meta.total_terms;
const BOOT_COUNT = bootstrap.meta.total_terms;
const HUB_COUNT = UX_COUNT + BOOT_COUNT;
const COLLECTIONS: { key: CollectionKey; label: string; count: number }[] = [
  { key: "all", label: "전체", count: HUB_COUNT },
  { key: "uxui", label: "UX·UI 동적 카드", count: UX_COUNT },
  { key: "bootstrap", label: "부트스트래핑 용어집", count: BOOT_COUNT }
];
const ALL_ITEMS: HubItem[] = [
  ...glossary.terms.map((t): HubItem => ({ collection: "uxui", id: t.id, domain: t.domain, ux: t })),
  ...bootstrap.terms.map((t): HubItem => ({ collection: "bootstrap", id: t.id, domain: t.domain, boot: t }))
];

function readCollectionFromHash(): CollectionKey {
  if (typeof window === "undefined") return "all";
  const h = window.location.hash.replace(/^#/, "");
  return h === "uxui" || h === "bootstrap" ? h : "all";
}

function itemTerm(it: HubItem): string {
  return it.collection === "uxui" ? it.ux.term : it.boot.term;
}

function matchesQuery(it: HubItem, q: string): boolean {
  if (!q) return true;
  if (it.collection === "uxui") {
    const t = it.ux;
    return (
      t.term.toLowerCase().includes(q) ||
      t.ko.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q) ||
      t.subdomain.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.prompt.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }
  const t = it.boot;
  return (
    t.term.toLowerCase().includes(q) ||
    t.ko.toLowerCase().includes(q) ||
    t.id.toLowerCase().includes(q) ||
    t.subdomain.toLowerCase().includes(q) ||
    t.domain_ko.toLowerCase().includes(q) ||
    t.summary.toLowerCase().includes(q) ||
    t.why.toLowerCase().includes(q) ||
    t.prompt.toLowerCase().includes(q) ||
    t.labels.some((l) => l.toLowerCase().includes(q)) ||
    t.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

function recommendedScore(it: HubItem): number {
  if (it.collection === "uxui") {
    const t = it.ux;
    return (t.visual_archetype.startsWith("bespoke-") ? 4 : 0) + (t.leverage === "high" ? 2 : 0) + (t.has_as_is_to_be ? 1 : 0);
  }
  const t = it.boot;
  return (t.bespoke ? 4 : 0) + (t.original ? 2 : 0);
}
const PAGE_SIZE = 24;
const QUICK_QUERIES = ["unslop", "CLS", "스켈레톤", "모달", "피츠", "멱등성", "coyote", "hitstop", "RAG", "ControlNet"];
const REPO_URL = "https://github.com/corollazer0/ux-ui-glossary";

type SortMode = "recommended" | "domain" | "alpha";

export function App() {
  const [collection, setCollection] = useState<CollectionKey>(readCollectionFromHash);
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState<string>("all");
  const [onlyAsIsToBe, setOnlyAsIsToBe] = useState(false);
  const [globalMode, setGlobalMode] = useState<ViewMode>("to_be");
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [selectedBoot, setSelectedBoot] = useState<BootstrapTerm | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const domainMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const d of glossary.meta.domains) m.set(d.key, d.ko);
    return m;
  }, []);

  const bootDomainMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const d of bootstrap.meta.domains) m.set(d.key, d.ko);
    return m;
  }, []);

  const bootTermMap = useMemo(() => {
    const m = new Map<string, BootstrapTerm>();
    for (const t of bootstrap.terms) m.set(t.id, t);
    return m;
  }, []);

  // Domain pills adapt to the selected collection (17 / 12 / 5)
  const visibleDomains = useMemo(() => {
    const ux = glossary.meta.domains.map((d) => ({ key: d.key, ko: d.ko, description: d.description, collection: "uxui" as const }));
    const bt = bootstrap.meta.domains.map((d) => ({ key: d.key, ko: d.ko, description: d.description, collection: "bootstrap" as const }));
    if (collection === "uxui") return ux;
    if (collection === "bootstrap") return bt;
    return [...ux, ...bt];
  }, [collection]);

  const selectCollection = (next: CollectionKey) => {
    setCollection(next);
    setActiveDomain("all");
    if (next === "bootstrap") setOnlyAsIsToBe(false);
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", next === "all" ? window.location.pathname + window.location.search : "#" + next);
    }
  };

  useEffect(() => {
    const onHash = () => {
      const next = readCollectionFromHash();
      setCollection(next);
      setActiveDomain("all");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const termMap = useMemo(() => {
    const m = new Map<string, GlossaryTerm>();
    for (const t of glossary.terms) m.set(t.id, t);
    return m;
  }, []);

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !selectedTerm && !selectedBoot) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedTerm, selectedBoot]);

  // Back-to-top threshold visibility
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, activeDomain, onlyAsIsToBe, sortMode, collection]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const copyText = async (text: string, ko: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`'${ko}' 프롬프트 복사됨 ✓`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`'${ko}' 프롬프트 복사됨 ✓`);
    }
  };

  const handleCopyPrompt = (term: GlossaryTerm) =>
    copyText(`[${term.term} / ${term.ko}] ${term.prompt}`, term.ko);
  const handleCopyBootPrompt = (term: BootstrapTerm) =>
    copyText(`[${term.term} / ${term.ko}] ${term.prompt}`, term.ko);

  // Items in the selected collection, after query + AS-IS filter (used for domain pill counts)
  const baseMatchedItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ITEMS.filter((it) => {
      if (collection !== "all" && it.collection !== collection) return false;
      if (onlyAsIsToBe && collection !== "bootstrap") {
        if (it.collection !== "uxui" || !it.ux.has_as_is_to_be) return false;
      }
      return matchesQuery(it, q);
    });
  }, [query, onlyAsIsToBe, collection]);

  const domainCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of baseMatchedItems) {
      counts.set(it.domain, (counts.get(it.domain) || 0) + 1);
    }
    return counts;
  }, [baseMatchedItems]);

  const filteredItems = useMemo(() => {
    const list = activeDomain === "all" ? baseMatchedItems : baseMatchedItems.filter((it) => it.domain === activeDomain);
    const copy = [...list];
    if (sortMode === "recommended") {
      if (collection === "all" && activeDomain === "all") {
        // Round-robin across the 17 domains so both collections appear from the first screen
        const order = [...glossary.meta.domains.map((d) => d.key), ...bootstrap.meta.domains.map((d) => d.key)];
        const groups = order.map((k) =>
          copy.filter((it) => it.domain === k).sort((a, b) => recommendedScore(b) - recommendedScore(a))
        );
        const out: HubItem[] = [];
        for (let i = 0; out.length < copy.length; i++) {
          for (const g of groups) if (i < g.length) out.push(g[i]);
        }
        return out;
      }
      copy.sort((a, b) => recommendedScore(b) - recommendedScore(a));
    } else if (sortMode === "alpha") {
      copy.sort((a, b) => itemTerm(a).localeCompare(itemTerm(b)));
    }
    return copy;
  }, [baseMatchedItems, activeDomain, sortMode, collection]);

  const filteredTerms = filteredItems;
  const visibleItems = filteredItems.slice(0, visibleCount);
  const remaining = Math.max(0, filteredTerms.length - visibleItems.length);
  const hasActiveFilters = Boolean(query.trim() || activeDomain !== "all" || onlyAsIsToBe || collection !== "all");

  const resetFilters = () => {
    setQuery("");
    setActiveDomain("all");
    setOnlyAsIsToBe(false);
    selectCollection("all");
  };

  const activeDomainInfo = activeDomain === "all" ? undefined : visibleDomains.find((d) => d.key === activeDomain);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      {/* Skip to Main Content Link (WCAG 2.4.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        본문으로 바로가기
      </a>

      {/* Clean Unslopped Hero Header */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-indigo-600">
                <span>AI Prompt Glossary Hub</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-slate-500">SSOT v{glossary.meta.schema_version}</span>
              </div>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                AI 프롬프트 엔트로피를 줄이는 용어집 허브 · 860
              </h1>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                모호한 형용사 대신 정확한 전문 용어로 AI에게 한 번에 지시하세요.
                UX·UI 카드는 <strong className="font-semibold text-slate-800">AS-IS ↔ TO-BE</strong> 변화를, 부트스트래핑 카드는 개념도 애니메이션을 직접 눌러 보고 프롬프트를 바로 복사할 수 있습니다.
              </p>
            </div>

            {/* Hairline-divided KPI stats + SSOT links */}
            <div className="flex flex-col gap-3 sm:items-end">
              <div className="inline-grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200/80 bg-slate-50/70 py-2">
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">전체 용어</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-slate-900">{HUB_COUNT}</div>
                </div>
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">UX·UI</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-indigo-600">{UX_COUNT}</div>
                </div>
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">부트스트래핑</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-slate-900">{BOOT_COUNT}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium">
                <a
                  href={`${REPO_URL}/blob/main/GLOSSARY.md`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>GLOSSARY.md (SSOT)</span>
                </a>
                <a
                  href={REPO_URL + "/blob/main/BOOTSTRAP_GLOSSARY.md"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>BOOTSTRAP_GLOSSARY.md</span>
                </a>
                <a
                  href="./data/glossary.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>glossary.json</span>
                </a>
                <a
                  href="./data/bootstrap-glossary.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>bootstrap-glossary.json</span>
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Top-level Collection Switcher */}
          <div
            role="tablist"
            aria-label="용어집 컬렉션 선택"
            className="mt-5 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:inline-grid sm:w-auto"
          >
            {COLLECTIONS.map((c) => {
              const active = collection === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectCollection(c.key)}
                  className={
                    "inline-flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-1.5 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 sm:flex-row sm:gap-1.5 sm:px-4 " +
                    (active ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/80" : "text-slate-500 hover:text-slate-800")
                  }
                >
                  <span className="text-[12px] font-semibold leading-tight sm:text-[13px]">{c.label}</span>
                  <span className={"font-mono text-[11px] tabular-nums " + (active ? "text-indigo-600" : "text-slate-400")}>({c.count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Sticky Compact Search + Filter + Domain Rail */}
      <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 space-y-2.5">
          {/* Row 1: Search + Global Switch + Filter Toggle */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={HUB_COUNT + "개 용어 검색 (예: CLS, 스켈레톤, 멱등성, coyote time, RAG)"}
                aria-label="용어 검색"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-14 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="검색어 지우기"
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
                  /
                </kbd>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {collection !== "bootstrap" && (
              <>
              {/* Global AS-IS / TO-BE Segmented Switch */}
              <div
                className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5"
                role="group"
                aria-label="전체 카드 기본 상태 전환"
              >
                <button
                  type="button"
                  aria-pressed={globalMode === "as_is"}
                  onClick={() => setGlobalMode("as_is")}
                  className={`rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-all ${
                    globalMode === "as_is"
                      ? "bg-white text-rose-600 shadow-2xs ring-1 ring-slate-200/80"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  전체 AS-IS
                </button>
                <button
                  type="button"
                  aria-pressed={globalMode === "to_be"}
                  onClick={() => setGlobalMode("to_be")}
                  className={`rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-all ${
                    globalMode === "to_be"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  전체 TO-BE
                </button>
              </div>

              {/* AS-IS ↔ TO-BE Only Filter */}
              <button
                type="button"
                aria-pressed={onlyAsIsToBe}
                onClick={() => setOnlyAsIsToBe((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  onlyAsIsToBe
                    ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AS-IS↔TO-BE 비교만</span>
              </button>
              </>
              )}

              {/* Sort */}
              <select
                aria-label="정렬 기준"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="recommended">추천순 (핵심 우선)</option>
                <option value="domain">도메인순</option>
                <option value="alpha">알파벳순 (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Single-Row Horizontally Scrollable Domain Pill Rail with Right Fade Cue */}
          <div className="relative">
            <nav
              aria-label="분야 탭"
              role="tablist"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 pr-8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDomain === "all"}
                onClick={() => setActiveDomain("all")}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  activeDomain === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                }`}
              >
                <span>전체</span>
                <span className={`font-mono text-[11px] tabular-nums ${activeDomain === "all" ? "text-slate-300" : "text-slate-400"}`}>
                  {baseMatchedItems.length}
                </span>
              </button>

              {visibleDomains.map((d, di) => {
                const count = domainCounts.get(d.key) || 0;
                const firstBoot = collection === "all" && d.collection === "bootstrap" && (di === 0 || visibleDomains[di - 1].collection !== "bootstrap");
                const active = activeDomain === d.key;
                return (
                  <React.Fragment key={d.key}>
                  {firstBoot && <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-slate-200" />}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDomain(d.key)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                      active
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                    }`}
                  >
                    <span>{d.ko}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? "text-indigo-200" : "text-slate-400"}`}>
                      {count}
                    </span>
                  </button>
                  </React.Fragment>
                );
              })}
            </nav>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-white/95 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 scroll-mt-24">
        {/* Quick-Start Chips + Live Count Bar */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[12px] font-medium text-slate-400 mr-1">추천 검색:</span>
            {QUICK_QUERIES.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setQuery(kw)}
                className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11.5px] font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[12.5px] text-slate-500" aria-live="polite">
            <span>
              {COLLECTIONS.find((c) => c.key === collection)?.label}{" "}
              <strong className="font-semibold tabular-nums text-slate-900">
                {collection === "all" ? HUB_COUNT : collection === "uxui" ? UX_COUNT : BOOT_COUNT}
              </strong>개 중{" "}

              <strong className="font-semibold tabular-nums text-indigo-600">{filteredTerms.length}</strong>개 일치
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11.5px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>필터 초기화</span>
              </button>
            )}
          </div>
        </div>

        {/* Active Domain Context Note */}
        {activeDomain !== "all" && (
          <div className="mb-5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[13px] text-slate-600">
            <strong className="font-semibold text-slate-900">{activeDomainInfo?.ko}</strong>
            <span className="mx-2 text-slate-300">|</span>
            <span>{activeDomainInfo?.description}</span>
          </div>
        )}

        {/* Cards Grid or Zero-Results Recovery */}
        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-slate-900">일치하는 용어가 없어요</p>
            <p className="mt-1.5 text-[13.5px] text-slate-500">
              검색어 조건을 완화하거나 적용된 필터를 초기화해 보세요.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-[13px] font-semibold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>필터 모두 초기화</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleItems.map((item) =>
                item.collection === "uxui" ? (
                  <TermCard
                    key={item.id}
                    term={item.ux}
                    domainKo={domainMap.get(item.domain) ?? item.domain}
                    globalMode={globalMode}
                    onCopyPrompt={handleCopyPrompt}
                    onOpenDetail={setSelectedTerm}
                  />
                ) : (
                  <BootstrapCard
                    key={item.id}
                    term={item.boot}
                    domainKo={bootDomainMap.get(item.domain) ?? item.domain}
                    onCopyPrompt={handleCopyBootPrompt}
                    onOpenDetail={setSelectedBoot}
                  />
                )
              )}
            </div>

            {/* Chunked Pagination / Load More */}
            {remaining > 0 && (
              <div className="mt-8 flex flex-col items-center gap-2">
                <p className="text-[12.5px] tabular-nums text-slate-500">
                  {visibleItems.length} / {filteredTerms.length}개 표시 중
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                    className="rounded-xl bg-slate-900 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition active:scale-[0.98] hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                  >
                    {Math.min(PAGE_SIZE, remaining)}개 더 보기 (남은 {remaining}개)
                  </button>
                  {remaining > PAGE_SIZE && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredTerms.length)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      전체 펼치기
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-[12.5px] text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>AI 프롬프트 용어집 허브 860 · SSOT Markdown (GLOSSARY.md + BOOTSTRAP_GLOSSARY.md) 자동 동기화</span>
          <span>업데이트: {glossary.meta.updated_at} · corollazer0/ux-ui-glossary</span>
        </div>
      </footer>

      {/* Detail Modal (Single, Never Nested) */}
      <TermDetailModal
        term={selectedTerm}
        domainMap={domainMap}
        termMap={termMap}
        globalMode={globalMode}
        onClose={() => setSelectedTerm(null)}
        onSelectTerm={(next) => setSelectedTerm(next)}
        onCopyPrompt={handleCopyPrompt}
      />

      <BootstrapDetailModal
        term={selectedBoot}
        domainMap={bootDomainMap}
        termMap={bootTermMap}
        onClose={() => setSelectedBoot(null)}
        onSelectTerm={(next) => setSelectedBoot(next)}
        onCopyPrompt={handleCopyBootPrompt}
      />

      {/* Non-Blocking Toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
      >
        {toastMsg && (
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-[13px] font-medium text-white shadow-lg">
            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>

      {/* Threshold-Triggered Back-to-Top */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="맨 위로 이동"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md backdrop-blur-xs transition hover:bg-slate-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default App;
