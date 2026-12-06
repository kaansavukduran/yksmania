/*
 * Tek bir işaretçi sürüklemesi. Dinleyiciler pencereye bağlanır: sürüklenen
 * öğe yeniden sıralamada DOM içinde taşınınca işaretçi yakalaması kaybolur,
 * pencere dinleyicisi kaybolmaz. İşaretçi görünüm alanının üst ya da alt
 * kenarına yaklaşınca sayfa kendiliğinden kayar (doğrudan kullanıcı
 * hareketidir, animasyon değildir). Hareketler sayfa koordinatıyla bildirilir:
 * kaydırma payı eklenmiş toplam yer değiştirme.
 */
export type DragMove = { dx: number; dy: number; clientX: number; clientY: number };

export function startDragSession(
  start: { pointerId: number; clientX: number; clientY: number },
  handlers: { move: (m: DragMove) => void; end: (m: DragMove, cancelled: boolean) => void },
): () => void {
  const sx = window.scrollX;
  const sy = window.scrollY;
  let cx = start.clientX;
  let cy = start.clientY;
  let frame = 0;
  const edge = 56;
  const state = (): DragMove => ({
    dx: cx - start.clientX + (window.scrollX - sx),
    dy: cy - start.clientY + (window.scrollY - sy),
    clientX: cx,
    clientY: cy,
  });
  const tick = () => {
    frame = 0;
    const h = window.innerHeight;
    const step = cy < edge ? -Math.ceil((edge - cy) / 4) : cy > h - edge ? Math.ceil((cy - (h - edge)) / 4) : 0;
    if (!step) return;
    const before = window.scrollY;
    window.scrollBy(0, step);
    if (window.scrollY !== before) handlers.move(state());
    frame = requestAnimationFrame(tick);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== start.pointerId) return;
    cx = e.clientX;
    cy = e.clientY;
    handlers.move(state());
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const finish = (e: PointerEvent) => {
    if (e.pointerId !== start.pointerId) return;
    cx = e.clientX;
    cy = e.clientY;
    stop();
    handlers.end(state(), e.type === "pointercancel");
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", finish);
    window.removeEventListener("pointercancel", finish);
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", finish);
  window.addEventListener("pointercancel", finish);
  return stop;
}
