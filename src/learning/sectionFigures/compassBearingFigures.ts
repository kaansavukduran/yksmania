import { compassBearing, compassBearingExampleTitle, compassBearingTitle, compassStages } from "../compassBearing";
import { localMagneticDirection } from "../horseshoeMagnet";
import { ang, circle, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function endpoint(degrees: number, length: number) {
  const [x, y] = localMagneticDirection(degrees);
  return v(length * x, length * y);
}

function draw(declination: number, step: number) {
  const center = v(0, 0);
  const geographicEast = step === 2;
  const magneticEast = step === 1;
  const heading = compassBearing(90, declination);
  const elements: El[] = [
    circle(center, 1.64, { tone: "muted" }),
    ...[0, 90, 180, 270].map(angle => seg(endpoint(angle, 1.56), endpoint(angle, 1.73), { tone: "muted" })),
    vec(center, v(0, 1.98), { tone: "muted", dash: true }),
    txt(v(0, 2.2), "Coğrafi kuzey", "c", { small: true, bold: true }),
    txt(v(0, -1.94), "Güney", "c", { small: true }),
    txt(v(-2.14, 0), "Batı", "c", { small: true }),
    txt(v(2.14, -.53), "Doğu", "c", { small: true }),
    vec(center, endpoint(declination, 1.25), { tone: "warn", bold: true }),
    seg(center, endpoint(declination + 180, 1.08), { tone: "b", bold: true }),
    circle(center, .045, { tone: "ink", fill: "ink" }),
    txt(endpoint(declination, 1.38), "N", declination < 0 ? "w" : "e", { small: true, bold: true, tone: "warn" }),
  ];
  const direction = declination === 0
    ? "İki kuzey çakışır."
    : `Manyetik kuzey, coğrafi kuzeyden ${Math.abs(declination)}° ${declination > 0 ? "doğuya" : "batıya"} sapar.`;
  if (magneticEast || geographicEast) {
    const target = magneticEast ? 90 + declination : 90;
    elements.push(
      vec(center, endpoint(target, 2.29), { tone: "c", bold: true }),
      ang(center, endpoint(declination, 1), endpoint(target, 1), undefined, { tone: "c", r: 29 }),
      txt(v(0, -2.31), magneticEast ? "Kapsülde 90°" : `Pusulada ${heading}°`, "c", { small: true, tone: "c", bold: true }),
    );
  }
  return {
    els: elements,
    readout: [
      direction,
      ...(magneticEast ? [`Pusuladaki 90° yönü, haritada ${90 + declination}° yönüdür.`]
        : geographicEast ? [`Haritadaki 90° yönü için pusulada ${heading}° seçilir.`] : []),
    ],
  };
}

export const compassBearingFigures = {
  [compassBearingTitle]: {
    caption: "Yerel sapmayı değiştir. Pusula kapsülündeki doğu ile haritadaki doğuyu sırayla göster.",
    alt: "Haritadaki sabit yönlerin üzerinde pusulanın N ucu yerel sapmaya göre döner. Hedef oku seçilen doğu doğrultusunu gösterir.",
    steps: [...compassStages],
    param: { label: "Yerel manyetik sapma", unit: "°", min: -30, max: 30, step: 1, init: 12 },
    draw,
  },
  [compassBearingExampleTitle]: {
    caption: "Manyetik kuzey +12° iken coğrafi doğu için iki yön arasındaki 78° yayı izle.",
    alt: "Manyetik kuzey coğrafi kuzeyin 12° doğusunda. Pusulanın kuzeyinden gerçek doğuya kalan açı 78°.",
    draw: () => draw(12, 2),
  },
} satisfies Record<string, FigureDef>;
