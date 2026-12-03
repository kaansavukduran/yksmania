import type { GuideSection, WorkedExample } from "./guides/types";

export const ionizationSeriesTitle = "Ardışık iyonlaşmada iç katman sıçraması";

export const sourceIonizationSeries = [
  { label: "X", energy: [520, 7290, 11815] },
  { label: "Y", energy: [900, 1750, 14850, 21000] },
  { label: "Z", energy: [800, 2430, 3660, 25000, 32900] },
];

export function largestIonizationRatio(energy: number[]) {
  const ratios = energy.slice(1).map((next, i) => next / energy[i]);
  const ratio = Math.max(...ratios);
  return { released: ratios.indexOf(ratio) + 1, ratio };
}

export const ionizationSourceTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Element", "İE₁ (kJ/mol)", "İE₂", "İE₃", "İE₄", "İE₅"],
  rows: sourceIonizationSeries.map(({ label, energy }) => [label, ...[0,1,2,3,4].map(i => energy[i]?.toString() ?? "—")]),
};

export const ionizationSourceExample: WorkedExample = {
  title: "En büyük oran hangi elektrondan sonra?",
  prompt: "Bir ana grup elementinin ilk beş iyonlaşma enerjisi 800, 2430, 3660, 25000 ve 32900 kJ/mol. Değerlik elektron sayısını bul.",
  strategy: "Her ardışık enerji çiftini oranla. Belirgin sıçramadan önce kaç elektron çıktığını say.",
  steps: [
    { label: "Komşu enerjileri karşılaştır", explanation: "Birinci ve ikinci arasındaki oran yaklaşık 3,04. İkinci ve üçüncü arasındaki oran yaklaşık 1,51.", expression: "2430 ÷ 800 ≈ 3,04 ve 3660 ÷ 2430 ≈ 1,51" },
    { label: "İç katmana geçilen yeri bul", explanation: "Dördüncü elektronu koparmak için belirgin biçimde daha çok enerji gerekiyor. Sonraki oran yaklaşık 1,32.", expression: "25000 ÷ 3660 ≈ 6,83", figureTitle: ionizationSeriesTitle },
    { label: "Kopan ilk elektronları say", explanation: "Sıçrama İE₃ ile İE₄ arasında. Önce üç değerlik elektronu çıkmış.", expression: "3 değerlik elektronu" },
  ],
  answer: "Üç değerlik elektronu. Ana grup bağlamında 13. grup (3A).",
  check: "Üç ile dördüncü arasındaki oran dört oranın en büyüğüdür. Atom numarası için daha fazla bilgi gerekir.",
  pitfall: "Sıçramayı gördüğün dördüncü elektronu değerlik elektronlarına katma. Tablodaki tireyi sıfır enerji olarak kullanma.",
};
