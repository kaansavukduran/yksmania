import { distanceAlongPath, motionPaths, motionPathsSolutionTitle, motionPathsTitle, pointsA, pointsB } from "../mebiMotionPaths";
import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

function pathFrame(index: number) {
  const path = motionPaths[index];
  const origin = v(0, 0);
  const [ax, ay] = pointsA;
  const [bx, by] = pointsB;
  const dx = bx - ax;
  const dy = by - ay;

  return {
    els: [
      vec(origin, v(6.35, 0), { tone: "ink", thin: true }),
      vec(origin, v(0, 6.35), { tone: "ink", thin: true }),
      txt(v(6.35, 0), "Doğu", "ne", { small: true }),
      txt(v(0, 6.35), "Kuzey", "ne", { small: true }),
      txt(origin, "O", "sw", { bold: true, small: true }),
      vec(origin, pointsA, { tone: "muted", dash: true, thin: true }),
      vec(origin, pointsB, { tone: "muted", dash: true, thin: true }),
      poly([...path], { tone: "b", open: true, bold: true }),
      vec(pointsA, pointsB, { tone: "a", bold: true }),
      txt(pointsA, "A", "nw", { bold: true }),
      txt(pointsB, "B", "ne", { bold: true }),
      txt(v(3.45, 4.35), "Δx", "n", { tone: "a", bold: true }),
      seg(v(2.05, -0.65), v(2.7, -0.65), { tone: "b", bold: true }),
      txt(v(2.75, -0.65), `Yol: ${fmt(distanceAlongPath(path))} m`, "e", { tone: "b", bold: true, small: true }),
    ],
    readout: [
      `Yol ${index + 1}. Alınan yol ${fmt(distanceAlongPath(path))} m.`,
      `Kesik oklar O’dan A ve B’ye çizilen konum vektörleri. A (${fmt(ax)} m doğu, ${fmt(ay)} m kuzey). B (${fmt(bx)} m doğu, ${fmt(by)} m kuzey).`,
      `Δx, A’dan B’ye. ${fmt(dx)} m doğu ve ${fmt(dy)} m kuzey bileşenleri. Büyüklük ${fmt(Math.hypot(dx, dy))} m.`,
    ],
  };
}

export const motionPathFigures = {
  [motionPathsTitle]: {
    caption: "Bir yol seç. Seçili çizgi izlediğin yolu, Δx oku başlangıç ile bitiş arasındaki yer değiştirmeyi gösterir.",
    alt: "O’dan A ve B’ye iki kesik konum oku. Seçili yolun çizgisi ve A’dan B’ye yer değiştirme oku.",
    steps: ["Üst köşe", "Orta güzergâh", "Alt güzergâh"],
    draw: (_value, step) => pathFrame(step),
  },
  [motionPathsSolutionTitle]: {
    caption: "Üst köşeden yürüyüş 7 m. Başlangıçtan bitişe yer değiştirme oku 5 m.",
    alt: "A’dan 3 m kuzeye, sonra 4 m doğuya uzanan yol. A’dan B’ye çapraz yer değiştirme oku.",
    draw: () => pathFrame(0),
  },
} satisfies Record<string, FigureDef>;
