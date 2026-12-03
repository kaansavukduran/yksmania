import type { GuideSection, WorkedExample } from "./guides/types";

export const closedVaporTitle = "Kaynamadan buharlaşabilir";
export const closedVaporCount = 14;

const transferIntervals = [
  { name: "Başlangıç", evaporated: 4, condensed: 0 },
  { name: "Buhar birikiyor", evaporated: 4, condensed: 2 },
  { name: "Dinamik denge", evaporated: 4, condensed: 4 },
] as const;

export const closedVaporStages = transferIntervals.map((interval, index) => {
  const vapor = transferIntervals.slice(0, index).reduce((sum, time) => sum + time.evaporated - time.condensed, 0);
  const after = vapor + interval.evaporated - interval.condensed;
  return { ...interval, vapor, after, liquid: closedVaporCount - vapor };
});

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Eş süreli adım", "Sıvıdan buhara", "Buhardan sıvıya", "Buharda önce → sonra"],
  rows: closedVaporStages.map(({ name, evaporated, condensed, vapor, after }) => [
    name, String(evaporated), String(condensed), `${vapor} → ${after}`,
  ]),
};

export const closedVaporSection = {
  figureTitle: closedVaporTitle,
  paragraphs: [
    "Kapta başlangıçta gaz fazında su yok. İlk adımda yüzeyden ayrılan dört temsili tanecik buhara eklenir. Buhar arttıkça sıvıya dönen tanecikler de çoğalır.",
    "Son adımda aynı sürede dört tanecik buharlaşır, dört tanecik yoğuşur. Buhardaki toplam altıda kalır. Sabit sıcaklık, sabit hacim ve kalan sıvı ile basınç sabitlenir. Sayılar geçişleri saymak için seçilmiş model değerleridir.",
  ],
  table,
};

export const closedVaporExample: WorkedExample = {
  title: "Dört tanecik geçerken buhar miktarı nasıl sabit kalır?",
  prompt: "Sıcaklığı değişmeyen kapalı kapta 6 temsili tanecik buhar fazında. Aynı süre içinde 4 tanecik sıvıdan buhara, 4 tanecik buhardan sıvıya geçiyor. Buhar fazındaki sayı ve geçişler nasıl değişir?",
  strategy: "Bir sürede gerçekleşen girişleri ve çıkışları ayrı say.",
  steps: [
    { label: "Giriş ve çıkış", expression: "6 + 4 − 4 = 6", explanation: "Buhardaki sayı başlangıçtaki değerinde kalıyor.", figureTitle: closedVaporTitle },
    { label: "Dinamik denge", explanation: "İki yönde de dörder tanecik yer değiştiriyor. Sayı sabit olsa bile geçişler sürüyor." },
  ],
  answer: "Buhar fazında 6 tanecik kalır. İki yönlü geçiş devam eder.",
  check: "Kabın toplam tanecik sayısı 14 olarak kalır.",
  pitfall: "Buhar miktarı değişmediğinde iki yönde de durulduğunu düşünmek.",
};
