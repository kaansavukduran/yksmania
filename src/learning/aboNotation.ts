const scientificAlleles: Record<string, string> = { A: "Iᴬ", B: "Iᴮ", O: "i" };

export function scientificAboNotation(genotype: string): string {
  return genotype.replace(/[ABO]/g, (allele) => scientificAlleles[allele]);
}
