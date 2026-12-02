import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const freezingQuestionId = "f016-chem-koligatif-ayirma-1";

const solutions = [
  { name: "Şeker", amount: 0.1, particles: 1 },
  { name: "NaCl", amount: 0.1, particles: 2 },
] as const;
const effective = solutions.map(({ amount, particles }) => amount * particles);
const fmt = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format;

const figure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "İki çözeltinin verilenleri",
  alt: "Ayrı kaplarda birer kilogram su var. İkisinde de 0,10 mol çözünen kullanılıyor. Şekerin i değeri 1, NaCl’nin i değeri 2.",
  headers: ["Çözünen", "Miktar (mol)", "i", "Su (kg)"],
  rows: solutions.map(({ name, amount, particles }) => [name, fmt(amount), String(particles), "1"]),
};

const hintFigure: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Formül molünü tanecik molüne çevir",
  alt: "Şekerde verilen miktarı 1, NaCl’de verilen miktarı 2 ile çarp. Çarpımları hesapla.",
  headers: ["Çözünen", "Tanecik molü için işlem"],
  rows: solutions.map(({ name, amount, particles }) => [name, `${fmt(amount)} × ${particles}`]),
};

const stepFigures = solutions.map(({ name, amount, particles }, index): SourceQuestionFigureSpec => ({
  kind: "math",
  title: `${name} taneciklerinin molü`,
  alt: `${name} için ${fmt(amount)} mol çarpı ${particles}, ${fmt(effective[index])} mol tanecik eder.`,
  expression: {
    kind: "row",
    wrap: true,
    items: [
      { kind: "text", text: `${fmt(amount)} × ${particles}` },
      { kind: "text", text: `= ${fmt(effective[index])} mol` },
    ],
  },
}));

const compare: SourceQuestionFigureSpec = {
  kind: "math",
  title: "İki donma alçalmasını karşılaştır",
  alt: "Su kütleleri aynı ve mol birimleri sadeleşir. NaCl çözeltisinin donma alçalmasının şeker çözeltisine oranı iki.",
  expression: {
    kind: "row",
    wrap: true,
    items: [
      {
        kind: "fraction",
        numerator: { kind: "text", text: fmt(effective[1]) },
        denominator: { kind: "text", text: fmt(effective[0]) },
      },
      { kind: "text", text: `= ${effective[1] / effective[0]}` },
    ],
  },
};

export const freezingQuestionFigures = { figure, hintFigure, stepFigures: [...stepFigures, compare] };
