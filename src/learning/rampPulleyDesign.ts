import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt } from "./sectionFigures/figureKit";

export const rampPulleyTitle = "Yükü iki düzenekle aynı yüksekliğe çıkar";
export const rampPulleyExampleTitle = "Kuvvet ve ip sınırını birlikte karşılayan maket";
export const rampPulleyLoad = 40;
export const rampPulleyHeight = 0.25;
export const rampPulleyLength = 1;
export const rampPulleyRopeLimit = 2.2;
export const rampPulleyForceLimit = 7;
export const rampPulleyOptions = [
  { title: "Sabit makara", strands: 1 },
  { title: "Hareketli makara", strands: 2 },
] as const;

export function rampPulleyDesign(strands: 1 | 2, forceLimit: number) {
  const work = rampPulleyLoad * rampPulleyHeight;
  const travel = rampPulleyLength * strands;
  const force = work / travel;
  return { force, travel, work, fits: force <= forceLimit && travel <= rampPulleyRopeLimit };
}

export const rampPulleyTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Rampa ile birlikte", "Çekme (N)", "İp yolu (m)", "İdeal iş (J)"],
  rows: rampPulleyOptions.map(({ title, strands }) => {
    const { force, travel, work } = rampPulleyDesign(strands, rampPulleyForceLimit);
    return [title, fmt(force, 1), fmt(travel, 1), fmt(work, 1)];
  }),
};

export const rampPulleyExample: WorkedExample = {
  title: rampPulleyExampleTitle,
  prompt: "40 N’luk maket yükü 1 m’lik rampadan 0,25 m yükseltilecek. En fazla 7 N kuvvet uygulanabiliyor ve 2,2 m ip çekilebiliyor. Hangi düzenek iki sınırı da karşılar?",
  strategy: "Önce yükün kazandığı enerjiyi hesapla. Her düzenekte ip yolunu ve aynı işi yapan çekme kuvvetini ayrı karşılaştır.",
  steps: [
    { label: "Gerekli işi bul", explanation: "Sürtünmesiz modelde W = G · h = 40 · 0,25 = 10 J." },
    { label: "Sabit makarayı dene", explanation: "Sabit makara yalnız çekme yönünü değiştirir. 1 m ip çekildiğinde 10 J için 10 N gerekir. Bu kuvvet 7 N sınırını aşar." },
    { label: "Hareketli makarayı dene", explanation: "Yüke bağlı makarayı iki paralel ip kolu çeker. Yük rampada 1 m giderken 2 m ip çekilir. 10 J ÷ 2 m = 5 N. 5 N ve 2 m iki sınır içinde.", figureTitle: rampPulleyTitle },
  ],
  answer: "Rampa ve hareketli makara birlikte 5 N kuvvet ve 2 m ip yolu gerektirir.",
  check: "10 N · 1 m = 5 N · 2 m = 10 J. Yük durduğunda geriye kaymaması için makette bir durdurucu düşün.",
  pitfall: "Kuvvet yarıya inince iş de yarıya inmez. Çekilen ip iki kat uzar.",
};
