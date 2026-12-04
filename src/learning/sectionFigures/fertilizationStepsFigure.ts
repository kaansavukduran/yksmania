import { fertilizationSteps } from "../fertilizationSteps";
import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const centre = { x: 290, y: 220 };
const membrane = 91;
const zona = 105;
const outer = 126;
const positions = [
  { x: 142, y: 193 },
  { x: 182, y: 204 },
  { x: 199, y: 220 },
] as const;

function sperm(x: number, y: number): El[] {
  return [
    C(x, y, 7, { tone: "a", fill: "a", bold: true }),
    S([[x - 7, y], [x - 19, y - 7], [x - 30, y + 5], [x - 43, y]], { open: true, tone: "a", bold: true }),
  ];
}

export const fertilizationStepsFigure = mk({
  caption: "Döllenmenin sıra şeması. Çevredeki hücrelerin arasından, zona pellusidadan ve oosit zarına doğru ilerle. Son adımda iki haploit katkının aynı hücredeki yeri gösterilir. Çizim ölçekli değildir.",
  alt: "Yuvarlak oositin çevresinde iki eş merkezli sınır ve ayrık folikül hücreleri. Sperm soldan yaklaşır. Üçüncü adım zar birleşmesini, son adım sperm ve oositin çekirdek katkılarını gösterir.",
  h: 394,
  steps: fertilizationSteps.map(stage => stage.name),
  draw: (_value, step) => {
    const engaged = step >= 2;
    const coating: Tone = engaged ? "warn" : "b";
    const els: El[] = [
      C(centre.x, centre.y, zona, { tone: coating, fill: "b", bold: true, dash: engaged }),
      C(centre.x, centre.y, membrane, { tone: "c", fill: "c", bold: true }),
      T(48, 29, "Folikül hücreleri", "e", { tone: "a", bold: true }),
      T(48, 59, "Zona pellusida", "e", { tone: coating, bold: true }),
      T(48, 89, "Oosit zarı", "e", { tone: "c", bold: true }),
      L(199, 32, 218, 111, { tone: "a", thin: true }),
      L(187, 62, 235, 131, { tone: coating, thin: true }),
      L(149, 91, 213, 173, { tone: "c", thin: true }),
    ];
    for (const degrees of [-153, -125, -109, -91, -72, -55, -36, -18, 0, 20, 39, 61, 82, 104, 126, 148, 168]) {
      const angle = degrees * Math.PI / 180;
      els.push(C(centre.x + outer * Math.cos(angle), centre.y + outer * Math.sin(angle), 8, { tone: "a", fill: "a" }));
    }
    for (const [x, y] of [[220, 189], [212, 218], [221, 247]]) {
      els.push(C(engaged ? x - 23 : x, y, 4, { tone: "warn", fill: "warn" }));
    }
    els.push(C(314, 222, 20, { tone: "c", fill: "c", bold: true }));
    if (step < positions.length) {
      const point = positions[step];
      els.push(...sperm(point.x, point.y));
      if (step === 0) {
        els.push(T(66, 229, "Sperm", "e", { tone: "a" }));
        els.push(A(103, 190, 127, 192, "a"));
      }
      if (step === 1) {
        els.push(T(44, 259, "Akrozom", "e", { tone: "a" }));
        els.push(L(132, 251, 179, 213, { tone: "a", thin: true }));
      }
      if (step === 2) {
        els.push(T(85, 325, "Granül içeriği", "c", { tone: "warn" }));
        els.push(A(128, 304, 189, 250, "warn"));
      }
    } else {
      els.push(C(267, 221, 16, { tone: "a", fill: "a", bold: true }));
      els.push(T(246, 291, "Sperm", "c", { tone: "a" }), T(339, 291, "Oosit", "c", { tone: "c" }));
      els.push(L(251, 277, 260, 235, { tone: "a", thin: true }), L(335, 277, 324, 239, { tone: "c", thin: true }));
      els.push(R(179, 345, 411, 378, { tone: "ink", fill: "muted" }));
      els.push(T(295, 361, "n + n → 2n", "c", { tone: "ink", bold: true }));
    }

    return { els, readout: [fertilizationSteps[step].detail] };
  },
});
