import type { GuideSection, WorkedExample } from "./guides/types";

export const rolleConditionsTitle = "Rolle’nin yatay teğet koşullarını karşılaştır";
export const rolleExampleTitle = "Aynı yükseklikteki iki ucu denetle";
export const rolleLeft = 0;
export const rolleRight = 4;

type Example = {
  title: string;
  formula: string;
  f: (x: number) => number;
  continuous: boolean;
  differentiable: boolean;
  endpoint?: number;
  horizontalAt?: number;
};

export const rolleCases: readonly Example[] = [
  { title: "Düzgün eğri", formula: "x(4 − x)", f: (x) => x * (4 - x), continuous: true, differentiable: true, horizontalAt: 2 },
  { title: "Köşe", formula: "|x − 2|", f: (x) => Math.abs(x - 2), continuous: true, differentiable: false },
  { title: "Farklı uçlar", formula: "x", f: (x) => x, continuous: true, differentiable: true },
  { title: "Uçta kopukluk", formula: "x (x < 4), 0 (x = 4)", f: (x) => x, continuous: false, differentiable: true, endpoint: 0 },
];

export function rolleEndpoints(model: Example): readonly [number, number] {
  return [model.f(rolleLeft), model.endpoint ?? model.f(rolleRight)];
}

export const rolleConditionsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Grafik", "Kapalı aralıkta sürekli", "İçeride türevli", "Uçlar eşit", "Yatay teğet"],
  rows: rolleCases.map((model) => {
    const [left, right] = rolleEndpoints(model);
    return [model.title, model.continuous ? "Evet" : "Hayır", model.differentiable ? "Evet" : "Hayır",
      left === right ? "Evet" : "Hayır", model.horizontalAt === undefined ? "Bu örnekte yok" : `x = ${model.horizontalAt}`];
  }),
};

export const rolleExample: WorkedExample = {
  title: rolleExampleTitle,
  prompt: "f(x) = x(4 − x) fonksiyonunun [0; 4] aralığında uç değerleri aynı. İçeride yatay teğet var mı, varsa nerede?",
  strategy: "Önce süreklilik, içeride türev ve uç eşitliğini denetle. Sonra türevi sıfırla.",
  steps: [
    { label: "Üç koşulu denetle", explanation: "f bir polinom. Kapalı aralıkta sürekli, iç aralıkta türevli. f(0) = f(4) = 0.", figureTitle: rolleConditionsTitle },
    { label: "İçeride türevi sıfırla", explanation: "f(x) = 4x − x² olduğundan f′(x) = 4 − 2x.", expression: "4 − 2x = 0 ⇒ x = 2" },
    { label: "Teğet noktasını oku", explanation: "x = 2 iç aralıkta. f(2) = 4 olduğundan (2; 4) noktasındaki teğet yataydır." },
  ],
  answer: "Yatay teğet x = 2’de, (2; 4) noktasındadır.",
  check: "|x − 2| grafiğinde de uçlar eşit. Ortada eğimler −1 ve +1 olduğu için bu örneğin köşesinde türev yoktur.",
  pitfall: "Eşit uçlardan tek başına yatay teğet çıkarma. İçerideki köşe veya kapalı aralığın ucundaki kopukluk sonucu değiştirebilir.",
};
