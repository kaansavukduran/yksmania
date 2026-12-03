import type { GuideSection } from "./guides/types";
import { gcd } from "./sectionFigures/mathFigures062TytKit";

export const multipleRatiosTitle = "Birinci bölü ikinci yönünü yaz";

export const multipleRatioCases = [
  { label: "Karbonu eşitle", reference: "Karbon", equalMass: 12, compared: "Oksijen", first: 16, second: 32 },
  { label: "Oksijeni eşitle", reference: "Oksijen", equalMass: 32, compared: "Karbon", first: 24, second: 12 },
].map((comparison) => {
  const { first, second } = comparison;
  const common = gcd(first, second);
  return { ...comparison, ratio: `${first / common}/${second / common}` };
});

export const multipleRatiosScale = Math.max(...multipleRatioCases.map(({ first, second }) => Math.max(first, second)));

export const multipleRatiosTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Eşitlenen kütle", "Karşılaştırılan", "CO’da (g)", "CO₂’de (g)", "CO / CO₂"],
  rows: multipleRatioCases.map(({ reference, equalMass, compared, first, second, ratio }) => [
    `${reference} ${equalMass} g`, compared, String(first), String(second), ratio,
  ]),
};
