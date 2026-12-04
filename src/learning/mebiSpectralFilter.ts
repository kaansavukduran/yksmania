import type { GuideSection, WorkedExample } from "./guides/types";

export const spectralFilterTitle = "Bir filtre hangi ışığı güçlü geçirir?";
export const spectralFilterSolutionTitle = "Kırmızı filtreden geçen iki şerit";

export const spectralBands = ["kırmızı", "turuncu", "sarı", "yeşil", "mavi", "mor"] as const;
export type SpectralBand = typeof spectralBands[number];
export type Transmission = "güçlü" | "zayıf" | "yok";

export const spectralFilterCases = [
  { filter: "kırmızı", strong: ["kırmızı"], weak: ["turuncu"], swatch: "#d42235" },
  { filter: "yeşil", strong: ["yeşil"], weak: ["sarı", "mavi"], swatch: "#209648" },
  { filter: "camgöbeği", strong: ["yeşil", "mavi"], weak: [], swatch: "#3aacc0" },
  { filter: "sarı", strong: ["kırmızı", "sarı", "yeşil"], weak: [], swatch: "#e4ba14" },
] as const satisfies readonly { filter: string; strong: readonly SpectralBand[]; weak: readonly SpectralBand[]; swatch: `#${string}` }[];

export function spectralTransmission(caseIndex: number, band: SpectralBand): Transmission {
  const { strong, weak } = spectralFilterCases[caseIndex];
  if ((strong as readonly SpectralBand[]).includes(band)) return "güçlü";
  if ((weak as readonly SpectralBand[]).includes(band)) return "zayıf";
  return "yok";
}

export const spectralFilterSection: GuideSection = {
  title: spectralFilterTitle,
  figureTitle: spectralFilterTitle,
  paragraphs: [
    "Filtre, kendisine gelen ışığın dalga boylarına göre farklı miktarlarda ışık geçirir. Kitaptaki kırmızı filtre örneğinde kırmızı güçlü, turuncu zayıf geçer. Yeşil filtrede yeşil güçlü, sarı ve mavi zayıf geçer. ‘Zayıf’ ok o örnekte az ışık geçtiğini gösterir, ölçülmüş bir yüzde değildir.",
    "Sınavdaki ideal filtre sorusunda yalnız verilen geçirme kuralını kullan. Soru zayıf geçişleri ihmal ediyorsa ince okları hesaba katma. Gerçek filtrede zayıf ışığın görülüp görülmemesi, ışığın şiddetine ve gözlem koşullarına da bağlıdır.",
    "Bu çizim altı tayf şeridini ayrı gösterir. Sarı şerit burada bir dalga boyu aralığıdır. RGB sorusundaki sarı ışık modeli ise kırmızı ve yeşil kanalların birlikte gönderilmesiyle de kurulabilir. Sorunun kullandığı modeli önce belirle.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Filtre örneği", "Güçlü geçen", "Zayıf geçen"],
    rows: spectralFilterCases.map(({ filter, strong, weak }) => [filter, strong.join(", "), weak.join(", ") || "Bu şemada yok"]),
  },
};

export const spectralFilterExample: WorkedExample = {
  title: "İnce ok ne zaman hesaba katılır?",
  prompt: "Bir kırmızı filtre kırmızı ışığı güçlü, turuncu ışığı zayıf geçiriyor. Yalnız bu iki şerit geliyor. (a) Herhangi bir miktarda filtreden geçen şeritleri say. (b) Soru zayıf geçişleri ihmal ederse hangisini kullanırsın?",
  strategy: "Önce fiziksel geçişi oku. Ardından sorunun hangi geçişleri hesaba katacağını kontrol et.",
  steps: [
    { label: "Gerçek örneği oku", expression: "Kırmızı güçlü, turuncu zayıf", explanation: "İki şerit de filtreden sonra bir okla gösterilir. Turuncu ok daha incedir.", figureTitle: spectralFilterSolutionTitle },
    { label: "Sınav varsayımını uygula", expression: "Zayıf geçiş ihmal edilir → kırmızı", explanation: "Bu işlem zayıf ışığın fiziksel olarak sıfır olduğunu söylemez. İstenen model yalnız güçlü şeridi hesaba katar." },
  ],
  answer: "(a) Kırmızı ve turuncu. (b) Yalnız kırmızı.",
  check: "Şekilde turuncu ok filtreden sonra devam ediyor. İdeal hesapta bu ince oku dışarıda bırakıyoruz.",
  pitfall: "İhmal et talimatı yokken ‘zayıf’ ile ‘yok’ sözcüklerini aynı saymak.",
};
