import type { GuideSection, WorkedExample } from "./guides/types";

export const bondEnergyTitle = "Enerjiyi ve taneciğin kimliğini birlikte oku";
export const courseEnergyCue = 40;
export const energyProcesses = [
  { name: "Suyu buharlaştır", reaction: "H₂O(sıvı) → H₂O(gaz)", energy: 44, identityChanges: false, detail: "O–H bağları korunur. Ayrılanlar ayrı H₂O molekülleridir." },
  { name: "H₂ bağını ayır", reaction: "H₂(gaz) → 2 H(gaz)", energy: 436, identityChanges: true, detail: "H–H bağı kopar. Bir H₂ molekülü yerine iki H atomu oluşur." },
] as const;

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Süreç (25 °C)", "Yaklaşık enerji", "Taneciğin kimliği"],
  rows: energyProcesses.map(({ reaction, energy, identityChanges }) => [reaction, `${energy} kJ/mol`, identityChanges ? "Değişir" : "Korunur"]),
};

const example: WorkedExample = {
  title: "İki süreç de 40’ın üstünde. İkisi de kimyasal mı?",
  prompt: "25 °C’de bir mol H₂O sıvıdan gaza geçerken yaklaşık 44 kJ alır. Bir mol H₂, H atomlarına ayrılırken yaklaşık 436 kJ alır. Hangi süreçte taneciğin kimliği değişir?",
  strategy: "Başlangıç ile son taneciği formülüyle yaz. Enerji sayısının hangi bir mol sürece ait olduğuna bak.",
  steps: [
    { label: "Suya bak", expression: energyProcesses[0].reaction, explanation: energyProcesses[0].detail },
    { label: "H₂’ye bak", expression: energyProcesses[1].reaction, explanation: energyProcesses[1].detail, figureTitle: bondEnergyTitle },
  ],
  answer: "Sıvı suyun buharlaşması fiziksel değişimdir. H₂’nin H atomlarına ayrılması molekülün kimliğini değiştirir.",
  check: "İki başlangıç türünde de atomlar korunur. Suyun O–H bağı kalır, H₂’nin H–H bağı kopar.",
  pitfall: "40 kJ/mol üstünü her tür süreç için kimyasal değişim kanıtı saymak.",
};

export const bondEnergySupplement = {
  title: "Enerji sayısını ve gözlenen olayı ayrı oku",
  figureTitle: bondEnergyTitle,
  paragraphs: ["Kaynakta yaklaşık 40 kJ/mol, güçlü ve zayıf etkileşimler için bir sınıf ipucu olarak kullanılır. Aynı bağın oluşması enerji açığa çıkarır, kopması enerji ister. Bir olayın toplam enerjisini gördüğünde taneciğin kimliğine de bak. Tablodaki değerler 25 °C’de bir mol belirtilen süreç içindir."],
  table,
  examples: [example],
};
