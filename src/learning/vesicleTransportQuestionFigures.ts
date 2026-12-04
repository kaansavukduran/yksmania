import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import { ogmCellTransportQuestionPage } from "./plantPlasmolysisQuestionFigures";

export const vesicleTransportQuestionId = "f093-membrane-8";
export const vesicleTransportSource = ogmCellTransportQuestionPage;

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
type Segment = NonNullable<Geometry["segments"]>[number];

const line = (from: Point, to: Point, emphasis = false): Segment => ({ from, to, emphasis });
const circle = (center: Point, radius: number) => ({ center, radius });
const proteins = (x: number, y: number) => [
  circle([x, y], 3.5), circle([x - 8, y + 6], 3.5), circle([x + 8, y + 5], 3.5),
];

function bacterium(x: number, y: number) {
  return { circles: [circle([x, y], 12)], segments: [line([x - 4, y - 3], [x + 5, y + 3])] };
}

const outsideBacterium = bacterium(72, 61);
const initial = {
  kind: "geometry",
  title: "İki hücrede yüklerin başlangıç yeri",
  caption: "Yatay çizgiler iki hücrenin zarlarını gösterir.",
  alt: "Solda akyuvarın zarı üstünde, hücre dışında bakteri vardır. Sağda salgı hücresinin zarı altında, hücre içindeki bir kesede protein yükü bulunur.",
  viewBox: [0, 0, 316, 175],
  segments: [
    line([25, 85], [122, 85]), line([25, 91], [122, 91]),
    line([193, 85], [290, 85]), line([193, 91], [290, 91]),
    ...outsideBacterium.segments,
  ],
  circles: [...outsideBacterium.circles, circle([242, 126], 21), ...proteins(242, 124)],
  labels: [
    { at: [73, 22], text: "I · Akyuvar", anchor: "middle", size: 20 },
    { at: [241, 22], text: "II · Salgı hücresi", anchor: "middle", size: 19 },
    { at: [73, 141], text: "Hücre içi", anchor: "middle", size: 17 },
    { at: [241, 62], text: "Hücre dışı", anchor: "middle", size: 17 },
  ],
} satisfies Geometry;

const insideBacterium = bacterium(241, 129);
const outsideProtein = proteins(239, 54);

export const vesicleTransportQuestionFigures = {
  figure: initial,
  hintFigure: {
    kind: "table",
    title: "Önce yükün bulunduğu yeri ayır",
    alt: "Akyuvarın bakterisi başlangıçta dışta. Salgı hücresinin proteini başlangıçta içteki kesede.",
    headers: ["Olay", "Yük", "Başlangıç konumu"],
    rows: [["I", "Büyük katı parçacık", "Hücre dışında"], ["II", "Protein taşıyan kese", "Hücre içinde"]],
  },
  stepFigures: [
    {
      kind: "geometry",
      title: "Akyuvarın zarı bakteriyi çevreler",
      alt: "İlk resimde bakteri dışarıdan yaklaşırken zar bir çukur oluşturur. Ardından bakteri içteki kapalı kesede görülür. Bu, büyük katı yükün fagositozla alınmasıdır.",
      caption: "Bakteri içeri alınırken zar onu bir keseyle çevreler.",
      viewBox: [0, 0, 316, 174],
      segments: [
        line([22, 83], [49, 83]), line([97, 83], [125, 83]), line([195, 83], [287, 83]),
        line([146, 107], [174, 107], true), line([174, 107], [165, 100], true), line([174, 107], [165, 114], true),
        ...outsideBacterium.segments, ...insideBacterium.segments,
      ],
      circles: [...outsideBacterium.circles, circle([241, 129], 22), ...insideBacterium.circles],
      arcs: [{ center: [73, 83], radius: 24, start: 180, degrees: 180 }],
      labels: [
        { at: [73, 27], text: "Zar sarar", anchor: "middle", size: 20 },
        { at: [241, 27], text: "Kese oluşur", anchor: "middle", size: 20 },
      ],
    },
    {
      kind: "geometry",
      title: "Salgı kesesi hücre dışına açılır",
      alt: "İlk resimde protein taşıyan kapalı kese hücrenin içindedir. İkinci resimde kese zara bağlanmıştır ve protein taneleri dışarıdadır. Bu olay ekzositozdur.",
      caption: "Kese hücre zarıyla birleşince protein dış ortama açılır.",
      viewBox: [0, 0, 316, 174],
      segments: [
        line([22, 83], [125, 83]), line([195, 83], [217, 83]), line([261, 83], [289, 83]),
        line([146, 106], [174, 106], true), line([174, 106], [165, 99], true), line([174, 106], [165, 113], true),
      ],
      circles: [circle([73, 126], 21), ...proteins(73, 124), ...outsideProtein],
      arcs: [{ center: [239, 83], radius: 22, start: 180, degrees: 180 }],
      labels: [
        { at: [73, 27], text: "Kese içeride", anchor: "middle", size: 20 },
        { at: [241, 27], text: "Yük dışarıda", anchor: "middle", size: 20 },
      ],
    },
    {
      kind: "table",
      title: "İki olayın geçiş yönü ve adı",
      alt: "I’de büyük katı yük fagositozla içeri. II’de protein ekzositozla dışarı geçer.",
      headers: ["Olay", "Yükün net yönü", "Süreç"],
      rows: [["I · Akyuvar", "Dışarıdan içeri", "Fagositoz"], ["II · Salgı hücresi", "İçeriden dışarı", "Ekzositoz"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
