import { useCallback, useLayoutEffect, useRef, type RefObject } from "react";
import { animate, duration, easing } from "../../motion/motion";

/**
 * FLIP yardımcısı. Durum değişmeden hemen önce `capture()` çağrılır; bir
 * sonraki çizimde kapsayıcıdaki `[data-flip="kimlik"]` öğeleri eski yerinden
 * yeni yerine kayar. Yalnız transform kullanılır ve dolgu bırakılmaz, bu
 * yüzden animasyon bitince yerleşim değişmez. Hareket kapalıysa `animate`
 * hiçbir şey yapmaz; öğe doğrudan yeni yerinde görünür.
 *
 * `skip` içindeki kimlikler (örneğin parmağın altında sürüklenen öğe) kaydırılmaz.
 */
export function useFlip(container: RefObject<HTMLElement | null>) {
  const before = useRef<Map<string, DOMRect> | null>(null);
  const skip = useRef<Set<string>>(new Set());

  const capture = useCallback(
    (skipIds: Iterable<string> = []) => {
      const root = container.current;
      if (!root) return;
      const map = new Map<string, DOMRect>();
      root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
        map.set(el.dataset.flip!, el.getBoundingClientRect());
      });
      before.current = map;
      skip.current = new Set(skipIds);
    },
    [container],
  );

  useLayoutEffect(() => {
    const map = before.current;
    const root = container.current;
    if (!map || !root) return;
    before.current = null;
    root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      const id = el.dataset.flip!;
      const old = map.get(id);
      if (!old || skip.current.has(id)) return;
      const now = el.getBoundingClientRect();
      const dx = old.left - now.left;
      const dy = old.top - now.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      animate(el, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
        duration: duration.base,
        easing: easing.settle,
      });
    });
  });

  return { capture };
}
