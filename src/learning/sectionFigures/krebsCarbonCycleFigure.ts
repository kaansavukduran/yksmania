import { A, B, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const reactions = [
  { label: "Asetil katılır", detail: "2 karbonlu asetil ile 4 karbonlu oksaloasetat birleşir. 6 karbonlu sitrat oluşur." },
  { label: "İlk CO₂ çıkar", detail: "Bir karbon CO₂ olarak ayrılır. 5 karbonlu ara ürün ve 1 NADH oluşur." },
  { label: "İkinci CO₂ çıkar", detail: "Bir karbon daha CO₂ olarak ayrılır. 4 karbonlu ara ürün ve bir NADH daha oluşur." },
  { label: "Kabul edici yenilenir", detail: "Son basamaklarda bir ATP eşdeğeri, bir FADH₂ ve bir NADH daha oluşur. 4 karbonlu oksaloasetat yeniden hazırdır." },
];

export const krebsCarbonCycleFigure = mk({
  caption: "Krebs döngüsünün karbon sayım modeli. Asetil girişini, iki CO₂ çıkışını ve oksaloasetatın geri kazanılmasını izle. Karbon sayıları moleküllerin toplamını gösterir.",
  alt: "Oksaloasetat ile asetilden sitrata ok. Sitrat beş karbonlu, sonra dört karbonlu ara ürüne dönüşüyor. İki dönüşümde toplam iki karbondioksit çıkıyor. Son ok ilk oksaloasetata dönüyor.",
  h: 420,
  steps: reactions.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [
      ...B(131, 66, "Oksaloasetat\n4 karbon", { w: 244, tone: "b", bold: true }),
      ...B(405, 66, "Asetil\n2 karbon", { w: 212, tone: "c", bold: true }),
      A(171, 110, 240, 145, "b", { bold: step === 0 }),
      A(360, 110, 290, 145, "c", { bold: step === 0 }),
      ...B(266, 173, "Sitrat · 6 C", { w: 230, tone: "b", bold: true }),
      A(266, 196, 266, 218, step === 1 ? "warn" : "muted", { bold: step === 1 }),
      ...B(266, 245, "Ara ürün · 5 C", { w: 230, tone: "b" }),
      A(266, 268, 266, 290, step === 2 ? "warn" : "muted", { bold: step === 2 }),
      ...B(266, 317, "Ara ürün · 4 C", { w: 230, tone: "b" }),
      A(151, 317, 60, 317, step === 3 ? "a" : "muted", { bold: step === 3 }),
      A(60, 317, 60, 112, step === 3 ? "a" : "muted", { bold: step === 3 }),
    ];
    if (step >= 1) els.push(A(278, 209, 373, 209, "warn"), T(448, 208, "CO₂ + NADH", "c", { tone: "warn", bold: true }));
    if (step >= 2) els.push(A(278, 281, 373, 281, "warn"), T(448, 280, "CO₂ + NADH", "c", { tone: "warn", bold: true }));
    if (step === 3) els.push(T(40, 382, "Bir turda 2 CO₂, 3 NADH, 1 FADH₂, 1 ATP eşdeğeri", "e", { tone: "a", bold: true }));
    return { els, readout: [reactions[step].detail] };
  },
});
