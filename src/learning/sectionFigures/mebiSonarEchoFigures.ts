import { sonarEchoTitle, sonarExampleFigure, sonarRoundTripMs } from "../mebiEchoApplications";
import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";

function sonarFrame(depthM: number, phase: number) {
  const surfaceY = 101;
  const floorY = surfaceY + depthM * 2.45;
  const labelY = (surfaceY + floorY) / 2;
  const roundTripMs = sonarRoundTripMs(depthM);
  return {
    els: [
      T(266, 29, "Gemi ve dönüştürücü", "c", { bold: true }),
      PL([[175, 58], [357, 58], [326, 88], [206, 88]], { tone: "ink", fill: "muted" }),
      R(233, 88, 299, surfaceY, { tone: "ink", fill: "ink" }),
      L(39, 75, 184, 75, { tone: "b" }),
      L(348, 75, 493, 75, { tone: "b" }),
      A(235, surfaceY + 3, 235, floorY - 4, "a", { bold: phase !== 1 }),
      A(297, floorY - 4, 297, surfaceY + 3, "b", { bold: phase !== 0, dash: true }),
      T(211, labelY, "Gidiş", "w", { tone: "a" }),
      T(323, labelY, "Dönüş", "e", { tone: "b" }),
      C(266, floorY, 5, { tone: "ink", fill: "ink" }),
      L(44, floorY, 488, floorY, { tone: "ink", bold: true }),
      T(266, floorY + 27, "Deniz tabanı", "c"),
      T(266, 344, `${depthM} m derinlik · ${roundTripMs} ms toplam`, "c", { bold: true }),
    ],
    readout: [
      phase === 0 ? `Darbe ${depthM} m giderek tabana ulaşıyor.` : phase === 1 ? `Yankı ${depthM} m dönerek dönüştürücüye ulaşıyor.` : `Gidiş ve dönüş ${depthM * 2} m toplam yol.`,
      `Her yol ${roundTripMs / 2} ms, toplam süre ${roundTripMs} ms.`,
    ],
  };
}

export const mebiSonarEchoFigures = {
  [sonarEchoTitle]: mk({
    caption: "Gidiş ve dönüşü seç. Dönüştürücü sabitken tabanı derinleştir ve aynı hızda yankının ne kadar geç döndüğünü oku.",
    alt: "Üstte gemi ve dönüştürücü, altta deniz tabanı. Düz ok aşağıdaki gidişi, kesik ok yukarıdaki dönüşü gösterir. Altta derinlik ve toplam süre yazılı.",
    steps: ["Gidiş", "Dönüş"],
    param: { label: "Taban derinliği", min: 15, max: 75, step: 15, init: 30, unit: " m", plain: true },
    h: 380,
    draw: sonarFrame,
  }),
  [sonarExampleFigure]: mk({
    caption: "80 ms iki eşit yolu içerir. Gidiş 40 ms, dönüş 40 ms ve her yol 60 m.",
    alt: "Gidiş ve dönüş oklarının ikisi de aynı uzunlukta. Dönüştürücü ile deniz tabanı arasında 60 metre var.",
    h: 380,
    draw: () => sonarFrame(60, -1),
  }),
};
