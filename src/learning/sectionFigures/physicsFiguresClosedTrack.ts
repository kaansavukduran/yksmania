import { closedTrackSample, closedTrackSolutionTitle, closedTrackTitle, trackPosition, trackStart } from "../mebiClosedTrack";
import { ball, fmt, poly, txt, v, vec, type El, type FigureDef } from "./figureKit";

const fullTrack = Array.from({ length: 101 }, (_, i) => trackPosition(i));

function draw(progress: number) {
  const { position, distance, displacement } = closedTrackSample(progress);
  const els: El[] = [
    poly(fullTrack, { tone: "muted", bold: true, open: true }),
    txt(trackStart, "A", "n", { bold: true }),
    txt(v(0, -2.7), `Yol: ${fmt(distance, 2)} m`, "c", { tone: "b", bold: true, small: true }),
  ];
  if (progress > 0) {
    els.push(poly([...fullTrack.slice(0, Math.ceil(progress)), position], { tone: "b", bold: true, open: true }));
  }
  if (displacement > 0) {
    els.push(vec(trackStart, position, { tone: "a", bold: true }));
  }
  els.push(ball(position, .16, "c"));
  return {
    els,
    readout: [
      `Pistin yüzde ${fmt(progress)} kadarı tamamlandı. Alınan yol ${fmt(distance, 2)} m.`,
      `Yer değiştirme büyüklüğü ${fmt(displacement, 2)} m.`,
    ],
  };
}

export const closedTrackFigures = {
  [closedTrackTitle]: {
    caption: "Bir turu izle. Koşucunun izlediği yol ile A’dan son konumuna çizilen oku karşılaştır.",
    alt: "İki düz bölüm ve iki yarım yaydan oluşan kapalı pistte A başlangıcı ile koşucu işaretli.",
    param: { label: "Tur ilerlemesi", min: 0, max: 100, step: 5, init: 25, unit: "%", once: true },
    draw,
  },
  [closedTrackSolutionTitle]: {
    caption: "Bir tam tur yaklaşık 24,57 m. Koşucu A’ya geri döndü ve yer değiştirme sıfır.",
    alt: "Kapalı pistin tamamı vurgulanıyor. Koşucu ile A başlangıcı aynı noktada.",
    draw: () => draw(100),
  },
} satisfies Record<string, FigureDef>;
