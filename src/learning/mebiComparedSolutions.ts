import type { GuideSection, WorkedExample } from "./guides/types";

export const comparedSolutionsTitle = "Derişik ve seyreltik karşılaştırması";
export const comparisonSolutionMass = 120;
export const soluteUnitMass = 6;

export const comparedSolutions = [1, 2, 3].map((units, index) => {
  const solute = units * soluteUnitMass;
  return { label: ["I", "II", "III"][index], units, solute, fraction: 100 * solute / comparisonSolutionMass };
});

export const comparedSolutionsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kap", "Çözünen (g)", "Çözelti (g)", "Kütlece yüzde"],
  rows: comparedSolutions.map(({ label, solute, fraction }) => [label, String(solute), String(comparisonSolutionMass), `%${fraction}`]),
};

export const comparedSolutionsExample: WorkedExample = {
  title: "Ortadaki çözelti derişik mi, seyreltik mi?",
  prompt: "Her kapta 120 g çözelti var. I’de 6 g, II’de 12 g, III’te 18 g aynı çözünen bulunuyor. II’yi öteki iki çözeltiyle ayrı karşılaştır.",
  strategy: "Çözünen kütlesini çözeltinin tamamına böl. Sonra hangi iki kabı kıyasladığını söyle.",
  steps: [
    { label: "Oranları yaz", explanation: "I %5, II %10, III %15.", figureTitle: comparedSolutionsTitle },
    { label: "İki yönü oku", explanation: "II’nin %10’u, I’in %5’inden büyük. III’ün %15’inden küçük." },
  ],
  answer: "II, I’e göre daha derişik ve III’e göre daha seyreltiktir.",
  check: "Her örnekte payda aynı 120 g’dır. Farklı kütlelerdeki örneklerde salt çözünen gramına bakma.",
  pitfall: "Derişik sözcüğünü karşılaştırmadan bağımsız tek bir etiket olarak kullanmak.",
};
