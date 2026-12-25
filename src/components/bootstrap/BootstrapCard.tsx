import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Star } from "lucide-react";
import type { BootstrapTerm } from "../../types";
import { BootstrapStage } from "./BootstrapStage";

interface Props {
  term: BootstrapTerm;
  domainKo: string;
  onCopyPrompt: (term: BootstrapTerm) => void;
  onOpenDetail: (term: BootstrapTerm) => void;
}

export const BootstrapCard: React.FC<Props> = ({ term, domainKo, onCopyPrompt, onOpenDetail }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCopyPrompt(term);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150 hover:border-slate-300 hover:shadow-[0_6px_20px_-8px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">부트스트래핑</span>
            <span className="truncate">{domainKo}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="truncate text-slate-400">{term.subdomain}</span>
          </div>
          <h3 className="mt-1 flex items-center gap-1 text-[15px] font-semibold leading-snug tracking-tight text-slate-900">
            <span>{term.ko}</span>
            {term.original && (
              <span title="@poteto 원문 12개 용어" className="inline-flex items-center text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-400" aria-hidden="true" />
                <span className="sr-only">원문 12개 용어</span>
              </span>
            )}
          </h3>
          <p className="mt-0.5 truncate text-[12px] font-medium text-slate-500" lang="en">
            {term.term}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(term)}
          aria-label={`${term.ko} 상세 보기`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition-colors hover:border-slate-200 hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3">
        <BootstrapStage term={term} compact />
      </div>

      <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 line-clamp-3">{term.summary}</p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500 line-clamp-2">
        <span className="font-semibold text-slate-600">품질이 오르는 이유 · </span>
        {term.why}
      </p>

      <div className="mt-auto pt-3.5">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">AI Prompt Example</span>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1 ${
                copied ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>프롬프트 복사</span>
                </>
              )}
              <span className="sr-only">(${term.ko})</span>
            </button>
          </div>
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-slate-700 select-text">{term.prompt}</p>
        </div>
      </div>
    </article>
  );
};
