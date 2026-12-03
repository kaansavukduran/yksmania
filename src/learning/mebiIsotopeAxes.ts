import type { GuideSection } from "./guides/types";

export const isotopeAxesTitle = "Eksen değişince çekirdek ilişkisini yeniden oku";
export const isotopeChargesTitle = "İzotop ve yük iki ayrı bilgi";

const chlorine35 = { label: "³⁵Cl", mass: 35, protons: 17 };
const chlorine37 = { label: "³⁷Cl", mass: 37, protons: 17 };
const sodium23 = { label: "²³Na", mass: 23, protons: 11 };
const magnesium24 = { label: "²⁴Mg", mass: 24, protons: 12 };
const carbon14 = { label: "¹⁴C", mass: 14, protons: 6 };
const nitrogen14 = { label: "¹⁴N", mass: 14, protons: 7 };

export const isotopeAxesCases = [
  { label: "İzotop · A ekseni", axis: "A", pair: [chlorine35, chlorine37], evidence: "Z ikisinde 17. A değerleri 35 ve 37." },
  { label: "İzotop · n ekseni", axis: "n", pair: [chlorine35, chlorine37], evidence: "Z ikisinde 17. Nötron sayıları 18 ve 20." },
  { label: "İzoton · n ekseni", axis: "n", pair: [sodium23, magnesium24], evidence: "23 − 11 = 12 ve 24 − 12 = 12. Nötron sayıları eşit." },
  { label: "İzobar · A ekseni", axis: "A", pair: [carbon14, nitrogen14], evidence: "A ikisinde 14. Z değerleri 6 ve 7." },
  { label: "İzobar · n ekseni", axis: "n", pair: [carbon14, nitrogen14], evidence: "6 + 8 = 14 ve 7 + 7 = 14. Nötron artarken proton aynı miktarda azalıyor." },
] as const;

export const isotopeChargeTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Tanecik", "Proton", "Nötron", "Elektron", "Net yük"],
  rows: [
    { nucleus: chlorine35, charge: -1 },
    { nucleus: chlorine37, charge: -1 },
    { nucleus: chlorine37, charge: 0 },
  ].map(({ nucleus: { label, mass, protons }, charge }) => [
    charge < 0 ? `${label}⁻` : label,
    String(protons),
    String(mass - protons),
    String(protons - charge),
    charge < 0 ? "−1" : "0",
  ]),
};
