import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
type Segment = NonNullable<Geometry["segments"]>[number];

export const straightWireDirectionQuestion = "miknatislar-ve-manyetik-alan-q6";
export const straightWireStrengthQuestion = "miknatislar-ve-manyetik-alan-q7";
export const straightWireRatioQuestion = "miknatislar-ve-manyetik-alan-q8";

function arrow(from: Point, to: Point): Segment[] {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const scale = Math.hypot(dx, dy);
  const size = 11;
  const tipX = to[0] - size * dx / scale;
  const tipY = to[1] - size * dy / scale;
  return [
    { from, to, emphasis: true },
    { from: [tipX - 6 * dy / scale, tipY + 6 * dx / scale], to, emphasis: true },
    { from: [tipX + 6 * dy / scale, tipY - 6 * dx / scale], to, emphasis: true },
  ];
}

type WireReading = {
  title: string;
  alt: string;
  current: string;
  radiusLabel?: string;
  radius?: number;
  outgoing?: boolean;
  field?: "loop" | "tangent";
};

function wire({ title, alt, current, radiusLabel, radius = 70, outgoing = false, field }: WireReading): Geometry {
  const center: Point = [112, 106];
  const probe: Point = [center[0] + radius, center[1]];
  const width = 335;
  return {
    kind: "geometry", title, alt,
    viewBox: [0, 0, width, 209],
    circles: [
      { center, radius: 14 },
      ...(field ? [{ center, radius }] : []),
    ],
    points: [...(outgoing ? [{ at: center, emphasis: true }] : []), { at: probe, emphasis: true }],
    segments: [
      ...(radiusLabel ? [{ from: center, to: probe, dashed: true }] : []),
      ...(field === "loop" ? arrow([132, 106 - radius], [95, 106 - radius]) : []),
      ...(field === "tangent" ? arrow([probe[0], 144], [probe[0], 58]) : []),
    ],
    labels: [
      { at: [112, 196], text: current, anchor: "middle", size: 19 },
      { at: [probe[0] + 22, 113], text: "P", anchor: "start", size: 22 },
      ...(radiusLabel ? [{ at: [(probe[0] + center[0]) / 2, 135] as Point, text: radiusLabel, anchor: "middle" as const, size: 19 }] : []),
      ...(field === "tangent" ? [{ at: [probe[0] + 19, 65] as Point, text: "B", anchor: "start" as const, size: 21 }] : []),
    ],
  };
}

const outgoingGiven: WireReading = {
  title: "Sayfadan dışarı akım ve sağdaki P",
  alt: "Noktalı tel kesiti sayfadan dışarı konvansiyonel akımı gösterir. P telin sağında. B oku henüz yok.",
  current: "Akım sayfadan dışarı", outgoing: true,
};
export const straightWireDirectionFigures = {
  figure: wire(outgoingGiven),
  hintFigure: {
    kind: "table",
    title: "Başparmağı verilen akıma çevir",
    alt: "Önce akım yönünü seç. Alan yönü için P’deki teğete bak.",
    headers: ["Başparmak", "Alan için"],
    rows: [["Sayfadan dışarı akım", "P’de çemberin teğeti"]],
  },
  stepFigures: [
    wire({ ...outgoingGiven, title: "Başparmağı dışarı yönelt" }),
    wire({
      ...outgoingGiven, title: "Saat yönünün tersindeki alan çemberi", field: "loop",
      alt: "Dışarı doğru akımda dolanım saat yönünün tersine. Çemberin en üstündeki ok sola.",
    }),
    wire({
      ...outgoingGiven, title: "Çemberin sağında yukarı teğet", field: "tangent",
      alt: "Sağdaki P’de teğet B vektörü yukarı yönlü.",
    }),
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };

const strengthGiven = wire({
  title: "6 A ve tele dik 3 cm",
  alt: "Düz tel kesitinin akım büyüklüğü 6 amper. P’ye tele dik uzaklık 3 santimetre. Akım yönü soru verisi değildir.",
  current: "Akım büyüklüğü 6 A",
  radiusLabel: "3 cm",
});
const distanceConversion = {
  kind: "table",
  title: "Uzaklığı doğru birime yaz",
  alt: "Hesapta r santimetreyle değil metreyle girilir. Sorudaki uzaklık üç santimetredir.",
  headers: ["Soru birimi", "Hesap birimi"],
  rows: [["Dik uzaklık 3 cm", "metre"], ["B sonucu", "önce T"]],
} as const;

export const straightWireStrengthFigures = {
  figure: strengthGiven,
  hintFigure: distanceConversion,
  stepFigures: [
    {
      kind: "table",
      title: "Santimetreden metreye",
      alt: "3 santimetre, 0,03 metredir.",
      headers: ["Dik uzaklık", "SI değeri"],
      rows: [["3 cm", "3 ÷ 100 = 0,03 m"], ["μ₀/(2π)", "2 × 10⁻⁷ T·m/A"]],
    },
    {
      kind: "table",
      title: "Akım ve uzaklığı bağıntıya yerleştir",
      alt: "İki çarpı on üzeri eksi yedi, altı ile çarpılır ve 0,03’e bölünür. Dört çarpı on üzeri eksi beş tesla.",
      headers: ["Bağıntı", "Yerine yazma"],
      rows: [["μ₀I/(2πr)", "2 × 10⁻⁷ × 6 / 0,03"], ["B", "4 × 10⁻⁵ T"]],
    },
    {
      kind: "table",
      title: "Tesla değerini mikroteslaya çevir",
      alt: "Dört çarpı on üzeri eksi beş tesla, kırk mikrotesladır.",
      headers: ["Ölçüm", "Sonuç"],
      rows: [["4 × 10⁻⁵ T", "40 μT"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };

const ratioGiven = {
  kind: "group",
  title: "Aynı tel için önceki ve yeni verilenler",
  alt: "İlk düzen akım I ve uzaklık r. Yeni düzen akım 2I ve uzaklık r’nin yarısı.",
  figures: [
    wire({ title: "İlk akım ve uzaklık", alt: "I akımı, P uzaklığı r.", current: "Akım I", radiusLabel: "r", radius: 112 }),
    wire({ title: "Yeni akım ve yarı uzaklık", alt: "2I akımı, P uzaklığı r/2.", current: "Akım 2I", radiusLabel: "r/2", radius: 56 }),
  ],
} satisfies SourceQuestionFigureSpec;

export const straightWireRatioFigures = {
  figure: ratioGiven,
  hintFigure: {
    kind: "table",
    title: "İki değişimi birlikte izle",
    alt: "Yeni akım iki I, yeni dik uzaklık r bölü iki. Ortam aynı.",
    headers: ["Girdi", "Yeni değer"],
    rows: [["Akım", "2I"], ["Tele dik uzaklık", "r/2"], ["Ortam", "Aynı"]],
  },
  stepFigures: [
    {
      kind: "table",
      title: "Önce yalnız akımın etkisi",
      alt: "Uzaklık aynı tutulursa iki kat akım iki kat alan demektir.",
      headers: ["Değişken", "Oran"],
      rows: [["Akım", "2I/I = 2"], ["Bu adımda uzaklık", "Sabit"]],
    },
    {
      kind: "table",
      title: "Yarı uzaklığın tek başına etkisi",
      alt: "Akım aynı tutulursa ters uzaklık etkeni iki kat.",
      headers: ["Uzaklık", "Büyüklük etkeni"],
      rows: [["r’den r/2’ye", "r/(r/2) = 2"], ["Bu adımda akım", "Sabit"]],
    },
    {
      kind: "table",
      title: "İki çarpan birlikte",
      alt: "Akımın iki katı ile ters uzaklığın iki katı çarpılır. Alan dört kat.",
      headers: ["Çarpan", "Değer"],
      rows: [["Akım", "2"], ["Ters uzaklık", "2"], ["B yeni / B eski", "4"]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
