import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { GlossaryTerm, ViewMode } from "../types";
import { BespokeVisual } from "./visuals/BespokeVisuals";
import { ArchetypeVisual } from "./visuals/ArchetypeVisuals";

interface VisualStageProps {
  term: GlossaryTerm;
  globalMode: ViewMode;
  compact?: boolean;
}

export const VisualStage: React.FC<VisualStageProps> = ({ term, globalMode, compact = true }) => {
  const [localMode, setLocalMode] = useState<ViewMode>(globalMode);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    setLocalMode(globalMode);
  }, [globalMode]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setLocalMode((m) => (m === "as_is" ? "to_be" : "as_is"));
    }, 1800);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const isBespoke = term.visual_archetype.startsWith("bespoke-");
  const modeLabel = term.has_as_is_to_be
    ? localMode === "to_be"
      ? "TO-BE (개선)"
      : "AS-IS (기존)"
    : localMode === "to_be"
    ? "적용 데모"
    : "미적용 비교";

  return (
    <div
      className="rounded-xl border border-slate-200/80 bg-slate-50/90 overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Stage Top Control Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 bg-white/80 px-2.5 py-1.5">
        <div
          className="inline-flex rounded-lg bg-slate-100 p-0.5"
          role="group"
          aria-label={`${term.ko} 상태 비교 전환`}
        >
          <button
            type="button"
            aria-pressed={localMode === "as_is"}
            onClick={() => {
              setAutoPlay(false);
              setLocalMode("as_is");
            }}
            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all ${
              localMode === "as_is"
                ? "bg-white text-rose-600 shadow-2xs ring-1 ring-slate-200/80"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {term.has_as_is_to_be ? "AS-IS" : "미적용"}
          </button>
          <button
            type="button"
            aria-pressed={localMode === "to_be"}
            onClick={() => {
              setAutoPlay(false);
              setLocalMode("to_be");
            }}
            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all ${
              localMode === "to_be"
                ? "bg-indigo-600 text-white shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {term.has_as_is_to_be ? "TO-BE" : "적용"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {isBespoke && (
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-indigo-200/70">
              Flagship
            </span>
          )}
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? "자동 비교 일시정지" : "AS-IS TO-BE 자동 비교 재생"}
            title={autoPlay ? "일시정지" : "자동 비교 재생"}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-md border transition-colors ${
              autoPlay
                ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            }`}
          >
            {autoPlay ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Interactive Mockup Canvas */}
      <div
        className={`stage-dots flex items-center justify-center px-3 transition-all ${
          compact ? "min-h-[136px] py-3" : "min-h-[172px] py-5"
        }`}
      >
        {isBespoke ? (
          <BespokeVisual archetype={term.visual_archetype} mode={localMode} />
        ) : (
          <ArchetypeVisual term={term} mode={localMode} />
        )}
      </div>

      {/* Live Delta Caption */}
      <div className="border-t border-slate-200/70 bg-white/90 px-3 py-1.5 text-[11px] leading-snug text-slate-600">
        <span className={`mr-1.5 font-semibold ${localMode === "to_be" ? "text-indigo-600" : "text-rose-600"}`}>
          {modeLabel}
        </span>
        <span>{localMode === "to_be" ? term.to_be : term.as_is}</span>
      </div>
    </div>
  );
};
