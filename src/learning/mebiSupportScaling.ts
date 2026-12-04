import type { WorkedExample } from "./guides/types";

export const supportScalingTitle = "Büyüyen küpün kesiti ve kendi ağırlığı";
export const supportScaledSolutionTitle = "İki kat uzunluk, yarım destek oranı";
export const antLoadTitle = "Yaprak taşıyan karınca";
export const heightObservationTitle = "Boy ölçümü ve ölçek karşılaştırması";

export function supportScale(lengthScale: number) {
  const area = lengthScale ** 2;
  const volume = lengthScale ** 3;
  return { area, volume, relativeSupport: area / volume };
}

const supportScalingExample: WorkedExample = {
  title: "X ve Y küpleri kendi ağırlıklarını taşır",
  prompt: "Aynı tür malzemeden X küpünün kenarı 2 cm, Y küpünün kenarı 4 cm. Kesit ve hacim oranları nedir? Kesit/hacim oranı hangisinde daha büyüktür?",
  strategy: "Önce kenar oranını bul. Kesit için karesini, hacim için küpünü kullan. Sonunda iki sonucu böl.",
  steps: [
    { label: "Kenar oranı", expression: "4/2 = 2", explanation: "Her kenar aynı çarpanla büyüdüğü için şekiller benzer." },
    { label: "Kesit ve hacim oranı", expression: "Aᵧ/Aₓ = 4; Vᵧ/Vₓ = 8", explanation: "Y’nin kendi ağırlığı sekiz kat, aynı gerilmede kesit kapasitesi dört kat olur.", figureTitle: supportScaledSolutionTitle },
    { label: "Kendi ağırlığına göre destek", expression: "(Aᵧ/Vᵧ)/(Aₓ/Vₓ) = 4/8 = 1/2", explanation: "Y’nin kesiti büyük olsa da kendi ağırlığına göre destek oranı X’in yarısı kadardır." },
  ],
  answer: "Y’nin kesiti X’in dört, hacmi sekiz katı. Kesit/hacim oranı X’te daha büyüktür.",
  check: "X: 4/8 = 0,5 cm⁻¹. Y: 16/64 = 0,25 cm⁻¹.",
  pitfall: "Sadece kesit alanlarına bakıp kendi ağırlığındaki artışı unutmak.",
};

export const supportScalingSupplement = {
  title: supportScalingTitle,
  figureTitle: supportScalingTitle,
  paragraphs: [
    "Aynı malzeme ile geometrik olarak benzer iki küp düşün. Bütün kenarlar k katına çıktığında yük taşıyan kesit k², hacim ve kütle k³ katına çıkar. İzin verilen gerilme aynı kabul edilirse kesitin taşıyabildiği kuvvet k² ile büyür.",
    "Kendi ağırlığına göre destek oranı, kesit kapasitesinin ağırlığa bölünmesiyle kıyaslanır. Kesit/hacim oranı bu modelde 1/k ile küçülür. Küp, dik prizma ve dik silindirin yükseklik boyunca sabit kesiti varsa alan × yükseklik hacmi verir. Böylece A/V = 1/yükseklik olur.",
    "Galile, boyut büyüdüğünde kemiğin aynı oranda büyütülmesinin kendi ağırlığını karşılamaya yetmeyebileceğini anlattı. Malzemeleri ve şekilleri farklı hayvanları ya da insanları gerçek taşıma ölçümü olmadan bu oranla sıralayamazsın.",
  ],
  summary: "Uzunluk k, kesit k², hacim k³ katına çıkar. Aynı malzeme ve benzer şekilde kendi ağırlığına göre destek 1/k olur.",
  appendSection: true as const,
  examples: [supportScalingExample],
};

export const supportObservationSupplements = [
  {
    title: antLoadTitle,
    figureTitle: antLoadTitle,
    paragraphs: ["Fotoğrafta bir yaprakkesen karınca, gövdesinden uzun bir yaprak parçasını taşıyor. Bu karede yaprağın ve karıncanın kütlesi ölçülmedi. Taşıma kapasitesinin kaç kat olduğunu söylemek için iki kütlenin de ölçülmesi gerekir."],
    summary: "Fotoğrafta taşıma görülür. Yaprağın uzunluğu kütlesini vermez.",
    appendSection: true as const,
  },
  {
    title: heightObservationTitle,
    figureTitle: heightObservationTitle,
    paragraphs: ["Bu fotoğraf Sultan Kösen’in 2009’daki bir etkinliğinden. Guinness 2009 ölçümünü 246,5 cm, 2011 ölçümünü 251 cm olarak kaydeder. Boy bir uzunluktur. Tek başına kişinin kuvvetini veya destek oranını ölçmez."],
    summary: "Boy, kesit alanı ve taşıma kapasitesi farklı niceliklerdir.",
    appendSection: true as const,
  },
];
