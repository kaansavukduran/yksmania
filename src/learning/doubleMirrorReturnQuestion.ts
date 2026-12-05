import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const mirrorSurfaceAngle = 32;
export const secondMirrorAngle = 90 - mirrorSurfaceAngle;
const radians = Math.PI / 180;
const cosine = Math.cos(mirrorSurfaceAngle * radians);
const sine = Math.sin(mirrorSurfaceAngle * radians);

export const doubleMirrorReturnQuestion = {
  id: "duzlem-ayna-iki-yansima-geri-donus",
  prompt: txt("Bir optik masada ışın önce yatay aynanın A noktasına geliyor. İlk yansımadan sonra şekildeki B noktasına ulaşıyor. B’deki ikinci düz ayna, ışının ilk yolu üzerinden kaynağa dönmesini sağlasın. İkinci aynanın yüzeyi yatayla kaç derecelik dar açı yapmalı?"),
  options: [`${mirrorSurfaceAngle}°`, `${secondMirrorAngle}°`, "90°", `${2 * mirrorSurfaceAngle}°`, `${90 - 2 * mirrorSurfaceAngle}°`].map(txt),
  answer: 1,
  hint: txt("A’da aynaya dik bir normal çiz. B’ye ulaşan ışının kendi geldiği çizgiden geri dönmesi için B’deki normalin hangi doğrultuda olması gerektiğini düşün."),
  explanation: txt(`İlk yansımadan sonra A–B ışını yatayla ${mirrorSurfaceAngle}° yapar. B’de ışın ikinci aynaya dik gelirse yolu tersine döner. Bu durumda ikinci aynanın yüzeyi yatayla ${secondMirrorAngle}° yapar.`),
  guidance: {
    knowledge: [
      "Düzlem aynada geliş ve yansıma açıları yüzeyin normalinden ölçülür.",
      "Işın aynaya dik gelirse aynı çizgiden ters yönde ayrılır.",
    ],
    strategy: "Önce A–B doğrultusunu yataya göre bul. Sonra bu doğrultuya dik olan ikinci aynanın açısını hesapla.",
    steps: [
      `A’daki normalle gelen ışının açısı 90° − ${mirrorSurfaceAngle}° = ${secondMirrorAngle}°. İlk yansımada bu açı korunur. A’dan B’ye giden ışın yatayla ${mirrorSurfaceAngle}° yapar.`,
      `B’de gelen ışın aynanın normaline denk gelmelidir. İkinci ayna yüzeyi A–B doğrultusuna diktir. Yatayla 90° − ${mirrorSurfaceAngle}° = ${secondMirrorAngle}° yapar.`,
      "B’de ışın geldiği çizgiden A’ya döner. İlk aynada ters yönde izlenen yansıma onu başlangıçtaki kaynağına yollar.",
    ],
    optionReasons: [
      `${mirrorSurfaceAngle}°, A–B ışınının yatayla açısıdır. İkinci yüzey ışına dik olmalıdır.`,
      `Işın yataydan ${mirrorSurfaceAngle}° uzak. Ona dik ikinci yüzey yatayla ${secondMirrorAngle}° yapar.`,
      "Düşey bir aynanın normali yataydır. A’dan gelen eğik ışın bu normale paralel gelmez.",
      "İlk aynadaki iki yüzey açısını toplamak ikinci aynanın yönünü vermez.",
      "A–B doğrultusunu kurduktan sonra dik açıyı tamamlamak yeterlidir. İlk açıyı iki kez çıkarmaya gerek yoktur.",
    ],
    commonError: "Işının açısını ikinci aynanın yüzey açısı olarak almak.",
    check: `${mirrorSurfaceAngle}° + ${secondMirrorAngle}° = 90°. İkinci yüzey ışına diktir.`,
  },
  skill: "İki düzlem aynada yerel normal ve geri dönen ışın yolunu kurma",
} satisfies Question;

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type BenchGeometry = Geometry & Required<Pick<Geometry, "points" | "segments" | "arcs" | "labels">>;
type Coordinate = readonly [number, number];
type Segment = NonNullable<Geometry["segments"]>[number];
const a: Coordinate = [227, 197];
const emitter: Coordinate = [a[0] - 158 * cosine, a[1] - 158 * sine];
const b: Coordinate = [a[0] + 158 * cosine, a[1] - 158 * sine];
const mirrorHalfLength = 49;
const secondMirror: Segment = {
  from: [b[0] - mirrorHalfLength * sine, b[1] - mirrorHalfLength * cosine],
  to: [b[0] + mirrorHalfLength * sine, b[1] + mirrorHalfLength * cosine],
};
const aNormal: Segment = { from: [a[0], 80], to: [a[0], a[1]], dashed: true };
const bNormal: Segment = { from: a, to: [b[0] + 47 * cosine, b[1] - 47 * sine], dashed: true };

function ray(from: Coordinate, to: Coordinate): Segment[] {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const tx = dx / length;
  const ty = dy / length;
  const tip: Coordinate = [from[0] + 0.68 * dx, from[1] + 0.68 * dy];
  return [
    { from, to, emphasis: true },
    { from: tip, to: [tip[0] - 12 * tx + 6 * ty, tip[1] - 12 * ty - 6 * tx], emphasis: true },
    { from: tip, to: [tip[0] - 12 * tx - 6 * ty, tip[1] - 12 * ty + 6 * tx], emphasis: true },
  ];
}

function opticalBench(
  title: string,
  alt: string,
  { segments = [], arcs = [], labels = [], returning = false }: {
    segments?: readonly Segment[];
    arcs?: NonNullable<Geometry["arcs"]>;
    labels?: NonNullable<Geometry["labels"]>;
    returning?: boolean;
  } = {},
): BenchGeometry {
  return {
    kind: "geometry", title, alt, viewBox: [0, 5, 467, 237],
    segments: [
      { from: [36, a[1]], to: [408, a[1]] },
      ...ray(returning ? a : emitter, returning ? emitter : a),
      ...segments,
    ],
    points: [{ at: a }, { at: b, open: true }],
    arcs,
    labels: [
      { at: [76, 92], text: "Kaynak", size: 19 },
      { at: [a[0], 224], text: "A · Yatay ayna", anchor: "middle", size: 21 },
      { at: [b[0] + 9, b[1] - 10], text: "B", size: 22 },
      ...labels,
    ],
  };
}

const originalArc = { center: a, radius: 61, start: 180 - mirrorSurfaceAngle, degrees: mirrorSurfaceAngle };

export const doubleMirrorReturnFigures = {
  figure: opticalBench(
    "Yatay ayna ve ikinci aynanın yeri",
    "Işın soldaki kaynaktan A’ya geliyor. Yatay ayna ile gelen ışının taşıyıcı doğrusu 32 derece yapıyor. B ikinci aynanın yeridir, yönü çizilmemiştir.",
    {
      arcs: [originalArc],
      labels: [{ at: [144, 186], text: `${mirrorSurfaceAngle}°`, size: 21 }],
    },
  ),
  hintFigure: opticalBench(
    "A noktasında yüzeye dik olan doğru",
    "A’da yatay aynaya dik kesikli çizgi. B’deki aynanın yönü henüz gösterilmiyor.",
    { segments: [aNormal], labels: [{ at: [a[0] + 10, 82], text: "A’nın normali", size: 19 }] },
  ),
  stepFigures: [
    opticalBench(
      "İlk yansımadan B’ye giden ışın",
      "Gelen ışın A’da yansır. A–B doğrultusu yatayla 32 derece yapar.",
      {
        segments: [aNormal, ...ray(a, b)],
        arcs: [{ center: a, radius: 63, start: 0, degrees: mirrorSurfaceAngle }],
        labels: [{ at: [305, 180], text: `${mirrorSurfaceAngle}°`, size: 21 }],
      },
    ),
    opticalBench(
      "İkinci aynanın ışına dik yüzeyi",
      "B’de yüzey A–B doğrultusuna dik çizilir. İkinci ayna yatayla 58 derecelik dar açı yapar.",
      {
        segments: [bNormal, secondMirror, ...ray(a, b)],
        labels: [{ at: [406, 163], text: `${secondMirrorAngle}°`, size: 21 }],
      },
    ),
    opticalBench(
      "B’den kaynağa dönüş",
      "Dönüş okları B’den A’ya, A’dan ilk kaynağa uzanır. İki eski çizgi ters yönde izlenir.",
      {
        segments: [secondMirror, ...ray(b, a)],
        returning: true,
      },
    ),
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
