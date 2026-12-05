import type { WorkedExample } from "./guides/types";
import { waterPressureKPa } from "./mebiHydrostaticFilling";

export const hydraulicValveTitle = "M musluğu açılınca iki piston ne yapar?";
export const hydraulicValveExampleTitle = "Hangi kuvvet pistonları aynı seviyede dengeler?";
export const hydraulicValveAreas = { left: 0.01, right: 0.08 };
export const hydraulicRightLoad = 1200;
export const hydraulicPistonStart = 0.8;

export function hydraulicValveState(leftLoad: number, atEquilibrium: boolean) {
  const { left, right } = hydraulicValveAreas;
  const leftLoadPressure = leftLoad / left / 1000;
  const rightLoadPressure = hydraulicRightLoad / right / 1000;
  const difference = leftLoadPressure - rightLoadPressure;
  const heightDifference = difference / waterPressureKPa(1);
  const leftDepth = hydraulicPistonStart - (atEquilibrium ? heightDifference * right / (left + right) : 0);
  const rightDepth = hydraulicPistonStart + (atEquilibrium ? heightDifference * left / (left + right) : 0);
  return {
    leftDepth,
    rightDepth,
    leftPressure: leftLoadPressure + waterPressureKPa(leftDepth),
    rightPressure: rightLoadPressure + waterPressureKPa(rightDepth),
    incomingFlow: difference > 0 ? "sağa" : difference < 0 ? "sola" : "yok",
  };
}

const equilibriumExample: WorkedExample = {
  title: hydraulicValveExampleTitle,
  prompt: "Su cenderesinin piston alanları 100 ve 800 cm². Büyük pistonda 1.200 N'luk yük var. Pistonlar aynı seviyede. Musluğu açınca ilk anda akış başlamasın diye küçük pistona kaç N kuvvet gerekir? Piston ağırlığı ve sürtünme ihmal.",
  strategy: "Eş yükseklikteki pistonların suya verdiği basınçları eşitle. Eşit taban derinlikleri iki kola da aynı su katkısını ekler.",
  steps: [
    { label: "Alanları dönüştür", expression: "100 cm² = 0,01 m², 800 cm² = 0,08 m²", explanation: "Kuvveti metrekareye bölersen basınç pascal olur." },
    { label: "Yükün basıncını bul", expression: "1200 / 0,08 = 15.000 Pa", explanation: "Sağ pistonun uyguladığı gösterge basıncı 15 kPa." },
    { label: "Küçük pistonun kuvveti", expression: "F = 15.000 × 0,01 = 150 N", explanation: "Sol ve sağ kolda aynı seviyedeki ölçüm noktaları eşit basınçta. Musluk açıldığında başlangıçta akış olmaz.", figureTitle: hydraulicValveTitle },
  ],
  answer: "Küçük pistona 150 N uygula.",
  check: "Alan sekiz kat büyürken aynı basınç için gerekli kuvvet de sekiz kat büyür. 150 × 8 = 1200.",
  pitfall: "Musluk kapalıyken kollar ayrıdır. Aynı seviyede olmak tek başına basınç eşitliğini zorunlu kılmaz.",
};

export const hydraulicValveSupplement = {
  title: hydraulicValveTitle,
  figureTitle: hydraulicValveTitle,
  appendSection: true as const,
  paragraphs: [
    "M kapalıyken iki koldaki su birbirine geçemez. Pistonlar ilk başta aynı seviyede olsa bile kuvvetlerinin alanlarına oranı farklı olabilir.",
    "M’yi açtığın anda iki kolun tabanındaki ilk basınçları karşılaştır. Fark varsa su başlangıçta basıncı büyük koldan diğerine gider. Küçük piston 150 N alırsa iki tabanda da 23 kPa vardır ve akış başlamaz.",
    "Basınçlar farklı başlıyorsa birbirine bağlı kollarda piston seviyeleri değişir. Bu ideal model son dengeyi eş taban basıncı ve eş aktarılan su hacmiyle bulur. Sürgü deneyin başlangıç yükünü değiştirir.",
  ],
  summary: "Musluk kapalıyken kollar ayrıdır. Açıldığında akışın ilk yönü taban basıncı farkına bağlı. Aynı yükseklikte denge için F₁/A₁ = F₂/A₂.",
  examples: [equilibriumExample],
};
