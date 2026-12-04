import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const rheostatPathTitle = "Reostada devrede kalan tel uzunluğu";
export const rheostatPathExampleTitle = "Sürgü sağa gidince akım nasıl değişir?";
export const wireLength = 20;
export const supplyVoltage = 12;
export const fixedResistance = 4;
const wireOhmsPerCentimeter = 0.5;

export function rheostatPath(position: number, rightEndConnected: boolean) {
  const activeLength = rightEndConnected ? wireLength - position : position;
  const rheostatResistance = activeLength * wireOhmsPerCentimeter;
  const totalResistance = fixedResistance + rheostatResistance;
  const current = supplyVoltage / totalResistance;
  return { activeLength, rheostatResistance, totalResistance, current };
}

const first = rheostatPath(4, true);
const second = rheostatPath(16, true);
const f = formatOhmMeasurement;
const example: WorkedExample = {
  title: rheostatPathExampleTitle,
  prompt: "20 cm’lik düzgün reosta telinin sağ ucu bağlı. Sürgü soldan 4 cm konumundan 16 cm’ye gidiyor. Telin santimetresi 0,5 Ω, seri sabit direnç 4 Ω ve ideal kaynak 12 V. Devre akımı nasıl değişir?",
  strategy: "Sürgü ile devreye bağlı tel ucu arasındaki parçayı hesapla. Toplam dirençte sabit seri direnci de kullan.",
  steps: [
    { label: "Etkin teli karşılaştır", expression: `20 − 4 = ${first.activeLength} cm · 20 − 16 = ${second.activeLength} cm`, explanation: "Sağ uç bağlıyken sürgü sağa yaklaştıkça devredeki tel kısalır.", figureTitle: rheostatPathExampleTitle },
    { label: "Direnç ve akımı bul", expression: `12 / (4 + 8) = ${f(first.current)} A · 12 / (4 + 2) = ${f(second.current)} A`, explanation: "Sabit gerilimde toplam direnç 12 Ω’dan 6 Ω’a iner. Akım 1 A’dan 2 A’ya yükselir." },
  ],
  answer: "Akım 1 A’dan 2 A’ya çıkar.",
  check: "Aynı sürgü sağa hareketi sol uç bağlandığında etkin teli uzatır. Önce hangi ucun bağlı olduğunu kontrol et.",
  pitfall: "Sürgünün sağa gitmesinin her bağlantıda direnci düşürdüğünü düşünmek.",
};

export const rheostatPathSupplement = {
  title: rheostatPathTitle,
  figureTitle: rheostatPathTitle,
  paragraphs: [
    "Reosta devreye, hareket eden sürgü ve telin bir sabit ucu üzerinden bağlanabilir. Etkin tel, sürgü ile bağlanan sabit uç arasındaki parçadır. Düzgün telde uzunluk arttıkça direnç artar.",
    "Sağ uç bağlıyken sürgü sağına yaklaşırsa kalan tel kısalır. Sol uç bağlandığında aynı sağa hareket devredeki teli uzatır. Okun yönünü yorumlamadan önce bağlı ucu bul.",
    "Örnek devrede sabit 4 Ω direnç, reostanın sıfır direnç noktasında da akımı sınırlar. Hesap ideal 12 V için yapılır.",
  ],
  summary: "Sürgü ile devreye bağlı sabit uç arasını izle. Kaynak sabitse, toplam direnç arttığında akım azalır.",
  table: {
    headers: ["Sağ uç bağlı", "Etkin tel", "Reosta", "Toplam direnç", "Akım"],
    rows: [4, 16].map(position => {
      const model = rheostatPath(position, true);
      return [`${position} cm`, `${model.activeLength} cm`, `${f(model.rheostatResistance)} Ω`, `${f(model.totalResistance)} Ω`, `${f(model.current)} A`];
    }),
  },
  appendSection: true as const,
  examples: [example],
};
