import type { WorkedExample } from "./guides/types";

export const motionTypesTitle = "Tren, dönme dolap ve gitar teli";
export const motionTypesSolutionTitle = "Bir noktanın hareketini karşılaştır";
export const motionTypeNames = ["Tren", "Dönme dolap", "Gitar teli"] as const;

export const translationSpeed = .8;
export const rotationPeriod = 8;
export const stringPeriod = 2;

export function motionSample(time: number) {
  return {
    travel: translationSpeed * time,
    angle: time * 360 / rotationPeriod,
    midpoint: Math.sin((2 * Math.PI * time) / stringPeriod),
  };
}

const motionExample: WorkedExample = {
  title: "Merkez sabitken kenar neden hareket eder?",
  prompt: "Bir dönme dolabın merkezi hareket etmiyor. Kenardaki kabin, merkez çevresinde dönüyor. Tekerleğin merkezi ile kabin arasındaki uzaklık sabit. Bu hangi hareket türüdür?",
  strategy: "Gözlemci olarak yere göre bak. Merkezin ve kenardaki kabinin zamanla konumunu ayrı ayrı izle.",
  steps: [
    { label: "Merkezi seç", expression: "Merkez yerinde kalır", explanation: "Dönme ekseni bu modelde yere göre sabittir." },
    { label: "Kabinin konumunu izle", expression: "Açı değişir, yarıçap aynı kalır", explanation: "Kabinin konumu sabit eksen etrafında değişir. Bu dönüş hareketidir.", figureTitle: motionTypesSolutionTitle },
  ],
  answer: "Sabit bir eksen etrafında dönme hareketi görülür.",
  check: "Zaman değiştiğinde kabinin merkezden uzaklığı korunur. Kabin aynı noktada kalmaz.",
  pitfall: "Merkez yerinde diye dönme dolabın tamamını durgun saymak.",
};

export const motionTypesSupplement = {
  title: motionTypesTitle,
  figureTitle: motionTypesTitle,
  paragraphs: [
    "Doğrusal raydaki trenin gövdesi ötelenirken gövde üzerindeki noktalar aynı yer değiştirmeyi yapar. Dönme dolabın merkezi yere göre sabit, kabinlerinin konumu ise açıyla değişir. Gerilmiş tel titreşirken uçları yerinde kalır, ortadaki bölüm denge çizgisinin iki yanına geçer.",
    "Aynı cisim birden çok tür harekete katılabilir. Trenin gövdesi ötelenirken tekerlekleri döner. Ne izlediğini ve konumu hangi gözlemciye göre okuduğunu belirle.",
  ],
  summary: "Ötelemede gövde yer değiştirir. Dönmede açı değişir. Titreşimde konum denge çevresinde gidip gelir.",
  appendSection: true as const,
  examples: [motionExample],
};
