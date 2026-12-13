export const inspectionCartTitle = "Araba sıfır çizgisinden hangi yönde geçiyor?";
export const finalTick = 12;
export const tickMs = 500;
export const cartRuns = [
  {name: "Doğuya geçiş", start: -6, speed: 2},
  {name: "Batıya geçiş", start: 6, speed: -2},
  {name: "Park hâli", start: 4, speed: 0},
] as const;
export type CartRun = typeof cartRuns[number];
const format = new Intl.NumberFormat("tr-TR",{maximumFractionDigits: 1});
export function signedCartValue(n: number) {
  return (n<0 ? "−" : n>0 ? "+" : "")+format.format(Math.abs(n));
}
export function cartReading(run: CartRun, tick: number) {
  if (!Number.isInteger(tick) || tick<0 || tick>finalTick) throw new RangeError("Zaman 0 ile 6 saniye arasında yarım saniyelik adımlarla seçilir.");
  const time = tick/2;
  const displacement = tick === 0 ? 0 : run.speed*time;
  return {
    time, timeText: format.format(time), position: run.start+displacement, speed: run.speed,
    displacement, distance: Math.abs(displacement),
  };
}
export type CartClock = { origin: number; offset: number; rate: number };
export function filmTime(clock: CartClock, now: number) {
  return Math.min(finalTick*tickMs, clock.offset + clock.rate*Math.max(0, now-clock.origin));
}
export function playbackTick(start: number, elapsedMs: number) {
  return Math.min(finalTick,start+Math.floor(Math.max(0,elapsedMs)/tickMs));
}

export const inspectionCartSupplement = {
  title: inspectionCartTitle,
  figureTitle: inspectionCartTitle,
  appendSection: true as const,
  paragraphs: [
    "Ray denetim arabasının üç ayrı kamera kaydı var. Rayın ortasındaki çizgi konumun sıfır noktası, doğu ise pozitif yön. İlk geçişte araba batıdan doğuya, ikincisinde doğudan batıya sabit süratle ilerliyor. Son kayıtta doğu tarafında park ediyor.",
    "Zamanı 3 saniyeye getir ve iki geçişi karşılaştır. Konum noktaları aynı yere geldiğinde hız noktaları da çakışıyor mu? Sonra park kaydını açıp sıfır hızdaki arabanın yerini bul.",
  ],
  summary: "Aynı t = 3 s anında araba iki ayrı kayıtta da x = 0 m konumundadır. Konum grafiğinin eğimi doğuya geçişte +2 m/s, batıya geçişte −2 m/s’dir. Parkta x = +4 m sabit ve v = 0 m/s’dir.",
  recall: [{
    prompt: "Batıya geçişin ilk saniyesinde araba sıfır çizgisinin doğusunda. Hızı hangi işareti taşır?",
    answer: "Konumu +4 m, hızı −2 m/s’dir. Hızın işaretini hareketin yönü belirler.",
  }],
};
