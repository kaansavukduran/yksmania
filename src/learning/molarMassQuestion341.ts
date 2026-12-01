import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

const sampleMass = 36;
const molarMass = 18;
const amount = sampleMass / molarMass;

export const molarMassQuestionFigures = {
  figure: {
    kind: "table",
    title: "Su örneğinin verilenleri",
    alt: "Örnek kütlesi 36 gram, molar kütle 18 gram bölü mol. Aranan suyun madde miktarı.",
    headers: ["Büyüklük", "Değer"],
    rows: [["Örnek kütlesi, m", `${sampleMass} g`], ["Molar kütle, M", `${molarMass} g/mol`], ["Madde miktarı, n", "? mol"]],
  },
  hintFigure: {
    kind: "math",
    title: "Kütle ve molar kütleyi ilişkilendir",
    alt: "Madde miktarı, örnek kütlesinin molar kütleye bölümüdür.",
    expression: {
      kind: "row",
      items: [
        { kind: "text", text: "n =" },
        { kind: "fraction", numerator: { kind: "text", text: "m" }, denominator: { kind: "text", text: "M" } },
      ],
    },
  },
  stepFigures: [
    {
      kind: "table",
      title: "Bir mol ile örneği karşılaştır",
      alt: "Bir mol su 18 gramdır. 36 gramlık örneğin mol sayısını bulmak için bu kütleleri karşılaştır.",
      headers: ["Su", "Kütle", "Madde miktarı"],
      rows: [["Birim miktar", `${molarMass} g`, "1 mol"], ["Örnek", `${sampleMass} g`, "? mol"]],
    },
    {
      kind: "math",
      title: "Gramları sadeleştir",
      alt: `${sampleMass} gram bölü ${molarMass} gram bölü mol eşittir ${amount} mol. Gramlar sadeleşir.`,
      expression: {
        kind: "row",
        wrap: true,
        items: [
          {
            kind: "fraction",
            numerator: { kind: "text", text: `${sampleMass} g` },
            denominator: { kind: "text", text: `${molarMass} g/mol` },
          },
          { kind: "text", text: `= ${amount} mol` },
        ],
      },
    },
    {
      kind: "math",
      title: "Örnek kütlesine geri dön",
      alt: `${amount} mol ile ${molarMass} gram bölü mol çarpılınca ${sampleMass} gram bulunur.`,
      expression: { kind: "text", text: `${amount} mol × ${molarMass} g/mol = ${sampleMass} g` },
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: SourceQuestionFigureSpec[] };
