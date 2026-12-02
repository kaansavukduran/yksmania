import { decodeRings } from "./geo/decodeRings";
import { lifeExpectancyRegionsData } from "./geo/lifeExpectancyRegionsData";
import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const lifeExpectancyMapTitle = "Ülke sınırını ve lejant aralığını birlikte oku";
export const lifeExpectancyExampleTitle = "Aynı sınıfta olmak aynı değeri gösterir mi?";

const bins = [
  { label: "65–69", tone: "b" },
  { label: "70–74", tone: "a" },
  { label: "75–79", tone: "c" },
] as const satisfies readonly { label: string; tone: Tone }[];

export const lifeExpectancyRegions = [
  { code: "EGY", name: "Mısır", lon: 29.8, lat: 26, group: 1 },
  { code: "SYR", name: "Suriye", lon: 38.3, lat: 35.1, group: 1 },
  { code: "IRQ", name: "Irak", lon: 44.1, lat: 33, group: 0 },
  { code: "SAU", name: "Suudi Arabistan", lon: 44.9, lat: 23.9, group: 1 },
  { code: "IRN", name: "İran", lon: 53.1, lat: 33.1, group: 2 },
  { code: "OMN", name: "Umman", lon: 56.6, lat: 20.8, group: 2 },
] as const;

const project = (lon: number, lat: number) => v((lon - 43) * Math.cos(29 * Math.PI / 180), lat - 29);
const regions = lifeExpectancyRegions.map((region) => ({
  ...region,
  rings: decodeRings(lifeExpectancyRegionsData[region.code], 100).map((ring) => ring.map(([lon, lat]) => project(lon, lat))),
  point: project(region.lon, region.lat),
}));

export const lifeExpectancyMap: FigureDef = {
  caption: "2019 kitapçığındaki erkeklerde doğuşta beklenen yaşam süresi tahmininin altı ülkesi. Adımla bir aralık seç. Yalnız seçilen aralığın ülkeleri koyu sınırla gösterilir.",
  alt: "Altı ülkenin sınırları ve yaşam süresi aralıkları. Irak 65–69. Mısır, Suriye ve Suudi Arabistan 70–74. İran ve Umman 75–79. Sınıflar haritanın yanındaki tabloda da okunur.",
  steps: bins.map(({ label }) => `${label} yıl`),
  draw: (_, step) => ({
    els: [
      ...regions.flatMap(({ rings, group }) => rings.map((ring) =>
        poly(ring, { tone: group === step ? "ink" : "muted", fill: bins[group].tone, bold: group === step, thin: group !== step }),
      )),
      ...regions.map(({ name, code, point }) => txt(point, code === "SAU" ? "S. Arabistan" : name, "c", { bold: true })),
    ],
    readout: [
      `${bins[step].label} yıl · ${regions.filter(({ group }) => group === step).map(({ name }) => name).join(", ")}`,
      "Kaynak 2020–2025 dönemini tahmin ediyordu. Renkler yıl aralığı gösterir.",
    ],
  }),
};

const comparison: GuideSection["table"] = {
  layout: "table",
  headers: ["Ülke", "Kaynak aralığı (yıl)"],
  rows: regions.map(({ name, group }) => [name, bins[group].label]),
};

const example: WorkedExample = {
  title: lifeExpectancyExampleTitle,
  prompt: "2019 kitapçığındaki tahminde İran ile Umman aynı renkte. Haritadan aralığı bul. Renge bakıp İran ile Umman’ın değerlerini kesin olarak eşitleyebilir misin?",
  strategy: "Önce her ülkenin sınırını bul. Ülkenin rengini lejanttaki aralıkla eşleştir ve aralığın açıklayabildiği sonucu yaz.",
  steps: [
    { label: "Sınırları ayır", explanation: "İran Basra Körfezi’nin kuzeydoğusundadır. Umman Arap Yarımadası’nın güneydoğusundadır.", figureTitle: lifeExpectancyMapTitle },
    { label: "Rengi aralıkla eşleştir", explanation: "Haritada iki ülke de 75–79 yıl sınıfındadır.", figureTitle: lifeExpectancyMapTitle },
    { label: "Sonucun sınırını yaz", explanation: "75 ve 78 yıl aynı aralığa girer. Harita bu sınıfın içindeki kesin değerleri ayırmaz." },
  ],
  answer: "İki ülke de 75–79 yıl aralığında. Kesin değerlerin eşitliği çıkarılamaz.",
  check: "Kaynak erkeklerde doğuşta beklenen süreyi 2020–2025 dönemi için tahmin eder.",
  pitfall: "Komşu ülkenin rengini okumak veya aynı sınıftan kesin değer eşitliği çıkarmak.",
};

export const lifeExpectancySupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: lifeExpectancyMapTitle,
  figureTitle: lifeExpectancyMapTitle,
  paragraphs: [
    "Önce haritanın başlığından göstergeyi oku. Erkeklerde doğuşta beklenen yaşam süresi, verilen ölüm koşulları sürerse kaç yıl yaşanmasının beklendiğini özetler. Yaşayan nüfusun yaş ortalaması farklı bir göstergedir.",
    "Her sınırı ve içindeki rengi sırayla izle. Lejant, renk ile yıl aralığını eşleştirir. 2019 kitapçığının bu haritası 2020–2025 tahminini verir.",
  ],
  summary: "Göstergeyi, ülke sınırını ve lejanttaki aralığı birlikte oku. Bir aralık içindeki kesin değerler haritadan çıkmaz.",
  table: comparison,
  appendSection: true,
  examples: [example],
};
