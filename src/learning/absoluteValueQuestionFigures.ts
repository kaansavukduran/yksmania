import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type LineFigure = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<LineFigure["segments"]>[number];
type Label = NonNullable<LineFigure["labels"]>[number];
type Point = { value: number; label: string; open?: boolean };

const axisY = 80;
const unit = 20;
const originX = 102;
const from = -3;
const to = 8;
const position = (value: number) => originX + unit * value;
const numberLabel = (value: number) => String(value).replace("-", "−");

function measurement(start: number, end: number, y: number) {
  const x1 = position(start);
  const x2 = position(end);
  return [
    { from: [x1, y], to: [x2, y], emphasis: true },
    { from: [x1, y - 5], to: [x1, y + 5], emphasis: true },
    { from: [x2, y - 5], to: [x2, y + 5], emphasis: true },
  ] satisfies Segment[];
}

function numberLine(
  title: string,
  alt: string,
  points: readonly Point[],
  marks: readonly Segment[] = [],
  annotations: readonly Label[] = [],
  showTicks = true,
): LineFigure {
  return {
    kind: "geometry",
    title,
    alt,
    caption: null,
    viewBox: [20, 0, 264, 124],
    segments: [
      { from: [position(from), axisY], to: [position(to), axisY] },
      { from: [position(to) - 7, axisY - 5], to: [position(to), axisY] },
      { from: [position(to) - 7, axisY + 5], to: [position(to), axisY] },
      ...(showTicks ? Array.from({ length: to - from }, (_, i): Segment => {
        const x = position(i + from);
        return { from: [x, axisY - 4], to: [x, axisY + 4] };
      }) : []),
      ...marks,
    ],
    points: points.map(({ value, open }) => ({ at: [position(value), axisY], emphasis: true, open })),
    labels: [
      ...points.map(({ value, label }): Label => ({ at: [position(value), 113], text: label, anchor: "middle" })),
      ...annotations,
    ],
  };
}

const center = 2;
const right = 7;
const radius = 4;
const distance = right - center;
const lower = center - radius;
const upper = center + radius;
const givenPair = [{ value: center, label: numberLabel(center) }, { value: right, label: numberLabel(right) }];
const givenCenter = [givenPair[0]];
const unknownPair = [
  { value: lower, label: "?", open: true },
  ...givenCenter,
  { value: upper, label: "?", open: true },
];
const solvedPair = [
  { value: lower, label: numberLabel(lower) },
  ...givenCenter,
  { value: upper, label: numberLabel(upper) },
];
const pairMeasurement = measurement(center, right, 54);
const arms = [...measurement(lower, center, 54), ...measurement(center, upper, 54)];
const sides = (left: string, right: string): Label[] => [
  { at: [position(center - radius / 2), 41], text: left, anchor: "middle" },
  { at: [position(center + radius / 2), 41], text: right, anchor: "middle" },
];

export const twoPositionDistanceFigures = {
  figure: numberLine("Sayı doğrusunda 2 ve 7", "Sayı doğrusunda eşit birim aralıkları ve 2 ile 7 noktaları işaretli.", givenPair),
  hintFigure: numberLine("İki nokta arasındaki aralığı bul", "Sayı doğrusunda 2 ile 7 arasındaki uzunluk vurgulanıyor. İşaret sırasından bağımsız uzaklığı bul.", givenPair, pairMeasurement),
  stepFigures: [
    numberLine("İki konumu çıkar", "İşaretli 2 ve 7 noktalarının arasındaki uzunluk, 7 eksi 2'nin mutlak değeridir.", givenPair, pairMeasurement, [
      { at: [position((center + right) / 2), 41], text: `|${right}−${center}|`, anchor: "middle" },
    ]),
    numberLine("Uzaklık 5 birim", `İşaretli 2 ve 7 noktaları birbirinden ${distance} birim uzaktadır.`, givenPair, pairMeasurement, [
      { at: [position((center + right) / 2), 41], text: numberLabel(distance), anchor: "middle" },
    ]),
  ],
};

export const symmetricDistanceFigures = {
  figure: numberLine("Sayı doğrusunda merkez 2", "Sayı doğrusunda 2 noktası işaretli. 2'ye uzaklığı 4 birim olan x değerleri soruluyor.", givenCenter, [], [], false),
  hintFigure: numberLine("Merkezin iki yönünü düşün", `2'nin hem solunda hem sağında ${radius} birimlik birer aralık işaretli. Uçlardaki sayıları bul.`, unknownPair, arms, sides(numberLabel(radius), numberLabel(radius)), false),
  stepFigures: [
    numberLine("İşaretli farkı iki yönde yaz", `Merkez ${center}. Solda x eksi ${center}, eksi ${radius}. Sağda x eksi ${center}, artı ${radius}.`, unknownPair, arms, sides(numberLabel(-radius), `+${radius}`), false),
    numberLine("Merkeze eşit uzaklıktaki iki çözüm", `${numberLabel(lower)} ve ${numberLabel(upper)} noktalarının her biri ${center} noktasından ${radius} birim uzakta.`, solvedPair, arms, sides(numberLabel(radius), numberLabel(radius))),
  ],
};
