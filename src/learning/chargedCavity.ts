import { chargeInNanocoulombs } from "./mebiElectroscopeContact";
import type { WorkedExample } from "./guides/types";

export const conductingCavityTitle = "İletken kabuğun iç ve dış yüzeyindeki yük";
export const conductingCavityExampleTitle = "İçeri yerleştirilen yük nereye gider?";
export const cavityStates = ["Cisim dışarıda", "Boşlukta, temas yok", "İç yüzeye temas"] as const;
export const sampleCavityCharge = 3;

export function conductorCavity(charge: number, stage: number) {
  if (stage === 0) return { body: charge, innerSurface: 0, outerSurface: 0 };
  if (stage === 1) return { body: charge, innerSurface: -charge, outerSurface: charge };
  return { body: 0, innerSurface: 0, outerSurface: charge };
}

const example: WorkedExample = {
  title: conductingCavityExampleTitle,
  prompt: "+3 nC yüklü küçük iletken cisim, başlangıçta nötr ve topraktan yalıtılmış metal kabuğun boşluğuna konuyor. Cisim önce iç yüzeye değmiyor, sonra değdiriliyor. Bu iki durumda iç ve dış yüzey yükleri nedir?",
  strategy: "Cisim ve kabuğun yüklerini ayrı izle. Temas öncesinde kürenin toplam yükü sıfırdır.",
  steps: [
    { label: "Temas olmadan", expression: "İç yüzey −3 nC · Dış yüzey +3 nC", explanation: "Metal içindeki alan, elektrostatik dengede sıfır. Boşluktaki +3 nC’nin karşılığı iç yüzeyde −3 nC olur. Nötr kabukta dış yüzeyin net yükü bu yüzden +3 nC." },
    { label: "İç yüzeye dokununca", expression: "İç yüzey 0 nC · Dış yüzey +3 nC", explanation: "Cisim ile metal artık tek iletken. Boşlukta ayrı yük kalmaz. Bütün net yük dış yüzeye gider.", figureTitle: conductingCavityExampleTitle },
  ],
  answer: "Temas yokken (−3 nC, +3 nC), temastan sonra (0 nC, +3 nC).",
  check: "Cisim ve kabuk toplamı iki durumda da +3 nC. Dokunma, bu yükün kabuğa geçişini sağlar.",
  pitfall: "İç yüzey ve dış yüzey yükleri, kabuğun net yüküyle aynı nicelik değildir.",
};

export const conductingCavitySupplement = {
  title: conductingCavityTitle,
  figureTitle: conductingCavityTitle,
  paragraphs: [
    "Nötr metal kabuk kapalı, toprakla bağlantısı yok. Uzaktaki yüklerin etkisini ihmal et. Başlangıçta küçük cisim uzakta, kabuğun net yükü sıfır.",
    "Yüklü cisim kabuğun boşluğunda iç yüzeye dokunmadan durduğunda kabukta elektrik yükleri yer değiştirir. Elektrostatik dengede metalin içindeki elektrik alan sıfır olur. Bunun için boşluktaki yük ile iç yüzeyin toplam yükü birbirini dengelemelidir. Kabuk nötr kaldığından dış yüzey yükü cismin yüküne eşit işaretli olur.",
    "Cismi iç yüzeye dokundurunca tek iletken oluşur. Boşlukta kabuktan ayrı bir yük kalmaz. Denge kurulduğunda bütün net yük dış yüzeydedir. Model açık delik çevresindeki kenar etkilerini içermez.",
  ],
  summary: "Yalıtılmış nötr kabukta temas yokken iç yüzeyde −q, dış yüzeyde +q. İçe temas sonrası bütün q dış yüzeyde.",
  table: {
    headers: ["Durum", "Cisim", "İç yüzey", "Dış yüzey"],
    rows: cavityStates.map((label, stage) => {
      const { body, innerSurface, outerSurface } = conductorCavity(sampleCavityCharge, stage);
      return [label, ...[body, innerSurface, outerSurface].map(chargeInNanocoulombs)];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
