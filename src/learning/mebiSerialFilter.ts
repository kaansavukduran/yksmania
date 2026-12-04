import type { GuideSection, WorkedExample } from "./guides/types";
import { spectralBands, spectralFilterCases, type SpectralBand } from "./mebiSpectralFilter";

export const serialFilterTitle = "Arka arkaya iki filtreden ne çıkar?";
export const serialFilterSolutionTitle = "Macenta ve mavi filtrelerin çıkışı";

type Filter = "kırmızı" | "macenta" | "mavi" | "sarı";
const filters: Record<Filter, { swatch: `#${string}`; passes: readonly SpectralBand[] }> = {
  kırmızı: { swatch: spectralFilterCases[0].swatch, passes: spectralFilterCases[0].strong },
  macenta: { swatch: "#ba348f", passes: ["kırmızı", "mavi"] },
  mavi: { swatch: "#216abd", passes: ["mavi"] },
  sarı: { swatch: spectralFilterCases[3].swatch, passes: spectralFilterCases[3].strong },
};
export const serialFilterScenes: readonly (readonly Filter[])[] = [["kırmızı"], ["macenta"], ["macenta", "mavi"], ["sarı", "macenta"]];

export function serialFilterStages(sequence: readonly Filter[]) {
  let incoming: readonly SpectralBand[] = spectralBands;
  return sequence.map(name => {
    const { passes, swatch } = filters[name];
    const outgoing = incoming.filter(band => passes.includes(band));
    const stage = { name, swatch, incoming, outgoing };
    incoming = outgoing;
    return stage;
  });
}

export const serialFilterSection: GuideSection = {
  title: serialFilterTitle,
  figureTitle: serialFilterTitle,
  paragraphs: [
    "Arka arkaya filtrelerde ikinci filtreye ilk filtreden kalan ışık gider. Birinci filtre mavi şeridi durdurduysa, ikinci filtrenin mavi geçirebilmesi onu yeniden oluşturmaz.",
    "Bu dört düzenek aynı tayf şeritleriyle başlar. Kırmızı filtreden güçlü kırmızı şerit, macentadan kırmızı ve mavi şeritler kalır. Macenta filtreden sonra mavi filtre konursa sadece mavi çıkar. Sarı filtreden sonra macenta konursa, sarının bıraktığı kırmızı, sarı ve yeşil şeritlerden yalnız kırmızı gider.",
    "Zayıf geçişler bu örnekte ihmal edilir. Gerçek filtre ikilisinin sonucu iki filtrenin her dalga boyundaki geçiriminin çarpımına bağlıdır. Soru yalnız güçlü geçen şeritleri veriyorsa her adımda kalan ortak şeritleri izle.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Düzenek", "Birinciden çıkan", "Son çıkış"],
    rows: serialFilterScenes.map(sequence => {
      const stages = serialFilterStages(sequence);
      return [sequence.join(" → "), stages[0].outgoing.join(", "), stages.at(-1)!.outgoing.join(", ")];
    }),
  },
};

export const serialFilterExample: WorkedExample = {
  title: "Macenta filtreden sonra mavi filtre",
  prompt: "Beyaz ışık macenta ve ardından mavi filtreden geçiyor. Macenta filtre kırmızı ile maviyi, mavi filtre yalnız maviyi geçiriyor. Zayıf geçişler ihmal edildiğinde aradaki ve sondaki ışık nedir?",
  strategy: "Birincinin çıkışını ikinci filtrenin girişi yap. İki ayrı listeyi toplamadan ortak kalan şeridi bul.",
  steps: [
    { label: "İlk çıkış", expression: "Kırmızı ve mavi", explanation: "Bu iki şerit filtreler arasındaki bölgede görünür." },
    { label: "İkinci çıkış", expression: "Mavi", explanation: "Mavi filtre kırmızıyı geçirmez. İkinci filtreden sonrasına yalnız mavi ok çizilir.", figureTitle: serialFilterSolutionTitle },
  ],
  answer: "Filtreler arasında kırmızı ve mavi, son çıkışta yalnız mavi vardır.",
  check: "Çizimde kırmızı ok aradaki bölgede bitmeli. Mavi ok iki aşamayı da geçmeli.",
  pitfall: "İkinci filtreye hâlâ beyaz ışık geldiğini varsaymak.",
};
