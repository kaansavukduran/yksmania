/*
 * Pure helpers for figure transitions: which drawn element of the previous
 * frame becomes which element of the next one, whether two attribute values
 * can be interpolated, and the easing curves. No DOM access here, so the
 * rules are unit tested directly (tests/figure-tween.test.ts).
 *
 * The rule of thumb everywhere: when in doubt, do not morph. An element that
 * cannot be matched with certainty is faded out and its successor faded in.
 */

/** The part of an element the matcher reads; figureKit's El satisfies it. */
export interface TweenEl {
  k: string;
  id?: string;
  label?: string;
  s?: string;
  src?: string;
  pick?: number;
}

/** Text that identifies an element to a reader: a changed one is a new element. */
const identity = (el: TweenEl) =>
  `${el.label ?? ""}\u0001${el.s ?? ""}\u0001${el.src ?? ""}\u0001${el.pick ?? ""}`;

const hasId = (el: TweenEl) => typeof el.id === "string" && el.id !== "";

/**
 * For every element of `next`, the index of the element of `prev` it continues,
 * or −1 for a new element. Three passes, most certain first:
 *  1. a stable `id` (only ids that are unique in both frames; an element with
 *     an id is never matched any other way);
 *  2. an unchanged element (deep equal), the nearest index first, so an
 *     element inserted in the middle of the list does not shift every later
 *     element onto its neighbour;
 *  3. the same index, the same kind and the same visible text (label, text,
 *     image source, pick index).
 * Anything else is unmatched and cross-fades.
 */
export function matchElements(
  prev: readonly TweenEl[],
  next: readonly TweenEl[],
): number[] {
  const out = next.map(() => -1);
  const used = new Set<number>();
  const count = (list: readonly TweenEl[]) => {
    const m = new Map<string, number>();
    for (const el of list) if (hasId(el)) m.set(el.id!, (m.get(el.id!) ?? 0) + 1);
    return m;
  };
  const prevIds = count(prev);
  const nextIds = count(next);
  const prevById = new Map<string, number>();
  prev.forEach((el, i) => {
    if (hasId(el) && prevIds.get(el.id!) === 1) prevById.set(el.id!, i);
  });
  next.forEach((el, i) => {
    if (!hasId(el) || nextIds.get(el.id!) !== 1) return;
    const j = prevById.get(el.id!);
    if (j !== undefined && prev[j].k === el.k) {
      out[i] = j;
      used.add(j);
    }
  });
  // Pass 2: unchanged elements.
  const keyed = new Map<string, number[]>();
  const keyOf = (el: TweenEl) => {
    try {
      return JSON.stringify(el);
    } catch {
      return undefined;
    }
  };
  const prevKeys = prev.map((el) => (hasId(el) ? undefined : keyOf(el)));
  prevKeys.forEach((key, j) => {
    if (key === undefined || used.has(j)) return;
    const list = keyed.get(key);
    if (list) list.push(j);
    else keyed.set(key, [j]);
  });
  const nextKeys = next.map((el) => (hasId(el) ? undefined : keyOf(el)));
  next.forEach((_, i) => {
    const key = nextKeys[i];
    if (out[i] >= 0 || key === undefined) return;
    const list = keyed.get(key);
    if (!list || !list.length) return;
    let best = 0;
    for (let n = 1; n < list.length; n++)
      if (Math.abs(list[n] - i) < Math.abs(list[best] - i)) best = n;
    out[i] = list[best];
    used.add(list[best]);
    list.splice(best, 1);
  });
  // Pass 3: same slot, same kind, same visible text.
  next.forEach((el, i) => {
    if (out[i] >= 0 || hasId(el) || i >= prev.length || used.has(i)) return;
    const old = prev[i];
    if (hasId(old) || old.k !== el.k || identity(old) !== identity(el)) return;
    // An old element that survives unchanged elsewhere was already taken in
    // pass 2; one that is unchanged here would have matched there too.
    out[i] = i;
    used.add(i);
  });
  return out;
}

/** An attribute value split into its numbers and the text between them. */
export interface NumParts {
  /** Text around the numbers; always nums.length + 1 entries. */
  gaps: string[];
  nums: number[];
}

const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;

export function splitNumbers(value: string): NumParts {
  const gaps: string[] = [];
  const nums: number[] = [];
  let last = 0;
  for (const m of value.matchAll(NUM)) {
    gaps.push(value.slice(last, m.index));
    nums.push(Number(m[0]));
    last = m.index! + m[0].length;
  }
  gaps.push(value.slice(last));
  return { gaps, nums };
}

/** Attributes whose value is a name, never a quantity: any change cross-fades. */
const DISCRETE = new Set([
  "class",
  "href",
  "fill",
  "text-anchor",
  "role",
  "id",
  "aria-hidden",
  "aria-labelledby",
]);

/**
 * Path data: the large-arc and sweep flags of an arc command are switches. A
 * flag that flips cannot be interpolated (0.5 is not a flag), so such a pair
 * is incompatible.
 */
function arcFlagsAgree(a: NumParts, b: NumParts): boolean {
  let cmd = "";
  let param = 0;
  for (let n = 0; n < a.nums.length; n++) {
    const letters = a.gaps[n].match(/[a-z]/gi);
    if (letters) {
      cmd = letters[letters.length - 1];
      param = 0;
    }
    if (cmd === "A" || cmd === "a") {
      const k = param % 7;
      if ((k === 3 || k === 4) && a.nums[n] !== b.nums[n]) return false;
    }
    param++;
  }
  return true;
}

/**
 * Whether `from` can be interpolated to `to`: the same text skeleton and the
 * same count of numbers (for path data this means the same command structure).
 * Returns the parsed parts, or undefined when the pair must cross-fade.
 */
export function numericPair(
  attr: string,
  from: string,
  to: string,
): { from: NumParts; to: NumParts } | undefined {
  if (DISCRETE.has(attr)) return undefined;
  const a = splitNumbers(from);
  const b = splitNumbers(to);
  if (a.nums.length !== b.nums.length || a.nums.length === 0) return undefined;
  for (let n = 0; n < a.gaps.length; n++) if (a.gaps[n] !== b.gaps[n]) return undefined;
  if (!a.nums.every(Number.isFinite) || !b.nums.every(Number.isFinite)) return undefined;
  if (attr === "d" && !arcFlagsAgree(a, b)) return undefined;
  return { from: a, to: b };
}

const short = (x: number) => {
  const r = Math.round(x * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

/** The value between two compatible parts at progress t (0..1). */
export function mixNumbers(from: NumParts, to: NumParts, t: number): string {
  let s = to.gaps[0];
  for (let n = 0; n < to.nums.length; n++)
    s += short(from.nums[n] + (to.nums[n] - from.nums[n]) * t) + to.gaps[n + 1];
  return s;
}

/** Minimal node shape the comparer reads (a DOM Element satisfies it). */
export interface NodeLike {
  nodeType: number;
  nodeName: string;
  textContent: string | null;
  childNodes: ArrayLike<NodeLike>;
  getAttributeNames?: () => string[];
  getAttribute?: (name: string) => string | null;
}

export interface AttrTween<N> {
  node: N;
  attr: string;
  from: NumParts;
  to: NumParts;
  /** Exact attribute text of the settled frame. */
  final: string;
}

/**
 * Compare an element of the previous frame with its successor. Returns the
 * attribute tweens that carry one into the other, or undefined when the two
 * differ in anything but numbers (tag, class, text, child structure, a
 * switched arc flag): such a pair cross-fades instead of morphing.
 */
export function diffNodes<N extends NodeLike>(
  from: NodeLike,
  to: N,
): AttrTween<N>[] | undefined {
  const out: AttrTween<N>[] = [];
  const walk = (a: NodeLike, b: N): boolean => {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return false;
    if (b.nodeType !== 1) return b.nodeType === 3 ? a.textContent === b.textContent : true;
    const names = b.getAttributeNames?.() ?? [];
    const old = a.getAttributeNames?.() ?? [];
    if (names.length !== old.length) return false;
    for (const name of names) {
      const va = a.getAttribute?.(name);
      const vb = b.getAttribute?.(name);
      if (va == null || vb == null) return false;
      if (va === vb) continue;
      const pair = numericPair(name, va, vb);
      if (!pair) return false;
      out.push({ node: b, attr: name, from: pair.from, to: pair.to, final: vb });
    }
    const ca = a.childNodes;
    const cb = b.childNodes;
    if (ca.length !== cb.length) return false;
    for (let n = 0; n < cb.length; n++) if (!walk(ca[n], cb[n] as N)) return false;
    return true;
  };
  return walk(from, to) ? out : undefined;
}

/** CSS cubic-bezier as a function of progress (Newton with bisection fallback). */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let n = 0; n < 6; n++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5) return sy(t);
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let n = 0; n < 30; n++) {
      const e = sx(t) - x;
      if (Math.abs(e) < 1e-5) break;
      if (e > 0) hi = t;
      else lo = t;
      t = (lo + hi) / 2;
    }
    return sy(t);
  };
}

/** A motion token ("cubic-bezier(a, b, c, d)") as an easing function. */
export function easingFn(token: string): (t: number) => number {
  const m = token.match(/cubic-bezier\(([^)]+)\)/);
  const n = m?.[1].split(",").map(Number);
  if (!n || n.length !== 4 || !n.every(Number.isFinite)) return (t) => t;
  return cubicBezier(n[0], n[1], n[2], n[3]);
}

/**
 * Back-and-forth playback with soft turns: position (0..1 of the range) after
 * `progress` full sweeps (0..1 = there and back) starting from `phase`.
 * Speed is zero at both ends of the range, so the turn does not snap.
 */
export function sweepPosition(phase: number, progress: number): number {
  const p = Math.min(1, Math.max(0, phase));
  // Where on the eased curve the current value sits.
  const x0 = Math.acos(1 - 2 * p) / Math.PI;
  const x = (((x0 + 2 * progress) % 2) + 2) % 2;
  const u = x <= 1 ? x : 2 - x;
  return (1 - Math.cos(Math.PI * u)) / 2;
}
