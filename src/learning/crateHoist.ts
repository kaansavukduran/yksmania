export const crateHoistTitle = "Aynı kasayı iki sürede kaldır";
export const hoistTimes = [2, 4, 8] as const;
export type HoistTime = typeof hoistTimes[number];
export const hoistForce = 60;
export const hoistDistance = 4;
export const hoistA = 4;

export function crateHoist(duration: HoistTime, elapsed: number) {
  const end = Math.max(hoistA, duration);
  if (!hoistTimes.includes(duration) || !Number.isInteger(elapsed) || elapsed < 0 || elapsed > end) {
    throw new RangeError("HOIST_TIME");
  }
  const total = hoistForce * hoistDistance;
  function record(name: string, seconds: HoistTime) {
    // Each recording ends as the crate crosses the upper mark, before braking.
    const time = Math.min(elapsed, seconds);
    const rise = hoistDistance * time / seconds;
    const work = hoistForce * rise;
    const power = total / seconds;
    const label = `${name} · ${String(rise).replace(".", ",")} m · ${work} J`;
    return { name, seconds, time, rise, work, power, label, done: time === seconds };
  }
  const a = record("A", hoistA);
  const b = record("B", duration);
  const comparison = a.power === b.power
    ? "Süreler eşit. İp iki denemede de her saniye aynı işi yapıyor."
    : `${a.power > b.power ? "A" : "B"} denemesinde ip aynı işi yarı sürede yapıyor. Ortalama gücü iki katına çıkıyor.`;
  return { a, b, elapsed, end, total, comparison, finished: a.done && b.done };
}

export const curtainQuestion = {
  prompt: "İp, sahne perdesini her seferinde 90 N kuvvetle 6 m yukarı çekiyor. Sabit süratle geçiş ilkinde 9 s, ikincisinde 3 s sürüyor. İkinci geçişte ipin işi ve ortalama gücü kaçtır?",
  options: [
    { text: "540 J ve 60 W", why: "İşi doğru buldun. 60 W ilk denemedeki güç. İkinci denemede 540 ÷ 3 işlemini dene." },
    { text: "1620 J ve 540 W", why: "Süre üçte bire inse de kuvvet ve yol aynı. İş için 90 N ile 6 m’yi çarp." },
    { text: "540 J ve 180 W", why: "İş 90 × 6 = 540 J. Ortalama güç 540 ÷ 3 = 180 W. Eski güç 60 W olduğundan güç üç katına çıktı." },
  ],
  correct: 2,
} as const;

export const crateHoistSupplement = {
  title: crateHoistTitle, figureTitle: crateHoistTitle, appendSection: true as const,
  paragraphs: [
    "Limandaki vinç aynı kasayı iki kez kaldırıyor. Kayıtlar, kasanın sabit süratle yükseldiği 4 metrelik bölümü gösteriyor. Hızlanma ve frenleme kayıt dışında. İki geçişin süratleri farklı olabilir.",
    "Kasaya yalnızca aşağı doğru 60 N ağırlık ve yukarı doğru ip gerilmesi etki ediyor. Sürat sabit olduğundan gerilme de 60 N. İkinci saniyenin sonunda iki kayıtta da kasanın hangi çizgiye vardığına bak. Kayıtları bitirince ipin yaptığı işler nasıl değişiyor?",
  ],
  summary: "Kuvvet ve yer değiştirme aynı yöndeyse sabit kuvvetin yaptığı iş, kuvvet ile yolun çarpımıdır. Kuvvetin ortalama gücü için kendi yaptığı işi geçen süreye böl. 1 W = 1 J/s.",
};
