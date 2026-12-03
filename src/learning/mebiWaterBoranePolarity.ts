import type { GuideSection, WorkedExample } from "./guides/types";

export const waterBoraneTitle = "Suda ve düzlem üçgen BH₃’te okları topla";

type Pair = readonly [x: number, y: number];
const toXY = (angle: number): Pair => {
  const theta = (angle * Math.PI) / 180;
  return [Math.cos(theta), Math.sin(theta)];
};

const waterAngle = 104.5;
export const sourcePolarityModels = [
  { label: "H₂O", center: "O", geometry: "Açısal", bondAngle: waterAngle, lonePairs: 2, directions: [270 - waterAngle / 2, 270 + waterAngle / 2], towardCenter: true },
  { label: "BH₃", center: "B", geometry: "Düzlem üçgen", bondAngle: 120, lonePairs: 0, directions: [90, 210, 330], towardCenter: false },
] as const;

const clean = (component: number) => Math.abs(component) < 1e-10 ? 0 : component;
export function sourcePolarityVectors(model: typeof sourcePolarityModels[number]) {
  const bonds = model.directions.map(toXY);
  const sign = model.towardCenter ? -1 : 1;
  const sum = bonds.reduce<Pair>(([x, y], next) => [x + sign * next[0], y + sign * next[1]], [0, 0]);
  return { bonds, sum: [clean(sum[0]), clean(sum[1])] as Pair };
}

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Molekül", "Geometri", "Merkezde yalnız çift", "Okların toplamı"],
  rows: sourcePolarityModels.map((model) => [model.label, model.geometry, String(model.lonePairs), sourcePolarityVectors(model).sum.every((value) => value === 0) ? "Sıfır · apolar" : "Sıfırdan farklı · polar"]),
};

const counterexample: WorkedExample = {
  title: "Yalnız çift sayısından tek başına karar çıkar mı?",
  prompt: "H₂O açısal, ideal tek BH₃ düzlem üçgendir. H₂O’da iki O–H katkısı, BH₃’te üç eş B–H katkısı var. Hangi molekülde katkılar birbirini götürür?",
  strategy: "Okların büyüklükleri kadar yönlerini de kullan. Simetrik katkıları eksen bileşenleriyle topla.",
  steps: [
    { label: "H₂O’nun yan bileşenleri", explanation: "Sağ ve sol bileşenler zıt. İki dikey bileşen birlikte O yönünde net etki bırakır." },
    { label: "BH₃’ün üç yönü", explanation: "Eş üç ok aralarında 120° yapar. Yan bileşenler dengelenir. Bir dikey bileşen diğer ikisinin toplamıyla dengelenir.", figureTitle: waterBoraneTitle },
  ],
  answer: "İdeal düzlem üçgen BH₃’te toplam sıfırdır. H₂O’da sıfırdan farklı net dipol kalır.",
  check: "CH₃Cl’nin merkezinde yalnız çift yoktur ama uçlar eşdeğer değildir. Bu karşı örnek, yalnız çift sayısıyla tek başına karar verilemeyeceğini gösterir.",
  pitfall: "Merkezde yalnız çift olmadığında bütün moleküllerin apolar olduğunu varsaymak.",
};

export const waterBoraneSupplement = {
  title: waterBoraneTitle,
  figureTitle: waterBoraneTitle,
  paragraphs: [
    "H₂O’da bağlar yaklaşık 104,5° açı yapar. Yalnız çiftler şekli etkiler. H’den O’ya doğru iki eş katkının yanal bileşenleri birbirini götürür. Açıortayda net etki kalır.",
    "İdeal tek BH₃ molekülünü düzlem üçgen modelle incele. Üç bağ 120° arayla durur. Eş oklar bu simetride sıfır toplam verir. Oklar ölçülmüş dipol büyüklükleri yerine yönü anlatır. Bağ kutuplulukları ve molekül geometrisi birlikte değerlendirilir.",
  ],
  summary: "Açısal H₂O’da net etki kalır. Düzlem üçgen BH₃’te 120° aralıklı üç eş ok birbirini dengeler. Yalnız çift sayısı tek başına karar verdirmez.",
  appendSection: true as const,
  table,
  examples: [counterexample],
};
