import React, { useState } from "react";
import { ViewMode } from "../../types";

interface BespokeProps {
  archetype: string;
  mode: ViewMode;
}

export const BespokeVisual: React.FC<BespokeProps> = ({ archetype, mode }) => {
  const isToBe = mode === "to_be";
  const [liked, setLiked] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [showAdv, setShowAdv] = useState(false);
  const [clsLoaded, setClsLoaded] = useState(true);
  const [fittsHits, setFittsHits] = useState(0);
  const [focusIdx, setFocusIdx] = useState(1);

  switch (archetype) {
    /* #1 No Colored Left Borders */
    case "bespoke-left-border":
      return (
        <div className="w-full max-w-[260px] space-y-2 transition-all duration-200">
          {[
            { title: "API 응답 지연", meta: "평균 420ms · 서울 리전", bar: "border-l-amber-500" },
            { title: "결제 웹훅 정상", meta: "성공률 99.98%", bar: "border-l-emerald-500" }
          ].map((item, i) => (
            <div
              key={i}
              className={`rounded-lg bg-white px-3 py-2 transition-all duration-200 ${
                isToBe
                  ? "border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  : `border border-slate-200 border-l-4 ${item.bar} shadow-sm`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[11px] transition-all ${isToBe ? "font-semibold text-slate-900" : "font-medium text-slate-700"}`}>
                  {item.title}
                </span>
                {isToBe && i === 0 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
                )}
              </div>
              <p className={`mt-0.5 text-[10px] ${isToBe ? "text-slate-500" : "text-slate-600"}`}>{item.meta}</p>
            </div>
          ))}
        </div>
      );

    /* #2 Delete Extra Text */
    case "bespoke-delete-text":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-3 shadow-xs transition-all duration-200">
          <div className="text-[11px] font-semibold text-slate-900">팀원 초대</div>
          {!isToBe && (
            <p className="mt-0.5 text-[9.5px] leading-snug text-slate-500">
              아래 입력란에 초대할 동료의 회사 이메일 주소를 정확히 입력하시면 초대 메일이 발송됩니다.
            </p>
          )}
          <div className="mt-2">
            <div className="text-[9.5px] font-medium text-slate-700">이메일</div>
            <div className="mt-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] text-slate-400">
              alex@company.com
            </div>
            {!isToBe && (
              <p className="mt-1 text-[9px] text-slate-400">
                * 유효한 이메일 형식을 사용해 주세요. 스팸함을 확인해 주세요.
              </p>
            )}
          </div>
          <div className="mt-2.5 flex items-center justify-end gap-1.5">
            <span className="rounded-md bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-white">
              초대 보내기
            </span>
          </div>
        </div>
      );

    /* #3 Never Nest Modals (New event -> Add guests -> Create group -> Discard vs Inline Combobox + Chips) */
    case "bespoke-nested-modals":
      return (
        <div className="relative flex h-[116px] w-full max-w-[265px] items-center justify-center">
          {!isToBe ? (
            <div className="relative h-full w-full">
              <div className="absolute left-0 top-0 w-[180px] rounded-md border border-slate-300 bg-white/90 p-2 text-[9px] text-slate-400 shadow-xs">
                New event
              </div>
              <div className="absolute left-4 top-4 w-[180px] rounded-md border border-slate-300 bg-white/95 p-2 text-[9px] text-slate-500 shadow-sm">
                Add guests
              </div>
              <div className="absolute left-8 top-8 w-[180px] rounded-md border border-slate-300 bg-white p-2 text-[9px] text-slate-600 shadow-md">
                Create group
              </div>
              <div className="absolute left-12 top-12 w-[185px] rounded-md border border-rose-200 bg-white p-2.5 shadow-lg">
                <div className="text-[10px] font-semibold text-slate-900">Discard changes?</div>
                <div className="mt-1.5 flex justify-end gap-1">
                  <span className="rounded border border-slate-200 px-1.5 py-0.5 text-[9px] text-slate-600">Cancel</span>
                  <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[9px] text-white">Discard</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-semibold text-slate-900">New event</span>
                <span className="text-[9px] text-slate-400">단일 모달</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {["Minji", "Jae"].map((name) => (
                  <span key={name} className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[9.5px] font-medium text-indigo-700 ring-1 ring-indigo-200">
                    {name} <span className="text-indigo-400">×</span>
                  </span>
                ))}
              </div>
              <div className="mt-1.5 rounded-md border border-indigo-300 bg-slate-50 px-2 py-1 text-[9.5px] text-slate-500 ring-2 ring-indigo-500/15">
                참석자 인라인 검색…
              </div>
            </div>
          )}
        </div>
      );

    /* #4 Write Plain Copy */
    case "bespoke-plain-copy":
      return (
        <div className="grid w-full max-w-[265px] grid-cols-3 gap-1.5 transition-all duration-200">
          {(isToBe
            ? [
                { h: "Files", s: "문서 48개" },
                { h: "Storage", s: "12 / 50 GB" },
                { h: "Backups", s: "자동 백업" }
              ]
            : [
                { h: "Room to breathe", s: "당신의 공간" },
                { h: "Digital aura", s: "무한한 여정" },
                { h: "Peace of mind", s: "마음의 평온" }
              ]
          ).map((c, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-white p-2 shadow-2xs">
              <div className={`truncate text-[10px] font-semibold ${isToBe ? "text-slate-900" : "text-slate-500 italic"}`}>
                {c.h}
              </div>
              <div className="mt-1 truncate text-[9px] text-slate-400">{c.s}</div>
            </div>
          ))}
        </div>
      );

    /* #5 Critique It, Then Delete More */
    case "bespoke-critique-delete":
      return (
        <div className="w-full max-w-[265px] transition-all duration-200">
          {!isToBe ? (
            <div className="space-y-1.5">
              <div className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-medium text-slate-700 shadow-sm">
                Welcome back, Jaeyoung! 👋
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  ["MRR", "$18.4k"],
                  ["Active", "1,284"],
                  ["Churn", "1.2%"]
                ].map(([k, v]) => (
                  <div key={k} className="rounded-md border-2 border-slate-200 bg-white p-2 shadow-md">
                    <div className="text-[8.5px] text-slate-400">{k}</div>
                    <div className="mt-0.5 text-[11px] font-bold tabular-nums text-slate-900">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200/80 bg-white py-3">
              {[
                ["MRR", "$18.4k"],
                ["Active", "1,284"],
                ["Churn", "1.2%"]
              ].map(([k, v]) => (
                <div key={k} className="px-2.5">
                  <div className="text-[9px] font-medium text-slate-400">{k}</div>
                  <div className="mt-1 text-[13px] font-semibold tracking-tight tabular-nums text-slate-900">{v}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    /* #6 Badges Are For Exceptions (normal badges removed completely, only Delayed remains!) */
    case "bespoke-exception-badges":
      return (
        <div className="w-full max-w-[265px] divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white shadow-2xs">
          {[
            { id: "#4081", status: "Delivered", exception: false },
            { id: "#4082", status: "On time", exception: false },
            { id: "#4083", status: "Delayed", exception: true }
          ].map((row) => (
            <div key={row.id} className="flex items-center justify-between px-3 py-1.5 text-[10.5px]">
              <span className="font-mono text-slate-600">{row.id}</span>
              {!isToBe ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold text-white ${
                    row.exception ? "bg-amber-500" : row.status === "Delivered" ? "bg-emerald-500" : "bg-blue-500"
                  }`}
                >
                  {row.status}
                </span>
              ) : row.exception ? (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9.5px] font-semibold text-amber-800 ring-1 ring-amber-200">
                  Delayed
                </span>
              ) : (
                <span className="text-[9.5px] text-slate-400">—</span>
              )}
            </div>
          ))}
        </div>
      );

    /* #7 No Layout Shift (CLS) — Room booking extra image strip popping in vs reserved slot */
    case "bespoke-layout-shift":
      return (
        <div className="w-full max-w-[255px] rounded-lg border border-slate-200 bg-white p-2.5 shadow-2xs">
          <div className="relative h-12 w-full overflow-hidden rounded-md bg-gradient-to-br from-slate-200 to-slate-300">
            <span className="absolute left-2 top-1.5 rounded bg-slate-900/70 px-1.5 py-0.5 text-[8.5px] text-white">
              Deluxe Room
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setClsLoaded((v) => !v);
              }}
              className="absolute bottom-1 right-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[8.5px] font-medium text-slate-700 shadow-xs hover:bg-white"
            >
              {clsLoaded ? "재로드 테스트" : "로딩 중…"}
            </button>
          </div>
          {!isToBe ? (
            <div className={`overflow-hidden transition-all duration-300 ${clsLoaded ? "mt-1.5 h-6 opacity-100" : "mt-0 h-0 opacity-0"}`}>
              <div className="grid h-6 grid-cols-3 gap-1">
                <div className="rounded bg-slate-200" />
                <div className="rounded bg-slate-200" />
                <div className="rounded bg-slate-200" />
              </div>
            </div>
          ) : (
            <div className="mt-1.5 grid h-6 grid-cols-3 gap-1">
              {[0, 1, 2].map((n) => (
                <div key={n} className={`rounded transition-colors duration-200 ${clsLoaded ? "bg-slate-200" : "bg-slate-100"}`} />
              ))}
            </div>
          )}
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10.5px] font-semibold tabular-nums text-slate-900">₩189,000</span>
            <span className={`rounded-md px-2 py-0.5 text-[9.5px] font-medium text-white transition-colors ${isToBe ? "bg-indigo-600" : "bg-rose-600"}`}>
              {isToBe ? "위치 고정됨" : clsLoaded ? "버튼 밀림!" : "Book now"}
            </span>
          </div>
        </div>
      );

    /* #8 Make The Full Row Clickable */
    case "bespoke-full-row-click":
      return (
        <div className="w-full max-w-[265px] divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white overflow-hidden">
          {["2026년 12월 인보이스", "API 사용량 리포트"].map((label, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-3 py-2 text-[10.5px] transition-colors ${
                isToBe ? "cursor-pointer hover:bg-indigo-50/70" : ""
              }`}
            >
              <span className="font-medium text-slate-800">{label}</span>
              {isToBe ? (
                <span className="text-slate-400 font-semibold" aria-hidden="true">›</span>
              ) : (
                <span className="cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 text-[9px] text-indigo-600 hover:bg-slate-50">
                  View
                </span>
              )}
            </div>
          ))}
        </div>
      );

    /* #9 Study Real Apps: Sticky Bottom Bar */
    case "bespoke-sticky-bottom":
      return (
        <div className="relative flex h-[116px] w-[156px] flex-col overflow-hidden rounded-xl border-2 border-slate-300 bg-white shadow-sm">
          <div className="flex-1 space-y-1.5 p-2 text-[9px]">
            <div className="h-2 w-16 rounded bg-slate-200" />
            <div className="h-5 w-full rounded bg-slate-100" />
            <div className="h-5 w-full rounded bg-slate-100" />
            {!isToBe && (
              <div className="pt-1 text-center text-[8.5px] text-slate-400">↓ 결제 버튼이 스크롤 아래 숨김</div>
            )}
          </div>
          {isToBe && (
            <div className="flex items-center justify-between border-t border-slate-200 bg-white/95 px-2.5 py-1.5">
              <div>
                <div className="text-[7.5px] text-slate-400">총 결제금액</div>
                <div className="text-[10px] font-bold tabular-nums text-slate-900">₩42,000</div>
              </div>
              <span className="rounded-md bg-indigo-600 px-2.5 py-1 text-[9px] font-semibold text-white">결제</span>
            </div>
          )}
        </div>
      );

    /* #10 Use One Skeleton */
    case "bespoke-one-skeleton":
      return (
        <div className="w-full max-w-[260px] space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
          {!isToBe ? (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="h-4 w-10 animate-pulse rounded bg-slate-300" />
                <div className="h-6 flex-1 animate-pulse rounded bg-slate-200" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="h-3 w-28 animate-pulse rounded bg-slate-300" />
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-500" />
              </div>
            </div>
          ) : (
            [0, 1].map((row) => (
              <div key={row} className="flex items-center gap-2.5">
                <div className="skeleton-shimmer h-7 w-7 shrink-0 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <div className="skeleton-shimmer h-2.5 w-3/5 rounded" />
                  <div className="skeleton-shimmer h-2 w-4/5 rounded" />
                </div>
              </div>
            ))
          )}
        </div>
      );

    /* Optimistic UI */
    case "bespoke-optimistic-ui":
      return (
        <div className="flex w-full max-w-[255px] items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-2xs">
          <div>
            <div className="text-[11px] font-semibold text-slate-900">직접 눌러보세요</div>
            <div className="text-[9.5px] text-slate-500">
              {isToBe ? "0ms 즉시 반영 (낙관적 UI)" : waiting ? "서버 응답 대기 중 (600ms)…" : "클릭 시 스피너 대기"}
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isToBe) {
                setLiked((v) => !v);
              } else {
                setWaiting(true);
                setTimeout(() => {
                  setWaiting(false);
                  setLiked((v) => !v);
                }, 600);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-all active:scale-95 ${
              liked
                ? "border-rose-200 bg-rose-50 text-rose-600"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {waiting ? (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
            ) : (
              <span>{liked ? "♥" : "♡"}</span>
            )}
            <span className="tabular-nums">{liked ? 43 : 42}</span>
          </button>
        </div>
      );

    /* Progressive Disclosure */
    case "bespoke-progressive-disclosure":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5 text-[10px]">
          {!isToBe ? (
            <div className="grid grid-cols-2 gap-1 text-[9px] text-slate-500">
              {["이름", "리전", "타임아웃", "재시도", "프록시", "TLS버전", "헤더키", "배치크기"].map((f) => (
                <div key={f} className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 truncate">
                  {f}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-2 py-1">
                <span className="font-medium text-slate-700">핵심 설정 (이름·리전)</span>
                <span className="text-[9px] text-emerald-600">준비됨</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAdv((v) => !v);
                }}
                className="flex w-full items-center justify-between rounded px-1.5 py-0.5 text-[9.5px] font-medium text-indigo-600 hover:bg-indigo-50"
              >
                <span>고급 옵션 6개 {showAdv ? "접기" : "펼치기"}</span>
                <span>{showAdv ? "▴" : "▾"}</span>
              </button>
              {showAdv && (
                <div className="grid grid-cols-3 gap-1 pt-0.5 text-[8.5px] text-slate-500">
                  {["타임아웃", "재시도", "프록시"].map((x) => (
                    <span key={x} className="rounded bg-slate-100 px-1.5 py-0.5 text-center">{x}</span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      );

    /* Fitts's Law */
    case "bespoke-fitts-law":
      return (
        <div className="flex h-[100px] w-full max-w-[260px] flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="flex items-center justify-between text-[9.5px] text-slate-500">
            <span>{isToBe ? "넓고 인접한 타겟" : "작고 먼 타겟"}</span>
            <span className="font-mono tabular-nums text-indigo-600">Hits: {fittsHits}</span>
          </div>
          {!isToBe ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFittsHits((n) => n + 1);
                }}
                className="rounded border border-slate-300 px-1 py-0.5 text-[8px] text-slate-600 hover:bg-slate-100"
              >
                저장
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFittsHits((n) => n + 1);
              }}
              className="w-full rounded-lg bg-indigo-600 py-2 text-[11px] font-semibold text-white shadow-xs transition active:scale-[0.98] hover:bg-indigo-700"
            >
              변경사항 저장 (44px+ 타겟)
            </button>
          )}
        </div>
      );

    /* Hick's Law */
    case "bespoke-hicks-law":
      return (
        <div className="w-full max-w-[265px] rounded-lg border border-slate-200 bg-white p-2.5">
          {!isToBe ? (
            <div className="grid grid-cols-4 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="rounded border border-slate-200 bg-slate-50 py-1 text-center text-[8.5px] text-slate-600">
                  옵션 {i + 1}
                </span>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { name: "Starter", rec: false },
                { name: "Pro", rec: true },
                { name: "Team", rec: false }
              ].map((p) => (
                <div
                  key={p.name}
                  className={`rounded-md p-2 text-center text-[10px] font-semibold ${
                    p.rec
                      ? "bg-indigo-50 text-indigo-700 ring-2 ring-indigo-600"
                      : "border border-slate-200 text-slate-700"
                  }`}
                >
                  {p.name}
                  {p.rec && <div className="text-[8px] font-medium text-indigo-500">추천</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      );

    /* Focus Ring (:focus-visible) */
    case "bespoke-focus-ring":
      return (
        <div className="w-full max-w-[260px] rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[9px] text-slate-500">
            <span>{isToBe ? "선명한 2px 포커스 링" : "outline: none (위치 실종)"}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFocusIdx((n) => (n + 1) % 3);
              }}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[8.5px] text-slate-700 hover:bg-slate-200"
            >
              Tab ⇥
            </button>
          </div>
          <div className="flex gap-2">
            {["검색", "필터", "저장"].map((lbl, idx) => (
              <span
                key={lbl}
                className={`flex-1 rounded-md border px-2 py-1 text-center text-[10px] font-medium transition-all ${
                  idx === focusIdx && isToBe
                    ? "border-indigo-600 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-600 ring-offset-2"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {lbl}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
};
