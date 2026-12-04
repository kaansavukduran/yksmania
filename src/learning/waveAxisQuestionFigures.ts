import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
const turkish = (value: number) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(value);

const spatial = { first: 0.3, second: 1.1, axis: "Konum x (m)", unit: "m" };
const temporal = { first: 0.7, second: 1.2, axis: "Zaman t (s)", unit: "s" };

function crestGraph({ first, second, axis, unit }: typeof spatial): Geometry {
  const interval = second - first;
  const maximum = second + interval * 0.25;
  const minimum = Math.max(0, first - interval * 0.45);
  const x = (value: number) => 62 + (value - minimum) / (maximum - minimum) * 378;
  const equilibrium = 148;
  const point = (value: number): Point => [x(value), equilibrium - 48 * Math.cos(2 * Math.PI * (value - first) / interval)];
  const wave = Array.from({ length: 56 }, (_, i) => {
    const position = minimum + (maximum - minimum) * i / 56;
    return { from: point(position), to: point(position + (maximum - minimum) / 56), emphasis: true };
  });
  return {
    kind: "geometry",
    title: `${axis} grafiğinde iki ardışık tepe`,
    alt: `Yatay eksen ${axis}. Eğride iki ardışık tepe ${turkish(first)} ve ${turkish(second)} ${unit} değerlerinde. Düşey uzanım ölçeği verilmemiş.`,
    viewBox: [0, 0, 480, 320],
    segments: [
      { from: [44, 65], to: [44, equilibrium] },
      { from: [44, equilibrium], to: [62, equilibrium], dashed: true },
      { from: [62, equilibrium], to: [454, equilibrium] },
      ...[first, second].map(value => ({ from: point(value), to: [x(value), 177] as Point, dashed: true })),
      ...wave,
    ],
    points: [first, second].map(value => ({ at: point(value), emphasis: true })),
    labels: [
      { at: [16, 48], text: "Uzanım y", anchor: "start" },
      { at: [448, 291], text: axis, anchor: "end" },
      ...[first, second].map(value => ({ at: [x(value), 209] as Point, text: turkish(value), anchor: "middle" as const })),
    ],
  };
}

function equation(title: string, expression: string, alt: string): SourceQuestionFigureSpec {
  return { kind: "math", title, alt, expression: { kind: "text", text: expression } };
}

const wavelength = turkish(spatial.second - spatial.first);
const period = turkish(temporal.second - temporal.first);
const frequency = turkish(1 / (temporal.second - temporal.first));
const positionGraph = crestGraph(spatial);
const timeGraph = crestGraph(temporal);

export const wavePositionQuestionFigures = {
  figure: positionGraph,
  hintFigure: equation("İki konumu karşılaştır", "x₂ − x₁", "İkinci tepenin konumundan ilk tepenin konumunu çıkar."),
  stepFigures: [
    { ...positionGraph, title: "Tepeleri aynı evrede işaretle" },
    equation("Komşu tepelerin farkını kur", "λ = 1,1 m − 0,3 m", "Sağdaki konumdan soldaki konumu çıkar."),
    equation("Bir tam uzaysal aralık", `λ = ${wavelength} m`, `İki komşu tepe arasındaki uzaklık ${wavelength} metre.`),
  ],
};

export const waveTimeQuestionFigures = {
  figure: timeGraph,
  hintFigure: equation("Zaman aralığını oku", "t₂ − t₁", "İkinci tepenin zamanından ilk tepenin zamanını çıkar. Yatay ekseni saniyeyle oku."),
  stepFigures: [
    { ...timeGraph, title: "Tepe geçişlerini saniye ekseninde bul" },
    equation("Bir tam tekrarın süresi", `T = 1,2 s − 0,7 s = ${period} s`, `İki ardışık maksimum arasındaki süre ${period} saniye.`),
    equation("Periyottan frekansa", `f = 1 / (${period} s) = ${frequency} Hz`, `Bir saniyede ${frequency} tam tekrar olur.`),
  ],
};
