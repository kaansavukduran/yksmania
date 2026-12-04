import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const balancedGraphsSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/fizik/files/basic-html/page64.html";

export const balancedGraphsQuestion = {
  id: "newton-iki-grafikte-denge-968",
  prompt: txt("Üst grafik X’in hızını, alt grafik Y’nin konumunu gösteriyor. Grafiklerdeki harfler birer açık zaman aralığıdır. Her cisim hangi aralıklarda dengelenmiş kuvvetler altındadır?"),
  options: [
    "X: yalnız S. Y: yalnız C.",
    "X: Q ve S. Y: A, B ve C.",
    "X: P ve R. Y: C ve D.",
    "X: Q ve S. Y: A, B, C ve D.",
    "X: P, Q ve S. Y: A ve B.",
  ].map(value => txt(value)),
  answer: 1,
  hint: txt("Önce her grafiğin düşey eksenini oku. Hız grafiğinde yatay çizgiye, konum grafiğinde aralık içindeki eğimin değişip değişmediğine bak."),
  explanation: txt("X’te hız Q ve S’de sabit. Y’de konum grafiğinin eğimi A ve B’de aynı, C’de sıfır ve sabit. D eğri olduğu için Y’nin hızı orada değişir."),
  skill: "Hız-zaman ve konum-zaman grafiklerinden net kuvvetin sıfır olduğu aralıkları belirleme",
  guidance: {
    knowledge: ["Net kuvvet sıfırsa hız vektörü sabit kalır. Cisim durabilir veya sabit hızla gidebilir."],
    strategy: "Her grafik için önce hızın nasıl okunduğunu seç. Sabit hız bulunan aralıkları ayrı ayrı yaz.",
    steps: [
      "X’in düşey ekseni hız. Q’da sabit negatif, S’de sabit pozitif hız var. P ve R’de hız değişir.",
      "Y’nin düşey ekseni konum. A ve B’de aynı doğrusal eğim, C’de sıfır eğim, D’de değişen eğim var.",
      "X için Q ve S, Y için A, B ve C. Aralıkların birleştiği uçlarda karar vermen istenmiyor.",
    ],
    optionReasons: [
      "Denge, hareketin durmasını gerektirmez. X’te Q ve Y’de A ile B aralıkları da dengededir.",
      "X’te Q ve S sabit hız. Y’de A ve B sabit eğimli, C yatay. D’de eğim değişiyor.",
      "X’te P ve R’de hız değişiyor. Y’de D eğri olduğu için ivme sıfır kabul edilemez.",
      "X aralıkları doğru. Y’de D, konum grafiğinin eğimi değiştiğinden dengede değildir.",
      "X’te P eğimli, yani hız değişir. Y’de C’de cisim duruyor ve hızı sabit sıfırdır.",
    ],
    commonError: "Hız grafiğindeki yataylık kuralını doğrudan konum grafiğine uygulamak.",
    check: "Q’daki negatif hız ve S’deki pozitif hız ayrı yönlerde. İkisi de kendi aralığında sabit olduğu için dengeyi sağlar.",
  },
} satisfies Question;

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
type Plot = { axis: string; intervals: readonly string[]; values: readonly (readonly Point[])[]; baseline: number };
const velocity: Plot = {
  axis: "X’in hızı (m/s)", intervals: ["P", "Q", "R", "S"],
  values: [[[0, -4], [2, -1]], [[2, -1], [4, -1]], [[4, -1], [6, 3]], [[6, 3], [8, 3]]],
  baseline: 113,
};
const position: Plot = {
  axis: "Y’nin konumu (m)", intervals: ["A", "B", "C", "D"],
  values: [
    [[0, 0], [2, 3]], [[2, 3], [4, 6]], [[4, 6], [6, 6]],
    Array.from({ length: 17 }, (_, index) => {
      const time = 6 + index / 8;
      return [time, 6 - (time - 6) ** 2] satisfies Point;
    }),
  ],
  baseline: 326,
};

function line(from: Point, to: Point, emphasis?: boolean) {
  return { from, to, ...(emphasis ? { emphasis: true } : {}) };
}

function plot(axes: Plot, selected: readonly number[] = []) {
  const { axis, intervals, values, baseline } = axes;
  const coordinate = ([time, value]: Point): Point => [44 + time * 32, baseline - value * 13];
  const label = (at: Point, value: string, anchor: "start" | "middle" = "middle", size = 19) =>
    ({ at, text: value, anchor, size });
  const segments = [
    line([44, baseline - 90], [44, baseline + 56]),
    line([44, baseline], [316, baseline]),
    ...values.flatMap((points, index) => points.slice(1).map((to, ordinal) =>
      line(coordinate(points[ordinal]), coordinate(to), selected.includes(index)),
    )),
    ...[2, 4, 6, 8].map(time => {
      const x = coordinate([time, 0])[0];
      return { from: [x, baseline - 87] as Point, to: [x, baseline + 58] as Point, dashed: true };
    }),
  ];
  const labels = [
    label([26, baseline - 94], axis, "start", 21),
    label([314, baseline + 48], "t (s)", "middle", 18),
    label([27, baseline + 6], "0", "middle", 18),
    ...intervals.map((value, index) => label([76 + index * 64, baseline + 76], value)),
  ];
  return { labels, segments };
}

const stemX = plot(velocity);
const stemY = plot(position);
const solutionX = plot(velocity, [1, 3]);
const solutionY = plot(position, [0, 1, 2]);
const plotSolution = (title: string, alt: string, graph: ReturnType<typeof plot>, bottom: boolean): Geometry => ({
  kind: "geometry", title, alt, caption: null,
  viewBox: bottom ? [0, 208, 334, 200] : [0, 0, 334, 201],
  ...graph,
});

export const balancedGraphsFigures = {
  figure: {
    kind: "geometry",
    title: "X’in hız grafiği ve Y’nin konum grafiği",
    alt: "X’in grafiği P’de negatif hızdan daha az negatif hıza yükseliyor. Q negatifte yatay, R yükselerek pozitife geçiyor, S pozitifte yatay. Y’nin konum grafiği A ve B’de aynı doğrultuda yukarı, C’de yatay. D’de aşağı doğru giderek dikleşen bir eğri.",
    caption: null,
    viewBox: [0, 0, 334, 409],
    labels: [...stemX.labels, ...stemY.labels],
    segments: [...stemX.segments, ...stemY.segments],
  },
  hintFigure: {
    kind: "table",
    title: "Eksen değişince hangi eğimi kullanırsın?",
    alt: "Hız-zaman grafiğinde eğim ivmedir. Konum-zaman grafiğinde eğim hızdır.",
    headers: ["Grafik", "Eğim"],
    rows: [["Hız–zaman", "İvme"], ["Konum–zaman", "Hız"]],
  },
  stepFigures: [
    plotSolution("X’te sabit hız aralıkları", "Q ve S yatay olduğu için X’in hızı bu aralıklarda sabittir.", solutionX, false),
    plotSolution("Y’de değişmeyen eğim", "A ve B aynı sabit eğime sahip. C’nin eğimi sabit sıfır. D’nin eğimi değişiyor.", solutionY, true),
    {
      kind: "table", title: "İki cismin dengedeki aralıkları",
      alt: "X dengede Q ve S. Y dengede A, B ve C.",
      headers: ["Cisim", "Dengelenmiş kuvvetler"],
      rows: [["X", "Q ve S"], ["Y", "A, B ve C"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
