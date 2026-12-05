import {
  coneScreenAt,
  equalShadowTitle,
  observerAt,
  obstacleRadius,
  shadowConeCases,
  shadowConeTitle,
  shadowObserverCases,
  shadowObserverSolutionTitle,
  shadowObserverTitle,
  sourceRadius,
} from "../mebiShadowObservers";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const format = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const sourceX = 86;
const obstacleX = 246;
const axisY = 143;
const distanceScale = 20;
const sideRadiusScale = 10;
const sideY = (height: number) => axisY - height * sideRadiusScale;

function discsInProfile(luminousRadius = sourceRadius) {
  return [
    L(sourceX - 25, axisY, 487, axisY, { dash: true, tone: "muted" }),
    L(sourceX, sideY(luminousRadius), sourceX, sideY(-luminousRadius), { tone: "warn", bold: true }),
    L(obstacleX, sideY(obstacleRadius), obstacleX, sideY(-obstacleRadius), { tone: "ink", bold: true }),
    T(sourceX, 269, "Işıklı disk", "c", { bold: true }),
    T(obstacleX, 222, "Opak disk", "c", { bold: true }),
  ];
}

function coneFrame(distance: number, label: string, luminousRadius = sourceRadius) {
  const shadow = coneScreenAt(distance, luminousRadius);
  const targetX = obstacleX + distance * distanceScale;
  const innerLabel = shadow.atTip ? "Tek nokta" : shadow.inner > 0 ? `${format(shadow.inner)} m` : "Tam gölge yok";
  return {
    els: [
      T(266, 24, label, "c", { bold: true }),
      ...discsInProfile(luminousRadius),
      ...[-1, 1].flatMap(direction => [
        L(sourceX, sideY(direction * luminousRadius), targetX, sideY(direction * shadow.signedInner), { tone: "a" }),
        L(sourceX, sideY(-direction * luminousRadius), targetX, sideY(direction * shadow.outer), { tone: "b", dash: true }),
      ]),
      L(targetX, 39, targetX, 243, { tone: "ink", bold: true }),
      T(targetX, 260, "Perde", "c", { bold: true }),
      T(164, 294, "Perdenin ön görünüşü", "c", { bold: true }),
      C(164, 391, shadow.outer * 8, { tone: "b", fill: "b" }),
      ...(shadow.inner > 0 ? [C(164, 391, shadow.inner * 8, { tone: "ink", fill: "ink" })] : []),
      ...(shadow.atTip ? [C(164, 391, 2, { tone: "ink", fill: "ink" })] : []),
      T(371, 343, "Tam gölge", "c"),
      T(371, 370, innerLabel, "c", { bold: true }),
      T(371, 410, "Dış yarıçap", "c"),
      T(371, 437, `${format(shadow.outer)} m`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Disk–perde uzaklığı ${format(distance)} m. ${shadow.atTip ? "Tam gölge tek noktadır ve alanı yoktur." : shadow.inner > 0 ? `Tam gölgenin yarıçapı ${format(shadow.inner)} m.` : "Tam gölge oluşmaz."} Gölgeli bölgenin dış yarıçapı ${format(shadow.outer)} m.`,
    ],
  };
}

function arc(radius: number, centerY: number, from: number, to: number): [number, number][] {
  return Array.from({ length: 33 }, (_, index) => {
    const angle = from + (to - from) * index / 32;
    return [radius * Math.cos(angle), centerY + radius * Math.sin(angle)];
  });
}

function partialMask(radius: number, offset: number, cx: number, cy: number, scale: number) {
  const crossingY = (sourceRadius ** 2 - radius ** 2 + offset ** 2) / (2 * offset);
  const a = Math.asin(crossingY / sourceRadius);
  const b = Math.asin((crossingY - offset) / radius);
  const edge = [...arc(sourceRadius, 0, a, Math.PI - a), ...arc(radius, offset, Math.PI - b, 2 * Math.PI + b)];
  return PL(edge.map(([x, y]) => [cx + x * scale, cy + y * scale]), { tone: "ink", fill: "ink" });
}

function observerFrame(step: number) {
  const eye = observerAt(step);
  const eyeX = obstacleX + eye.distance * distanceScale;
  const eyeY = sideY(eye.height);
  const title = eye.relation === "hidden" ? "Kaynak görünmez" : eye.relation === "ring" ? "Işıklı halka görünür" : "Kaynağın bir bölümü görünür";
  const cx = 266;
  const cy = 364;
  const scale = 12;
  const projectionY = cy + eye.maskOffset * scale;
  return {
    els: [
      T(266, 27, `${eye.label} gözlemcisi`, "c", { bold: true }),
      ...discsInProfile(),
      ...[-1, 1].flatMap(direction => [
        L(eyeX, eyeY, obstacleX, sideY(direction * obstacleRadius), { tone: "a" }),
        L(obstacleX, sideY(direction * obstacleRadius), sourceX, sideY(direction * eye.maskRadius - eye.maskOffset), { tone: "a", dash: true }),
      ]),
      C(eyeX, eyeY, 5, { tone: "a", fill: "a" }),
      T(eyeX, eyeY - 35, "Göz", "c", { bold: true, tone: "a" }),
      T(266, 279, "Görünen disk", "c", { bold: true }),
      C(cx, cy, sourceRadius * scale, { tone: "warn", fill: "warn", bold: true }),
      ...(eye.relation === "partial"
        ? [partialMask(eye.maskRadius, eye.maskOffset, cx, cy, scale)]
        : [C(cx, projectionY, Math.min(sourceRadius, eye.maskRadius) * scale, { tone: "ink", fill: "ink", bold: true })]),
      T(266, 450, title, "c", { bold: true }),
    ],
    readout: [
      `Kaynağın yarıçapı 5 m. Engelin kaynak düzlemindeki izdüşümü ${format(eye.maskRadius)} m yarıçaplıdır.`,
      title + ".",
    ],
  };
}

export const mebiShadowObserverFigures = {
  [shadowConeTitle]: mk({
    caption: "Perdeyi koninin önünde, ucunda ve sonrasında incele. Düz çizgiler tam gölge konisini, kesik çizgiler gölgenin dış sınırını verir.",
    alt: "Üstte büyük ışıklı disk, küçük opak disk, sınır ışınları ve perde var. Altta perdenin önden görünüşü ve gölge yarıçapları yer alıyor.",
    steps: shadowConeCases.map(item => item.label),
    h: 480,
    draw: (_, step) => {
      const setting = shadowConeCases[step] ?? shadowConeCases[0];
      return coneFrame(setting.distance, setting.label);
    },
  }),
  [equalShadowTitle]: mk({
    caption: "Eş boyutlu disklerin aynı taraftaki kenarlarından çizilen düz sınırlar paralel. Perdeyi taşı ve iki yarıçapı ayrı incele.",
    alt: "Aynı çapta ışıklı ve opak disk. Düz çizgiler birbirine paralel ve tam gölgeyi sınırlıyor. Kesik çizgiler öne doğru açılıyor. Perdenin önden görünüşünde karanlık disk ve çevresinde yarı gölge halkası var.",
    h: 480,
    param: { label: "Disk–perde uzaklığı", min: 2, max: 10, step: 2, init: 4, unit: " m", plain: true },
    draw: distance => coneFrame(distance, "Eş boyutlu kaynak ve engel", obstacleRadius),
  }),
  [shadowObserverTitle]: mk({
    caption: "K, L ve M arasında ilerle. Üstte gözden engel kenarına uzanan çizgileri, altta örtülen kaynağı karşılaştır.",
    alt: "Göz konumundan opak diskin kenarlarına iki sınır çizgisi gidiyor. Alt daire ışıklı diski, koyu bölüm opak diskin gizlediği alanı gösteriyor.",
    steps: shadowObserverCases.map(item => item.label),
    h: 481,
    draw: (_, step) => observerFrame(step),
  }),
  [shadowObserverSolutionTitle]: mk({
    caption: "M’nin baktığı yerde engel yalnız kaynağın ortasını kapatır. Kaynağın dış kenarı çevrede halka olarak görünür.",
    alt: "Işıklı diskin ortasındaki daha küçük örtülme diskinin dışında açık bir halka kalıyor.",
    h: 481,
    draw: () => observerFrame(2),
  }),
};
