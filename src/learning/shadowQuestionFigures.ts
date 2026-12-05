import { observerAt, obstacleRadius, sourceRadius, sourceToObstacle } from "./mebiShadowObservers";
import { pointShadowDiameter } from "./mebiPointShadow";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type SourceSegment = NonNullable<Geometry["segments"]>[number];
type SourceLabel = NonNullable<Geometry["labels"]>[number];

const distanceToObject = 20;
const objectToScreen = 40;
const objectSize = 8;
const fullDistance = distanceToObject + objectToScreen;
const shadowSize = pointShadowDiameter(distanceToObject, fullDistance, objectSize / 2);
const axis = 109;
const x = (distance: number) => 43 + 5.3 * distance;
const unitHeight = 4.1;
const labelSize = 22;

function pointScreenFigure(stage: "root" | "hint" | "distance" | "result"): Geometry {
  const source = x(0);
  const object = x(distanceToObject);
  const screen = x(fullDistance);
  const labels: SourceLabel[] = [
    { at: [source, 80], text: "Kaynak" },
    { at: [object, 62], text: "Opak cisim" },
    { at: [screen, 43], text: "Perde" },
    { at: [object + 8, axis + 6], anchor: "start", text: "8 cm" },
    { at: [(source + object) / 2, 211], text: "20 cm" },
    { at: [(object + screen) / 2, 211], text: "40 cm" },
  ];
  const segments: SourceSegment[] = [
    { from: [source, axis], to: [screen, axis], dashed: true },
    { from: [object, axis - unitHeight * objectSize / 2], to: [object, axis + unitHeight * objectSize / 2], emphasis: true },
    { from: [screen, 52], to: [screen, 161] },
    { from: [source, 181], to: [screen, 181] },
    ...[source, object, screen].map(edge => ({ from: [edge, 174] as const, to: [edge, 187] as const })),
  ];
  const title = {
    root: "Kaynak, cisim ve perde",
    hint: "Kaynaktan cismin kenarlarına bak",
    distance: "Kaynaktan perdeye toplam uzaklık",
    result: "Perdedeki 24 cm’lik gölge",
  }[stage];
  if (stage === "hint" || stage === "result") {
    for (const sign of [-1, 1]) {
      const end = stage === "hint" ? object : screen;
      const height = stage === "hint" ? objectSize : shadowSize;
      segments.push({ from: [source, axis], to: [end, axis + sign * unitHeight * height / 2], emphasis: true });
    }
  }
  if (stage === "distance") {
    segments.push({ from: [source, 230], to: [screen, 230], emphasis: true });
    labels.push({ at: [(source + screen) / 2, 257], text: "60 cm" });
  } else if (stage === "result") {
    segments.push({ from: [screen, axis - unitHeight * shadowSize / 2], to: [screen, axis + unitHeight * shadowSize / 2], emphasis: true });
    labels.push({ at: [screen - 18, 132], anchor: "end", text: "24 cm" });
  }
  return {
    kind: "geometry", title,
    alt: stage === "result" ? "Kenar ışınları 8 cm’lik cisme değip perdedeki 24 cm’lik gölgenin uçlarına uzanıyor."
      : stage === "distance" ? "Kaynakla perde arasındaki toplam uzaklık 20 + 40 = 60 cm."
      : stage === "hint" ? "Kesitin üst ve alt kenarına kaynaktan iki doğrultu çiz. Bu doğrultular perdeye kadar uzatılabilir."
      : "Kaynak ile opak cisim arası 20 cm. 8 cm boyundaki cisim ile aynı doğrultudaki perde arası 40 cm.",
    viewBox: [0, 16, 411, stage === "distance" ? 258 : 214],
    segments, labels: labels.map(label => ({ ...label, size: labelSize })), points: [{ at: [source, axis], emphasis: true }],
  };
}

const ratioFigure = {
  kind: "table",
  title: "Benzer üçgenlerde karşılıklı uzaklıklar",
  alt: "Kaynak–cisim uzaklığı 20 cm, kaynak–perde uzaklığı 60 cm. Uzaklıkların oranı 3.",
  headers: ["Kaynak–cisim", "Kaynak–perde", "Oran"],
  rows: [["20 cm", "60 cm", "3"]],
} satisfies SourceQuestionFigureSpec;

export const pointShadowQuestionFigures = {
  figure: pointScreenFigure("root"),
  hintFigure: pointScreenFigure("hint"),
  stepFigures: [pointScreenFigure("distance"), ratioFigure, pointScreenFigure("result")],
};

type ShadowInterval = readonly [number, number];
const intervalsOverlapping = [[-8, 4], [-2, 10]] as const;
const intervalsApart = [[-10, -2], [2, 10]] as const;
const axisPoint = (value: number, position: number) => [225 + 15.5 * value, position] as const;
const formatMark = (value: number) => String(value).replace("-", "−");

function intervalsFigure(intervals: readonly [ShadowInterval, ShadowInterval], stage: "root" | "hint" | "left" | "right" | "result"): Geometry {
  const [first, second] = intervals;
  const start = Math.max(first[0], second[0]);
  const end = Math.min(first[1], second[1]);
  const separated = start > end;
  const marked = stage === "left" ? [separated ? end : start] : stage === "right" ? [end, start] : stage === "hint" ? first.concat(second) : [];
  const title = {
    root: "Perde üzerinde iki gölge aralığı",
    hint: "İki aralığı aynı ölçeğe hizala",
    left: separated ? "İlk aralık nerede biter?" : "Ortak aralığın sol ucu",
    right: separated ? "İki sınırın arasında boşluk var" : "Ortak aralığın sağ ucu",
    result: separated ? "Ortak aralık yok" : "Ortak aralık 6 cm",
  }[stage];
  const labels: SourceLabel[] = [
    { at: [14, 37], text: "I. gölge", anchor: "start" },
    { at: [14, 79], text: "II. gölge", anchor: "start" },
    { at: [433, 135], text: "cm", anchor: "end" },
    ...first.concat(second).sort((a, b) => a - b).map(value => ({ at: axisPoint(value, 153), text: formatMark(value) })),
    ...(stage === "result" ? [{ at: [225, 193] as const, text: separated ? "Tam gölge: 0 cm" : "Tam gölge: 6 cm" }] : []),
  ];
  return {
    kind: "geometry", title,
    alt: stage === "result" ? separated ? "Gölge aralıkları örtüşmüyor. Tam gölge uzunluğu 0 cm."
      : "İki gölgenin ortak aralığı −2 ile 4 cm arasında. Tam gölgenin uzunluğu 6 cm."
      : stage === "root" ? `Birinci gölge ${first[0]} ile ${first[1]} cm, ikinci gölge ${second[0]} ile ${second[1]} cm arasında.`
      : "Her gölgenin uçları aynı yatay ölçek üzerinde. Kesikli kılavuzlar karşılaştırılacak uçları gösteriyor.",
    viewBox: [0, 0, 443, stage === "result" ? 207 : 176],
    labels: labels.map(label => ({ ...label, size: labelSize })),
    segments: [
      { from: axisPoint(-11, 129), to: axisPoint(11, 129) },
      { from: axisPoint(first[0], 50), to: axisPoint(first[1], 50), emphasis: true },
      { from: axisPoint(second[0], 93), to: axisPoint(second[1], 93), emphasis: true },
      ...first.concat(second).map(value => ({ from: axisPoint(value, 122), to: axisPoint(value, 136) })),
      ...marked.map(value => ({ from: axisPoint(value, 42), to: axisPoint(value, 130), dashed: true })),
      ...(stage === "result" && !separated ? [{ from: axisPoint(start, 173), to: axisPoint(end, 173), emphasis: true }] : []),
    ],
    points: [
      ...first.map(value => ({ at: axisPoint(value, 50), emphasis: true })),
      ...second.map(value => ({ at: axisPoint(value, 93), emphasis: true })),
    ],
  };
}

const shadowIntervalQuestionFigures = (intervals: readonly [ShadowInterval, ShadowInterval]) => ({
  figure: intervalsFigure(intervals, "root"),
  hintFigure: intervalsFigure(intervals, "hint"),
  stepFigures: [intervalsFigure(intervals, "left"), intervalsFigure(intervals, "right"), intervalsFigure(intervals, "result")],
});

export const overlappingShadowQuestionFigures = shadowIntervalQuestionFigures(intervalsOverlapping);
export const separatedShadowQuestionFigures = shadowIntervalQuestionFigures(intervalsApart);

const observing = observerAt(1);
const lateral = (position: number, height: number) => [66 + 22 * position, 118 - 11 * height] as const;
const projection = (height: number, observerHeight: number) =>
  height + (height - observerHeight) * sourceToObstacle / observing.distance;

function observerDrawing(showRays: boolean): Geometry {
  const gaze = lateral(sourceToObstacle + observing.distance, observing.height);
  return {
    kind: "geometry",
    title: showRays ? "Engel kenarından geçen görüş çizgileri" : "Geniş kaynak, engel ve göz",
    alt: showRays ? "Gözü opak cismin üst ve alt kenarına bağla. Cismin bu iki kenarı arasından bakınca kaynağın bir bölümü örtülür."
      : "Solda geniş ışık kaynağı, ortada daha küçük opak cisim, sağ üstte gözlemci. Noktalı çizgi iki diskin merkezlerinden geçiyor.",
    viewBox: [0, 12, 404, 232],
    segments: [
      { from: lateral(0, 0), to: lateral(13, 0), dashed: true },
      { from: lateral(0, -sourceRadius), to: lateral(0, sourceRadius), emphasis: true },
      { from: lateral(sourceToObstacle, -obstacleRadius), to: lateral(sourceToObstacle, obstacleRadius), emphasis: true },
      ...(showRays ? [-obstacleRadius, obstacleRadius].map(edge => ({
        from: gaze, to: lateral(0, projection(edge, observing.height)), dashed: true,
      })) : []),
    ],
    labels: [
      { at: [73, 53], text: "Geniş kaynak", size: labelSize },
      { at: [242, 167], text: "Opak disk", size: labelSize },
      { at: [330, 67], text: "Göz", size: labelSize },
    ],
    points: [{ at: gaze, emphasis: true }],
  };
}

export const observerShadowQuestionFigures = {
  figure: observerDrawing(false),
  hintFigure: {
    kind: "math",
    title: "Örtülen ve görülen bölümleri ayrı düşün",
    alt: "Kaynağın tamamı, engel tarafından örtülen ve gözün görebildiği kısımlardan oluşur.",
    expression: { kind: "text", text: "Bütün kaynak = örtülen kısım + görülen kısım" },
  } satisfies SourceQuestionFigureSpec,
  stepFigures: [
    observerDrawing(true),
    {
      kind: "table",
      title: "Kaynağın gözden görülen kısmı",
      alt: "Kaynağın bir bölümünden ışık gelir, engelin arkasındaki bölümden gelmez.",
      headers: ["Kaynak bölümü", "Göze ulaşan ışık"],
      rows: [["Görülen kenar", "Var"], ["Engel arkasında", "Yok"]],
    },
    {
      kind: "table",
      title: "Gözlemcinin ışık bölgesi",
      alt: "Kaynaktan gelen ışık kısmi, gözlemci yarı gölgede.",
      headers: ["Kaynağın görünüşü", "Gölge bölgesi"],
      rows: [["Bir kısmı görünür", "Yarı gölge"]],
    },
  ] satisfies SourceQuestionFigureSpec[],
};
