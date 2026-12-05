import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];

export const northNoonQuestionId = "f020-geo-dunya-sekli-hareket-2";
export const polarNoonQuestionId = "f020-geo-dunya-sekli-hareket-3";

const northCase = { latitude: 10, declination: 23.5 };
const polarCase = { latitude: 70, declination: -23.5 };
type NoonCase = typeof northCase;
const center: Point = [105, 111];
const radius = 76;

const degrees = (number: number) => `${Math.abs(number).toLocaleString("tr-TR")}°`;
const signedDegrees = (number: number) => `${number < 0 ? "−" : "+"}${degrees(number)}`;

function polar(origin: Point, distance: number, angle: number): Point {
  const radians = angle * Math.PI / 180;
  return [origin[0] + distance * Math.cos(radians), origin[1] - distance * Math.sin(radians)];
}

function sunAngles({ latitude, declination }: NoonCase) {
  const zenithDistance = Math.abs(latitude - declination);
  return { zenithDistance, altitude: 90 - zenithDistance };
}

function meridian(example: NoonCase, title: string): Geometry {
  const observer = polar(center, radius, example.latitude);
  const subsolar = polar(center, radius, example.declination);
  const callouts = [
    { angle: example.latitude, point: observer, text: `Gözlemci ${signedDegrees(example.latitude)}` },
    { angle: example.declination, point: subsolar, text: `Dik ışık ${signedDegrees(example.declination)}` },
  ].sort((a, b) => b.angle - a.angle);
  return {
    kind: "geometry", title,
    alt: `Meridyen kesiti. Gözlemci enlemi ${signedDegrees(example.latitude)}. Güneş ışığının dik geldiği enlem ${signedDegrees(example.declination)}.`,
    caption: "Merkezden çıkan iki çizgi, soru metninde verilen enlemleri işaretler.",
    viewBox: [0, 0, 345, 213],
    circles: [{ center, radius }],
    segments: [
      { from: polar(center, radius, 180), to: polar(center, radius, 0), dashed: true },
      { from: center, to: observer, emphasis: true },
      { from: center, to: subsolar },
      ...callouts.map(({ point }, i) => ({ from: point, to: [197, i === 0 ? 45 : 141] as Point, dashed: true })),
    ],
    points: [{ at: observer, emphasis: true }, { at: subsolar, open: true }],
    labels: [
      { at: [7, 103], text: "0°", anchor: "start", size: 16 },
      ...callouts.map(({ text }, i) => ({ at: [205, i === 0 ? 51 : 147] as Point, text, anchor: "start" as const, size: 16 })),
    ],
  };
}

function meridianGap(example: NoonCase, base: Geometry): Geometry {
  const { zenithDistance } = sunAngles(example);
  return {
    ...base, title: "İki enlem arasındaki merkez açısı",
    alt: `Verilen enlemler arasındaki mutlak fark ${degrees(zenithDistance)}.`,
    caption: "Yay, iki enlemin merkezde ayırdığı açıdır.",
    arcs: [{ center, radius: 47, start: Math.min(example.latitude, example.declination), degrees: zenithDistance }],
    labels: [...(base.labels ?? []), { at: [252, 185], text: degrees(zenithDistance), anchor: "middle", size: 21 }],
  };
}

function horizon(example: NoonCase, title: string, showNorth = false): Geometry {
  const { altitude } = sunAngles(example);
  const viewPoint: Point = [63, altitude < 0 ? 125 : 172];
  const tip = polar(viewPoint, 133, altitude);
  return {
    kind: "geometry", title,
    alt: `Ufuk sıfır derecedir. Öğle Güneşi ufka göre ${signedDegrees(altitude)}${showNorth ? " ve kuzey yönünde" : ""}.`,
    caption: "Yükseklik açısı yatay ufuk çizgisinden ölçülür.",
    viewBox: [0, 0, 344, 224],
    segments: [
      { from: viewPoint, to: polar(viewPoint, 112, 90), dashed: true },
      { from: viewPoint, to: polar(viewPoint, 236, 0) },
      { from: viewPoint, to: tip, emphasis: true },
    ],
    points: [{ at: tip, emphasis: true }],
    arcs: [{ center: viewPoint, radius: 64, start: Math.min(0, altitude), degrees: Math.abs(altitude) }],
    labels: [
      { at: [19, 32], text: "Başucu", anchor: "start", size: 18 },
      { at: [240, viewPoint[1] - 20], text: showNorth ? "Kuzey ufku" : "Ufuk", anchor: "middle", size: 18 },
      { at: [tip[0] + 24, tip[1] + (altitude < 0 ? 23 : 12)], text: "Güneş", anchor: "start", size: 18 },
      { at: [248, 190], text: signedDegrees(altitude), anchor: "middle", size: 21 },
    ],
  };
}

const northMeridian = meridian(northCase, "Kuzey yarım kürede iki enlem");
const polarMeridian = meridian(polarCase, "Yerel öğlede verilen iki enlem");
const noonHelp = {
  kind: "table",
  title: "Önce verilen açıları sırala",
  alt: "İki enlemi ekvatora göre işaretleriyle oku. Yükseklik ve yönü ayrı düşün.",
  headers: ["Aranan", "Neye bakılır?"],
  rows: [["Yükseklik", "İki enlemin açısal farkı"], ["Yön", "Gözlemcinin bulunduğu enlem ile dik ışığın enlemi"]],
} as const;

export const northNoonFigures = {
  figure: northMeridian,
  hintFigure: noonHelp,
  stepFigures: [
    meridianGap(northCase, northMeridian),
    horizon(northCase, "Yüksekliği ufuktan ölç"),
    {
      ...northMeridian,
      title: "Dik ışığın enlemi gözlemcinin kuzeyinde",
      alt: "Dik ışık 23,5° kuzeyde, gözlemci 10° kuzeyde. Dik ışığın enlemi kuzey yönünde kalır.",
      caption: "İki değer de kuzey enlemidir. Daha büyük kuzey enlemi daha kuzeydedir.",
    },
    horizon(northCase, "Kuzeye bakarken 76,5° yükseklik", true),
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };

export const polarNoonFigures = {
  figure: polarMeridian,
  hintFigure: {
    kind: "table",
    title: "Yükseklik açısında sıfır neresi?",
    alt: "Yükseklik açısının başlangıcı yatay ufuktur. Verilen açının işaretini bu başlangıca göre yorumla.",
    headers: ["Başlangıç", "Sorudaki bilgi"],
    rows: [["Yatay ufuk", "0°"], ["Yerel öğlede verilen yükseklik", "−3,5°"]],
  },
  stepFigures: [
    meridianGap(polarCase, polarMeridian),
    horizon(polarCase, "Güneş ufkun 3,5° altında"),
    {
      kind: "table",
      title: "Ufuk altında kalan Güneş",
      alt: "Bu ideal modelde Güneş görünmez, görünür öğle gölgesi yoktur ve gündüz süresi sıfır saattir.",
      headers: ["Gözlem", "Bu koşullardaki sonuç"],
      rows: [["Öğle Güneşi", "Ufuk altında"], ["Görünür öğle gölgesi", "Oluşmaz"], ["İdeal gündüz süresi", "0 saat"]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
