import type { GuideSection, WorkedExample } from "./guides/types";

export const linearMotionGraphTitle = "Grafik okurken önce eksenlere bak";
const steadySpeed = 2;
const startPosition = 1;
const acceleratedStartSpeed = 1;
const acceleration = 1.5;

export function linearMotionReading(time: number) {
  return {
    position: startPosition + steadySpeed * time,
    steadySpeed,
    withAcceleration: acceleratedStartSpeed + acceleration * time,
    acceleration,
  };
}

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Hareket", "Grafik", "Nasıl okunur?"],
  rows: [
    ["Düzgün doğrusal", "Konum–zaman", "Eğim hızı verir. Düşey eksen metre cinsinden konumdur."],
    ["Düzgün doğrusal", "Hız–zaman", "Yatay çizginin yüksekliği sabit hızı verir."],
    ["Sabit ivmeli", "Hız–zaman", "Eğim ivmeyi gösterir. Çizginin yüksekliği o andaki hızdır."],
    ["Sabit ivmeli", "İvme–zaman", "Yatay çizgi ivmenin zamanla değişmediğini gösterir."],
  ],
};

const example: WorkedExample = {
  title: "Aynı hareketi iki grafikten oku",
  prompt: "Araba düzgün doğrusal hareket ediyor. İlk konumu 1 m. Konumu 1 saniye sonra 3 m, 3 saniye sonra 7 m. Hız–zaman grafiği nasıl görünür?",
  strategy: "İki konum arasındaki farkı geçen süreye böl. Sonra hızın değişip değişmediğine bak.",
  steps: [
    { label: "İki noktayı seç", explanation: "1 s için 3 m ve 3 s için 7 m değerlerini konum grafiğinde bul.", figureTitle: linearMotionGraphTitle },
    { label: "Konum grafiğinde eğimi bul", explanation: "(7 − 3) m ÷ (3 − 1) s = 2 m/s." },
    { label: "Hız grafiğine geç", explanation: "Hız sabit olduğu için her anda 2 m/s yerinde yatay çizgi vardır." },
  ],
  answer: "Hız–zaman grafiği 2 m/s’de yataydır.",
  check: "Hız ve zaman çarpımı 2 m/s × 2 s = 4 m. Bu değer iki konum arasında ölçtüğün farkla eşleşir.",
  pitfall: "Konum eksenindeki 7 m değerini hız diye okuma. Hız, iki konum arasındaki farkın geçen zamana bölümüdür.",
};

export const linearMotionGraphSupplement = {
  title: linearMotionGraphTitle,
  figureTitle: linearMotionGraphTitle,
  paragraphs: [
    "İlk iki adım tek bir düzgün hareketi gösterir. Sürgüde aynı anı seçersen konum grafiğinden ölçtüğün eğimi hız grafiğinde aynı değerde bulursun.",
    "Son iki adım başka bir arabanın sabit ivmeli hareketini gösterir. Hız–zaman grafiğinde eşit sürelerde eşit hız değişimi vardır. İvme–zaman grafiği yataydır.",
    "Ek pratikte sabit ivme ile sayısal hız ve yer değiştirme hesabı yapılabilir. Temel okumada hız ve ivme eksenlerinin neyi gösterdiğine bak.",
  ],
  summary: "Konum grafiğinde eğim hızdır. Hız grafiğinde yükseklik hız, eğim ivmedir.",
  table,
  examples: [example],
};
