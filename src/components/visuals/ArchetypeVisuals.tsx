import React, { useState } from "react";
import { GlossaryTerm, ViewMode } from "../../types";

interface ArchetypeProps {
  term: GlossaryTerm;
  mode: ViewMode;
}

function hashId(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

const ACCENTS = [
  { bg: "bg-indigo-600", soft: "bg-indigo-50 text-indigo-700 ring-indigo-200", ring: "ring-indigo-500", text: "text-indigo-600" },
  { bg: "bg-blue-600", soft: "bg-blue-50 text-blue-700 ring-blue-200", ring: "ring-blue-500", text: "text-blue-600" },
  { bg: "bg-emerald-600", soft: "bg-emerald-50 text-emerald-700 ring-emerald-200", ring: "ring-emerald-500", text: "text-emerald-600" },
  { bg: "bg-violet-600", soft: "bg-violet-50 text-violet-700 ring-violet-200", ring: "ring-violet-500", text: "text-violet-600" },
  { bg: "bg-sky-600", soft: "bg-sky-50 text-sky-700 ring-sky-200", ring: "ring-sky-500", text: "text-sky-600" }
];

export const ArchetypeVisual: React.FC<ArchetypeProps> = ({ term, mode }) => {
  const isToBe = mode === "to_be";
  const h = hashId(term.id);
  const accent = ACCENTS[h % ACCENTS.length];
  const shortKo = term.ko.split("(")[0].trim().slice(0, 14);
  const shortEn = term.term.split("(")[0].trim().slice(0, 20);
  const [pulseState, setPulseState] = useState(false);

  switch (term.visual_archetype) {
    /* 1. Grid & Spacing */
    case "arch-grid-spacing": {
      const cols = h % 2 === 0 ? "grid-cols-3" : "grid-cols-2";
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5 transition-all duration-200">
          <div className="mb-1.5 flex items-center justify-between text-[9px] text-slate-400">
            <span className="font-mono">{term.subdomain}</span>
            <span className={`font-semibold ${isToBe ? "text-emerald-600" : "text-rose-500"}`}>
              {isToBe ? "8pt 정렬" : "불균일 간격"}
            </span>
          </div>
          <div className={`grid ${cols} transition-all duration-300 ${isToBe ? "gap-2" : "gap-0.5"}`}>
            {[0, 1, 2, 3].slice(0, h % 2 === 0 ? 3 : 4).map((i) => (
              <div
                key={i}
                className={`rounded border transition-all duration-300 ${
                  isToBe
                    ? `border-slate-200 bg-slate-50 p-2 ${i === 0 && h % 3 === 0 ? "col-span-2 bg-indigo-50/50 border-indigo-200" : ""}`
                    : `border-slate-300 bg-slate-100 ${i % 2 === 0 ? "p-1 mt-1" : "p-2.5"}`
                }`}
              >
                <div className={`h-1.5 rounded ${isToBe ? "w-2/3 bg-slate-400" : "w-full bg-slate-300"}`} />
                <div className="mt-1 h-1 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* 2. Typography */
    case "arch-typography":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3 transition-all duration-200">
          <div className="text-[8.5px] font-medium uppercase tracking-wider text-slate-400">
            {isToBe ? term.subdomain : "flat text"}
          </div>
          <div
            className={`mt-1 transition-all duration-200 ${
              isToBe
                ? "text-[12px] font-semibold leading-tight tracking-tight text-slate-900"
                : "text-[11px] font-normal leading-none tracking-widest text-slate-700"
            }`}
          >
            {shortKo}
          </div>
          <p
            className={`mt-1.5 transition-all duration-200 ${
              isToBe
                ? "text-[10px] leading-relaxed text-slate-600 line-clamp-2"
                : "text-[10px] leading-tight text-slate-900 break-all line-clamp-2"
            }`}
          >
            {isToBe ? "크기·굵기·명도 대비와 어절 줄바꿈으로 편안한 읽기 리듬을 만듭니다." : "크기굵기명도구분없이긴문장이음절중간에서잘리며빽빽하게이어집니다."}
          </p>
        </div>
      );

    /* 3. Color & Contrast */
    case "arch-color-contrast":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5 transition-all duration-200">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-medium text-slate-500">{shortEn}</span>
            <span className={`rounded px-1.5 py-0.5 font-mono text-[8.5px] ${isToBe ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
              {isToBe ? "AA 7.2:1" : "2.1:1 미달"}
            </span>
          </div>
          <div className="mt-2 flex gap-1.5">
            {isToBe ? (
              <>
                <div className="h-7 flex-[6] rounded-md border border-slate-200 bg-slate-50 flex items-center justify-center text-[9px] text-slate-600">60%</div>
                <div className="h-7 flex-[3] rounded-md bg-slate-200 flex items-center justify-center text-[9px] text-slate-700">30%</div>
                <div className={`h-7 flex-[1.5] rounded-md ${accent.bg} flex items-center justify-center text-[9px] font-semibold text-white`}>10%</div>
              </>
            ) : (
              <>
                <div className="h-7 flex-1 rounded-md bg-fuchsia-500 flex items-center justify-center text-[9px] text-pink-200">원색</div>
                <div className="h-7 flex-1 rounded-md bg-cyan-400 flex items-center justify-center text-[9px] text-white">과잉</div>
                <div className="h-7 flex-1 rounded-md bg-amber-400 flex items-center justify-center text-[9px] text-yellow-100">충돌</div>
              </>
            )}
          </div>
        </div>
      );

    /* 4. Elevation & Surface */
    case "arch-elevation-surface":
      return (
        <div className="relative flex h-[102px] w-full max-w-[260px] items-center justify-center rounded-lg bg-slate-100/80 p-3">
          <div
            className={`w-full rounded-xl bg-white p-3 transition-all duration-300 ${
              isToBe
                ? "border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_8px_20px_-6px_rgba(15,23,42,0.08)]"
                : "border-2 border-slate-500 shadow-[0_6px_14px_rgba(0,0,0,0.32)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-semibold text-slate-900">{shortKo}</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[8.5px] text-slate-500">
                {isToBe ? "1px hairline" : "heavy box"}
              </span>
            </div>
            <div className="mt-2 h-2 w-3/4 rounded bg-slate-100" />
          </div>
        </div>
      );

    /* 5. Navigation & IA */
    case "arch-nav-structure":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center gap-1 border-b border-slate-100 pb-2">
            {(isToBe ? ["개요", "지표 (4)", "설정"] : ["메뉴1", "기타", "더보기"]).map((t, i) => (
              <span
                key={t}
                className={`rounded-md px-2 py-1 text-[9.5px] transition-all ${
                  i === 1 && isToBe
                    ? `font-semibold ${accent.soft} ring-1`
                    : i === 1
                    ? "text-slate-600"
                    : "text-slate-400"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[9px] text-slate-500">
            <span>{isToBe ? "홈 › 워크스페이스 › 지표" : "위치 표시 없음"}</span>
            <span className="font-mono text-[8.5px] text-slate-400">{term.subdomain}</span>
          </div>
        </div>
      );

    /* 6. Form & Input */
    case "arch-form-input":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          {isToBe && <div className="mb-1 text-[9.5px] font-semibold text-slate-700">{shortKo}</div>}
          <div
            className={`flex items-center justify-between rounded-md border px-2 py-1.5 text-[10px] transition-all ${
              isToBe
                ? "border-emerald-400 bg-white text-slate-800 ring-2 ring-emerald-500/15"
                : "border-rose-400 bg-rose-50/40 text-slate-400"
            }`}
          >
            <span>{isToBe ? "010-1234-5678" : "하이픈 없이 입력"}</span>
            <span className={isToBe ? "text-emerald-600 font-bold" : "text-rose-500 font-bold"}>
              {isToBe ? "✓" : "!"}
            </span>
          </div>
          <div className={`mt-1 text-[9px] ${isToBe ? "text-emerald-700" : "text-rose-600"}`}>
            {isToBe ? "자동 포맷 적용 · 즉시 검증 완료" : "Error 422: Invalid format"}
          </div>
        </div>
      );

    /* 7. Button & CTA */
    case "arch-button-cta":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-2 text-[9.5px] text-slate-500">{shortKo}</div>
          <div className="flex items-center justify-end gap-1.5">
            <span
              className={`rounded-md px-2.5 py-1 text-[10px] font-medium transition-all ${
                isToBe
                  ? "text-slate-600 hover:bg-slate-100"
                  : "bg-slate-800 text-white"
              }`}
            >
              취소
            </span>
            <span
              className={`rounded-md px-2.5 py-1 text-[10px] font-semibold text-white transition-all ${
                isToBe ? accent.bg : "bg-slate-800"
              }`}
            >
              {isToBe ? "변경사항 저장" : "확인"}
            </span>
          </div>
        </div>
      );

    /* 8. Modal & Overlay */
    case "arch-modal-overlay":
      return (
        <div className="relative flex h-[104px] w-full max-w-[260px] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 p-2">
          <div className={`absolute inset-0 transition-all duration-200 ${isToBe ? "bg-slate-900/25 backdrop-blur-[1px]" : "bg-transparent"}`} />
          <div
            className={`relative z-10 w-[205px] rounded-lg bg-white p-2.5 transition-all duration-200 ${
              isToBe ? "border border-slate-200 shadow-lg scale-100" : "border border-slate-300 shadow-none scale-95"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-900 truncate">{shortKo}</span>
              <span className="text-[10px] text-slate-400">{isToBe ? "×" : ""}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[9px] text-slate-500">
              <span>{isToBe ? "ESC · 배경 클릭 닫기" : "탈출구 불명확"}</span>
              <span className={`rounded px-1.5 py-0.5 text-[8.5px] font-medium ${isToBe ? accent.soft : "bg-slate-200 text-slate-600"}`}>
                {isToBe ? "Popover/Sheet" : "Blocking"}
              </span>
            </div>
          </div>
        </div>
      );

    /* 9. Feedback & Toast */
    case "arch-feedback-toast":
      return (
        <div className="flex w-full max-w-[260px] flex-col gap-2">
          {isToBe ? (
            <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2 text-[10px] text-white shadow-md">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-400">✓</span>
                <span>항목이 처리되었습니다</span>
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPulseState((v) => !v);
                }}
                className="font-semibold text-indigo-300 hover:text-indigo-200"
              >
                {pulseState ? "복구됨" : "실행 취소"}
              </button>
            </div>
          ) : (
            <div className="rounded-lg border border-slate-300 bg-white p-2.5 text-center shadow-sm">
              <div className="text-[10px] font-medium text-slate-700">window.alert() 차단 팝업</div>
              <div className="mt-1.5 inline-block rounded bg-slate-200 px-2 py-0.5 text-[9px] text-slate-700">확인</div>
            </div>
          )}
        </div>
      );

    /* 10. Empty & Error State */
    case "arch-empty-error":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-dashed border-slate-300 bg-white p-3 text-center">
          {isToBe ? (
            <>
              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-[11px] text-indigo-600">+</div>
              <div className="mt-1 text-[10.5px] font-semibold text-slate-800">{shortKo}</div>
              <div className="mt-1.5 inline-block rounded-md bg-slate-900 px-2.5 py-0.5 text-[9.5px] font-medium text-white">
                복구 · 시작하기
              </div>
            </>
          ) : (
            <div className="py-3 text-[10px] text-slate-400">데이터 없음 (0)</div>
          )}
        </div>
      );

    /* 11. Loading & Performance */
    case "arch-loading-perf":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3">
          {isToBe ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="font-medium text-slate-700">{shortKo}</span>
                <span className="font-mono text-indigo-600 tabular-nums">68%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full w-2/3 rounded-full ${accent.bg} transition-all duration-300`} />
              </div>
              <div className="flex gap-1.5">
                <div className="skeleton-shimmer h-2 flex-[3] rounded" />
                <div className="skeleton-shimmer h-2 flex-[2] rounded" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-2.5 text-slate-400">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500" />
              <span className="mt-1.5 text-[9px]">기약 없는 무한 로딩…</span>
            </div>
          )}
        </div>
      );

    /* 12. Motion & Physics */
    case "arch-motion-physics":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between text-[9px]">
            <span className="font-medium text-slate-600">{isToBe ? "Ease-Out / Spring 180ms" : "Linear 700ms"}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPulseState((v) => !v);
              }}
              className="rounded bg-slate-100 px-1.5 py-0.5 text-[8.5px] font-medium text-slate-700 hover:bg-slate-200"
            >
              움직임 테스트
            </button>
          </div>
          <div className="relative h-5 w-full rounded-full bg-slate-100 p-0.5">
            <div
              className={`h-4 w-10 rounded-full ${isToBe ? accent.bg : "bg-slate-400"} ${
                isToBe ? "transition-transform duration-200 ease-out" : "transition-transform duration-700 ease-linear"
              }`}
              style={{ transform: pulseState ? "translateX(185px)" : "translateX(0px)" }}
            />
          </div>
        </div>
      );

    /* 13. Microcopy */
    case "arch-microcopy":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3 text-left">
          <div className="flex items-center justify-between text-[8.5px] text-slate-400">
            <span>{term.subdomain}</span>
            <span className={isToBe ? "text-emerald-600 font-semibold" : "text-rose-500 font-semibold"}>
              {isToBe ? "명확·직설" : "모호·장황"}
            </span>
          </div>
          <div className={`mt-1.5 text-[10.5px] leading-snug ${isToBe ? "font-semibold text-slate-900" : "text-slate-500"}`}>
            {isToBe ? `✓ ${term.to_be.slice(0, 38)}…` : `✕ ${term.as_is.slice(0, 38)}…`}
          </div>
        </div>
      );

    /* 14. Mobile & Touch */
    case "arch-mobile-touch":
      return (
        <div className="flex h-[106px] w-[150px] flex-col justify-between overflow-hidden rounded-xl border-2 border-slate-300 bg-white p-2 shadow-xs">
          <div className="flex items-center justify-between text-[8px] text-slate-400">
            <span>9:41</span>
            <span>{isToBe ? "44px+ 엄지영역" : "상단 오터치"}</span>
          </div>
          {!isToBe ? (
            <div className="flex gap-1">
              <span className="rounded bg-slate-200 px-1 py-0.5 text-[7.5px]">버튼1</span>
              <span className="rounded bg-slate-200 px-1 py-0.5 text-[7.5px]">버튼2</span>
              <span className="rounded bg-slate-200 px-1 py-0.5 text-[7.5px]">버튼3</span>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="h-2 w-2/3 rounded bg-slate-100" />
              <div className={`rounded-lg ${accent.bg} py-1.5 text-center text-[9.5px] font-semibold text-white`}>
                한 손 엄지 CTA
              </div>
            </div>
          )}
          <div className="mx-auto h-1 w-10 rounded-full bg-slate-300" />
        </div>
      );

    /* 15. Accessibility Control */
    case "arch-a11y-control":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-mono text-slate-500">{isToBe ? "role + aria-*" : "div onClick"}</span>
            <span className={`rounded px-1.5 py-0.5 font-semibold ${isToBe ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
              {isToBe ? "WCAG AA ✓" : "접근 불가"}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium ${isToBe ? "bg-amber-50 text-amber-800 ring-1 ring-amber-300" : "bg-rose-500 text-white"}`}>
              {isToBe ? "⚠ 주의: 지연됨" : "●"}
            </span>
            <span className="text-[9.5px] text-slate-500">
              {isToBe ? "색상+아이콘+라벨" : "색상 단독 의존"}
            </span>
          </div>
        </div>
      );

    /* 16. Data Display */
    case "arch-data-display":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5 text-[10px]">
          <div className="grid grid-cols-2 border-b border-slate-100 pb-1 text-[8.5px] font-medium text-slate-400">
            <span>항목</span>
            <span className={isToBe ? "text-right" : "text-left"}>금액 (KRW)</span>
          </div>
          {[
            ["구독료", "12,800"],
            ["사용량", "1,480,000"]
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-2 py-1 text-slate-700">
              <span>{k}</span>
              <span className={isToBe ? "text-right font-semibold tabular-nums text-slate-900" : "text-left text-slate-500"}>
                {v}
              </span>
            </div>
          ))}
        </div>
      );

    /* 17. Search & Filter */
    case "arch-search-filter":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[9.5px] text-slate-500">
            <span>🔍 {isToBe ? "CLS, 스켈레톤 검색…" : "검색어 입력"}</span>
            {isToBe && <kbd className="rounded bg-white px-1 font-mono text-[8px] text-slate-400 ring-1 ring-slate-200">⌘K</kbd>}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {isToBe ? (
              <>
                <span className={`rounded-full px-2 py-0.5 text-[8.5px] font-medium ring-1 ${accent.soft}`}>AS-IS만 ×</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[8.5px] text-slate-600">42건 일치</span>
              </>
            ) : (
              <span className="text-[8.5px] text-slate-400">적용된 필터 확인 불가</span>
            )}
          </div>
        </div>
      );

    /* 18. Cognitive Laws */
    case "arch-cognitive-law":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-semibold text-slate-800">{shortKo}</span>
            <span className="font-mono text-[8.5px] text-indigo-600">{isToBe ? "적용됨" : "미적용"}</span>
          </div>
          <div className="mt-2 space-y-1">
            <div className="flex items-center justify-between text-[8.5px] text-slate-500">
              <span>{isToBe ? "진행률 · 청킹 완료" : "인지 부하 과다"}</span>
              <span className="tabular-nums font-semibold">{isToBe ? "75%" : "0%"}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full transition-all duration-300 ${isToBe ? `w-3/4 ${accent.bg}` : "w-1/6 bg-rose-400"}`} />
            </div>
          </div>
        </div>
      );

    /* 19. Conversion & Trust */
    case "arch-conversion-trust":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-semibold text-slate-900">{shortKo}</span>
            {isToBe && (
              <span className={`rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold ring-1 ${accent.soft}`}>투명 기준</span>
            )}
          </div>
          <div className="mt-1.5 rounded-md bg-slate-50 px-2 py-1.5 text-[9.5px] text-slate-600">
            {isToBe ? "✓ 숨겨진 비용 없음 · 언제든 1클릭 해지" : "✕ 마지막 단계에서 수수료 추가"}
          </div>
        </div>
      );

    /* 20. Affordance & Interactive State */
    case "arch-affordance-state":
    default:
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between text-[9px] text-slate-400">
            <span>{shortEn}</span>
            <span>{isToBe ? "명확한 단서" : "모호한 정적 UI"}</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            {["AS-IS", "TO-BE"].map((lbl, idx) => {
              const active = (idx === 1 && isToBe) || (idx === 0 && !isToBe);
              return (
                <span
                  key={lbl}
                  className={`flex-1 rounded-md py-1 text-center text-[9.5px] font-semibold transition-all ${
                    active
                      ? isToBe
                        ? `${accent.bg} text-white shadow-xs`
                        : "bg-slate-200 text-slate-700"
                      : "bg-slate-50 text-slate-400"
                  }`}
                >
                  {lbl}
                </span>
              );
            })}
          </div>
        </div>
      );
  }
};
