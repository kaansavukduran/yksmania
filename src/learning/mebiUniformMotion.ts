import type { GuideSection, WorkedExample } from "./guides/types";

export const uniformMotionTitle = "Eşit zamanda eşit yer değiştirme";
export const uniformMotionSolutionTitle = "Negatif hızda işaretli alan";
export const uniformTimes = [0, 1, 2, 3, 4] as const;

export function uniformMotionAt(speed: number, time: number) {
  return { position: speed * time, velocity: speed };
}

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Zaman (s)", "x, +2 m/s (m)", "x, −2 m/s (m)", "Hızlar (m/s)"],
  rows: uniformTimes.map(time => [
    String(time),
    String(uniformMotionAt(2, time).position),
    String(uniformMotionAt(-2, time).position).replace("-", "−"),
    "+2 ve −2",
  ]),
};

const example: WorkedExample = {
  title: "Hız eksenin altında kalınca yer değiştirme",
  prompt: "Bir cisim başlangıçta x=0’da. Dört saniye boyunca sabit −2 m/s hızla gidiyor. Yer değiştirmesi ve aldığı yol nedir?",
  strategy: "Hız-zaman grafiğindeki işaretli alanı bul. Hareket boyunca yönün değişip değişmediğini kontrol et.",
  steps: [
    { label: "Dikdörtgenin alanı", expression: "Δx = (−2 m/s) × 4 s = −8 m", explanation: "Sabit hız eksen altında olduğu için alanın işareti negatiftir.", figureTitle: uniformMotionSolutionTitle },
    { label: "Alınan yolu ayır", expression: "Yol = |−8 m| = 8 m", explanation: "Cisim yön değiştirmediği için yol yer değiştirme büyüklüğüne eşittir." },
  ],
  answer: "Yer değiştirme −8 m. Alınan yol 8 m.",
  check: "Konum-zaman grafiğinde nokta 0’dan −8 m’ye iner ve eğim dört saniye boyunca −2 m/s’dir.",
  pitfall: "Eksenin altındaki alanı işaretsiz okuyup yer değiştirmeyi +8 m yazmak.",
};

export const uniformMotionSupplement = {
  title: uniformMotionTitle,
  figureTitle: uniformMotionTitle,
  paragraphs: [
    "Sabit hızda eşit zaman aralıklarındaki yer değiştirmeler eşittir. Cisim ya aynı yönde ilerler ya da hızı sıfırsa bulunduğu yerde kalır.",
    "Konum-zaman doğrusunun eğimini ölç. Aynı değer hız-zaman grafiğinde düz çizginin yüksekliğidir. Zaman ekseniyle arasındaki işaretli alan toplam yer değiştirmeyi verir.",
  ],
  summary: "Hızın işareti yönü gösterir. Eşit zaman adımlarında konum aynı miktar kadar artar veya azalır.",
  table,
  appendSection: true as const,
  examples: [example],
};
