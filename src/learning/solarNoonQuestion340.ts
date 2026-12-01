import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const solarNoonQuestionId = "f020-geo-dunya-sekli-hareket-1";

type Point = readonly [number, number];
type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
const latitude = 35;
const declination = -23.5;
const zenithDistance = Math.abs(latitude - declination);
const altitude = 90 - zenithDistance;
const degrees = (value: number) => `${String(Math.abs(value)).replace(".", ",")}°`;
const signedDegrees = (value: number) => `${value < 0 ? "−" : "+"}${degrees(value)}`;

function polar(center: Point, radius: number, angle: number): Point {
  const radians = angle * Math.PI / 180;
  return [center[0] + radius * Math.cos(radians), center[1] - radius * Math.sin(radians)];
}

const earthCenter: Point = [141, 117];
const earthRadius = 78;
const observer = polar(earthCenter, earthRadius, latitude);
const sunPoint = polar(earthCenter, earthRadius, declination);
const equator = { from: polar(earthCenter, earthRadius, 180), to: polar(earthCenter, earthRadius, 0), dashed: true };
const givenSegments = [equator, { from: earthCenter, to: observer }, { from: earthCenter, to: sunPoint }];
const givenLabels: Geometry["labels"] = [
  { at: [8, 112], text: "0°", anchor: "start" },
  { at: [230, 74], text: signedDegrees(latitude), anchor: "start" },
  { at: [230, 189], text: signedDegrees(declination), anchor: "start" },
];
const meridian: Geometry = {
  kind: "geometry",
  title: "Gözlemcinin enlemi ve Güneş deklinasyonu",
  alt: `Yerel öğlenin meridyen kesiti. Gözlemci ekvatorun kuzeyinde ${signedDegrees(latitude)}, dik ışığın ulaştığı enlem ekvatorun güneyinde ${signedDegrees(declination)}.`,
  caption: "0° ekvator. + kuzey, − güney.",
  viewBox: [0, 0, 400, 230],
  circles: [{ center: earthCenter, radius: earthRadius }],
  segments: givenSegments,
  points: [{ at: observer, emphasis: true }, { at: sunPoint, open: true }],
  labels: givenLabels,
};

const latitudeSigns: Geometry = {
  ...meridian,
  title: "Verilen açıların işaretlerini oku",
  alt: `Ekvatorun iki yanındaki açıları ayrı oku. Kuzeydeki ${signedDegrees(latitude)} ve güneydeki ${signedDegrees(declination)} farklı işaretlidir.`,
  arcs: [
    { center: earthCenter, radius: 49, start: 0, degrees: latitude },
    { center: earthCenter, radius: 49, start: declination, degrees: -declination },
  ],
};

const localObserver: Point = [83, 169];
const zenithRay = polar(localObserver, 108, 90);
const horizonRay = polar(localObserver, 218, 0);
const sunlightRay = polar(localObserver, 174, altitude);

export const solarNoonFigures = {
  figure: meridian,
  hintFigure: latitudeSigns,
  stepFigures: [
    { ...latitudeSigns, title: "Kuzey ve güney işaretlerini yaz" },
    {
      ...meridian,
      title: "İki enlem arasındaki açıyı bul",
      caption: "İki yarıçapın arasındaki yay, merkez açısını gösterir.",
      alt: `Merkezde iki yarıçap arasındaki yay ${degrees(zenithDistance)}. Bunun için artı ${degrees(latitude)} değerinden eksi ${degrees(declination)} çıkarılır.`,
      arcs: [{ center: earthCenter, radius: 47, start: declination, degrees: zenithDistance }],
      labels: [...givenLabels, { at: [313, 130], text: degrees(zenithDistance), anchor: "middle" }],
    },
    {
      kind: "geometry",
      title: "Yüksekliği yerel ufuktan ölç",
      alt: `Ufuk ile başucu dik açı yapar. Güneş yönü başucundan ${degrees(zenithDistance)} uzaktadır ve ufuktan yüksekliği ${degrees(altitude)} olur.`,
      caption: "Güneş yüksekliği ufuktan ölçülür.",
      viewBox: [0, 0, 400, 238],
      segments: [
        { from: localObserver, to: zenithRay },
        { from: localObserver, to: horizonRay },
        { from: localObserver, to: sunlightRay, emphasis: true },
      ],
      arcs: [
        { center: localObserver, radius: 74, start: 0, degrees: altitude },
        { center: localObserver, radius: 56, start: altitude, degrees: zenithDistance },
      ],
      labels: [
        { at: [20, 56], text: "Başucu", anchor: "start" },
        { at: [281, 220], text: "Ufuk", anchor: "middle" },
        { at: [267, 69], text: "Güneş", anchor: "start" },
        { at: [264, 157], text: degrees(altitude), anchor: "middle" },
        { at: [165, 68], text: degrees(zenithDistance), anchor: "start" },
      ],
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: SourceQuestionFigureSpec[] };
