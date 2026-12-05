import { useEffect, useState } from "react";

/** Süreler tokens.css içindeki --dur-* değerleriyle aynıdır (ms). */
export const duration = {
  instant: 90,
  fast: 160,
  base: 240,
  slow: 380,
  scene: 600,
} as const;
export const easing = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  settle: "cubic-bezier(0.2, 0.8, 0.2, 1)",
} as const;

const query = "(prefers-reduced-motion: reduce)";
const systemReduced = () =>
  typeof matchMedia === "function" && matchMedia(query).matches;
const appAllows = () =>
  typeof document === "undefined" ||
  document.documentElement.dataset.motion !== "off";

/**
 * Hareketin tek kapısı. Uygulama ayarı (Ayarlar'daki anahtar, App.tsx bunu
 * <html data-motion> olarak yazar) ve sistemin azaltılmış hareket tercihi
 * birlikte okunur. CSS, Web Animations ve requestAnimationFrame kullanan her
 * animasyon başlamadan önce bunu sorar.
 */
export function motionAllowed(): boolean {
  return appAllows() && !systemReduced();
}

/** motionAllowed() değerini izler; ayar ya da sistem tercihi değişince yeniden çizer. */
export function useMotionAllowed(): boolean {
  const [allowed, setAllowed] = useState(motionAllowed);
  useEffect(() => {
    const update = () => setAllowed(motionAllowed());
    update();
    const media =
      typeof matchMedia === "function" ? matchMedia(query) : undefined;
    media?.addEventListener("change", update);
    const observer =
      typeof MutationObserver === "function"
        ? new MutationObserver(update)
        : undefined;
    observer?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    return () => {
      media?.removeEventListener("change", update);
      observer?.disconnect();
    };
  }, []);
  return allowed;
}

/**
 * Web Animations ile tek seferlik animasyon. Hareket kapalıysa ya da tarayıcı
 * desteklemiyorsa hiçbir şey yapmaz ve undefined döner; son durum her zaman
 * CSS'in kendisinden gelir, animasyon yalnız geçişi gösterir.
 */
export function animate(
  element: Element | null | undefined,
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions = {},
): Animation | undefined {
  if (!element || !motionAllowed() || typeof element.animate !== "function")
    return undefined;
  return element.animate(keyframes, {
    duration: duration.base,
    easing: easing.out,
    ...options,
  });
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

/**
 * Durum değişimini View Transitions ile sarar. Destek yoksa ya da hareket
 * kapalıysa değişiklik hemen uygulanır.
 */
export function withTransition(update: () => void): void {
  const doc = document as ViewTransitionDocument;
  if (!motionAllowed() || typeof doc.startViewTransition !== "function") {
    update();
    return;
  }
  doc.startViewTransition(update);
}
