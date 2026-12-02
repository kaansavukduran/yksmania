import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const cornerDerivativeQuestionId = "dt-4";
type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
const position = (x: number, y: number): readonly [number, number] => [160 + 52 * x, 128 - 52 * y];
const vertex = position(0, 0);
const left = position(-1, Math.abs(-1));
const right = position(1, Math.abs(1));
const slopes = [-1, 1].map((x) => Math.abs(x) / x);
const branches = [
  { from: position(-1.6, Math.abs(-1.6)), to: vertex, emphasis: true },
  { from: vertex, to: position(1.6, Math.abs(1.6)), emphasis: true },
];
const axes = [
  { from: position(-2.3, 0), to: position(2.3, 0) },
  { from: position(0, -0.4), to: position(0, 1.85) },
];
const baseLabels: NonNullable<Geometry["labels"]> = [
  { at: [291, 134], text: "x" },
  { at: [179, 55], text: "y" },
  { at: [128, 177], text: "0", anchor: "middle" },
];

function corner(title: string, alt: string, detail: Pick<Geometry, "labels" | "points"> = {}): Geometry {
  return {
    kind: "geometry",
    title,
    alt,
    caption: null,
    viewBox: [0, 0, 320, 196],
    segments: [...axes, ...branches],
    labels: [...baseLabels, ...(detail.labels ?? [])],
    points: detail.points,
  };
}

export const cornerDerivativeFigures = {
  figure: corner("Mutlak değerin verilen grafiği", "y = |x| grafiği. Sol kol ve sağ kol, x = 0’da aynı noktaya gelir."),
  hintFigure: corner("Köşeye iki taraftan yaklaş", "x = 0’ın solunda ve sağında birer nokta işaretli. İki yaklaşımın eğimini işaretleriyle karşılaştır.", {
    points: [{ at: left }, { at: right }],
  }),
  stepFigures: [
    corner("İki eğimi karşılaştır", "Sol kolun eğimi eksi bir. Sağ kolun eğimi artı bir.", {
      points: [{ at: left }, { at: right }],
      labels: [
        { at: [45, 103], text: "−1" },
        { at: [250, 103], text: "+1" },
      ],
    }),
    corner("Ortak noktayı oku", "İki taraftaki fonksiyon değerleri sıfıra yaklaşır. Dolu nokta f(0) = 0’ı gösterir.", {
      points: [{ at: vertex, emphasis: true }],
    }),
    {
      kind: "math",
      title: "Süreklilik ile türevi ayır",
      alt: "İki tarafta fonksiyon değeri sıfıra yaklaşır. Eğimler eksi bir ve artı bir olduğundan ortak türev yoktur.",
      caption: "Değerler eşit. Eğimler farklı.",
      expression: {
        kind: "row",
        wrap: true,
        items: [
          { kind: "text", text: "0 = 0" },
          { kind: "text", text: `−${Math.abs(slopes[0])} ≠ +${slopes[1]}` },
        ],
      },
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: SourceQuestionFigureSpec[] };
