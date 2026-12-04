import { firstLeg, secondLeg, secondSeconds, tripAverages, tripAveragesSolutionTitle, tripAveragesTitle } from "../mebiTripAverages";
import { fmt, txt, v, vec, type FigureDef } from "./figureKit";

function draw(firstSeconds: number) {
  const result = tripAverages(firstSeconds);
  const start = v(0, 0);
  const corner = v(firstLeg, 0);
  const end = v(firstLeg, secondLeg);

  return {
    els: [
      vec(start, corner, { tone: "b", bold: true }),
      vec(corner, end, { tone: "b", bold: true }),
      vec(start, end, { tone: "a", bold: true }),
      txt(start, "A", "sw", { bold: true }),
      txt(corner, "B", "se", { bold: true }),
      txt(end, "C", "ne", { bold: true }),
      txt(v(firstLeg / 2, -.22), `${firstLeg} m · ${firstSeconds} s`, "s", { tone: "b", small: true }),
      txt(v(firstLeg + .12, secondLeg / 2), `${secondLeg} m · ${secondSeconds} s`, "e", { tone: "b", small: true }),
      txt(v(firstLeg / 2, secondLeg / 2 + .3), "Δx", "n", { tone: "a", small: true, bold: true }),
    ],
    readout: [
      `A–B: ${firstLeg} m doğu, ${firstSeconds} s. B–C: ${secondLeg} m kuzey, ${secondSeconds} s.`,
      `Toplam süre ${result.elapsed} s. Yol ${result.distance} m. Yer değiştirme büyüklüğü ${result.displacement} m.`,
      `Ortalama sürat ${fmt(result.speed, 2)} m/s. Ortalama hızın büyüklüğü ${fmt(result.velocityMagnitude, 2)} m/s ve yönü A’dan C’ye.`,
    ],
  };
}

export const tripAveragesFigures = {
  [tripAveragesTitle]: {
    caption: "A’dan B’ye geçen süreyi değiştir. Yol ve yer değiştirme sabitken iki ortalamanın nasıl değiştiğini oku.",
    alt: "A’dan B’ye doğu, B’den C’ye kuzey yönünde iki kol ve A’dan C’ye doğrudan yer değiştirme oku.",
    param: { label: "A–B süresi", min: 1, max: 5, step: 1, init: 2, unit: " s" },
    draw,
  },
  [tripAveragesSolutionTitle]: {
    caption: "Yol 7 m, yer değiştirme büyüklüğü 5 m. Toplam 5 s’ye ayrı ayrı böl.",
    alt: "Sağa 4 m ve yukarı 3 m koşu yolu. A’dan C’ye çapraz gösterilen 5 m yer değiştirme.",
    draw: () => draw(2),
  },
} satisfies Record<string, FigureDef>;
