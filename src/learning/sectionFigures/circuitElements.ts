import { add, mul, poly, seg, sub, txt, unit, type El, type V } from "./figureKit";

/** Zigzag resistor between a and b with a label. */
export function resistor(a: V, b: V, label: string, tone: "ink" | "a" | "b" | "c" = "ink"): El[] {
  const d = sub(b, a);
  const L = Math.hypot(d[0], d[1]);
  const u = unit(d);
  const n: V = [-u[1], u[0]];
  const lead = (L - 1.2) / 2;
  const pts: V[] = [a, add(a, mul(u, lead))];
  for (let i = 0; i < 6; i++) pts.push(add(add(a, mul(u, lead + 0.1 + i * 0.2)), mul(n, i % 2 ? -0.18 : 0.18)));
  pts.push(add(a, mul(u, lead + 1.2)), b);
  return [poly(pts, { open: true, tone }), txt(add(add(a, mul(u, L / 2)), mul(n, 0.45)), label, "c", { small: true, tone })];
}
/** Battery between a and b (long plate = +, on b's side). */
export function battery(a: V, b: V, label: string): El[] {
  const d = sub(b, a);
  const L = Math.hypot(d[0], d[1]);
  const u = unit(d);
  const n: V = [-u[1], u[0]];
  const m1 = add(a, mul(u, L / 2 - 0.12));
  const m2 = add(a, mul(u, L / 2 + 0.12));
  return [
    seg(a, m1),
    seg(m2, b),
    seg(add(m1, mul(n, 0.22)), sub(m1, mul(n, 0.22)), { bold: true }),
    seg(add(m2, mul(n, 0.45)), sub(m2, mul(n, 0.45))),
    txt(add(m2, mul(n, 0.6)), "+", "c", { small: true }),
    txt(sub(add(a, mul(u, L / 2)), mul(n, 0.75)), label, "c", { small: true }),
  ];
}
