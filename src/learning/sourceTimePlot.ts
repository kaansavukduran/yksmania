import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Figure = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];

const origin = [70, 194] as const;
const axes = [
  { from: origin, to: [325, 194] as Point },
  { from: [318, 188] as Point, to: [325, 194] as Point },
  { from: [318, 200] as Point, to: [325, 194] as Point },
  { from: origin, to: [70, 61] as Point },
  { from: [64, 68] as Point, to: [70, 61] as Point },
  { from: [76, 68] as Point, to: [70, 61] as Point },
];

export function timePlot(title: string, axis: string, label: string, unit: string, [start, end]: Point, seconds: number): Figure {
  const plot = (time: number, value: number): Point => [70 + (time / seconds) * 225, 194 - value * 14];
  const last = plot(seconds, end);
  const values = [...new Set([start, end])].filter((value) => value > 0);
  return {
    kind: "geometry",
    title,
    alt: `Yatay eksen zaman (saniye), düşey eksen ${label} (${unit}). Başlangıçta ${start}, ${seconds}. saniyede ${end}. İki nokta düz çizgiyle birleşir.`,
    caption: null,
    viewBox: [0, -18, 381, 323],
    segments: [
      ...axes,
      { from: plot(seconds, 0), to: last, dashed: true },
      { from: plot(0, end), to: last, dashed: true },
      { from: plot(0, start), to: last, emphasis: true },
    ],
    points: [{ at: last }],
    labels: [
      { at: [70, 42], text: `${axis} (${unit})`, anchor: "start" },
      { at: [325, 285], text: "t (s)", anchor: "end" },
      { at: [42, 230], text: "0" },
      { at: [last[0], 230], text: String(seconds) },
      ...values.map((value) => ({ at: [31, plot(0, value)[1] + 5] as Point, text: String(value) })),
    ],
  };
}
