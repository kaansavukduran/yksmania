export const compactBoneMicrographTitle = "Mikrografta osteonun halkalarını bul";
export const trabecularSpaceTitle = "Süngerimsi kemikte ağ ve ilik aralıkları";

export const boneObservationSupplements = [
  { title: "Uzun kemiği baştan gövdeye izle", figureTitle: "Uzun kemiği baştan gövdeye izle", paragraphs: [] },
  { title: "Sık kemik: osteonun içindeki yollar", figureTitle: "Sık kemik: osteonun içindeki yollar", paragraphs: [] },
  {
    title: compactBoneMicrographTitle,
    figureTitle: compactBoneMicrographTitle,
    paragraphs: ["Sık kemiğin enine kesitinde ortadaki geniş açık alan Havers kanalıdır. Çevresindeki halkalar kemik matriksinin lamelleridir. Halkalar boyunca görülen küçük koyu boşluklar lakünlerdir. Bu büyütmede tüm kanaliküller ve içlerindeki hücre uzantıları tek tek seçilemeyebilir."],
    summary: "Ortadaki açık boşluk Havers kanalı, çevresindeki halkalar lamel, aradaki küçük boşluklar lakündür.",
    appendSection: true as const,
  },
  {
    title: trabecularSpaceTitle,
    figureTitle: trabecularSpaceTitle,
    paragraphs: ["Süngerimsi kemikte ince kemik kirişleri, yani trabeküller, bir ağ oluşturur. Ağın boşluklarında ilik ve damarlar bulunabilir. Çizimdeki kirişler kemik matriksidir. Kirişler arasındaki boşluk ile sık kemikteki merkezî osteon kanalını ayrı tanı."],
    summary: "Trabeküller kemik ağıdır. İlik ve damarlar ağın aralıklarında yer alabilir.",
    appendSection: true as const,
  },
];
