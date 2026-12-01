import type { GuideSection } from "./guides/types";
import { fmt } from "./sectionFigures/figureKit";

export const formationEnergyTitle = "Suyun fazı değişince entalpi farkını oku";
export const formationExampleTitle = "Katsayı ağırlıklı oluşum hesabı";
export const reactantEnthalpy = -75;
export const formationEnergyCases = [
  { phase: "Sıvı su", waterEnthalpy: -286 },
  { phase: "Su buharı", waterEnthalpy: -242 },
] as const;

export function formationEnergy(waterEnthalpy: number) {
  const products = -394 + 2 * waterEnthalpy;
  return { products, difference: products - reactantEnthalpy };
}

export const signedEnthalpy = (amount: number) => fmt(amount, 0).replace("-", "−");

export const formationEnergyTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Suyun fazı", "Girenler (kJ)", "Ürünler (kJ)", "ΔH (kJ)"],
  rows: formationEnergyCases.map(({ phase, waterEnthalpy }) => {
    const { products, difference } = formationEnergy(waterEnthalpy);
    return [phase, signedEnthalpy(reactantEnthalpy), signedEnthalpy(products), signedEnthalpy(difference)];
  }),
};
