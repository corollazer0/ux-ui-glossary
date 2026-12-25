import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { BootstrapTerm } from "../../types";
import { BES, LIGHT_PALETTE, TPL, TPL_NAMES } from "./bootstrapDiagrams";

/* Autoplay budget: at most MAX_AUTO diagrams animate at once (ported behaviour). */
const SLOTS: { n: number; q: Array<() => void> } = { n: 0, q: [] };
const MAX_AUTO = 4;

function useReducedMotion(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const h = () => setR(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return r;
}

export function resolveBootstrapAnim(term: BootstrapTerm) {
  const bes = term.bespoke ? BES[term.term.toLowerCase()] : undefined;
  const anim = bes ?? TPL[term.visual_template] ?? TPL.flow;
  return { anim, isBespoke: Boolean(bes) };
}

interface Props {
  term: BootstrapTerm;
  compact?: boolean;
}

export const BootstrapStage: React.FC<Props> = ({ term, compact = true }) => {
  const { anim, isBespoke } = resolveBootstrapAnim(term);
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const [t, setT] = useState<number>(anim.k);
  const [playing, setPlaying] = useState(false);
  const [vis, setVis] = useState(false);
  const slot = useRef<{ held: boolean; cb: (() => void) | null }>({ held: false, cb: null });

  const release = () => {
    const s = slot.current;
    if (s.cb) {
      const i = SLOTS.q.indexOf(s.cb);
      if (i >= 0) SLOTS.q.splice(i, 1);
      s.cb = null;
    }
    if (s.held) {
      s.held = false;
      SLOTS.n -= 1;
      const nx = SLOTS.q.shift();
      if (nx) nx();
    }
  };
  const acquire = () => {
    const s = slot.current;
    if (s.held || s.cb) return;
    const go = () => {
      s.cb = null;
      s.held = true;
      SLOTS.n += 1;
      setPlaying(true);
    };
    if (SLOTS.n < MAX_AUTO) go();
    else {
      s.cb = go;
      SLOTS.q.push(go);
    }
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (es) => {
        const e = es[0];
        if (e) setVis(e.isIntersecting);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (vis && !reduce) acquire();
    if (!vis) {
      release();
      setPlaying(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vis, reduce]);

  useEffect(() => () => release(), []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let start = -1;
    let last = 0;
    const loops = reduce ? 1 : 3;
    const tick = (now: number) => {
      if (start < 0) start = now;
      const el = (now - start) / 1000;
      if (el >= anim.d * loops) {
        setPlaying(false);
        setT(anim.k);
        release();
        return;
      }
      if (now - last > 33) {
        last = now;
        setT(el % anim.d);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, anim, reduce]);

  const toggle = () => {
    release();
    setPlaying((p) => !p);
  };

  const kindLabel = isBespoke ? "전용 개념도" : `템플릿 개념도 · ${TPL_NAMES[term.visual_template] ?? "흐름"}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/90" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 bg-white/80 px-2.5 py-1.5">
        <span className="truncate text-[11px] font-medium text-slate-500">{kindLabel}</span>
        <div className="flex items-center gap-1.5">
          {isBespoke && (
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-indigo-200/70">
              Bespoke
            </span>
          )}
          <button
            type="button"
            onClick={toggle}
            aria-label={`${term.ko} 개념도 ${playing ? "정지" : "재생"}`}
            title={playing ? "정지" : "재생"}
            className={`inline-flex h-6 w-6 items-center justify-center rounded-md border transition-colors ${
              playing ? "border-indigo-200 bg-indigo-50 text-indigo-600" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            }`}
          >
            {playing ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        ref={ref}
        onClick={toggle}
        className={`stage-dots flex cursor-pointer items-center justify-center px-3 ${compact ? "min-h-[136px] py-2" : "min-h-[172px] py-4"}`}
      >
        <svg
          viewBox="0 0 320 140"
          className={`block w-full ${compact ? "max-w-[320px]" : "max-w-[440px]"}`}
          role="img"
          aria-label={`${term.term} 개념도: ${term.labels.join(", ")}`}
        >
          {anim.draw(t, LIGHT_PALETTE, term.labels)}
        </svg>
      </div>

      <div className="border-t border-slate-200/70 bg-white/90 px-3 py-1.5 text-[11px] leading-snug text-slate-600">
        <span className="mr-1.5 font-semibold text-indigo-600">단계</span>
        <span>{term.labels.join(" → ")}</span>
      </div>
    </div>
  );
};
