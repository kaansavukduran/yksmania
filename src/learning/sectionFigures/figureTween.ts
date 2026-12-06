import { animate, duration, easing, motionAllowed } from "../../motion/motion";
import {
  diffNodes,
  easingFn,
  matchElements,
  mixNumbers,
  type AttrTween,
  type TweenEl,
} from "./tween";

/*
 * Frame-to-frame transitions of a section figure, done on the DOM React has
 * already committed. React always renders the settled frame; this only
 * writes temporary in-between attribute values (and short Web Animations for
 * fades) for a moment afterwards, then puts back the exact attribute text
 * React wrote. So the settled DOM is byte-identical to the static render, and
 * with motion off nothing here runs at all.
 */

/** Which drawn element (and whether its plated label) a top-level SVG child is. */
export interface Slot {
  i: number;
  plate: boolean;
}

export interface FrameSnapshot {
  viewBox: string | null;
  els: readonly TweenEl[];
  nodes: Map<string, Element>;
}

const slotKey = (i: number, plate: boolean) => `${i}${plate ? "p" : ""}`;
const SKIP = new Set(["title", "desc", "defs"]);
const LABEL_GROUP = /\b(sf-pick-group|sf-plate-group)\b/;
const ease = easingFn(easing.out);

export interface TweenStats {
  tweened: number;
  faded: number;
  same: number;
}

export class FigureTweener {
  private raf: number | undefined;
  private tracks: (AttrTween<Element> & { last: string })[] = [];
  private ghosts = new Set<Element>();
  private anims: Animation[] = [];
  /** Counts of the most recent transition, for diagnostics and tests. */
  stats: TweenStats = { tweened: 0, faded: 0, same: 0 };

  /** True while a transition is still writing in-between values. */
  get running() {
    return this.raf !== undefined || this.ghosts.size > 0;
  }

  private content(svg: SVGSVGElement): Element[] {
    return [...svg.children].filter(
      (c) => !SKIP.has(c.tagName.toLowerCase()) && !this.ghosts.has(c),
    );
  }

  /** The figure as it looks right now (mid-transition values included). */
  capture(
    svg: SVGSVGElement,
    order: readonly Slot[],
    els: readonly TweenEl[],
  ): FrameSnapshot | undefined {
    const kids = this.content(svg);
    if (kids.length !== order.length) return undefined;
    const nodes = new Map<string, Element>();
    kids.forEach((node, n) =>
      nodes.set(slotKey(order[n].i, order[n].plate), node.cloneNode(true) as Element),
    );
    return { viewBox: svg.getAttribute("viewBox"), els, nodes };
  }

  private settleTracks() {
    for (const t of this.tracks)
      if (t.node.getAttribute(t.attr) === t.last) t.node.setAttribute(t.attr, t.final);
    this.tracks = [];
  }

  /**
   * Settle at once: every attribute back to the text React wrote, ghosts
   * removed, fades cancelled. An attribute React has rewritten since (its
   * value is no longer the one written here) is left as React put it.
   */
  finish() {
    if (this.raf !== undefined) cancelAnimationFrame(this.raf);
    this.raf = undefined;
    this.settleTracks();
    for (const a of this.anims) a.cancel();
    this.anims = [];
    for (const g of this.ghosts) g.remove();
    this.ghosts.clear();
  }

  /**
   * Carry the figure from `before` to the frame now in the DOM. `highlight`
   * gives newly appeared elements a short pulse (step changes).
   */
  start(
    svg: SVGSVGElement,
    before: FrameSnapshot,
    order: readonly Slot[],
    els: readonly TweenEl[],
    highlight: boolean,
  ): boolean {
    this.finish();
    this.stats = { tweened: 0, faded: 0, same: 0 };
    if (!motionAllowed()) return false;
    const kids = this.content(svg);
    if (kids.length !== order.length) return false;
    const match = matchElements(before.els, els);
    const leftovers = new Map(before.nodes);
    const tracks: AttrTween<Element>[] = [];
    const fadeIn: Element[] = [];
    const ghosts: Element[] = [];
    const vb = svg.getAttribute("viewBox");
    if (before.viewBox && vb && before.viewBox !== vb) {
      const pair = diffNodes(
        { nodeType: 1, nodeName: "svg", textContent: null, childNodes: [],
          getAttributeNames: () => ["viewBox"], getAttribute: () => before.viewBox },
        { nodeType: 1, nodeName: "svg", textContent: null, childNodes: [],
          getAttributeNames: () => ["viewBox"], getAttribute: () => vb },
      );
      if (pair?.[0]) tracks.push({ ...pair[0], node: svg });
    }
    const shifts: { node: Element; dx: number; dy: number }[] = [];
    kids.forEach((node, n) => {
      const { i, plate } = order[n];
      const j = match[i];
      const key = j >= 0 ? slotKey(j, plate) : undefined;
      const old = key ? before.nodes.get(key) : undefined;
      if (!old) {
        fadeIn.push(node);
        this.stats.faded++;
        return;
      }
      leftovers.delete(key!);
      const cls = node.getAttribute("class") ?? "";
      if (LABEL_GROUP.test(cls)) {
        // A label on a plate or pill: React (PickLabel) measures and rewrites
        // its capsule after the commit, so it is never written to here. The
        // whole group glides with a transform instead.
        const shift = labelShift(old, node);
        if (!shift) {
          ghosts.push(old);
          fadeIn.push(node);
          this.stats.faded++;
        } else if (shift.dx || shift.dy) {
          shifts.push({ node, ...shift });
          this.stats.tweened++;
        } else this.stats.same++;
        return;
      }
      const diff = diffNodes(old, node);
      if (!diff) {
        ghosts.push(old);
        fadeIn.push(node);
        this.stats.faded++;
      } else if (diff.length) {
        tracks.push(...diff);
        this.stats.tweened++;
      } else this.stats.same++;
    });
    for (const old of leftovers.values()) ghosts.push(old);
    if (!tracks.length && !fadeIn.length && !ghosts.length && !shifts.length) return false;

    const dur = duration.base;
    // Ghosts go under the new drawing so they never cover what replaces them.
    const anchor = this.content(svg)[0] ?? null;
    for (const g of ghosts) {
      g.setAttribute("aria-hidden", "true");
      g.setAttribute("pointer-events", "none");
      svg.insertBefore(g, anchor);
      this.ghosts.add(g);
      const a = animate(g, { opacity: [1, 0] }, { duration: duration.fast, easing: easing.out, fill: "forwards" });
      if (a) this.anims.push(a);
    }
    for (const node of fadeIn) {
      const a = highlight
        ? animate(
            node,
            [
              { opacity: 0, filter: "drop-shadow(0 0 0 var(--sf, currentColor))" },
              { opacity: 1, filter: "drop-shadow(0 0 4px var(--sf, currentColor))", offset: 0.45 },
              { opacity: 1, filter: "drop-shadow(0 0 0 var(--sf, currentColor))" },
            ],
            { duration: duration.slow, easing: easing.out },
          )
        : animate(node, { opacity: [0, 1] }, { duration: dur, easing: easing.out });
      if (a) this.anims.push(a);
    }
    for (const s of shifts) {
      const a = animate(
        s.node,
        { transform: [`translate(${s.dx}px, ${s.dy}px)`, "translate(0px, 0px)"] },
        { duration: dur, easing: easing.out },
      );
      if (a) this.anims.push(a);
    }
    // Ghosts leave after their fade even when nothing else moves.
    const ghostEnd = performance.now() + duration.fast;
    this.tracks = tracks.map((t) => {
      const last = mixNumbers(t.from, t.to, 0);
      t.node.setAttribute(t.attr, last);
      return { ...t, last };
    });
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = ease(k);
      for (const t of this.tracks) {
        const cur = t.node.getAttribute(t.attr);
        // React rewrote it meanwhile: its value wins, stop touching it.
        if (cur !== t.last) continue;
        t.last = mixNumbers(t.from, t.to, e);
        t.node.setAttribute(t.attr, t.last);
      }
      if (this.ghosts.size && now >= ghostEnd) {
        for (const g of this.ghosts) g.remove();
        this.ghosts.clear();
      }
      if (k < 1 || this.ghosts.size) this.raf = requestAnimationFrame(tick);
      else {
        // Settled: exact attribute text back; fades and pulses run out on
        // their own (they never leave a style behind).
        this.raf = undefined;
        this.settleTracks();
      }
    };
    this.raf = requestAnimationFrame(tick);
    return true;
  }
}

/** Translation carrying a plated/pill label group to its new place, if it is the same label. */
function labelShift(old: Element, next: Element) {
  if (old.getAttribute("class") !== next.getAttribute("class")) return undefined;
  const a = old.querySelector("text");
  const b = next.querySelector("text");
  if (!a || !b || a.textContent !== b.textContent) return undefined;
  for (const name of ["class", "text-anchor", "dy"])
    if (a.getAttribute(name) !== b.getAttribute(name)) return undefined;
  const dx = Number(a.getAttribute("x")) - Number(b.getAttribute("x"));
  const dy = Number(a.getAttribute("y")) - Number(b.getAttribute("y"));
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return undefined;
  return { dx: Math.round(dx * 100) / 100, dy: Math.round(dy * 100) / 100 };
}
