import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
const line = (from: Point, to: Point, emphasis = false) => ({ from, to, emphasis });
const arrow = (from: Point, to: Point) => {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  return [
    line(from, to, true),
    ...[-0.48, 0.48].map((delta) => line(to, [to[0] - 15 * Math.cos(angle + delta), to[1] - 15 * Math.sin(angle + delta)], true)),
  ];
};
const label = (point: Point, text: string, anchor: "start" | "middle" | "end" = "middle") => ({ at: point, text, anchor });

export const summerRainQuestionId = "f015-turkiye-iklimi-q2";
const rain = [
  { name: "Haziran", amount: 20 },
  { name: "Temmuz", amount: 10 },
  { name: "Ağustos", amount: 15 },
];
const rainSum = rain.reduce((sum, { amount }) => sum + amount, 0);
const rainBars: Geometry = {
  kind: "geometry",
  viewBox: [0, 0, 520, 320],
  title: "Üç yaz ayının yağış sütunları",
  alt: "Haziran 20 mm, temmuz 10 mm, ağustos 15 mm. Üç sütun aynı sıfır çizgisinden başlar.",
  caption: "Haziran, temmuz ve ağustosun yağış değerleri.",
  segments: [
    line([71, 230], [497, 230]), line([71, 230], [71, 78]),
    ...rain.flatMap(({ amount }, i) => {
      const x = 134 + 134 * i, y = 230 - amount * 5.4;
      return [line([x - 32, 230], [x - 32, y], true), line([x - 32, y], [x + 32, y], true), line([x + 32, y], [x + 32, 230], true)];
    }),
  ],
  labels: [
    label([40, 49], "Yağış (mm)", "start"), label([55, 230], "0", "end"),
    ...rain.flatMap(({ name, amount }, i) => {
      const x = 134 + 134 * i;
      return [label([x, 292], `${name.slice(0, 3)}.`), label([x, 212 - amount * 5.4], String(amount))];
    }),
  ],
};

export const summerRainFigures = {
  figure: rainBars,
  hintFigure: {
    kind: "table",
    title: "Toplamla ortalamayı ayır",
    alt: "Soru üç yaz ayının toplamını istiyor. Ortalama sorulursa toplam ay sayısına bölünür.",
    headers: ["İstenen", "İşlem"],
    rows: [["Toplam", "Üç ayı birleştir"], ["Ortalama", "Toplamı 3’e böl"]],
  },
  stepFigures: [
    { ...rainBars, title: "Üç ayın değerini yaz" },
    {
      kind: "math", title: "Üç ayı topla",
      alt: "20, 10 ve 15 milimetrenin toplamı 45 milimetre.",
      expression: { kind: "text", text: `${rain.map(({ amount }) => amount).join(" + ")} = ${rainSum} mm` },
    },
    {
      kind: "math", title: "Birimle sonucu kontrol et",
      alt: "45 milimetre toplam, üç aya bölünürse 15 milimetre ortalama. Sorulan toplam.",
      expression: { kind: "text", text: `${rainSum} mm ÷ 3 = ${rainSum / 3} mm/ay` },
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: SourceQuestionFigureSpec[] };

export const northSlopeQuestionId = "f015-turkiye-iklimi-q4";
const northSlope: Geometry = {
  kind: "geometry",
  viewBox: [0, 0, 520, 286],
  title: "Kuzeyden gelen nemli hava ve dağ",
  alt: "Kuzey solda ve deniz kıyıda. Nemli hava soldan sağa geliyor. Dağ kıyıya paralel uzandığı için kesitte önünde bir yamacı var.",
  caption: "Kuzey–güney boyunca yandan görünüm.",
  segments: [
    line([14, 178], [166, 178]), line([166, 178], [287, 63]),
    line([287, 63], [449, 178]), line([449, 178], [507, 178]),
    ...arrow([42, 145], [200, 145]),
    ...[191, 200, 209].map((y) => line([31, y], [104, y])),
  ],
  labels: [label([88, 52], "Kuzey"), label([427, 52], "Güney"), label([110, 105], "Rüzgâr"), label([83, 258], "Deniz"), label([285, 50], "Dağ")],
};

export const northSlopeFigures = {
  figure: northSlope,
  hintFigure: {
    ...northSlope,
    title: "Havanın geldiği tarafı izle",
    alt: "Deniz kuzeyde. Rüzgârın okunu izleyerek havanın ilk karşılaştığı yamacı belirle.",
    caption: "Önce ilk karşılaşılan yamacı bul.",
  },
  stepFigures: [
    { ...northSlope, title: "Deniz ve rüzgârın yönünü eşleştir" },
    {
      ...northSlope,
      title: "Havanın ilk yamaçta yükselişini izle",
      alt: "Nemli hava kuzey yamacında dağın eğimini izleyerek yükselir.",
      segments: [...(northSlope.segments ?? []), ...arrow([189, 143], [258, 77])],
      caption: "Kuzey yamacı rüzgârı ilk karşılar.",
    },
    {
      kind: "table",
      title: "Yükselme, soğuma ve yağış",
      alt: "Kuzey yamaçta nemli hava yükselir ve soğur. Yeterince soğursa yoğuşma ve yağış oluşabilir.",
      headers: ["Sıra", "Kuzey yamaç"],
      rows: [["1", "Nemli hava yükselir"], ["2", "Yükselen hava soğur"], ["3", "Uygun koşulda yağış"]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: SourceQuestionFigureSpec[] };
