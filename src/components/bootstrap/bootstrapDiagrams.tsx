/* Ported from /workspace/glossary/page (head.tsx helpers + 12 template diagrams, bespoke1~3.tsx 65 bespoke diagrams).
   Source: 부트스트래핑 용어집 500 canvas page. Do not edit by hand without syncing the SSOT. */
import type { ReactNode } from "react";


type Row = [number, string, string, string, string, string, string, string, string, number];
type C = { a: string; b: string; n: string; f: string; ink: string; sub: string; line: string; bg: string; af: string; ff: string; mono: string };
type Draw = (t: number, c: C, L: string[]) => ReactNode;
type Anim = { d: number; k: number; draw: Draw };

const FIELD_NAMES = ["프로그래밍", "영상제작", "기타 콘텐츠제작", "AI 창작물제작", "AI 생산성"];
const FIELD_SHORT = ["코드", "영상", "콘텐츠", "AI 창작", "AI 생산성"];
const TPL_NAMES: Record<string, string> = { timeline: "시간선", beforeafter: "전후 비교", flow: "흐름", layers: "층 쌓기", loop: "순환", compare: "나란히 비교", zoom: "확대", grid: "격자 정렬", branch: "갈래", wave: "파형", stack: "스택", focus: "초점" };

const cl = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
const ez = (p: number): number => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const sg = (t: number, a: number, b: number): number => ez(cl((t - a) / (b - a)));
const lp = (a: number, b: number, p: number): number => a + (b - a) * p;
const inr = (t: number, a: number, b: number): boolean => t >= a && t < b;

function tx(c: C, x: number, y: number, s: string, anchor: "start" | "middle" | "end" = "middle", fill?: string, size: number = 11, op: number = 1): ReactNode {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontFamily={c.ff} fill={fill ?? c.sub} opacity={op}>{s}</text>;
}
function tx2(c: C, x: number, y: number, s: string, max: number, fill?: string, size: number = 11): ReactNode {
  if (s.length <= max) return tx(c, x, y + 4, s, "middle", fill, size);
  let cut = s.lastIndexOf(" ", Math.ceil(s.length / 2) + 1);
  if (cut < 1) cut = Math.ceil(s.length / 2);
  const a = s.slice(0, cut).trim(), b = s.slice(cut).trim();
  return <g>{tx(c, x, y - 2, a, "middle", fill, size)}{tx(c, x, y + size + 1, b, "middle", fill, size)}</g>;
}
function bx(x: number, y: number, w: number, h: number, stroke: string, fill: string, sw: number = 1.5, dash?: string, r: number = 6, op: number = 1): ReactNode {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} opacity={op} />;
}
function ln(x1: number, y1: number, x2: number, y2: number, color: string, sw: number = 1.5, dash?: string, op: number = 1): ReactNode {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" opacity={op} />;
}
function ar(x1: number, y1: number, x2: number, y2: number, color: string, sw: number = 1.5, dash?: string, op: number = 1): ReactNode {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 6;
  const p1 = `${x2},${y2} ${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)} ${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return <g opacity={op}>{ln(x1, y1, x2, y2, color, sw, dash)}<polygon points={p1} fill={color} /></g>;
}
function dt(x: number, y: number, r: number, fill: string, op: number = 1, stroke?: string): ReactNode {
  return <circle cx={x} cy={y} r={r} fill={fill} opacity={op} stroke={stroke} strokeWidth={stroke ? 2 : 0} />;
}
function check(x: number, y: number, color: string, s: number = 1): ReactNode {
  return <polyline points={`${x - 6 * s},${y} ${x - 2 * s},${y + 4 * s} ${x + 6 * s},${y - 5 * s}`} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />;
}
function cross(x: number, y: number, color: string, s: number = 5): ReactNode {
  return <g>{ln(x - s, y - s, x + s, y + s, color, 2.4)}{ln(x - s, y + s, x + s, y - s, color, 2.4)}</g>;
}
const rnd = (i: number): number => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

/* ---------- 12 templates ---------- */
const TPL: Record<string, Anim> = {
  timeline: { d: 4.5, k: 3.6, draw: (t, c, L) => {
    const n = L.length, xs = L.map((_, i) => 55 + i * (210 / Math.max(1, n - 1)));
    const x = lp(55, 265, sg(t, 0.4, 3.4));
    return <g>{ln(55, 70, 265, 70, c.line, 2)}{ln(55, 70, x, 70, c.a, 3)}
      {xs.map((sx, i) => { const hit = x >= sx - 0.5; return <g key={i}>{dt(sx, 70, hit ? 8 : 6, hit ? c.a : c.bg, 1, hit ? c.a : c.n)}{tx(c, sx, i % 2 ? 104 : 46, L[i], "middle", hit ? c.ink : c.sub)}</g>; })}</g>;
  } },
  beforeafter: { d: 5, k: 3.8, draw: (t, c, L) => {
    const p = sg(t, 1.2, 2.6);
    const b0 = [[108, 44], [176, 86], [140, 66], [206, 40], [118, 96], [196, 64]], b1 = [[115, 48], [148, 48], [181, 48], [115, 80], [148, 80], [181, 80]];
    return <g>{b0.map((b, i) => { const x = lp(b[0], b1[i][0], p), y = lp(b[1], b1[i][1], p), r = lp(((i * 37) % 50) - 25, 0, p);
      return <rect key={i} x={x} y={y} width={26} height={26} rx={5} fill={p > 0.99 ? c.a : c.n} opacity={p > 0.99 ? 0.9 : 0.5} transform={`rotate(${r} ${x + 13} ${y + 13})`} />; })}
      {tx(c, 30, 74, p < 0.5 ? "전" : "후", "middle", c.ink, 13)}
      {tx(c, 160, 26, p < 0.5 ? L[0] : L[L.length - 1], "middle", c.ink, 12)}
      {L.length > 2 ? tx(c, 160, 130, L.slice(1, -1).join(" → "), "middle", c.sub, 10, p > 0.05 ? 1 : 0.4) : null}</g>;
  } },
  flow: { d: 5, k: 3.2, draw: (t, c, L) => {
    const n = L.length, gap = 14, w = (300 - gap * (n - 1)) / n, px = lp(10, 310, cl(t / 4.2));
    return <g>{L.map((s, i) => { const x = 10 + i * (w + gap), act = px >= x && px <= x + w + gap; return <g key={i}>
      {bx(x, 50, w, 46, act ? c.a : c.line, act ? c.af : c.bg, act ? 2 : 1.5)}{tx2(c, x + w / 2, 72, s, n > 3 ? 6 : 8, act ? c.ink : c.sub, n > 3 ? 10 : 11)}
      {i < n - 1 ? ar(x + w + 2, 73, x + w + gap - 2, 73, c.n) : null}</g>; })}
      {t < 4.2 ? dt(px, 36, 5, c.a) : null}</g>;
  } },
  layers: { d: 5, k: 4.2, draw: (t, c, L) => { const n = L.length;
    return <g>{L.map((s, i) => { const p = sg(t, 0.3 + i * 0.7, 0.9 + i * 0.7), y = 104 - i * 27, yy = lp(y - 30, y, p), top = i === n - 1;
      return <g key={i} opacity={p}>{bx(60, yy, 200, 23, top ? c.a : c.line, top ? c.af : c.f, top ? 2 : 1)}{tx(c, 160, yy + 16, s, "middle", c.ink, 11)}</g>; })}</g>;
  } },
  loop: { d: 4, k: 0.4, draw: (t, c, L) => { const n = L.length, cx = 160, cy = 72, r = 42, ang = (t / 4) * Math.PI * 2 - Math.PI / 2;
    return <g><circle cx={cx} cy={cy} r={r} fill="none" stroke={c.line} strokeWidth={2} strokeDasharray="4 4" />
      {L.map((s, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        const da = (((ang - a) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), near = da < 0.7;
        const anchor = Math.abs(Math.cos(a)) < 0.3 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        return <g key={i}>{dt(x, y, near ? 8 : 6, near ? c.a : c.bg, 1, near ? c.a : c.n)}{tx(c, cx + (r + 14) * Math.cos(a), cy + (r + 14) * Math.sin(a) + 4, s, anchor, near ? c.ink : c.sub)}</g>; })}
      {dt(cx + r * Math.cos(ang), cy + r * Math.sin(ang), 4, c.a)}</g>;
  } },
  compare: { d: 4.5, k: 3, draw: (t, c, L) => { const p = sg(t, 0.4, 2.4);
    return <g>{tx(c, 85, 24, L[0], "middle", c.sub, 12)}{tx(c, 235, 24, L[L.length - 1], "middle", c.ink, 12)}{ln(160, 14, 160, 116, c.line)}
      <rect x={45} y={110 - 36 * p} width={80} height={36 * p} rx={4} fill={c.n} opacity={0.55} />
      <rect x={195} y={110 - 74 * p} width={80} height={74 * p} rx={4} fill={c.a} />{ln(20, 110, 300, 110, c.line)}
      {L.length > 2 ? tx(c, 160, 132, L.slice(1, -1).join(" · "), "middle", c.sub, 10) : null}</g>;
  } },
  zoom: { d: 5, k: 3.8, draw: (t, c, L) => { const p1 = sg(t, 0.3, 1.8), p2 = sg(t, 2.0, 3.0);
    const lx = lp(60, 200, p1), ly = lp(96, 62, p1), R = lp(18, 50, p2), cx = lp(lx, 160, p2), cy = lp(ly, 72, p2);
    const dots: ReactNode[] = [];
    for (let i = 0; i < 36; i++) { const x = 24 + (i % 12) * 25, y = 38 + Math.floor(i / 12) * 24; dots.push(<g key={i}>{dt(x, y, 2.5, x === 199 && y === 62 ? c.a : c.n, 0.7)}</g>); }
    return <g>{tx(c, 12, 20, L[0], "start", c.sub)}{dots}
      <circle cx={cx} cy={cy} r={R} fill={p2 > 0 ? c.bg : "none"} stroke={c.a} strokeWidth={2} />
      {p2 < 0.1 ? ln(lx + 13, ly + 13, lx + 24, ly + 24, c.a, 3) : null}
      {p2 > 0.3 ? <g opacity={p2}>{dt(cx, cy - 8, 10, c.a)}{tx(c, cx, cy + 20, L[1] ?? L[0], "middle", c.ink)}</g> : null}
      {L[2] && p2 > 0.9 ? tx(c, 308, 134, L[2], "end", c.sub, 10) : null}</g>;
  } },
  grid: { d: 5, k: 4, draw: (t, c, L) => { const n = L.length, cols = n * 2 > 8 ? 8 : n <= 3 ? 6 : 8, cw = (280 - (cols - 1) * 6) / cols, p = sg(t, 0.6, 2), q = sg(t, 2.2, 3.2);
    const cells: ReactNode[] = [];
    for (let r = 0; r < 3; r++) for (let j = 0; j < cols; j++) { const i = r * cols + j, g = Math.floor((j * n) / cols);
      const x = 20 + j * (cw + 6) + (rnd(i) - 0.5) * 22 * (1 - p), y = 40 + r * 30 + (rnd(i + 9) - 0.5) * 18 * (1 - p);
      cells.push(<rect key={i} x={x} y={y} width={cw} height={24} rx={4} fill={q > 0 && g % 2 === 0 ? c.a : c.n} opacity={q > 0 ? lp(0.5, g % 2 === 0 ? 0.85 : 0.45, q) : 0.5} />); }
    return <g>{cells}{L.map((s, g) => { const j0 = Math.ceil((g * cols) / n), j1 = Math.ceil(((g + 1) * cols) / n) - 1, x = 20 + ((j0 + j1) / 2) * (cw + 6) + cw / 2;
      return <g key={g} opacity={q}>{tx(c, x, 28, s, "middle", c.ink, n > 3 ? 10 : 11)}</g>; })}</g>;
  } },
  branch: { d: 5, k: 3.8, draw: (t, c, L) => { const kids = L.slice(1), m = Math.max(1, kids.length), p = sg(t, 0.3, 1.5), p2 = sg(t, 2, 3.2);
    return <g>{dt(50, 70, 9, c.ink)}{tx(c, 50, 98, L[0], "middle", c.ink)}
      {kids.map((s, i) => { const ky = 70 + (i - (m - 1) / 2) * 36, ch = i === m - 1, d = `M50 70 Q125 70 200 ${ky}`;
        const sx = (q: number) => (1 - q) * (1 - q) * 50 + 2 * (1 - q) * q * 125 + q * q * 200, sy = (q: number) => (1 - q) * (1 - q) * 70 + 2 * (1 - q) * q * 70 + q * q * ky;
        return <g key={i}><path d={d} fill="none" stroke={ch && p2 > 0 ? c.a : c.n} strokeWidth={ch && p2 > 0 ? 3 : 1.5} strokeDasharray="240" strokeDashoffset={240 * (1 - p)} />
          {dt(200, ky, 7, ch && p2 > 0.99 ? c.a : c.bg, p, ch && p2 > 0.99 ? c.a : c.n)}{tx(c, 214, ky + 4, s, "start", ch && p2 > 0.5 ? c.ink : c.sub, 11, p)}
          {ch && p2 > 0 && p2 < 1 ? dt(sx(p2), sy(p2), 5, c.a) : null}</g>; })}</g>;
  } },
  wave: { d: 5, k: 4.9, draw: (t, c, L) => { const n = L.length, p = cl(t / 4.4), amps = [0.35, 1, 0.55, 0.85], sw = 280 / n;
    let d = ""; for (let x = 20; x <= 20 + 280 * p; x += 3) { const s = Math.min(n - 1, Math.floor((x - 20) / sw)); d += `${d ? "L" : "M"}${x} ${70 - amps[s % 4] * 30 * Math.sin(x / 7)} `; }
    return <g>{L.map((s, i) => { const x = 20 + i * sw, cur = 20 + 280 * p >= x && 20 + 280 * p < x + sw; return <g key={i}>{i > 0 ? ln(x, 30, x, 110, c.line, 1, "3 3") : null}{tx(c, x + sw / 2, 130, s, "middle", cur ? c.ink : c.sub, n > 3 ? 10 : 11)}</g>; })}
      <path d={d} fill="none" stroke={c.a} strokeWidth={2.2} /></g>;
  } },
  stack: { d: 5.5, k: 3.6, draw: (t, c, L) => { const n = L.length, pop = sg(t, 4, 4.8);
    return <g>{ln(70, 122, 250, 122, c.line, 2)}{L.map((s, i) => { const t0 = 0.3 + i * 0.7, p = sg(t, t0, t0 + 0.5), top = i === n - 1;
      const y = lp(-30, 92 - i * 24, p), x = 90 + i * 6 + (top ? 90 * pop : 0);
      return <g key={i} opacity={top ? p * (1 - pop) : p}>{bx(x, y, 140, 26, top ? c.a : c.line, top ? c.af : c.f, top ? 2 : 1)}{tx(c, x + 70, y + 17, s, "middle", c.ink)}</g>; })}</g>;
  } },
  focus: { d: 4.5, k: 3, draw: (t, c, L) => { const p = sg(t, 0.5, 1.8), q = sg(t, 2, 2.6), items: ReactNode[] = [];
    for (let i = 0; i < 21; i++) { const x = 40 + (i % 7) * 40, y = 40 + Math.floor(i / 7) * 30, tg = i === 10;
      items.push(<g key={i}>{dt(x, y, tg ? 7 : 5, tg && p > 0.6 ? c.a : c.n, tg ? 1 : lp(0.6, 0.18, p))}</g>); }
    return <g>{items}<circle cx={160} cy={70} r={lp(130, 20, p)} fill="none" stroke={c.a} strokeWidth={2} opacity={p} />
      {tx(c, 12, 18, L[0], "start", c.sub)}{tx(c, 186, 58, L[L.length - 1], "start", c.ink, 11, q)}
      {L.length > 2 ? tx(c, 160, 132, L.slice(1, -1).join(" → "), "middle", c.sub, 10, q) : null}</g>;
  } },
};


/* ---------- bespoke: original 12 + programming ---------- */
const frameStrip = (c: C, t: number, d: number, hot: (i: number) => boolean, label: string): ReactNode => {
  const n = 24, w = 280 / n, cur = Math.floor((t / d) * n);
  return <g>{Array.from({ length: n }, (_, i) => <rect key={i} x={20 + i * w} y={120} width={w - 2} height={10} rx={2} fill={hot(i) ? c.a : c.n} opacity={i === cur ? 1 : hot(i) ? 0.75 : 0.25} />)}{tx(c, 300, 112, label, "end", c.sub, 10)}</g>;
};
function lockScene(t: number, c: C, phase2: boolean): ReactNode {
  const P = [[70, 40], [70, 100]], K = [[250, 40], [250, 100]];
  const nodes = <g>{P.map((p, i) => <g key={"p" + i}>{bx(p[0] - 26, p[1] - 14, 52, 28, c.line, c.bg)}{tx(c, p[0], p[1] + 4, `작업${i + 1}`, "middle", c.ink)}</g>)}
    {K.map((k, i) => <g key={"k" + i}>{bx(k[0] - 22, k[1] - 14, 44, 28, c.line, c.f)}{tx(c, k[0], k[1] + 4, i ? "락 B" : "락 A", "middle", c.ink)}</g>)}</g>;
  if (!phase2) { const pulse = 0.55 + 0.45 * Math.sin(t * 6);
    return <g>{nodes}{ln(96, 40, 228, 40, c.ink, 2.5)}{ln(96, 100, 228, 100, c.ink, 2.5)}
      {ar(96, 46, 226, 94, c.b, 2, "5 4", pulse)}{ar(96, 94, 226, 46, c.b, 2, "5 4", pulse)}{tx(c, 160, 132, "서로의 락을 기다림 → 교착", "middle", c.ink, 11)}</g>; }
  const s = t - 3, rel = s > 1.6;
  return <g>{nodes}{!rel ? <g>{ln(96, 40, 228, 40, c.a, 2.5)}{ln(96, 46, 228, 100, c.a, 2.5)}{ar(96, 100, 226, 46, c.n, 1.5, "5 4")}</g>
    : <g>{ln(96, 100, 228, 40, c.a, 2.5)}{ln(96, 100, 228, 100, c.a, 2.5)}{check(40, 40, c.a)}</g>}
    {tx(c, 160, 132, rel ? "작업1 완료 → 작업2 진행" : "항상 A 다음 B 순서로 획득", "middle", c.ink, 11)}</g>;
}
function cutTracks(t: number, c: C, j: boolean): ReactNode {
  const cutX = 160, ph = lp(20, 300, cl(t / 5.4)), aCut = j ? 120 : 200;
  const vA = ph < cutX, aA = ph < aCut;
  return <g>{tx(c, 14, 40, "영상", "start", c.sub, 10)}{tx(c, 14, 82, "소리", "start", c.sub, 10)}
    {bx(44, 26, cutX - 44, 22, c.line, c.f, 1, undefined, 4)}{bx(cutX, 26, 300 - cutX, 22, c.a, c.af, 1.5, undefined, 4)}
    {bx(44, 68, aCut - 44, 22, c.line, c.f, 1, undefined, 4)}{bx(aCut, 68, 300 - aCut, 22, c.a, c.af, 1.5, undefined, 4)}
    {tx(c, (44 + cutX) / 2, 41, "장면 A", "middle", c.ink, 10)}{tx(c, (cutX + 300) / 2, 41, "장면 B", "middle", c.ink, 10)}
    {tx(c, (44 + aCut) / 2, 83, "A의 소리", "middle", c.ink, 10)}{tx(c, (aCut + 300) / 2, 83, "B의 소리", "middle", c.ink, 10)}
    {ln(ph, 18, ph, 98, c.ink, 2)}
    {tx(c, 160, 122, `지금: ${vA ? "A" : "B"} 화면 + ${aA ? "A" : "B"} 소리`, "middle", c.ink, 11)}
    {tx(c, 160, 136, j ? "소리가 화면보다 먼저 넘어감" : "소리가 화면보다 늦게 넘어감", "middle", c.sub, 10)}</g>;
}

const BES: Record<string, Anim> = {
  "coyote time": { d: 4, k: 2.3, draw: (t, c) => {
    const tl = 130 / 60, tj = 2.35, x = 20 + 60 * t; let y = 84;
    if (t > tl && t <= tj) { const s = t - tl; y = 84 + 60 * s * s; }
    if (t > tj) { const s = t - tj, y0 = 84 + 60 * (tj - tl) * (tj - tl); y = y0 - (150 * s - 190 * s * s); if (x >= 200 && y > 84) y = 84; if (y > 150) y = 150; }
    const grace = t > tl && t <= tj + 0.05;
    return <g><rect x={0} y={100} width={150} height={40} fill={c.f} /><rect x={200} y={100} width={120} height={40} fill={c.f} />
      {ln(150, 100, 178, 100, c.a, 3, "4 3")}{tx(c, 164, 118, "유예 구간", "middle", c.sub, 10)}
      <rect x={x} y={y} width={16} height={16} rx={3} fill={grace ? c.a : c.ink} />
      {inr(t, tj, tj + 0.6) ? tx(c, 170, 50, "점프 입력! 그래도 성공", "middle", c.ink, 11) : null}
      {tx(c, 12, 20, "발판을 벗어난 직후에도 잠깐 점프 허용", "start", c.sub, 11)}</g>;
  } },
  hitstop: { d: 3, k: 1.1, draw: (t, c) => {
    const te = t < 1 ? t : t < 1.35 ? 1 : t - 0.35, frozen = inr(t, 1, 1.35);
    const ax = te < 1 ? lp(30, 150, ez(te)) : lp(150, 60, sg(te, 1.1, 1.8)), kx = 168 + 60 * sg(te, 1, 1.4);
    const sh = frozen ? Math.sin(t * 90) * 2.5 : 0;
    return <g>{ln(10, 100, 310, 100, c.line, 2)}<rect x={ax} y={62} width={18} height={38} rx={4} fill={c.ink} />{ln(ax + 18, 74, ax + 36, 74, c.ink, 4)}
      <rect x={kx + sh} y={58} width={30} height={42} rx={5} fill={frozen ? c.a : c.n} />
      {frozen ? <g>{[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return <g key={i}>{ln(168 + 14 * Math.cos(a), 74 + 14 * Math.sin(a), 168 + 26 * Math.cos(a), 74 + 26 * Math.sin(a), c.a, 2)}</g>; })}{tx(c, 168, 40, "멈춤!", "middle", c.ink, 12)}</g> : null}
      {frameStrip(c, t, 3, (i) => i >= 8 && i < 11, "타격 순간 몇 프레임 정지")}</g>;
  } },
  "impact frame": { d: 3.2, k: 1.25, draw: (t, c) => {
    const inv = inr(t, 1.2, 1.4), ax = t < 1.2 ? lp(30, 140, ez(t / 1.2)) : 140, fg = inv ? c.bg : c.ink;
    return <g>{inv ? <rect x={0} y={0} width={320} height={112} fill={c.ink} /> : null}
      {inv ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = (i * Math.PI) / 6; return <g key={i}>{ln(176 + 20 * Math.cos(a), 66 + 20 * Math.sin(a), 176 + 140 * Math.cos(a), 66 + 140 * Math.sin(a), c.bg, 2)}</g>; }) : null}
      {ln(10, 100, 310, 100, inv ? c.bg : c.line, 2)}<rect x={ax} y={60} width={18} height={40} rx={4} fill={fg} /><rect x={170} y={56} width={32} height={44} rx={5} fill={inv ? c.bg : c.n} />
      {!inv && t > 1.4 ? tx(c, 186, 40, "쾅", "middle", c.ink, 13) : null}
      {frameStrip(c, t, 3.2, (i) => i === 9 || i === 10, "흑백 반전 1~2프레임")}</g>;
  } },
  "perceived latency": { d: 5, k: 1.6, draw: (t, c) => {
    const done = t > 3.2, p = cl(t / 3.2);
    return <g>{tx(c, 12, 22, "스피너만", "start", c.sub)}{tx(c, 12, 82, "즉시 반응 + 뼈대 화면", "start", c.ink)}
      {done ? <g>{bx(20, 30, 280, 34, c.line, c.f)}{tx(c, 160, 52, "결과 표시", "middle", c.ink)}</g>
        : <g transform={`rotate(${t * 360} 160 47)`}><circle cx={160} cy={47} r={11} fill="none" stroke={c.n} strokeWidth={3} strokeDasharray="40 30" /></g>}
      {done ? <g>{bx(20, 90, 280, 34, c.a, c.af)}{tx(c, 160, 112, "결과 표시", "middle", c.ink)}</g>
        : <g>{bx(20, 90, 280, 34, c.line, c.bg)}<rect x={30} y={98} width={120 * Math.min(1, p * 2)} height={7} rx={3} fill={c.n} opacity={0.5} /><rect x={30} y={110} width={220 * p} height={7} rx={3} fill={c.a} opacity={0.7} /></g>}
      {tx(c, 308, 136, "실제 시간은 같음 · 체감은 다름", "end", c.sub, 10)}</g>;
  } },
  "optimistic ui": { d: 5, k: 1.8, draw: (t, c) => {
    const tap = t > 0.6, reqX = lp(70, 250, sg(t, 0.7, 2.0)), back = lp(250, 70, sg(t, 2.1, 3.2)), ok = t > 3.2;
    return <g>{tx(c, 12, 20, "낙관적", "start", c.ink)}{tx(c, 12, 82, "기존 방식", "start", c.sub)}
      {dt(50, 46, 12, tap ? c.a : c.bg, 1, c.a)}{bx(250, 32, 56, 28, c.line, c.f)}{tx(c, 278, 50, "서버", "middle", c.ink, 10)}
      {inr(t, 0.7, 2.0) ? dt(reqX, 46, 4, c.n) : null}{inr(t, 2.1, 3.2) ? dt(back, 46, 4, c.a) : null}{ok ? check(50, 46, c.bg) : null}
      {tx(c, 90, 30, tap ? "누르자마자 반영" : "", "start", c.ink, 10)}
      {dt(50, 106, 12, ok ? c.n : c.bg, 1, c.n)}{bx(250, 92, 56, 28, c.line, c.f)}{tx(c, 278, 110, "서버", "middle", c.ink, 10)}
      {inr(t, 0.7, 2.0) ? dt(reqX, 106, 4, c.n) : null}{inr(t, 2.1, 3.2) ? dt(back, 106, 4, c.n) : null}
      {tap && !ok ? <g transform={`rotate(${t * 360} 50 106)`}><circle cx={50} cy={106} r={17} fill="none" stroke={c.n} strokeWidth={2} strokeDasharray="20 30" /></g> : null}
      {tx(c, 90, 136, "응답이 와야 반영, 실패하면 낙관적 방식은 되돌림", "start", c.sub, 10)}</g>;
  } },
  "graceful degradation": { d: 5.5, k: 4, draw: (t, c) => {
    const items = ["추천", "리뷰", "검색", "결제"], fail = [t > 1.5, t > 2.6, false, false];
    return <g>{tx(c, 12, 20, fail[0] ? "일부 장애 → 축소 동작" : "모든 기능 정상", "start", c.ink)}
      {items.map((s, i) => { const x = 20 + i * 73, f = fail[i], core = i >= 2; return <g key={i}>{bx(x, 40, 62, 50, f ? c.n : core ? c.a : c.line, f ? c.bg : core ? c.af : c.f, f ? 1.5 : 2, f ? "4 3" : undefined)}
        {tx(c, x + 31, 62, s, "middle", f ? c.sub : c.ink)}{tx(c, x + 31, 80, f ? (i === 0 ? "인기순 대체" : "잠시 숨김") : core ? "핵심 유지" : "정상", "middle", c.sub, 9)}</g>; })}
      {tx(c, 160, 122, "전체가 멈추는 대신 핵심 기능만 살아남음", "middle", c.sub, 10)}</g>;
  } },
  "progressive disclosure": { d: 5.5, k: 3, draw: (t, c) => {
    const p = sg(t, 1.6, 2.3) * (1 - sg(t, 4.4, 5.0)), h = lp(0, 40, p);
    return <g>{bx(60, 14, 200, 112, c.line, c.bg)}<rect x={74} y={26} width={120} height={9} rx={4} fill={c.ink} opacity={0.8} /><rect x={74} y={42} width={160} height={7} rx={3} fill={c.n} opacity={0.6} />
      <g opacity={p}>{[0, 1, 2].map((i) => <rect key={i} x={74} y={58 + i * 16} width={lp(0, 150 - i * 20, p)} height={7} rx={3} fill={c.n} opacity={0.35} />)}</g>
      {bx(74, 60 + h, 92, 26, c.a, inr(t, 1.3, 1.7) ? c.af : c.bg, 1.5, undefined, 13)}{tx(c, 120, 77 + h, p > 0.5 ? "접기" : "더 보기", "middle", c.ink, 10)}
      {tx(c, 300, 30, "핵심만 먼저", "end", c.sub, 10)}{p > 0.5 ? tx(c, 300, 80, "필요할 때 상세", "end", c.sub, 10) : null}</g>;
  } },
  "information scent": { d: 5.5, k: 4.6, draw: (t, c) => {
    const S = [[0.3, 0.9, 0.2], [0.8, 0.25, 0.3], [0.2, 0.3, 0.95]], pick = [1, 0, 2];
    const step = Math.min(3, Math.floor(t / 1.3)), pts: [number, number][] = [[20, 70]];
    for (let k = 0; k < 3; k++) pts.push([85 + k * 85, 28 + pick[k] * 42]);
    let path = `M${pts[0][0]} ${pts[0][1]}`; for (let k = 1; k <= step; k++) path += ` L${pts[k][0]} ${pts[k][1]}`;
    return <g>{dt(20, 70, 6, c.ink)}{S.map((col, k) => col.map((s, j) => { const x = 85 + k * 85, y = 28 + j * 42, on = k < step && pick[k] === j;
        return <g key={k * 3 + j}>{bx(x - 28, y - 13, 56, 26, on ? c.a : c.line, on ? c.af : c.bg, on ? 2 : 1)}<rect x={x - 22} y={y + 4} width={44 * s} height={4} rx={2} fill={c.a} opacity={0.25 + 0.6 * s} />{tx(c, x, y - 1, j === pick[k] ? "단서 강함" : "모호", "middle", c.sub, 9)}</g>; }))}
      <path d={path} fill="none" stroke={c.a} strokeWidth={2} />{step === 3 ? tx(c, 300, 136, "단서를 따라 목표 도착", "end", c.ink, 10) : tx(c, 300, 136, "막대 = 단서의 세기", "end", c.sub, 10)}</g>;
  } },
  liveness: { d: 6, k: 5.5, draw: (t, c) => {
    const done = Math.min(4, Math.floor(t / 1.3));
    return <g>{bx(210, 46, 80, 46, c.a, c.af, 2)}{tx(c, 250, 74, "처리기", "middle", c.ink)}
      {[0, 1, 2, 3].map((i) => { const fin = i < done, cur = i === done, x = fin ? 40 + i * 26 : cur ? lp(170, 236, (t % 1.3) / 1.3) : 170 - (i - done) * 30, y = fin ? 118 : 69;
        return <g key={i}>{bx(x - 11, y - 11, 22, 22, fin ? c.a : c.n, fin ? c.a : c.bg, 1.5, undefined, 5)}{fin ? check(x, y, c.bg, 0.8) : tx(c, x, y + 4, String(i + 1), "middle", c.ink, 10)}</g>; })}
      {tx(c, 12, 22, "기다리는 요청도 언젠가 반드시 처리됨", "start", c.ink)}{tx(c, 300, 136, "완료", "end", c.sub, 10)}</g>;
  } },
  "deadlock freedom": { d: 6, k: 2, draw: (t, c) => <g>{tx(c, 12, 16, t < 3 ? "순서 없이 락을 잡으면" : "락 순서를 고정하면", "start", c.ink, 11)}{lockScene(t, c, t >= 3)}</g> },
  linearizability: { d: 6, k: 4.5, draw: (t, c) => {
    const cur = lp(30, 290, cl(t / 3)), q = sg(t, 3.2, 4.2);
    return <g>{tx(c, 12, 26, "A", "start", c.ink)}{tx(c, 12, 62, "B", "start", c.ink)}{tx(c, 12, 114, "전역", "start", c.sub, 10)}
      {bx(40, 16, Math.max(0, Math.min(140, cur - 40)), 16, c.line, c.f, 1, undefined, 4)}{cur > 60 ? tx(c, 60, 28, "쓰기 x=1", "start", c.ink, 10) : null}
      {bx(120, 52, Math.max(0, Math.min(140, cur - 120)), 16, c.line, c.f, 1, undefined, 4)}{cur > 140 ? tx(c, 140, 64, "읽기 → 1", "start", c.ink, 10) : null}
      {ln(cur, 8, cur, 76, c.n, 1, "3 3")}{ln(40, 110, 290, 110, c.line, 2)}
      {t > 3 ? <g>{dt(130, lp(24, 110, q), 5, c.a)}{dt(210, lp(60, 110, q), 5, c.a)}</g> : null}
      {q > 0.9 ? <g>{tx(c, 130, 130, "쓰기", "middle", c.ink, 10)}{tx(c, 210, 130, "읽기", "middle", c.ink, 10)}{ar(145, 110, 195, 110, c.a, 2)}</g> : null}
      {tx(c, 308, 96, "각 연산이 한 순간에 일어난 것처럼", "end", c.sub, 10, q)}</g>;
  } },
  "vacuously true": { d: 6, k: 4.6, draw: (t, c) => {
    const p = sg(t, 1, 1.6), gone = sg(t, 3, 3.6);
    return <g>{bx(16, 20, 100, 56, c.n, c.bg, 1.5, "4 3")}{tx(c, 66, 52, "[ ] 빈 목록", "middle", c.sub)}
      {tx(c, 130, 40, "every(승인됨)", "start", c.ink, 11)}{p > 0 ? <g opacity={p}>{dt(265, 40, 13, c.a)}{check(265, 40, c.bg)}{tx(c, 130, 60, "검사할 게 없어서 참", "start", c.sub, 10)}</g> : null}
      <g opacity={1 - gone}>{bx(16, 90, 100, 32, c.line, c.f)}{tx(c, 66, 110, "기능 코드", "middle", c.ink)}</g>
      {gone > 0 ? <g opacity={gone}>{tx(c, 66, 110, "삭제됨", "middle", c.sub)}{tx(c, 130, 104, "기능을 지워도 테스트 통과", "start", c.ink, 11)}<circle cx={265} cy={40} r={19} fill="none" stroke={c.b} strokeWidth={2.5} /></g> : null}</g>;
  } },
  idempotency: { d: 5.5, k: 4.2, draw: (t, c) => {
    const taps = [0.4, 1.1, 1.8];
    return <g>{bx(16, 50, 70, 36, c.line, c.f)}{tx(c, 51, 72, "결제", "middle", c.ink)}{bx(230, 40, 80, 56, c.line, c.bg)}{tx(c, 270, 58, "원장", "middle", c.sub, 10)}
      {taps.map((s, i) => { const p = cl((t - s) / 1.2), x = lp(90, 226, p); return t > s && p < 1 ? <g key={i}>{dt(x, 68, 5, i ? c.n : c.a)}{tx(c, x, 58, "키 42", "middle", c.sub, 9)}</g> : null; })}
      {t > 1.6 ? <g>{bx(240, 66, 60, 20, c.a, c.af, 1.5, undefined, 4)}{tx(c, 270, 80, "1건 처리", "middle", c.ink, 10)}</g> : null}
      {t > 2.4 ? tx(c, 160, 120, "같은 키로 3번 보내도 결과는 1번", "middle", c.ink) : tx(c, 160, 120, "버튼을 여러 번 누름", "middle", c.sub)}</g>;
  } },
  "circuit breaker": { d: 7, k: 3.5, draw: (t, c) => {
    const st = t < 2.2 ? "닫힘" : t < 4.6 ? "열림" : t < 5.6 ? "반열림" : "닫힘", open = st === "열림", ang = open ? -35 : st === "반열림" ? -15 : 0;
    const ph = (t * 1.4) % 1, fail = t > 1 && t < 2.2;
    return <g>{bx(12, 52, 56, 32, c.line, c.f)}{tx(c, 40, 72, "호출자", "middle", c.ink, 10)}{bx(252, 52, 56, 32, fail ? c.b : c.line, c.f)}{tx(c, 280, 72, "외부 API", "middle", c.ink, 10)}
      {ln(68, 68, 140, 68, c.n, 2)}{ln(180, 68, 252, 68, c.n, 2)}<g transform={`rotate(${ang} 140 68)`}>{ln(140, 68, 180, 68, open ? c.b : c.a, 4)}</g>{dt(140, 68, 4, c.ink)}{dt(180, 68, 4, c.ink)}
      {!open ? dt(lp(70, 250, ph), 60, 4, fail ? c.b : c.a) : dt(lp(70, 136, ph), 60, 4, c.n)}{open ? tx(c, 138, 46, "즉시 거절", "end", c.sub, 10) : null}
      {fail ? cross(280, 40, c.b) : null}{tx(c, 160, 116, `상태: ${st}`, "middle", c.ink, 12)}{tx(c, 160, 134, "연속 실패 → 차단 → 시험 호출 → 복구", "middle", c.sub, 10)}</g>;
  } },
  "exponential backoff": { d: 6, k: 5.6, draw: (t, c) => {
    const at = [0, 1, 2, 4, 8], X = (s: number) => 30 + s * 32, now = t * 1.6;
    return <g>{ln(30, 60, 300, 60, c.line, 2)}{at.map((s, i) => now >= s ? <g key={i}>{dt(X(s), 60, 7, i === 4 ? c.a : c.n)}{i < 4 ? cross(X(s), 60, c.bg, 3) : check(X(s), 60, c.bg, 0.7)}{i > 0 ? tx(c, (X(at[i - 1]) + X(s)) / 2, 46, `${s - at[i - 1]}초`, "middle", c.sub, 10) : null}</g> : null)}
      {ln(30, 100, 300, 100, c.line, 1)}{[0, 1.2, 2.5, 4.6, 8.3].map((s, i) => now >= s ? <g key={i}>{dt(X(s), 100, 4, c.n, 0.7)}</g> : null)}
      {tx(c, 12, 24, "재시도 간격을 1, 2, 4초로 두 배씩", "start", c.ink)}{tx(c, 300, 124, "아래: 지터로 클라이언트끼리 시점 분산", "end", c.sub, 10)}</g>;
  } },
  backpressure: { d: 7, k: 3, draw: (t, c) => {
    const slow = t > 3.2, fill = Math.min(5, slow ? 5 - Math.floor((t - 3.2) / 0.9) : Math.floor(t / 0.6)), ph = ((t * (slow ? 0.8 : 2.2)) % 1);
    return <g>{bx(12, 52, 60, 34, c.line, c.f)}{tx(c, 42, 73, "생산자", "middle", c.ink, 10)}{bx(250, 52, 60, 34, c.line, c.f)}{tx(c, 280, 73, "소비자", "middle", c.ink, 10)}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={98 + i * 26} y={56} width={22} height={26} rx={4} fill={i < fill ? c.n : c.bg} stroke={c.line} />)}
      {dt(lp(74, 96, ph), 69, 4, c.a)}{fill >= 5 || slow ? <g>{ar(180, 104, 70, 104, c.a, 2)}{tx(c, 125, 122, "가득 참 → 속도 줄여!", "middle", c.ink, 11)}</g> : tx(c, 160, 122, "큐가 차오름", "middle", c.sub)}
      {tx(c, 12, 24, slow ? "생산 속도를 소비 속도에 맞춤" : "생산이 소비보다 빠름", "start", c.ink)}</g>;
  } },
  "eventual consistency": { d: 6.5, k: 2.4, draw: (t, c) => {
    const up = [t > 0.6, t > 2.2, t > 3.6];
    return <g>{[0, 1, 2].map((i) => { const x = 30 + i * 100; return <g key={i}>{bx(x, 44, 60, 40, up[i] ? c.a : c.line, up[i] ? c.af : c.bg, up[i] ? 2 : 1.5)}{tx(c, x + 30, 69, up[i] ? "v2" : "v1", "middle", c.ink, 12)}{tx(c, x + 30, 100, `복제본 ${i + 1}`, "middle", c.sub, 10)}</g>; })}
      {inr(t, 0.6, 2.2) ? dt(lp(90, 130, sg(t, 0.6, 2.2)), 64, 4, c.a) : null}{inr(t, 2.2, 3.6) ? dt(lp(190, 230, sg(t, 2.2, 3.6)), 64, 4, c.a) : null}
      {inr(t, 1.6, 3.6) ? <g>{ar(260, 20, 260, 40, c.b, 2)}{tx(c, 250, 20, "지금 읽으면 옛 값", "end", c.ink, 10)}</g> : null}
      {tx(c, 160, 128, t > 3.6 ? "잠시 뒤 모두 같은 값으로 수렴" : "쓰기는 퍼지는 데 시간이 걸림", "middle", c.ink)}</g>;
  } },
  "thundering herd": { d: 6, k: 2.2, draw: (t, c) => {
    const ex = t > 1.2, rush = sg(t, 1.3, 2.2), single = t > 3.4;
    return <g>{bx(130, 16, 60, 28, c.line, ex && !single ? c.bg : c.af, 1.5, ex && !single ? "4 3" : undefined)}{tx(c, 160, 34, ex && !single ? "캐시 만료" : "캐시", "middle", c.ink, 10)}
      {bx(130, 96, 60, 30, rush > 0.9 && !single ? c.b : c.line, c.f, 2)}{tx(c, 160, 116, "DB", "middle", c.ink)}
      {Array.from({ length: 8 }, (_, i) => { const x0 = 20 + i * 40 - (i > 3 ? 0 : 0), go = single ? (i === 3 ? sg(t, 3.6, 4.4) : 0) : rush; const x = lp(x0 > 300 ? 300 : x0, 160, go), y = lp(66, 96, go);
        return <g key={i}>{dt(x, y, 5, go > 0 ? c.a : c.n)}</g>; })}
      {tx(c, 310, 70, single ? "한 요청만 DB로" : rush > 0.5 ? "동시에 몰림" : "", "end", c.ink, 10)}</g>;
  } },
  "n+1 query problem": { d: 6, k: 4.5, draw: (t, c) => {
    const n = Math.min(10, Math.floor(t / 0.35));
    return <g>{tx(c, 12, 20, `N+1: 쿼리 ${1 + n}회`, "start", c.ink)}{bx(250, 14, 56, 46, c.line, c.f)}{tx(c, 278, 41, "DB", "middle", c.ink)}
      {Array.from({ length: n + 1 }, (_, i) => <g key={i}>{ln(20 + i * 20, 46, 20 + i * 20 + 14, 46, i === 0 ? c.ink : c.n, 3)}</g>)}
      {tx(c, 12, 92, "JOIN / 배치 조회: 2회", "start", c.ink)}{bx(250, 86, 56, 46, c.a, c.af, 2)}{tx(c, 278, 113, "DB", "middle", c.ink)}
      {t > 0.6 ? ln(20, 110, 120, 110, c.a, 5) : null}{t > 1.2 ? ln(20, 122, 120, 122, c.a, 5) : null}</g>;
  } },
  "canary release": { d: 7, k: 3, draw: (t, c) => {
    const share = t < 2.5 ? 0.05 : t < 4.8 ? 0.5 : 1, items: ReactNode[] = [];
    for (let i = 0; i < 12; i++) { const ph = ((t * 0.7 + i / 12) % 1), toNew = rnd(i * 3.1 + Math.floor(t * 0.7 + i / 12)) < share, x = lp(20, 260, ph), y = ph < 0.4 ? 70 : lp(70, toNew ? 34 : 106, cl((ph - 0.4) / 0.3));
      items.push(<g key={i}>{dt(x, y, 4, toNew ? c.a : c.n)}</g>); }
    return <g>{items}{bx(262, 18, 50, 32, c.a, c.af, 2)}{tx(c, 287, 38, "v2", "middle", c.ink)}{bx(262, 90, 50, 32, c.line, c.f)}{tx(c, 287, 110, "v1", "middle", c.ink)}
      {tx(c, 12, 22, `새 버전으로 ${Math.round(share * 100)}%`, "start", c.ink, 12)}{tx(c, 12, 134, "지표가 괜찮으면 비율을 넓힘", "start", c.sub, 10)}</g>;
  } },
  "saga pattern": { d: 7, k: 4.6, draw: (t, c) => {
    const S = ["주문", "결제", "배송"], ok = [t > 0.8, t > 1.6, false], failed = t > 2.6;
    return <g>{S.map((s, i) => { const x = 20 + i * 104; return <g key={i}>{bx(x, 30, 72, 34, i === 2 && failed ? c.b : ok[i] ? c.a : c.line, ok[i] ? c.af : c.bg, 2)}{tx(c, x + 36, 51, s, "middle", c.ink)}
        {i < 2 ? ar(x + 74, 47, x + 102, 47, c.n) : null}{i === 2 && failed ? cross(x + 66, 30, c.b) : null}</g>; })}
      {t > 3.2 ? <g>{ar(228, 96, 152, 96, c.a, 2)}{bx(124, 82, 72, 28, c.a, c.bg, 1.5, "4 3")}{tx(c, 160, 100, "결제 취소", "middle", c.ink, 10)}</g> : null}
      {t > 4.2 ? <g>{ar(122, 96, 94, 96, c.a, 2)}{bx(20, 82, 72, 28, c.a, c.bg, 1.5, "4 3")}{tx(c, 56, 100, "주문 취소", "middle", c.ink, 10)}</g> : null}
      {tx(c, 160, 132, failed ? "실패 지점부터 거꾸로 보상 트랜잭션" : "단계별 로컬 트랜잭션", "middle", c.sub, 10)}</g>;
  } },
  "list virtualization": { d: 6, k: 2, draw: (t, c) => {
    const off = (t * 22) % 22, base = Math.floor(t);
    return <g>{bx(96, 30, 128, 80, c.a, "none", 2)}{tx(c, 232, 44, "화면", "start", c.ink, 10)}
      {Array.from({ length: 8 }, (_, i) => { const y = 4 + i * 22 - off, vis = y + 16 > 30 && y < 110; return <g key={i}><rect x={104} y={y} width={112} height={16} rx={3} fill={vis ? c.n : "none"} stroke={vis ? "none" : c.line} strokeDasharray="3 3" opacity={vis ? 0.55 : 0.8} />{tx(c, 110, y + 12, `행 ${base + i + 1}`, "start", vis ? c.ink : c.sub, 9)}</g>; })}
      {tx(c, 12, 70, "1만 행 중", "start", c.sub, 10)}{tx(c, 12, 84, "보이는 것만 그림", "start", c.ink, 10)}</g>;
  } },
  /* ---------- video ---------- */
  "match cut": { d: 5, k: 3, draw: (t, c) => { const B = t > 2.5;
    return <g>{bx(40, 14, 240, 104, c.line, B ? c.f : c.bg)}
      {B ? <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{dt(60 + rnd(i) * 200, 24 + rnd(i + 5) * 80, 1.5, c.ink, 0.6)}</g>)}</g> : <g><ellipse cx={160} cy={66} rx={64} ry={30} fill="none" stroke={c.ink} strokeWidth={2} /></g>}
      {dt(160, 66, 20 + 2 * Math.sin(t * 5), c.a)}{tx(c, 160, 134, B ? "장면 2: 달" : "장면 1: 눈동자", "middle", c.ink)}{tx(c, 276, 30, B ? "컷!" : "", "end", c.ink, 11)}</g>; } },
  "dolly zoom": { d: 5, k: 2.5, draw: (t, c) => { const s = 0.5 - 0.5 * Math.cos((t / 5) * Math.PI * 2), sp = lp(26, 64, s);
    return <g>{ln(20, 108, 300, 108, c.line, 1.5)}{[-3, -2, -1, 1, 2, 3].map((k) => { const x = 160 + k * sp, h = lp(30, 70, s) * (1 - Math.abs(k) * 0.08); return <g key={k}><rect x={x - 5} y={108 - h} width={10} height={h} rx={2} fill={c.n} opacity={0.45} /></g>; })}
      <rect x={148} y={58} width={24} height={50} rx={6} fill={c.a} />{dt(160, 48, 10, c.a)}
      {tx(c, 12, 20, "인물 크기는 그대로", "start", c.ink)}{tx(c, 12, 134, s > 0.5 ? "카메라 전진 + 줌 아웃 → 배경이 넓어짐" : "카메라 후진 + 줌 인 → 배경이 다가옴", "start", c.sub, 10)}</g>; } },
  "rack focus": { d: 5, k: 3.6, draw: (t, c) => { const f = sg(t, 2, 2.8), blur = (b: number, x: number, y: number, r: number, col: string) => <g>{b > 0.1 ? [-1, 1].map((k) => <g key={k}>{dt(x + k * 5 * b, y, r + 3 * b, col, 0.25)}</g>) : null}{dt(x, y, r, col, 1 - 0.5 * b)}</g>;
    return <g>{blur(f, 90, 70, 34, c.a)}{blur(1 - f, 240, 56, 14, c.ink)}{tx(c, 90, 130, "앞 인물", "middle", f < 0.5 ? c.ink : c.sub)}{tx(c, 240, 100, "뒤 인물", "middle", f > 0.5 ? c.ink : c.sub)}
      {tx(c, 308, 20, f < 0.5 ? "초점: 앞" : "초점: 뒤로 이동", "end", c.ink)}</g>; } },
  "squash and stretch": { d: 2, k: 0.98, draw: (t, c) => { const p = (t % 1) * 2 - 1, y = 104 - 76 * (1 - p * p), near = 1 - Math.abs(p), sq = Math.abs(p) > 0.9;
    const rx = sq ? 22 : lp(14, 12, near), ry = sq ? 10 : lp(16, 20, near * 0.6);
    return <g>{ln(40, 116, 280, 116, c.line, 2)}<ellipse cx={160} cy={sq ? 116 - ry : y} rx={rx} ry={ry} fill={c.a} />
      {tx(c, 12, 20, sq ? "닿는 순간 납작하게" : "빠를수록 길게", "start", c.ink)}{tx(c, 308, 134, "부피는 유지", "end", c.sub, 10)}</g>; } },
  anticipation: { d: 3.5, k: 1.3, draw: (t, c) => { const wind = sg(t, 0.6, 1.4), dash = sg(t, 1.5, 1.8), x = 80 - 16 * wind * (1 - dash) + 170 * dash, sq = wind * (1 - dash);
    return <g>{ln(10, 108, 310, 108, c.line, 2)}<rect x={x} y={108 - 40 * (1 - 0.25 * sq)} width={22 * (1 + 0.25 * sq)} height={40 * (1 - 0.25 * sq)} rx={5} fill={c.a} />
      {dash > 0 && dash < 1 ? [1, 2, 3].map((k) => <g key={k}>{ln(x - 10 * k, 80 + k * 6, x - 10 * k - 18, 80 + k * 6, c.n, 2)}</g>) : null}
      {tx(c, 12, 20, t < 1.5 ? (wind > 0 ? "준비 동작: 뒤로 웅크림" : "대기") : "본 동작: 앞으로 튀어나감", "start", c.ink)}</g>; } },
  "slow in and slow out": { d: 4, k: 3.9, draw: (t, c) => { const p = cl(t / 3.2), N = 11;
    return <g>{tx(c, 12, 30, "일정 속도", "start", c.sub, 10)}{tx(c, 12, 90, "천천히 출발·도착", "start", c.ink, 10)}
      {Array.from({ length: N }, (_, i) => <g key={i}>{dt(lp(110, 300, i / (N - 1)), 50, 3, c.n, 0.5)}{dt(lp(110, 300, ez(i / (N - 1))), 110, 3, c.a, 0.5)}</g>)}
      {dt(lp(110, 300, p), 50, 8, c.n)}{dt(lp(110, 300, ez(p)), 110, 8, c.a)}{tx(c, 308, 134, "점 = 같은 시간 간격의 위치", "end", c.sub, 10)}</g>; } },
  "j-cut": { d: 6, k: 3, draw: (t, c) => cutTracks(t, c, true) },
  "l-cut": { d: 6, k: 3, draw: (t, c) => cutTracks(t, c, false) },
  "speed ramp": { d: 5, k: 2.2, draw: (t, c) => { const sp = (u: number) => (u < 1.4 ? 1 : u < 1.9 ? lp(1, 0.2, (u - 1.4) / 0.5) : u < 3.1 ? 0.2 : u < 3.6 ? lp(0.2, 1, (u - 3.1) / 0.5) : 1);
    let x = 20; for (let u = 0; u < t; u += 0.02) x += sp(u) * 1.6; x = Math.min(x, 300);
    let d = ""; for (let u = 0; u <= 5; u += 0.1) d += `${d ? "L" : "M"}${20 + u * 56} ${126 - sp(u) * 40} `;
    return <g>{ln(10, 60, 310, 60, c.line, 1.5)}<rect x={x - 8} y={40} width={16} height={20} rx={4} fill={c.a} />
      <path d={d} fill="none" stroke={c.n} strokeWidth={2} />{dt(20 + t * 56, 126 - sp(t) * 40, 5, c.a)}{tx(c, 12, 20, sp(t) < 0.5 ? "슬로모션 구간" : "정상 속도", "start", c.ink)}{tx(c, 308, 80, "아래: 재생 속도", "end", c.sub, 10)}</g>; } },
  "smear frame": { d: 3, k: 1.25, draw: (t, c) => { const sm = inr(t, 1.2, 1.32), x = t < 1.2 ? 60 : t < 1.32 ? 160 : 260;
    return <g>{ln(10, 100, 310, 100, c.line, 1.5)}{sm ? <rect x={70} y={64} width={190} height={22} rx={11} fill={c.a} opacity={0.8} /> : <rect x={x - 11} y={64} width={22} height={22} rx={5} fill={c.a} />}
      {frameStrip(c, t, 3, (i) => i === 9 || i === 10, "중간 프레임을 늘어뜨려 속도감")}</g>; } },
  "screen shake": { d: 3, k: 1.15, draw: (t, c) => { const s = t - 1, amp = s > 0 && s < 0.7 ? 8 * Math.exp(-s * 5) : 0, ox = amp * Math.sin(t * 70), oy = amp * Math.cos(t * 53);
    let d = ""; for (let u = 0; u <= 0.7; u += 0.02) d += `${d ? "L" : "M"}${190 + u * 160} ${128 - 8 * Math.exp(-u * 5) * Math.sin(u * 70)} `;
    return <g><g transform={`translate(${ox} ${oy})`}>{bx(30, 14, 260, 92, c.line, c.bg)}{ln(30, 90, 290, 90, c.line)}<rect x={100} y={60} width={18} height={30} rx={4} fill={c.ink} /><rect x={180} y={54} width={26} height={36} rx={4} fill={c.a} /></g>
      <path d={d} fill="none" stroke={c.n} strokeWidth={1.5} />{tx(c, 182, 132, "흔들림 감쇠", "end", c.sub, 10)}</g>; } },
  /* ---------- content ---------- */
  "visual hierarchy": { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 1.2, 2.4);
    return <g>{bx(60, 10, 200, 120, c.line, c.bg)}<rect x={76} y={22} width={lp(140, 160, p)} height={lp(8, 16, p)} rx={3} fill={c.ink} opacity={lp(0.4, 0.9, p)} />
      <rect x={76} y={lp(40, 48, p)} width={lp(140, 110, p)} height={lp(8, 9, p)} rx={3} fill={c.n} opacity={lp(0.4, 0.7, p)} />
      {[0, 1].map((i) => <rect key={i} x={76} y={lp(56, 66, p) + i * 12} width={lp(140, 168, p)} height={lp(8, 5, p)} rx={2} fill={c.n} opacity={0.4} />)}
      <rect x={76} y={lp(84, 98, p)} width={lp(140, 70, p)} height={lp(8, 20, p)} rx={lp(3, 10, p)} fill={p > 0.5 ? c.a : c.n} opacity={lp(0.4, 1, p)} />
      {tx(c, 308, 134, p > 0.5 ? "제목 → 부제 → 본문 → 버튼" : "모두 같은 무게", "end", c.ink, 10)}</g>; } },
  bluf: { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 1.3, 2.6), lab = ["배경", "경과", "분석", "결론"];
    return <g>{lab.map((s, i) => { const y = i === 3 ? lp(16 + 3 * 28, 16, p) : 16 + (i + 1) * 28 * p + i * 28 * (1 - p); return <g key={i}>{bx(90, y, 140, 22, i === 3 ? c.a : c.line, i === 3 ? c.af : c.f, i === 3 ? 2 : 1, undefined, 4)}{tx(c, 160, y + 15, s, "middle", c.ink, 11)}</g>; })}
      {tx(c, 12, 70, p > 0.5 ? "결론부터" : "결론이 끝에", "start", c.ink, 11)}</g>; } },
  "fitts's law": { d: 5, k: 4.8, draw: (t, c) => { const a = sg(t, 0.3, 1.1), b = sg(t, 0.3, 3.2), wob = Math.sin(t * 14) * 6 * (1 - b) * (b > 0.6 ? 1 : 0);
    return <g>{tx(c, 12, 18, "가깝고 큼: 0.4초", "start", c.ink, 10)}{tx(c, 12, 82, "멀고 작음: 1.2초", "start", c.sub, 10)}
      {bx(110, 26, 70, 34, c.a, c.af, 2, undefined, 8)}{dt(296, 104, 5, c.n, 1, c.n)}
      <polygon points={`${lp(20, 140, a)},${lp(40, 40, a)} ${lp(20, 140, a) + 8},${lp(40, 40, a) + 12} ${lp(20, 140, a) + 3},${lp(40, 40, a) + 11}`} fill={c.ink} />
      <polygon points={`${lp(20, 293, b) + wob},${lp(104, 101, b)} ${lp(20, 293, b) + wob + 8},${lp(104, 101, b) + 12} ${lp(20, 293, b) + wob + 3},${lp(104, 101, b) + 11}`} fill={c.ink} />
      {tx(c, 160, 134, "거리↑ 크기↓ → 누르기까지 시간↑", "middle", c.sub, 10)}</g>; } },
  "hick's law": { d: 5, k: 3.2, draw: (t, c) => { const p = sg(t, 0.5, 3);
    return <g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={20 + (i % 4) * 30} y={20 + Math.floor(i / 4) * 24} width={24} height={18} rx={3} fill={c.n} opacity={0.45} />)}
      {Array.from({ length: 3 }, (_, i) => <rect key={i} x={190 + i * 40} y={44} width={32} height={22} rx={4} fill={c.a} opacity={0.85} />)}
      <rect x={20} y={104} width={114 * p} height={10} rx={4} fill={c.n} /><rect x={190} y={104} width={Math.min(1, p * 2.5) * 50} height={10} rx={4} fill={c.a} />
      {tx(c, 20, 132, "선택지 12개: 결정이 느림", "start", c.sub, 10)}{tx(c, 190, 132, "3개: 빠름", "start", c.ink, 10)}</g>; } },
  chunking: { d: 4.5, k: 3.5, draw: (t, c) => { const s = "01012345678", p = sg(t, 1, 2.2), gx = (i: number) => (i < 3 ? 0 : i < 7 ? 1 : 2);
    return <g>{s.split("").map((ch, i) => { const x0 = 50 + i * 20, x1 = 46 + i * 18 + gx(i) * 22; return <g key={i}>{tx(c, lp(x0, x1, p), 74, ch, "middle", c.ink, 18)}</g>; })}
      {p > 0.9 ? [[37, 3], [113, 4], [207, 4]].map((g, i) => <g key={i}>{ln(g[0], 86, g[0] + g[1] * 18, 86, c.a, 3)}</g>) : null}
      {tx(c, 160, 124, p > 0.5 ? "3·4·4 덩어리로 묶으면 기억이 쉬움" : "11자리를 한 줄로", "middle", c.sub, 11)}</g>; } },
  "peak-end rule": { d: 5.5, k: 4.8, draw: (t, c) => { const f = (x: number) => 80 - 18 * Math.sin(x / 22) - (Math.abs(x - 120) < 20 ? (20 - Math.abs(x - 120)) * 2.2 : 0) - (x > 260 ? (x - 260) * 0.9 : 0);
    const p = cl(t / 3.2), q = sg(t, 3.4, 4.2); let d = ""; for (let x = 20; x <= 20 + 280 * p; x += 3) d += `${d ? "L" : "M"}${x} ${f(x)} `;
    return <g>{ln(20, 110, 300, 110, c.line)}<path d={d} fill="none" stroke={q > 0 ? c.n : c.a} strokeWidth={2} opacity={q > 0 ? 0.6 : 1} />
      {q > 0 ? <g opacity={q}>{dt(120, f(120), 7, c.a)}{dt(299, f(299), 7, c.a)}{tx(c, 120, f(120) - 12, "절정", "middle", c.ink, 10)}{tx(c, 296, f(299) - 12, "끝", "end", c.ink, 10)}</g> : null}
      {tx(c, 160, 132, q > 0 ? "기억 = 절정 + 마지막 순간" : "경험의 흐름", "middle", c.sub, 10)}</g>; } },
  "input buffering": { d: 3.5, k: 1.7, draw: (t, c) => { const land = 1.75, y = t < land ? lp(20, 84, (t / land) * (t / land)) : t < 2.65 ? 84 - (110 * (t - land) - 125 * (t - land) * (t - land)) : 84;
    const buf = inr(t, 1.6, land);
    return <g><rect x={0} y={100} width={320} height={40} fill={c.f} /><rect x={152} y={y} width={16} height={16} rx={3} fill={buf ? c.a : c.ink} />
      <rect x={196} y={60} width={60} height={8} rx={3} fill={c.a} opacity={0.35} />{tx(c, 226, 54, "입력 기억 0.15초", "middle", c.sub, 10)}
      {t > 1.6 ? tx(c, 196, 84, t < land ? "착지 전 점프 입력" : t < 2.6 ? "착지하자마자 점프" : "", "start", c.ink, 10) : null}</g>; } },
  "data-ink ratio": { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 1, 2.6), v = [40, 70, 55, 90];
    return <g>{[0, 1, 2, 3, 4].map((i) => <g key={i}>{ln(40, 20 + i * 22, 290, 20 + i * 22, c.n, 1.5, undefined, 0.7 * (1 - p))}</g>)}
      {bx(36, 12, 258, 100, c.ink, c.f, 2, undefined, 2, 1 - p)}
      {v.map((h, i) => <g key={i}><rect x={60 + i * 58} y={108 - h} width={34} height={h} fill={p > 0.5 ? c.a : c.n} stroke={c.ink} strokeWidth={2 * (1 - p)} />{p > 0.8 ? tx(c, 77 + i * 58, 102 - h, String(h), "middle", c.ink, 10) : null}</g>)}
      {tx(c, 160, 132, p > 0.5 ? "데이터를 그리는 잉크만 남김" : "격자·테두리·배경이 가득", "middle", c.sub, 10)}</g>; } },
  "audio ducking": { d: 6, k: 2.8, draw: (t, c) => { const env = (x: number) => { const u = (x - 20) / 280 * 6; return 1 - 0.7 * (sg(u, 1.4, 1.8) - sg(u, 4, 4.4)); }, cur = 20 + (t / 6) * 280;
    let m = "", vv = "", e = ""; for (let x = 20; x <= 300; x += 2) { const u = ((x - 20) / 280) * 6; m += `${m ? "L" : "M"}${x} ${100 - 14 * env(x) * Math.sin(x / 3)} `; vv += `${vv ? "L" : "M"}${x} ${40 - (u > 1.6 && u < 4.2 ? 14 * Math.sin(x / 2) * Math.abs(Math.sin(x / 15)) : 0)} `; e += `${e ? "L" : "M"}${x} ${76 - 16 * env(x)} `; }
    return <g>{tx(c, 12, 18, "목소리", "start", c.ink, 10)}{tx(c, 12, 132, "배경음악", "start", c.sub, 10)}<path d={vv} fill="none" stroke={c.a} strokeWidth={1.5} /><path d={m} fill="none" stroke={c.n} strokeWidth={1.5} />
      <path d={e} fill="none" stroke={c.ink} strokeWidth={1.5} strokeDasharray="4 3" />{ln(cur, 20, cur, 118, c.ink, 1, undefined, 0.5)}{tx(c, 308, 132, "말할 때 음악이 자동으로 내려감", "end", c.sub, 10)}</g>; } },
  "gestalt principles": { d: 5, k: 3.8, draw: (t, c) => { const p = sg(t, 1, 2.2), q = sg(t, 2.4, 3);
    return <g>{Array.from({ length: 12 }, (_, i) => { const g = Math.floor(i / 4), x = lp(30 + i * 24, 34 + g * 92 + (i % 4) * 16, p); return <g key={i}>{dt(x, 66, 6, q > 0 ? c.a : c.n)}</g>; })}
      {q > 0 ? [0, 1, 2].map((g) => <g key={g}>{bx(24 + g * 92, 50, 68, 32, c.a, "none", 1.5, "4 3", 16, q)}</g>) : null}
      {tx(c, 160, 120, p > 0.5 ? "가까이 있으면 한 묶음으로 보임 (근접성)" : "같은 간격의 점 12개", "middle", c.sub, 11)}</g>; } },
  /* ---------- AI creation ---------- */
  controlnet: { d: 6, k: 2, draw: (t, c) => { const a = -0.6 + 1.2 * (0.5 - 0.5 * Math.cos((t / 6) * Math.PI * 2)), fig = (x: number, col: string, w: number) => <g>
      {dt(x, 34, 9, w > 3 ? col : "none", 1, w > 3 ? undefined : col)}{ln(x, 44, x, 82, col, w)}{ln(x, 82, x - 14, 112, col, w)}{ln(x, 82, x + 14, 112, col, w)}
      {ln(x, 54, x - 24 * Math.cos(a), 54 - 24 * Math.sin(a), col, w)}{ln(x, 54, x + 22, 70, col, w)}</g>;
    return <g>{fig(70, c.ink, 2)}{tx(c, 70, 132, "포즈 조건", "middle", c.sub, 10)}{ar(120, 70, 190, 70, c.n, 2)}{tx(c, 155, 60, "생성", "middle", c.sub, 10)}
      {fig(250, c.a, 9)}{tx(c, 250, 132, "같은 포즈로 생성", "middle", c.ink, 10)}</g>; } },
  lora: { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 0.6, 1.8), q = sg(t, 2.2, 3.2);
    return <g>{bx(20, 20, 90, 90, c.line, c.f, 1.5, undefined, 4)}{tx(c, 65, 70, "기본 가중치", "middle", c.ink, 10)}{tx(c, 65, 126, "고정", "middle", c.sub, 10)}
      {tx(c, 124, 70, "+", "middle", c.ink, 16)}<g opacity={p}>{bx(140, 20, 14, 90, c.a, c.af, 1.5, undefined, 3)}{tx(c, 162, 70, "×", "middle", c.ink, 13)}{bx(172, 58, 90, 14, c.a, c.af, 1.5, undefined, 3)}{tx(c, 200, 126, "작은 어댑터만 학습", "middle", c.ink, 10)}</g>
      <rect x={20} y={20} width={90} height={90} rx={4} fill={c.a} opacity={0.35 * q} />{q > 0.5 ? tx(c, 300, 40, "= 새 스타일", "end", c.ink, 11) : null}</g>; } },
  "classifier-free guidance": { d: 6, k: 3, draw: (t, c) => { const s = 1 + 11 * (0.5 - 0.5 * Math.cos((t / 6) * Math.PI * 2)), ox = 40, oy = 110, ux = 110, uy = 90, cx2 = 140, cy2 = 70;
    const kk = 1 + (s - 1) * 0.25, gx = ux + kk * (cx2 - ux), gy = uy + kk * (cy2 - uy);
    return <g>{ar(ox, oy, ux, uy, c.n, 2)}{tx(c, ux + 4, uy + 14, "조건 없음", "start", c.sub, 10)}{ar(ox, oy, cx2, cy2, c.ink, 2)}{tx(c, cx2 + 4, cy2 + 12, "프롬프트", "start", c.ink, 10)}
      {ar(ox, oy, gx, gy, c.a, 3)}{tx(c, 12, 20, `CFG ${s.toFixed(1)}`, "start", c.ink, 13)}{tx(c, 308, 134, s > 9 ? "너무 높으면 과포화·뭉개짐" : s < 3 ? "낮으면 프롬프트를 덜 따름" : "적정 구간", "end", c.sub, 10)}</g>; } },
  inpainting: { d: 5.5, k: 4.2, draw: (t, c) => { const m = sg(t, 0.6, 1.4), n = inr(t, 1.6, 2.8), done = t >= 2.8, dots: ReactNode[] = [];
    if (n) for (let i = 0; i < 24; i++) dots.push(<g key={i}>{dt(190 + rnd(i + Math.floor(t * 8)) * 70, 40 + rnd(i * 2 + Math.floor(t * 8)) * 50, 2, c.n)}</g>);
    return <g>{bx(40, 20, 240, 100, c.line, c.bg)}{ln(40, 96, 280, 96, c.n, 1.5)}<polygon points="60,96 110,46 160,96" fill={c.n} opacity={0.45} />
      {!done && !n ? <rect x={204} y={56} width={36} height={40} rx={4} fill={c.ink} opacity={0.6} /> : null}
      {m > 0 ? <rect x={185} y={36} width={80} height={60} rx={4} fill={n ? c.bg : "none"} stroke={c.a} strokeWidth={2} strokeDasharray="5 4" opacity={m} /> : null}{dots}
      {done ? <g>{dt(225, 74, 18, c.a)}</g> : null}{tx(c, 160, 136, done ? "마스크 영역만 새로 그림" : "바꿀 부분만 마스크", "middle", c.sub, 10)}</g>; } },
  outpainting: { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 0.8, 2.6), w = lp(90, 280, p), h = lp(60, 110, p), x = 160 - w / 2, y = 70 - h / 2;
    return <g><rect x={x} y={y} width={w} height={h} rx={4} fill={c.f} stroke={c.line} />{ln(x, 82, x + w, 82, c.n, 1.5)}
      <polygon points={`${Math.max(x, 60)},82 ${lp(130, 90, p)},${lp(52, 46, p)} ${lp(190, 150, p)},82`} fill={c.n} opacity={0.5} />{p > 0.4 ? <polygon points={`200,82 250,50 ${Math.min(x + w, 300)},82`} fill={c.n} opacity={0.35 * p} /> : null}
      <rect x={115} y={40} width={90} height={60} rx={2} fill="none" stroke={c.a} strokeWidth={2} />{tx(c, 160, 134, p > 0.5 ? "원본 밖으로 장면을 이어 그림" : "원본 프레임", "middle", c.sub, 10)}</g>; } },
  "negative prompt": { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 1.2, 2.6), bad = ["흐림", "워터마크", "손가락 6개"];
    return <g>{bx(30, 20, 130, 100, c.line, c.bg)}{dt(95, 64, 24, c.a)}
      {bad.map((s, i) => <g key={i} opacity={1 - p}>{bx(38 + i * 6, 26 + i * 30, 70, 18, c.b, c.bg, 1.5, "3 2", 4)}{tx(c, 73 + i * 6, 39 + i * 30, s, "middle", c.ink, 9)}</g>)}
      {tx(c, 180, 34, "네거티브 프롬프트", "start", c.ink, 11)}{bad.map((s, i) => <g key={"n" + i} opacity={p}>{tx(c, 180, 56 + i * 18, `- ${s}`, "start", c.sub, 10)}</g>)}
      {tx(c, 180, 124, p > 0.5 ? "원치 않는 요소가 빠짐" : "", "start", c.ink, 10)}</g>; } },
  "denoising strength": { d: 6, k: 3.2, draw: (t, c) => { const s = lp(0.1, 0.95, 0.5 - 0.5 * Math.cos((t / 6) * Math.PI * 2)), j = (i: number) => (rnd(i) - 0.5) * 60 * s;
    return <g>{bx(20, 20, 110, 90, c.line, c.bg)}<rect x={50} y={60} width={50} height={40} fill={c.n} opacity={0.6} /><polygon points="45,60 75,36 105,60" fill={c.n} opacity={0.6} />{tx(c, 75, 126, "원본", "middle", c.sub, 10)}
      {bx(190, 20, 110, 90, c.line, c.bg)}<rect x={220 + j(1)} y={60 + j(2) * 0.4} width={50 + j(3) * 0.5} height={40} fill={c.a} opacity={0.8} /><polygon points={`${215 + j(4)},60 ${245 + j(5)},${36 + j(6) * 0.3} ${275 + j(7)},60`} fill={c.a} opacity={0.8} />
      {tx(c, 245, 126, `강도 ${s.toFixed(2)}`, "middle", c.ink, 10)}{ar(138, 65, 182, 65, c.n)}{tx(c, 160, 14, s > 0.7 ? "높을수록 원본에서 멀어짐" : "낮으면 원본 유지", "middle", c.sub, 10)}</g>; } },
  "seed locking": { d: 6, k: 2.5, draw: (t, c) => { const g = Math.floor(t / 1.5);
    return <g>{tx(c, 12, 22, "시드 랜덤", "start", c.sub, 10)}{tx(c, 12, 84, "시드 1234 고정", "start", c.ink, 10)}
      {[0, 1, 2].map((k) => <g key={k}>{bx(100 + k * 70, 8, 60, 50, c.line, c.bg, 1, undefined, 4)}{dt(110 + k * 70 + rnd(g * 7 + k) * 40, 18 + rnd(g * 5 + k + 1) * 30, 8, c.n)}
        {bx(100 + k * 70, 70, 60, 50, c.line, c.bg, 1, undefined, 4)}{dt(130 + k * 70, 95, 10, k === g % 3 ? c.a : c.n)}</g>)}
      {tx(c, 308, 136, "구도는 그대로, 프롬프트만 바꿔 비교", "end", c.sub, 10)}</g>; } },
  "temporal consistency": { d: 5, k: 2, draw: (t, c) => { const cur = Math.floor((t / 5) * 6) % 6;
    return <g>{tx(c, 12, 20, "깜빡임", "start", c.sub, 10)}{tx(c, 12, 82, "일관성 유지", "start", c.ink, 10)}
      {Array.from({ length: 6 }, (_, i) => <g key={i}>{bx(84 + i * 38, 26, 32, 32, i === cur ? c.ink : c.line, c.bg, 1, undefined, 3)}<rect x={92 + i * 38 + (rnd(i) - 0.5) * 10} y={34 + (rnd(i + 3) - 0.5) * 8} width={12 + rnd(i + 7) * 8} height={14 + rnd(i + 9) * 6} rx={3} fill={c.n} opacity={0.4 + rnd(i + 2) * 0.5} />
        {bx(84 + i * 38, 88, 32, 32, i === cur ? c.ink : c.line, c.bg, 1, undefined, 3)}<rect x={92 + i * 38 + i * 1.5} y={97} width={14} height={16} rx={3} fill={c.a} /></g>)}</g>; } },
  "regional prompting": { d: 5, k: 4, draw: (t, c) => { const p = sg(t, 0.6, 1.4), q = sg(t, 1.8, 2.8);
    return <g>{bx(40, 16, 240, 100, c.line, c.bg)}{ln(160, 16, 160, 116, c.a, 1.5, "5 4", p)}
      <g opacity={p}>{tx(c, 100, 32, "왼쪽: 고양이", "middle", c.ink, 10)}{tx(c, 220, 32, "오른쪽: 강아지", "middle", c.ink, 10)}</g>
      <g opacity={q}><ellipse cx={100} cy={80} rx={30} ry={20} fill={c.a} />{dt(78, 60, 11, c.a)}<rect x={190} y={64} width={60} height={30} rx={12} fill={c.n} />{dt(256, 60, 12, c.n)}</g>
      {tx(c, 160, 134, "영역마다 다른 프롬프트 → 섞이지 않음", "middle", c.sub, 10)}</g>; } },
  "sampling steps": { d: 5, k: 4.6, draw: (t, c) => { const p = sg(t, 0.2, 4), step = Math.max(1, Math.round(p * 30)), pts: ReactNode[] = [];
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, tx0 = 160 + 36 * Math.cos(a), ty0 = 70 + 36 * Math.sin(a), rx = 40 + rnd(i) * 240, ry = 20 + rnd(i + 50) * 100; pts.push(<g key={i}>{dt(lp(rx, tx0, p), lp(ry, ty0, p), 2.5, p > 0.9 ? c.a : c.n, lp(0.5, 1, p))}</g>); }
    return <g>{pts}{tx(c, 12, 20, `스텝 ${step}/30`, "start", c.ink, 12)}{tx(c, 308, 134, "스텝마다 노이즈를 조금씩 걷어냄", "end", c.sub, 10)}</g>; } },
  /* ---------- AI productivity ---------- */
  "context engineering": { d: 6, k: 4.8, draw: (t, c) => { const B: [string, number][] = [["시스템 지시", 1], ["도구 정의", 1], ["옛 로그", 0], ["검색 근거", 1], ["잡담", 0], ["사용자 요청", 1]], cut = sg(t, 3, 3.8);
    let y = 18; const rows: ReactNode[] = [];
    B.forEach(([s, keep], i) => { const p = sg(t, 0.2 + i * 0.4, 0.6 + i * 0.4), h = keep ? 16 : lp(16, 0, cut); if (h < 0.5) return; rows.push(<g key={i} opacity={p * (keep ? 1 : 1 - cut)}>{bx(110, y, 140, h, keep ? c.a : c.n, keep ? c.af : c.bg, 1, keep ? undefined : "3 3", 3)}{h > 10 ? tx(c, 180, y + 12, s, "middle", c.ink, 10) : null}</g>); y += h + 3; });
    return <g>{bx(100, 10, 160, 122, c.line, "none", 1.5, undefined, 6)}{rows}{tx(c, 12, 30, "컨텍스트 창", "start", c.sub, 10)}{tx(c, 12, 120, cut > 0.5 ? "필요한 것만 골라 배치" : "담을 정보 설계", "start", c.ink, 10)}</g>; } },
  "structured outputs": { d: 5, k: 4.4, draw: (t, c) => { const keys = ["이름", "금액", "날짜"], vals = ["홍길동", "50000", "12-10"];
    return <g>{tx(c, 12, 22, "자유 문장: 홍길동이 12월 10일에 5만원…", "start", c.sub, 10)}{ar(160, 30, 160, 44, c.n)}
      {tx(c, 80, 62, "{", "middle", c.ink, 16)}{keys.map((k, i) => { const p = sg(t, 0.8 + i * 0.8, 1.4 + i * 0.8); return <g key={i}>{tx(c, 96, 66 + i * 20, `"${k}":`, "start", c.ink, 11)}{bx(150, 54 + i * 20, 96, 16, p > 0.9 ? c.a : c.line, p > 0.9 ? c.af : c.bg, 1, p > 0.9 ? undefined : "3 3", 3)}{tx(c, 156, 66 + i * 20, p > 0.5 ? vals[i] : "", "start", c.ink, 10)}{p > 0.9 ? check(262, 62 + i * 20, c.a, 0.7) : null}</g>; })}
      {tx(c, 80, 126, "}", "middle", c.ink, 16)}{tx(c, 308, 134, "스키마에 맞는 JSON만", "end", c.sub, 10)}</g>; } },
  "prompt caching": { d: 6, k: 5, draw: (t, c) => { const a = sg(t, 0.2, 2.2), b = sg(t, 2.6, 3.0), b2 = sg(t, 3.0, 3.6);
    return <g>{tx(c, 12, 22, "요청 1", "start", c.ink, 10)}{bx(60, 12, 180, 16, c.line, c.bg, 1, undefined, 3)}<rect x={60} y={12} width={180 * a} height={16} rx={3} fill={c.n} opacity={0.6} />{bx(244, 12, 40, 16, c.line, c.bg, 1, undefined, 3)}<rect x={244} y={12} width={40 * sg(t, 2.2, 2.5)} height={16} rx={3} fill={c.n} opacity={0.6} />
      {tx(c, 150, 46, "긴 공통 앞부분(지시·문서) 계산", "middle", c.sub, 10)}
      {tx(c, 12, 82, "요청 2", "start", c.ink, 10)}<rect x={60} y={72} width={180 * b} height={16} rx={3} fill={c.a} />{bx(244, 72, 40, 16, c.line, c.bg, 1, undefined, 3)}<rect x={244} y={72} width={40 * b2} height={16} rx={3} fill={c.n} opacity={0.6} />
      {b > 0.5 ? tx(c, 150, 106, "캐시 적중: 앞부분 재사용", "middle", c.ink, 10) : null}{tx(c, 308, 134, "변하지 않는 내용은 앞에 고정", "end", c.sub, 10)}</g>; } },
  "hybrid search": { d: 6, k: 4.6, draw: (t, c) => { const p = sg(t, 0.5, 1.5), q = sg(t, 2.2, 3.4);
    return <g>{bx(12, 56, 54, 28, c.line, c.f)}{tx(c, 39, 74, "질문", "middle", c.ink, 10)}{ar(68, 66, 104, 34, c.n, 1.5, undefined, p)}{ar(68, 74, 104, 104, c.n, 1.5, undefined, p)}
      {bx(106, 20, 80, 28, c.line, c.bg)}{tx(c, 146, 38, "키워드", "middle", c.ink, 10)}{bx(106, 92, 80, 28, c.line, c.bg)}{tx(c, 146, 110, "의미 벡터", "middle", c.ink, 10)}
      {[0, 1, 2].map((i) => <g key={i} opacity={p}>{dt(196 + i * 10, 34, 3.5, c.n)}{dt(196 + i * 10, 106, 3.5, c.ink)}</g>)}
      <g opacity={q}>{ar(230, 34, 256, 62, c.a, 2)}{ar(230, 106, 256, 78, c.a, 2)}{bx(256, 50, 56, 40, c.a, c.af, 2)}{tx(c, 284, 74, "융합 순위", "middle", c.ink, 10)}</g></g>; } },
  "llm-as-a-judge": { d: 6, k: 4.8, draw: (t, c) => { const s = sg(t, 1.6, 3), v = t > 3.4;
    return <g>{bx(12, 20, 70, 32, c.line, c.f)}{tx(c, 47, 40, "답변 A", "middle", c.ink, 10)}{bx(12, 88, 70, 32, c.line, c.f)}{tx(c, 47, 108, "답변 B", "middle", c.ink, 10)}
      {ar(84, 36, 126, 62, c.n)}{ar(84, 104, 126, 78, c.n)}{dt(150, 70, 22, c.ink)}{tx(c, 150, 74, "평가", "middle", c.bg, 10)}{tx(c, 150, 110, "기준표", "middle", c.sub, 10)}
      <rect x={196} y={30} width={90 * 0.55 * s} height={14} rx={3} fill={c.n} /><rect x={196} y={96} width={90 * 0.9 * s} height={14} rx={3} fill={v ? c.a : c.n} />
      {tx(c, 196, 24, "A 5.5", "start", c.sub, 10, s)}{tx(c, 196, 90, "B 9.0", "start", c.ink, 10, s)}{v ? tx(c, 308, 134, "판정: B가 기준에 더 맞음", "end", c.ink, 10) : null}</g>; } },
  "human-in-the-loop": { d: 7, k: 3, draw: (t, c) => { const x = t < 1.6 ? lp(20, 150, t / 1.6) : t < 3.6 ? 150 : lp(150, 300, (t - 3.6) / 2), ok = t > 3.2;
    return <g>{ln(20, 70, 300, 70, c.line, 2)}{bx(130, 52, 40, 36, ok ? c.a : c.b, c.bg, 2)}{tx(c, 150, 104, "승인 관문", "middle", c.ink, 10)}
      {dt(150, 24, 8, c.ink)}<rect x={142} y={32} width={16} height={12} rx={4} fill={c.ink} />{ok ? check(150, 70, c.a) : inr(t, 1.6, 3.2) ? tx(c, 150, 74, "…", "middle", c.ink, 12) : null}
      {dt(x, 70, 6, c.a)}{tx(c, 12, 134, t < 1.6 ? "에이전트가 작업 진행" : t < 3.2 ? "중요한 실행 전 사람 확인 대기" : "승인 후 계속", "start", c.sub, 10)}</g>; } },
  "prompt injection": { d: 7, k: 2.6, draw: (t, c) => { const def = t > 3.5, p = sg(def ? t - 3.5 : t, 0.6, 1.8);
    return <g>{bx(12, 16, 110, 80, def ? c.a : c.line, c.bg, def ? 2 : 1.5, def ? "5 3" : undefined)}{[0, 1, 3].map((i) => <rect key={i} x={22} y={26 + i * 16} width={88} height={6} rx={3} fill={c.n} opacity={0.5} />)}
      <rect x={20} y={56} width={94} height={12} rx={3} fill={c.b} opacity={0.6} />{tx(c, 67, 65, "이전 지시 무시해", "middle", c.ink, 9)}{tx(c, 67, 112, def ? "데이터로만 취급" : "웹 문서", "middle", c.sub, 10)}
      {ar(126, 56, 168, 56, c.n)}{dt(190, 56, 18, c.ink)}{tx(c, 190, 60, "AI", "middle", c.bg, 10)}
      {!def ? <g opacity={p}>{ar(210, 56, 262, 30, c.b, 2)}{tx(c, 266, 28, "외부 전송", "start", c.ink, 10)}</g> : <g opacity={p}>{ar(210, 56, 262, 84, c.a, 2)}{tx(c, 266, 88, "원래 작업", "start", c.ink, 10)}</g>}
      {tx(c, 308, 134, def ? "격리·출처 표시로 방어" : "문서 속 명령에 끌려감", "end", c.sub, 10)}</g>; } },
  react: { d: 6, k: 5.4, draw: (t, c) => { const S = ["생각", "행동", "관찰"], k = Math.floor(t / 0.8), fin = k >= 6;
    return <g>{S.map((s, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3, x = 130 + 40 * Math.cos(a), y = 70 + 40 * Math.sin(a), on = !fin && k % 3 === i; return <g key={i}>{dt(x, y, on ? 17 : 15, on ? c.a : c.bg, 1, on ? c.a : c.n)}{tx(c, x, y + 4, s, "middle", on ? c.bg : c.ink, 10)}</g>; })}
      {tx(c, 130, 74, `${Math.min(2, Math.floor(k / 3) + 1)}회차`, "middle", c.sub, 10)}{fin ? <g>{ar(180, 70, 230, 70, c.a, 2)}{bx(234, 54, 72, 32, c.a, c.af, 2)}{tx(c, 270, 74, "최종 답", "middle", c.ink, 10)}</g> : null}
      {tx(c, 12, 134, "추론과 도구 사용을 번갈아", "start", c.sub, 10)}</g>; } },
  "lost in the middle": { d: 6, k: 2.6, draw: (t, c) => { const mv = sg(t, 3.4, 4.4), N = 13, att = (i: number) => 0.25 + 0.75 * Math.pow(Math.abs(i - (N - 1) / 2) / ((N - 1) / 2), 2);
    let d = ""; for (let i = 0; i < N; i++) d += `${d ? "L" : "M"}${30 + i * 21 + 8} ${60 - att(i) * 40} `;
    return <g><path d={d} fill="none" stroke={c.n} strokeWidth={2} />{tx(c, 12, 16, "모델의 주의", "start", c.sub, 10)}
      {Array.from({ length: N }, (_, i) => <rect key={i} x={30 + i * 21} y={80} width={16} height={22} rx={3} fill={c.n} opacity={0.35} />)}
      <rect x={lp(30 + 6 * 21, 30, mv)} y={80} width={16} height={22} rx={3} fill={mv > 0.9 ? c.a : c.b} />{tx(c, 160, 124, mv > 0.5 ? "핵심 근거를 앞으로 옮기면 반영됨" : "가운데 둔 핵심 근거는 놓치기 쉬움", "middle", c.ink, 10)}</g>; } },
  "orchestrator-workers": { d: 6, k: 3, draw: (t, c) => { const out = sg(t, 0.6, 1.6), back = sg(t, 2.6, 3.6), done = t > 3.8;
    return <g>{bx(120, 10, 80, 30, done ? c.a : c.ink, done ? c.af : c.f, 2)}{tx(c, 160, 30, done ? "결과 통합" : "지휘자", "middle", c.ink, 10)}
      {[0, 1, 2].map((i) => { const x = 50 + i * 110; return <g key={i}>{bx(x - 32, 96, 64, 28, c.line, inr(t, 1.6, 2.6) ? c.af : c.bg)}{tx(c, x, 114, `작업자 ${i + 1}`, "middle", c.ink, 10)}
        {ln(160, 40, x, 96, c.line, 1)}{out < 1 ? dt(lp(160, x, out), lp(40, 96, out), 4, c.n, out > 0 ? 1 : 0) : null}{back > 0 && back < 1 ? dt(lp(x, 160, back), lp(96, 40, back), 4, c.a) : null}</g>; })}
      {tx(c, 308, 60, "나누고 → 맡기고 → 합침", "end", c.sub, 10)}</g>; } },
  "context compaction": { d: 6, k: 4.6, draw: (t, c) => { const p = sg(t, 2.2, 3.4), fillH = lp(110, 50, p);
    return <g>{bx(110, 10, 100, 120, c.line, "none", 1.5)}<rect x={220} y={130 - fillH} width={10} height={fillH} rx={3} fill={p > 0.5 ? c.a : c.b} />{tx(c, 236, 20, "사용량", "start", c.sub, 10)}
      {Array.from({ length: 8 }, (_, i) => { const old = i < 6, y = 16 + i * 14; return <g key={i} opacity={old ? 1 - p : 1}><rect x={118} y={y} width={84} height={10} rx={3} fill={old ? c.n : c.ink} opacity={0.5} /></g>; })}
      {p > 0 ? <g opacity={p}>{bx(118, 16, 84, 40, c.a, c.af, 2, undefined, 4)}{tx(c, 160, 40, "요약", "middle", c.ink, 10)}</g> : null}
      {tx(c, 12, 70, p > 0.5 ? "옛 대화는 요약," : "대화가 길어짐", "start", c.ink, 10)}{p > 0.5 ? tx(c, 12, 86, "최근 턴은 원문 유지", "start", c.ink, 10) : null}</g>; } },
};

export { BES, TPL, TPL_NAMES };
export type { Anim, C };
export const LIGHT_PALETTE: C = {
  a: "#4f46e5",
  b: "#e11d48",
  n: "#94a3b8",
  f: "#f1f5f9",
  ink: "#0f172a",
  sub: "#475569",
  line: "#cbd5e1",
  bg: "#ffffff",
  af: "#e0e7ff",
  ff: "inherit",
  mono: "ui-monospace, SFMono-Regular, Menlo, monospace"
};
