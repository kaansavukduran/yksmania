import type { WorkedExample } from "./guides/types";

export const verticalShadowTitle = "Örtüşme var mı, önce onu sor";
export const verticalShadowExampleTitle = "İki daire ne zaman birbirinden ayrılır?";
export const verticalShadowTangentTitle = "İki gölge dairesi bir noktada değiyor";
export const sourceToDiskM = 3;
export const diskToScreenM = 5;
export const opaqueDiskRadiusM = 0.6;

const centerGain = diskToScreenM / sourceToDiskM;
const radiusM = (1 + centerGain) * opaqueDiskRadiusM;
export const tangentHalfDistanceM = radiusM / centerGain;

export function verticalSourceShadow(halfDistanceM: number) {
  const centerDistanceM = 2 * centerGain * halfDistanceM;
  const tangent = Math.abs(halfDistanceM - tangentHalfDistanceM) < 1e-9;
  const intersectionHeightM = tangent ? 0 : Math.max(0, 2 * radiusM - centerDistanceM);
  return { radiusM, centerDistanceM, intersectionHeightM, tangent };
}

export const verticalShadowExample: WorkedExample = {
  title: verticalShadowExampleTitle,
  prompt: "İki noktasal kaynak düşeyde aynı doğru üzerinde ve opak diskten 3 m uzakta. Opak diskin yarıçapı 0,6 m. Perde diskten 5 m uzakta. Kaynakları düşeyde kaç metre ayırınca perdedeki iki gölge dairesi dıştan teğet olur?",
  strategy: "Her kaynağın perdeye düşürdüğü gölgeyi ayrı çiz. Dıştan teğetlikte iki merkez arasındaki uzaklık çap kadardır.",
  steps: [
    { label: "Daire yarıçapı", expression: "R = 0,6 × (8/3) = 1,6 m", explanation: "İki kaynak da opak diskin bulunduğu düzlemden aynı uzaklıkta. Benzer üçgenler iki yarıçapı eşit büyütür." },
    { label: "Merkezlerin aralığı", expression: "D = 2R = 3,2 m; kaynak aralığı = 3,2 ÷ (5/3) = 1,92 m", explanation: "Kaynaklar arası düşey aralık, perdede 5/3 ile çarpılır. Her gölge merkezi ışığın kaydığı yönün tersine gider.", figureTitle: verticalShadowTangentTitle },
  ],
  answer: "Kaynakların düşey aralığı 1,92 m olunca iki gölge dairesi dıştan teğet olur.",
  check: "Daha küçük aralıkta iki dairenin örtüştüğü bir alan kalır. Daha büyük aralıkta yalnız tek kaynağın gölgesindeki bölgeler kalır.",
  pitfall: "Üstteki K kaynağının gölge merkezi perdenin altına kayar. Hangi kaynağın kapandığını ışın doğrultusunda izle.",
};

export const verticalShadowSupplement = {
  title: verticalShadowTitle,
  figureTitle: verticalShadowTitle,
  paragraphs: [
    "İki kaynak üstte K ve altta L. İkisi de ince, ışık geçirmeyen diskten aynı uzaklıkta. Perdeye önden bakınca iki eş daire görülür. Üstteki kaynağın gölge merkezi aşağı, alttakinin merkezi yukarı kayar.",
    "İki dairenin üst üste gelen bölgesinde iki kaynağın da önü kapalıdır. Yalnız bir daire içinde kalan bölge öteki kaynaktan ışık alır. İki dairenin dışında iki ışık da ulaşır.",
    "Kaynakları ayırdıkça gölge merkezleri birbirinden uzaklaşır. Merkez uzaklığı bir çapa ulaştığında ortak gölge alanı kalmaz. Daireler bir noktada değebilir.",
  ],
  summary: "Üstteki K’nın gölge merkezi aşağı kayar. Dairelerin ortak bölgesi tam gölge, tek daire içindeki bölgeler yarı gölge. Sonlu ortak alan için merkez aralığı gölge çapından küçük olmalı.",
  examples: [verticalShadowExample],
};
