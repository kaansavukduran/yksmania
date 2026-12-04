import type { WorkedExample } from "./guides/types";

export const lightCalvinLinkTitle = "İki evre birbiriyle bağlantılıdır";
export const waterOxidationTitle = "Suyun yükseltgenmesi";

export function waterOxidationCount(oxygen: number) {
  const water = 2 * oxygen;
  const protons = 4 * oxygen;
  const electrons = protons;
  return { water, oxygen, protons, electrons };
}

const oxidationExample: WorkedExample = {
  title: "Bir oksijen molekülü için suyu say",
  prompt: "Suyun yükseltgenmesi sırasında 1 O₂ molekülü oluşuyor. Açığa çıkan H atomlarının tamamı H⁺ olarak gösteriliyor. Kaç H₂O kullanılır ve kaç elektron çıkar?",
  strategy: "Oksijen atomlarından başlayarak suyu say. Sonra hidrojen ve elektrik yükünü denetle.",
  steps: [
    { label: "Oksijen", explanation: "O₂, iki oksijen atomu içerir. Her su molekülünde bir oksijen atomu vardır. Bu iki oksijen için iki su gerekir." },
    { label: "Hidrojen ve yük", explanation: "İki suda dört hidrojen atomu vardır. Dört H⁺ toplam +4, dört elektron toplam −4 yük taşır. Net elektrik yükü korunur.", figureTitle: waterOxidationTitle },
  ],
  answer: "2 H₂O kullanılır ve 4 elektron aktarılır. 4 H⁺ ve 1 O₂ oluşur.",
  check: "İki tarafta da 2 O, 4 H ve net yük 0 vardır.",
  pitfall: "Oksijen molekülü ile oksijen atomunu ayır. O₂’de iki atom bulunur.",
};

export const photosynthesisWaterSupplements = [
  {
    title: lightCalvinLinkTitle,
    figureTitle: lightCalvinLinkTitle,
    paragraphs: [],
    summary: "Tilakoitte ATP ve NADPH hazırlanır, stromada kullanılır. ADP, Pi ve NADP⁺ yeniden ışığa bağlı tepkimelere katılabilir.",
  },
  {
    title: waterOxidationTitle,
    figureTitle: waterOxidationTitle,
    paragraphs: ["Sürgü çıkan O₂ miktarını değiştirir. Her oksijen molekülü için iki su molekülündeki oksijen atomu gerekir. Açığa çıkan protonlar tilakoit lümeninin proton bütçesine, elektronlar fotosistem II’nin elektron akışına katılır."],
    summary: "2 H₂O → O₂ + 4 H⁺ + 4 e⁻. O ve H atomlarının sayısı ile net yük iki tarafta da eşittir.",
    examples: [oxidationExample],
  },
];
