import type { GuideSection, WorkedExample } from "./guides/types";

export const circuitElementsSection = "Dirençte akım ve gerilim aynı fazdadır";
export const circuitElementsTitle = "Direnç, bobin ve sığacı aynı kaynakla dene";
export const circuitElementsExampleTitle = "Frekans yükselince iki devrede akım nasıl değişir?";
export const circuitElements = ["Direnç", "Bobin", "Sığaç"] as const;
export const circuitSources = ["Kararlı doğru akım", "Düşük frekanslı AA", "Yüksek frekanslı AA"] as const;
export const circuitSourceFrequencies = [0, 0.5, 2] as const;

export function circuitElementObservation(elementIndex: number, sourceIndex: number) {
  const element = circuitElements[elementIndex] ?? circuitElements[0];
  const frequency = circuitSourceFrequencies[sourceIndex] ?? 0;
  // The ideal supply voltage and the common series resistance have unit values.
  // This is a normalized comparison; the lesson displays qualitative results.
  const reactance = element === "Bobin" ? frequency : element === "Sığaç" ? 1 / frequency : 0;
  return { element, relativeCurrent: 1 / Math.hypot(1, reactance) };
}

export const circuitElementsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kol", "Kararlı doğru akım", "Aynı alternatif gerilimde frekans artarsa"],
  rows: [
    ["Direnç", "Akım sürer.", "İdeal dirençte akım büyüklüğü aynı kalır."],
    ["Direnç ve bobin", "İdeal bobinde akım sürer.", "Akım azalır."],
    ["Direnç ve sığaç", "Dolduktan sonra akım durur.", "Akım artar."],
  ],
};

export const circuitElementsExample: WorkedExample = {
  title: circuitElementsExampleTitle,
  prompt: "İki ayrı seri devrede aynı direnç ve aynı etkin gerilim var. Birinde bobin, diğerinde sığaç kullanılıyor. Kaynağın frekansı artarsa devrelerdeki akım büyüklüklerini ayrı ayrı tahmin et.",
  strategy: "Aynı devreyi iki frekansta karşılaştır. Gerilimin ve direncin sabit kaldığını kontrol et.",
  steps: [
    { label: "Bobinli devreyi seç", explanation: "Daha yüksek frekansta bobin hızlı akım değişimine daha çok karşı koyar. Akım büyüklüğü azalır.", figureTitle: circuitElementsTitle },
    { label: "Sığaçlı devreyi seç", explanation: "Gerilim daha hızlı değiştikçe levhalardaki yük dağılımı daha sık değişir. Dış devredeki akım büyüklüğü artar." },
    { label: "Dirençle karşılaştır", explanation: "Yalnız ideal direnç varken aynı etkin gerilim aynı akım büyüklüğünü verir. Direnç modelinde frekans sonucu değiştirmez." },
  ],
  answer: "Bobinli devrede akım azalır. Sığaçlı devrede akım artar. Yalnız ideal dirençte aynı kalır.",
  check: "Sığaç seçiliyken kararlı doğru akıma dön. Dolduktan sonra dış devrede akımın durduğunu gör.",
  pitfall: "Kararlı doğru akımdaki durumu açılış anına yayma. Sığaç dolarken kısa süre akım geçebilir.",
};
