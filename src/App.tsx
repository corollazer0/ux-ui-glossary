import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, Check, ExternalLink, FileCode2, FileText, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import rawGlossary from "./data/glossary.json";
import { GlossaryData, GlossaryTerm, ViewMode } from "./types";
import { TermCard } from "./components/TermCard";
import { TermDetailModal } from "./components/TermDetailModal";

const glossary = rawGlossary as GlossaryData;
const PAGE_SIZE = 24;
const QUICK_QUERIES = ["unslop", "CLS", "스켈레톤", "모달", "피츠", "접근성", "엄지"];
const REPO_URL = "https://github.com/corollazer0/ux-ui-glossary";

type SortMode = "recommended" | "domain" | "alpha";

export function App() {
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState<string>("all");
  const [onlyAsIsToBe, setOnlyAsIsToBe] = useState(false);
  const [globalMode, setGlobalMode] = useState<ViewMode>("to_be");
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const domainMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const d of glossary.meta.domains) m.set(d.key, d.ko);
    return m;
  }, []);

  const termMap = useMemo(() => {
    const m = new Map<string, GlossaryTerm>();
    for (const t of glossary.terms) m.set(t.id, t);
    return m;
  }, []);

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !selectedTerm) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedTerm]);

  // Back-to-top threshold visibility
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, activeDomain, onlyAsIsToBe, sortMode]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const handleCopyPrompt = async (term: GlossaryTerm) => {
    const text = `[${term.term} / ${term.ko}] ${term.prompt}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`'${term.ko}' 프롬프트 복사됨 ✓`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`'${term.ko}' 프롬프트 복사됨 ✓`);
    }
  };

  // Filtered terms (for domain counts, compute query + onlyAsIsToBe matches first)
  const baseMatchedTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary.terms.filter((t) => {
      if (onlyAsIsToBe && !t.has_as_is_to_be) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.ko.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.subdomain.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.prompt.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, onlyAsIsToBe]);

  const domainCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of baseMatchedTerms) {
      counts.set(t.domain, (counts.get(t.domain) || 0) + 1);
    }
    return counts;
  }, [baseMatchedTerms]);

  const filteredTerms = useMemo(() => {
    const list =
      activeDomain === "all"
        ? baseMatchedTerms
        : baseMatchedTerms.filter((t) => t.domain === activeDomain);

    const copy = [...list];
    if (sortMode === "recommended") {
      copy.sort((a, b) => {
        const aBespoke = a.visual_archetype.startsWith("bespoke-") ? 2 : 0;
        const bBespoke = b.visual_archetype.startsWith("bespoke-") ? 2 : 0;
        if (bBespoke !== aBespoke) return bBespoke - aBespoke;
        const aLev = a.leverage === "high" ? 1 : 0;
        const bLev = b.leverage === "high" ? 1 : 0;
        if (bLev !== aLev) return bLev - aLev;
        return Number(b.has_as_is_to_be) - Number(a.has_as_is_to_be);
      });
    } else if (sortMode === "alpha") {
      copy.sort((a, b) => a.term.localeCompare(b.term));
    }
    return copy;
  }, [baseMatchedTerms, activeDomain, sortMode]);

  const visibleTerms = filteredTerms.slice(0, visibleCount);
  const remaining = Math.max(0, filteredTerms.length - visibleTerms.length);
  const hasActiveFilters = Boolean(query.trim() || activeDomain !== "all" || onlyAsIsToBe);

  const resetFilters = () => {
    setQuery("");
    setActiveDomain("all");
    setOnlyAsIsToBe(false);
  };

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
                <span>UX/UI Prompt Glossary</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-slate-500">SSOT v{glossary.meta.schema_version}</span>
              </div>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                AI 프롬프트 엔트로피를 줄이는 UX/UI 동적 용어집
              </h1>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                모호한 형용사 대신 정확한 UX/UI 전문 용어로 AI에게 한 번에 지시하세요.
                카드 안에서 <strong className="font-semibold text-slate-800">AS-IS ↔ TO-BE</strong> 변화를 직접 눌러 보고 프롬프트를 바로 복사할 수 있습니다.
              </p>
            </div>

            {/* Hairline-divided KPI stats + SSOT links */}
            <div className="flex flex-col gap-3 sm:items-end">
              <div className="inline-grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200/80 bg-slate-50/70 py-2">
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">전체 용어</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-slate-900">{glossary.meta.total_terms}</div>
                </div>
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">AS-IS 비교</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-indigo-600">{glossary.meta.as_is_to_be_count}</div>
                </div>
                <div className="px-3.5">
                  <div className="text-[10.5px] font-medium text-slate-500">분야</div>
                  <div className="mt-0.5 text-base font-bold tabular-nums text-slate-900">{glossary.meta.domains.length}</div>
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
                  href="./data/glossary.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>glossary.json</span>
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
                placeholder="360개 용어 검색 (예: CLS, 스켈레톤, 모달, unslop, 피츠)"
                aria-label="UX/UI 용어 검색"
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
              aria-label="UX/UI 12개 분야 탭"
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
                  {baseMatchedTerms.length}
                </span>
              </button>

              {glossary.meta.domains.map((d) => {
                const count = domainCounts.get(d.key) || 0;
                const active = activeDomain === d.key;
                return (
                  <button
                    key={d.key}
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
              총 <strong className="font-semibold tabular-nums text-slate-900">{glossary.meta.total_terms}</strong>개 중{" "}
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
            <strong className="font-semibold text-slate-900">{domainMap.get(activeDomain)}</strong>
            <span className="mx-2 text-slate-300">|</span>
            <span>{glossary.meta.domains.find((d) => d.key === activeDomain)?.description}</span>
          </div>
        )}

        {/* Cards Grid or Zero-Results Recovery */}
        {visibleTerms.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-slate-900">일치하는 UX/UI 용어가 없어요</p>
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
              {visibleTerms.map((term) => (
                <TermCard
                  key={term.id}
                  term={term}
                  domainKo={domainMap.get(term.domain) ?? term.domain}
                  globalMode={globalMode}
                  onCopyPrompt={handleCopyPrompt}
                  onOpenDetail={setSelectedTerm}
                />
              ))}
            </div>

            {/* Chunked Pagination / Load More */}
            {remaining > 0 && (
              <div className="mt-8 flex flex-col items-center gap-2">
                <p className="text-[12.5px] tabular-nums text-slate-500">
                  {visibleTerms.length} / {filteredTerms.length}개 표시 중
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
          <span>UX/UI 동적 용어집 360 · SSOT Markdown (`GLOSSARY.md`) 자동 동기화</span>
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
