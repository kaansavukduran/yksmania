import type { GuideSection, WorkedExample } from "./guides/types";

export const signedAccelerationTitle = "Hız değişirken ivmenin yönünü oku";
export const signedAccelerationGraphTitle = "Aynı hareketin hız ve ivme grafikleri";
export const signedAccelerationSolutionTitle = "Negatif yönde yavaşlama";
export const accelerationTimes = [0, 1, 2, 3] as const;

export const accelerationModes = [
  { name: "+ yönde hızlanıyor", startVelocity: 0, acceleration: 2 },
  { name: "− yönde hızlanıyor", startVelocity: 0, acceleration: -2 },
  { name: "+ yönde yavaşlıyor", startVelocity: 6, acceleration: -2 },
  { name: "− yönde yavaşlıyor", startVelocity: -6, acceleration: 2 },
  { name: "Sabit hız", startVelocity: 2, acceleration: 0 },
] as const;

export function acceleratedMotionAt(mode: number, time: number) {
  const { startVelocity, acceleration } = accelerationModes[mode];
  return {
    position: startVelocity * time + acceleration * time ** 2 / 2,
    velocity: startVelocity + acceleration * time,
    acceleration,
    velocityChange: acceleration * time,
  };
}

const table: GuideSection["table"] = {
  headers: ["Zaman (s)", "Hızlanma x (m)", "Yavaşlama x (m)"],
  rows: accelerationTimes.map(time => [
    String(time),
    String(acceleratedMotionAt(0, time).position),
    String(acceleratedMotionAt(2, time).position),
  ]),
  layout: "table",
};

const example: WorkedExample = {
  title: "Negatif yöne giderken ivme nasıl pozitif olur?",
  prompt: "Bir cisim sola doğru −6 m/s hızla gidiyor. Sabit +2 m/s² ivmesi var. 3 s boyunca hızının ve süratinin değişimi nasıl olur?",
  strategy: "Sağı pozitif seç. İvmenin verdiği hız değişimini önce işaretiyle bul. Sonra hızların büyüklüğünü karşılaştır.",
  steps: [
    { label: "Hız değişimini hesapla", expression: "Δv = (+2 m/s²) × 3 s = +6 m/s", explanation: "Hızın işaretli değeri her saniye 2 m/s artar." },
    { label: "Hız büyüklüğünü izle", expression: "−6 → −4 → −2 → 0 m/s", explanation: "İşaretli hız artarken sürat 6’dan 0’a iner. İvme hızın ters yönündedir.", figureTitle: signedAccelerationSolutionTitle },
  ],
  answer: "Hız −6’dan 0 m/s’ye yükselir. Sürat 6’dan 0 m/s’ye düşer. İvme +2 m/s²’dir.",
  check: "Hız-zaman çizgisi yukarı eğimli. Grafiğin eksene uzaklığı giderek azalır.",
  pitfall: "Pozitif ivmeyi her zaman hızlanma olarak yorumlamak.",
};

export const signedAccelerationSupplements = [
  {
    title: signedAccelerationTitle,
    figureTitle: signedAccelerationTitle,
    paragraphs: [
      "İvme, hızdaki değişimin geçen süreye bölümüdür. Sabit ivmede hız eşit aralıklarda eşit miktarda değişir. Hız ile ivme aynı yönlüyse sürat artar. Biri diğerine tersse cisim durana kadar sürat azalır.",
      "Buradaki örneklerde ivme büyüklüğü 2 m/s². Pozitif yönde durgunluktan başlayan cismin konumları 0, 1, 4, 9 m. Aynı yönde 6 m/s’den yavaşlayan cismin konumları 0, 5, 8, 9 m. Aralık süreleri aynı olsa da parça başına gidilen yol farklıdır.",
    ],
    summary: "İvmenin işaretini hızın işaretiyle birlikte oku. Sabit hız için ivme sıfırdır.",
    table,
    appendSection: true as const,
  },
  {
    title: signedAccelerationGraphTitle,
    figureTitle: signedAccelerationGraphTitle,
    paragraphs: [
      "Konum-zaman grafiğinin eğimi hızı, hız-zaman grafiğinin eğimi ivmeyi verir. Hız grafiğinin alanı işaretli yer değiştirmeyi, ivme grafiğinin alanı işaretli hız değişimini verir.",
      "İki grafiğin yatay ekseninde aynı saniyeyi seç. Hız grafiğindeki ilk ve son değer farkı, o süreye kadar ivme grafiğinin alanıyla aynıdır.",
    ],
    summary: "v–t eğimi ivme. a–t alanı Δv. İki grafiğin düşey eksen birimi ayrıdır.",
    appendSection: true as const,
    examples: [example],
  },
];
