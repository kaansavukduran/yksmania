import { fmt, poly, pt, seg, txt, v, vec, type El, type FigureDef, type Tone, type V } from "./figureKit";

const base: readonly V[] = [v(-2, 1), v(0, 2), v(3, -1)];
const modes = [
  { rule: "f(x) + 2", moved: "Her nokta 2 birim yukarı çıkar.", x: 1, y: 1, dx: 0, dy: 2 },
  { rule: "f(x − 2)", moved: "Her nokta 2 birim sağa gider.", x: 1, y: 1, dx: 2, dy: 0 },
  { rule: "2 f(x)", moved: "Düşey uzaklıklar iki katına çıkar.", x: 1, y: 2, dx: 0, dy: 0 },
  { rule: "f(2x)", moved: "Yatay uzaklıklar yarıya iner.", x: 0.5, y: 1, dx: 0, dy: 0 },
  { rule: "−f(x)", moved: "X eksenine göre yansır. Y’nin işareti değişir.", x: 1, y: -1, dx: 0, dy: 0 },
  { rule: "f(−x)", moved: "Y eksenine göre yansır. X’in işareti değişir.", x: -1, y: 1, dx: 0, dy: 0 },
] as const;

export function functionTransformationAt(x: number, step: number) {
  const mode = modes[step];
  const transform = ([oldX, oldY]: V): V => v(mode.x * oldX + mode.dx, mode.y * oldY + mode.dy);
  const point = v(x, x <= 0 ? 2 + x / 2 : 2 - x);
  const transformed = base.map(transform);
  const openEnd = transformed[0];
  const closedEnd = transformed[2];
  const interval = openEnd[0] < closedEnd[0]
    ? `(${fmt(openEnd[0])}; ${fmt(closedEnd[0])}]`
    : `[${fmt(closedEnd[0])}; ${fmt(openEnd[0])})`;
  return { ...mode, point, image: transform(point), transformed, interval };
}

const grid: El[] = [
  vec(v(-4.2, 0), v(5.8, 0), { tone: "ink" }),
  vec(v(0, -3.2), v(0, 4.8), { tone: "ink" }),
  txt(v(5.8, 0), "x", "e"),
  txt(v(0, 4.8), "y", "n"),
];
for (const x of [-4, -2, 2, 4]) {
  grid.push(seg(v(x, -3), v(x, 4.4), { tone: "muted", thin: true, dash: true }));
  grid.push(txt(v(x, -3), fmt(x), "s", { small: true }));
}
for (const y of [-2, 2, 4]) {
  grid.push(seg(v(-4, y), v(5.4, y), { tone: "muted", thin: true, dash: true }));
  grid.push(txt(v(-4, y), fmt(y), "w", { small: true }));
}

function graph(points: readonly V[], tone: Tone, dashed: boolean): El[] {
  return [
    poly([...points], { tone, dash: dashed, open: true, bold: !dashed }),
    pt(points[0], undefined, "ne", tone, true),
    pt(points[2], undefined, "ne", tone),
  ];
}

export const functionTransformationFigure: FigureDef = {
  caption: "Kesik çizgi başlangıç grafiği, düz çizgi dönüşmüş grafik. İleri ile kuralı seç. Sürgüyle başlangıç noktasını değiştir ve görüntüsünü izle.",
  alt: "Eş aralıklı koordinat eksenlerinde iki çizgi. Başlangıç grafiğinin açık sol ucuyla dolu sağ ucu dönüşümden sonra da açık ve dolu kalır. Yer değiştiren noktanın yeni konumunu ok gösterir.",
  param: { label: "Başlangıç noktasının x değeri", min: -1.5, max: 3, step: 0.5, init: 1 },
  steps: modes.map(({ rule }) => rule),
  draw: (x, step) => {
    const model = functionTransformationAt(x, step);
    const { point, image, transformed, interval, moved } = model;
    const equal = point[0] === image[0] && point[1] === image[1];
    const coords = ([u, y]: V) => `(${fmt(u, 2)}; ${fmt(y, 2)})`;
    return {
      els: [
        ...grid,
        ...graph(base, "muted", true),
        ...graph(transformed, "a", false),
        ...(equal ? [] : [vec(point, image, { tone: "c", thin: true })]),
        pt(point, undefined, "ne", equal ? "a" : "ink"),
        ...(equal ? [] : [pt(image, undefined, "ne", "a")]),
      ],
      readout: [
        `g(x) = ${model.rule}. ${moved}`,
        `P${coords(point)} → P′${coords(image)}.${equal ? " Bu nokta yerinde kalır." : ""}`,
        `Başlangıç tanım aralığı (−2; 3]. Yeni tanım aralığı ${interval}. Açık uç dışarıda, dolu uç içeride kalır.`,
      ],
    };
  },
};
