import type { GuideSection } from "./guides/types";

export const analyticalBranchesTitle = "Nitel ve nicel analizi ayrı oku";
export const flameAnalysisTitle = "Analitik kimya: ne var, ne kadar var?";

export const analysisBranches = [
  { label: "Nitel", question: "Hangi bileşen?", finding: "Kalsiyum iyonu", sample: "Su örneğinde kalsiyum iyonu saptandı." },
  { label: "Nicel", question: "Ne kadar?", finding: "25 mg/L Ca²⁺", sample: "Su örneğinde kalsiyum iyonu derişimi 25 mg/L ölçüldü." },
] as const;

export const analyticalBranchesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Analiz türü", "Sorusu", "Su örneğinde elde edilen bilgi"],
  rows: analysisBranches.map(({ label, question, sample }) => [label, question, sample]),
};
