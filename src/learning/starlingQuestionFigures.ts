import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

const vessel: Segment[] = [
  { from: [38, 73], to: [366, 73] },
  { from: [38, 144], to: [366, 144] },
];

function pressureArrow(x: number, inward: boolean): Segment[] {
  const start = inward ? 192 : 123;
  const end = inward ? 123 : 192;
  const head = end + (inward ? 12 : -12);
  return [
    { from: [x, start], to: [x, end], emphasis: true },
    { from: [x - 8, head], to: [x, end], emphasis: true },
    { from: [x + 8, head], to: [x, end], emphasis: true },
  ];
}

function twoPressures(pc: number): Geometry {
  return {
    kind: "geometry",
    title: "Kılcal damarda verilen iki basınç",
    viewBox: [0, 0, 404, 253],
    alt: `Kılcal basınç ${pc} mmHg ve dışa doğru. Proteinlerin onkotik karşı etkisi 25 mmHg ve içe doğru. Oklar yönü gösterir.`,
    segments: [
      ...vessel,
      ...pressureArrow(119, false),
      ...pressureArrow(282, true),
    ],
    labels: [
      { at: [202, 46], text: "Kılcal damar", anchor: "middle" },
      { at: [119, 98], text: `Pc = ${pc} mmHg`, anchor: "middle" },
      { at: [282, 98], text: "π = 25 mmHg", anchor: "middle" },
      { at: [202, 232], text: "Doku sıvısı", anchor: "middle" },
    ],
  };
}

function directionFigure(pc: number, calculation: string): Geometry {
  const out = pc > 25;
  return {
    kind: "geometry",
    title: out ? "Net basınç dokuya doğru" : "Net basınç damara doğru",
    viewBox: [0, 0, 404, 285],
    alt: `${calculation}, ${out ? "dokuya" : "damara"} doğru.`,
    segments: [...vessel, ...pressureArrow(202, !out)],
    labels: [
      { at: [202, 46], text: "Kılcal damar", anchor: "middle" },
      { at: [202, 232], text: "Doku sıvısı", anchor: "middle" },
      { at: [202, 267], text: calculation, anchor: "middle" },
    ],
  };
}

function math(title: string, expression: string): SourceQuestionFigureSpec {
  return {
    kind: "math",
    title,
    alt: expression,
    expression: { kind: "text", text: expression },
  };
}

function figures(pc: number) {
  const stem = twoPressures(pc);
  const net = pc - 25;
  const result = net < 0 ? `−${-net}` : `+${net}`;
  const calculation = `${pc} − 25 = ${result} mmHg`;
  const hintFigure: SourceQuestionFigureSpec = {
    kind: "table",
    title: "Önce basınçların yönünü ayır",
    alt: "Kılcal kan basıncı sıvıyı dışarı iter. Onkotik protein etkisi sıvıyı içeri çeker.",
    headers: ["Etki", "Hangi yöne?"],
    rows: [
      ["Pc", "Dokuya doğru"],
      ["Onkotik basınç", "Damar içine doğru"],
    ],
  };
  return {
    figure: stem,
    hintFigure,
    stepFigures: [
      { ...stem, title: "Sayıları basıncın yönüne bağla" },
      pc > 25
        ? { ...stem, title: "İçe çeken etkiyi bul" }
        : math("Net basıncı bul", calculation),
      directionFigure(pc, calculation),
    ],
  };
}

export const starlingQuestionBindings = [
  {
    id: "f018-bio-dolasim-damarlar-starling-4",
    stemRevision: "0ad4e24af17392",
    helpRevision: "014156c7292c2f",
    figures: figures(40),
  },
  {
    id: "f018-bio-dolasim-damarlar-starling-5",
    stemRevision: "03c2a40fd997f5",
    helpRevision: "0a0075db832c9d",
    figures: figures(15),
  },
] as const;
