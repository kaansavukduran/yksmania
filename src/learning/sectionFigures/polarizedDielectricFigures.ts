import { dipoleSeparationCm, formatDipoleForce, polarizedDielectricExampleTitle, polarizedDielectricForces, polarizedDielectricTitle } from "../polarizedDielectric";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const forceScale = 11;
const cmScale = 0.53;

function draw(distance: number) {
  const { nearCm, farCm, attraction, repulsion, netAttraction } = polarizedDielectricForces(distance);
  const left = nearCm * cmScale;
  const right = left + dipoleSeparationCm * cmScale;
  const center = (left + right) / 2;
  return {
    els: [
      poly([v(left - .45, -.58), v(right + .45, -.58), v(right + .45, .58), v(left - .45, .58)], { tone: "muted", fill: "muted" }),
      ball(v(0, 0), .40, "b", "−"),
      ball(v(left, 0), .37, "warn", "+"),
      ball(v(right, 0), .37, "b", "−"),
      txt(v(0, .76), "Tarak", "c", { small: true }),
      txt(v(center, .85), "Kâğıt", "c", { small: true }),
      vec(v(left, 1.29), v(left - attraction * forceScale, 1.29), { tone: "warn", bold: true }),
      vec(v(right, 1.29), v(right + repulsion * forceScale, 1.29), { tone: "b", bold: true }),
      txt(v(left - attraction * forceScale / 2 - .15, 1.89), "Çekim", "c", { small: true }),
      txt(v(right + repulsion * forceScale / 2 + .17, 1.89), "İtme", "c", { small: true }),
      seg(v(0, -.86), v(left, -.86), { tone: "muted", dash: true }),
      txt(v(left / 2, -1.31), `${nearCm} cm`, "c", { small: true, bold: true }),
      vec(v(center, -1.43), v(center - netAttraction * forceScale, -1.43), { tone: "a", bold: true }),
      txt(v(center, -1.93), "Net kuvvet", "c", { small: true }),
    ],
    readout: [
      `Yakın uç ${nearCm} cm. Uzak uç ${farCm} cm. Kâğıt çiftinin toplam yükü 0.`,
      `Tarağa doğru çekim ${formatDipoleForce(attraction)} mN. Taraktan uzağa itme ${formatDipoleForce(repulsion)} mN.`,
      `Net kuvvet tarağa doğru ${formatDipoleForce(netAttraction)} mN.`,
    ],
  };
}

export const polarizedDielectricFigures = {
  [polarizedDielectricTitle]: {
    caption: "Tarak ile kâğıdın yakın kutbu arasındaki uzaklığı değiştir. Kuvvet okları uzaklığın karesine göre kısalır.",
    alt: "Solda negatif tarak, sağdaki nötr kâğıtta yakın pozitif ve uzak negatif uç. Karşıt kuvvet oklarının büyüğü tarağa yönelir. Değişen değerler çizimin altında yazılır.",
    param: { label: "Yakın ucun uzaklığı", unit: "cm", min: 4, max: 8, step: 1, init: 4 },
    draw,
  },
  [polarizedDielectricExampleTitle]: {
    caption: "Dört ve altı santimetrede çekim ve itme farklı büyüklükte. Net ok tarağa bakıyor.",
    alt: "Yakın uç 4 cm, uzak uç 6 cm. Çekim 0,1125 ve itme 0,0500 mN. Net çekim 0,0625 mN.",
    draw: () => draw(4),
  },
} satisfies Record<string, FigureDef>;
