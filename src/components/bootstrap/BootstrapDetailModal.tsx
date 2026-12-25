import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Star, X } from "lucide-react";
import type { BootstrapTerm } from "../../types";
import { BootstrapStage } from "./BootstrapStage";

interface Props {
  term: BootstrapTerm | null;
  domainMap: Map<string, string>;
  termMap: Map<string, BootstrapTerm>;
  onClose: () => void;
  onSelectTerm: (term: BootstrapTerm) => void;
  onCopyPrompt: (term: BootstrapTerm) => void;
}

export const BootstrapDetailModal: React.FC<Props> = ({ term, domainMap, termMap, onClose, onSelectTerm, onCopyPrompt }) => {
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

  const related = term.related_ids.map((id) => termMap.get(id)).filter((t): t is BootstrapTerm => Boolean(t));

  const handleCopy = () => {
    onCopyPrompt(term);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="boot-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl overscroll-contain sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-5 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-slate-500">
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">부트스트래핑</span>
              <span>{domainMap.get(term.domain) ?? term.domain}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{term.subdomain}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono text-[11px] text-slate-400">{term.id}</span>
            </div>
            <h2 id="boot-modal-title" className="mt-1 flex items-center gap-1.5 text-lg font-bold tracking-tight text-slate-900">
              <span>{term.ko}</span>
              {term.original && (
                <span className="inline-flex items-center gap-0.5 rounded bg-amber-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-amber-700 ring-1 ring-amber-200">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
                  원문 12개
                </span>
              )}
            </h2>
            <p className="text-[13px] font-medium text-slate-500" lang="en">{term.term}</p>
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

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 overscroll-contain">
          <BootstrapStage term={term} compact={false} />

          <div className="space-y-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">정의</h3>
            <p className="text-[14.5px] leading-relaxed text-slate-800">{term.summary}</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">품질이 오르는 이유</div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-700">{term.why}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">AI 지시용 프롬프트 예</span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  copied ? "bg-emerald-500 text-white" : "bg-indigo-600 text-white hover:bg-indigo-500"
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{copied ? "복사 완료" : "프롬프트 복사"}</span>
              </button>
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-100 select-text">{term.prompt}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[12px] text-slate-500">
            <span>출처: <strong className="font-medium text-slate-700">{term.source}</strong></span>
            <span className="font-mono text-[11px] text-slate-400">
              {term.bespoke ? "bespoke" : "template"}: {term.bespoke ? term.term.toLowerCase() : term.visual_template}
            </span>
          </div>

          {related.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <div className="text-[11.5px] font-semibold text-slate-500">같은 분류의 연관 용어</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {related.map((rel) => (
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

        <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <span className="hidden text-[11.5px] text-slate-400 sm:inline">ESC 또는 배경 클릭으로 닫기</span>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 sm:w-auto"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
