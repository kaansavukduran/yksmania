import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "../store";
import atlas from "../data/aion-pixel-atlas.json";
import textureUrl from "../assets/aion-pixel.png";
const idle = [...Array<number>(18).fill(0), 1, 2, 3, 4, 5, 6, 7];
const clips = {
  wave: [16, 17, 18, 17, 18, 19],
  think: [20, 21, 21, 22, 22, 23],
  happy: [24, 25, 26, 26, 27],
  stretch: [28, 29, 30, 30, 31],
};
type Action = keyof typeof clips;
export type AionAction = Action;
/** Dışarıdan tetiklenen tepki: token her değiştiğinde action bir kez oynar. */
export type AionCue = { action: AionAction; token: number };
const labels: Record<Action, string> = {
  wave: "Aion el sallıyor.",
  think: "Aion düşünüyor.",
  happy: "Aion seviniyor.",
  stretch: "Aion esniyor.",
};
const gazeBySector = [11, 8, 9, 10, 13, 15, 14, 14, 11];

export function Aion({
  celebrate = false,
  size = 192,
  facing = "right",
  cue,
}: {
  celebrate?: boolean;
  cue?: AionCue;
  size?: number;
  facing?: "left" | "right";
}) {
  const { state } = useApp();
  const root = useRef<HTMLButtonElement>(null);
  const counter = useRef(0),
    lastAction = useRef<Action | undefined>(undefined);
  const playhead = useRef({ token: 0, tick: 0 });
  const [frame, setFrame] = useState(0),
    [gaze, setGaze] = useState<number | null>(null);
  const [reaction, setReaction] = useState<{
    action: Action;
    token: number;
  } | null>(null);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(true),
    [pageActive, setPageActive] = useState(() => !document.hidden);
  const allowed = state.settings.motion && !reduced;
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(q.matches),
      visibility = () => setPageActive(!document.hidden);
    q.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver((entries) =>
      setVisible(entries[0]?.isIntersecting ?? false),
    );
    if (root.current) observer.observe(root.current);
    return () => {
      q.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);
  const act = useCallback(
    (action: Action) => {
      if (!allowed || document.hidden) return;
      lastAction.current = action;
      setReaction({ action, token: ++counter.current });
    },
    [allowed],
  );
  useEffect(() => {
    if (celebrate) act("happy");
  }, [celebrate, act]);
  const cueAction = cue?.action,
    cueToken = cue?.token;
  useEffect(() => {
    if (cueAction && cueToken !== undefined) act(cueAction);
  }, [cueAction, cueToken, act]);
  useEffect(() => {
    if (!allowed) {
      setFrame(0);
      setReaction(null);
      playhead.current = { token: 0, tick: 0 };
      return;
    }
    const token = reaction?.token ?? 0;
    if (playhead.current.token !== token) {
      playhead.current = { token, tick: 0 };
      setFrame(0);
    }
    if (!visible || !pageActive) return;
    const sequence = reaction ? clips[reaction.action] : idle;
    const timer = setInterval(
      () => {
        if (reaction && playhead.current.tick >= sequence.length) {
          setReaction(null);
          setFrame(0);
          return;
        }
        setFrame(sequence[playhead.current.tick % sequence.length]);
        playhead.current.tick++;
      },
      reaction ? 160 : 150,
    );
    return () => clearInterval(timer);
  }, [allowed, visible, pageActive, reaction]);
  useEffect(() => {
    if (!allowed || !visible || !pageActive) {
      setGaze(null);
      return;
    }
    let pendingFrame: number | undefined;
    let mouse: PointerEvent | undefined;
    const look = () => {
      pendingFrame = undefined;
      const box = root.current?.getBoundingClientRect();
      if (!box || !mouse) return;
      // Convert the pointer to the original sprite coordinates before choosing a gaze frame.
      const spriteX =
        facing === "left" ? mouse.clientX - box.left : box.right - mouse.clientX;
      const dx = spriteX - box.width * 0.35;
      const dy = mouse.clientY - (box.y + box.height * 0.35);
      const sector = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
      setGaze(Math.abs(dx) + Math.abs(dy) < 25 ? 12 : gazeBySector[sector + 4]);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse = event;
      pendingFrame ??= requestAnimationFrame(look);
    };
    const reset = () => {
      mouse = undefined;
      if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame);
      pendingFrame = undefined;
      setGaze(null);
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.relatedTarget === null) reset();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", reset);
      if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame);
    };
  }, [allowed, visible, pageActive, facing]);
  const shown = allowed ? (reaction ? frame : (gaze ?? frame)) : 0;
  const anchor = atlas.frames[shown];
  const cell = atlas.width / atlas.columns;
  return (
    <button
      type="button"
      ref={root}
      className="aion-companion"
      aria-label="Aion ile etkileş"
      disabled={!allowed}
      style={{ width: size }}
      title={
        allowed
          ? "Aion'a dokun: el sallar, düşünür, sevinir veya esner."
          : "Aion animasyonu kapalı."
      }
      onClick={() => {
        const choices = (Object.keys(clips) as Action[]).filter(
          (a) => a !== lastAction.current,
        );
        act(choices[Math.floor(Math.random() * choices.length)]);
      }}
    >
      <span
        className="aion-sprite"
        role="img"
        aria-label="Aion"
        data-facing={facing}
        data-frame={shown}
        data-gaze={gaze ?? "idle"}
        data-reaction={allowed ? (reaction?.action ?? "idle") : "off"}
        style={{ aspectRatio: "1" }}
      >
        <span
          className="aion-texture"
          style={{
            backgroundImage: `url("${textureUrl}")`,
            width: `${atlas.columns * 100}%`,
            height: `${atlas.rows * 100}%`,
            left: `${(-(shown % atlas.columns) + anchor.x / cell) * 100}%`,
            top: `${(-Math.floor(shown / atlas.columns) + anchor.y / cell) * 100}%`,
          }}
        />
      </span>
      <span className="sr-only" aria-live="polite">
        {allowed && reaction ? labels[reaction.action] : ""}
      </span>
    </button>
  );
}
