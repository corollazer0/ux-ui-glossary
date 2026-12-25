import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { GlossaryTerm, ViewMode } from "../types";
import { VisualStage } from "./VisualStage";

interface TermDetailModalProps {
  term: GlossaryTerm | null;
  domainMap: Map<string, string>;
  termMap: Map<string, GlossaryTerm>;
  globalMode: ViewMode;
  onClose: () => void;
  onSelectTerm: (term: GlossaryTerm) => void;
  onCopyPrompt: (term: GlossaryTerm) => void;
}

export const TermDetailModal: React.FC<TermDetailModalProps> = ({
  term,
  domainMap,
  termMap,
  globalMode,
  onClose,
  onSelectTerm,
  onCopyPrompt
}) => {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!term) return;
    setCopied(false);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [term, onClose]);

  if (!term) return null;

  const relatedTerms = term.related_ids
    .map((id) => termMap.get(id))
    .filter((t): t is GlossaryTerm => Boolean(t));

  const handleCopy = () => {
    onCopyPrompt(term);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="term-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in flex max-h-[90dvh] w-full sm:max-w-2xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl overscroll-contain"
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-slate-300" />
        </div>

        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-5 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-slate-500">
              <span>{domainMap.get(term.domain) ?? term.domain}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{term.subdomain}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono text-[11px] text-slate-400">{term.id}</span>
            </div>
            <h2 id="term-modal-title" className="mt-1 text-lg font-bold tracking-tight text-slate-900">
              {term.ko}
            </h2>
            <p className="text-[13px] font-medium text-slate-500" lang="en">
              {term.term}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="상세 모달 닫기"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 overscroll-contain">
          <VisualStage term={term} globalMode={globalMode} compact={false} />

          <div className="space-y-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
              핵심 개념 및 프롬프트 효용
            </h3>
            <p className="text-[14.5px] leading-relaxed text-slate-800">{term.summary}</p>
            <p className="text-[13.5px] leading-relaxed text-slate-600">{term.why}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                {term.has_as_is_to_be ? "AS-IS (기존 문제)" : "미적용 시 문제"}
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">{term.as_is}</p>
            </div>
            <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                {term.has_as_is_to_be ? "TO-BE (개선 적용)" : "적용 목표"}
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">{term.to_be}</p>
            </div>
          </div>

          {/* Full Copyable Prompt */}
          <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                AI 지시용 프롬프트 스니펫
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  copied
                    ? "bg-emerald-500 text-white"
                    : "bg-indigo-600 text-white hover:bg-indigo-500"
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{copied ? "복사 완료" : "프롬프트 복사"}</span>
              </button>
            </div>
            <p className="mt-2.5 font-mono text-[12.5px] leading-relaxed text-slate-100 select-text" lang="en">
              {term.prompt}
            </p>
          </div>

          {/* Metadata & Source */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[12px] text-slate-500">
            <span>출처: <strong className="font-medium text-slate-700">{term.source}</strong></span>
            <span className="font-mono text-[11px] text-slate-400">archetype: {term.visual_archetype}</span>
          </div>

          {/* Related Terms (Single-modal in-place switch — NEVER nested!) */}
          {relatedTerms.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <div className="text-[11.5px] font-semibold text-slate-500">연관 용어 바로 보기</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedTerms.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectTerm(rel)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[12.5px] font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                  >
                    <span>{rel.ko}</span>
                    <span className="text-slate-400" aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Safe-area bottom padding */}
        <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <span className="text-[11.5px] text-slate-400 hidden sm:inline">ESC 또는 배경 클릭으로 닫기</span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
