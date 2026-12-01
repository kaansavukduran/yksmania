import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt } from "./sectionFigures/figureKit";

export const solarLampTitle = "Güneş paneliyle etiket ışığını tasarla";
export const solarLampExampleTitle = "Yarım ışıkta etiket için LED seç";
export const solarLampLoads = [
  { light: "Tasarruflu LED", watts: 1 },
  { light: "Güçlü LED", watts: 3 },
] as const;
export const solarLampFullPower = 4;
export const solarLampHours = 0.5;

export function solarLampDesign(lightLevel: number, loadWatts: 1 | 3) {
  const panelWatts = solarLampFullPower * lightLevel / 100;
  const runs = panelWatts >= loadWatts;
  return { panelWatts, runs, energyWh: runs ? loadWatts * solarLampHours : 0 };
}

export const solarLampTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Göreli ışık (%)", "Panel (W)", "1 W LED", "3 W LED"],
  rows: [0, 25, 50, 75, 100].map((level) => {
    const low = solarLampDesign(level, 1);
    const high = solarLampDesign(level, 3);
    const status = (runs: boolean) => runs ? "Çalışır" : "Kapalı";
    return [String(level), fmt(low.panelWatts), status(low.runs), status(high.runs)];
  }),
};

export const solarLampExample: WorkedExample = {
  title: solarLampExampleTitle,
  prompt: "Gündüz yarım ışıkta bir etiket 30 dakika aydınlatılacak. Tam ışıkta 4 W veren model panel, yarım ışıkta 2 W verebiliyor. İki LED de çalışırsa etiket okunabiliyor. 1 W ve 3 W seçeneklerinden hangisi doğrudan çalışır?",
  strategy: "Önce panel kapasitesiyle LED gücünü karşılaştır. Uygun LED'in yarım saatte harcadığı enerjiyi sonra hesapla.",
  steps: [
    { label: "Anlık gücü karşılaştır", explanation: "2 W panel kapasitesi 1 W LED’e yeter. 3 W LED için 1 W daha gerekir." },
    { label: "Yarım saatin enerjisini bul", explanation: "1 W · 0,5 sa = 0,5 Wh. Modelde kaynak ve yük yarım saat boyunca sabit." },
    { label: "Gölgede iki seçeneği dene", explanation: "Şemada ışığı %50 yap ve iki LED’i dene. Tam gölgede güç 0 W olduğundan modelde ikisi de kapalıdır.", figureTitle: solarLampTitle },
  ],
  answer: "1 W LED doğrudan çalışır ve yarım saatte 0,5 Wh tüketir.",
  check: "İki seçenek de yeterli ışıkta çalışabiliyorsa 3 W LED yarım saatte 1,5 Wh tüketir. Aynı görevi gören 1 W seçenek 1 Wh daha az enerji ister.",
  pitfall: "Güç (W) anlık aktarımı, enerji (Wh) süre boyunca biriken miktarı gösterir.",
};
