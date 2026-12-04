import { formatOsmosisTube, osmosisTubeCases, osmosisTubeExampleTitle, osmosisTubeState, osmosisTubeTitle } from "../osmosisTube";
import { poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const outer = 2.85;
const inner = 1.29;
const center = (outer + inner) / 2;

function draw(caseIndex: number, amount: number, selectable = false) {
  const { direction, masses, volumes, concentrations } = osmosisTubeState(caseIndex, amount);
  const waterY = (volume: number) => volume / 52;
  const els: El[] = [];
  for (const [index, side] of [-1, 1].entries()) {
    const level = waterY(volumes[index]);
    const x = side * center;
    els.push(
      poly([
        v(0, -.52), v(side * (outer - .36), -.52), v(side * outer, -.14),
        v(side * outer, level), v(side * inner, level), v(side * inner, .26),
        v(side * (inner - .31), .03), v(0, .03),
      ], { tone: "b", fill: "b" }),
      seg(v(side * inner, level), v(side * outer, level), { tone: "b", bold: true }),
      txt(v(x, 3.63), index === 0 ? "Sol kol" : "Sağ kol", "c", { bold: true }),
      txt(v(x, 2.74), `${volumes[index]} mL`, "c", { bold: true }),
      txt(v(x, 1.12), `${masses[index]} g şeker`, "c", { small: true, bold: true }),
    );
  }
  els.push(
    poly([
      v(-outer, 3.1), v(-outer, -.14), v(-outer + .36, -.52), v(outer - .36, -.52),
      v(outer, -.14), v(outer, 3.1),
    ], { open: true, bold: true }),
    poly([
      v(-inner, 3.1), v(-inner, .26), v(-inner + .31, .03),
      v(inner - .31, .03), v(inner, .26), v(inner, 3.1),
    ], { open: true, bold: true }),
    seg(v(0, -.52), v(0, .03), { tone: "a", bold: true, dash: true }),
    txt(v(0, -1.14), "Suya geçirgen zar", "c", { small: true, bold: true }),
  );
  if (selectable) {
    ["Sağ derişik", "Sol derişik", "Eşit"].forEach((label, pick) => {
      els.push(txt(v((pick - 1) * 2.16, 4.48), label, "c", { small: true, bold: pick === caseIndex, pick }));
    });
  }
  if (direction !== 0) {
    els.push(vec(v(-.58 * direction, -.25), v(.58 * direction, -.25), { tone: "ink", bold: true }));
  }
  const flow = direction > 0 ? "Net su yönü soldan sağa." : direction < 0 ? "Net su yönü sağdan sola." : "Kollar arasında net su geçişi sıfır.";
  return {
    els,
    readout: [
      flow,
      `Sol ${volumes[0]} mL, sağ ${volumes[1]} mL. Toplam ${volumes[0] + volumes[1]} mL.`,
      `100 mL başına şeker: sol ${formatOsmosisTube(concentrations[0])} g, sağ ${formatOsmosisTube(concentrations[1])} g.`,
    ],
  };
}

export const osmosisTubeFigures = {
  [osmosisTubeTitle]: {
    caption: "Başlangıç düzenini seç. Suyun net yönünü ve iki kolun hacimlerini karşılaştır.",
    alt: "Alt bağlantıda seçici zarı olan U borusu. İki koldaki çözelti hacimleri ve zarı geçemeyen şeker miktarları etiketlidir. Ok ilk net su yönünü, sayılar o andaki hacmi gösterir.",
    param: { label: "Model adımı", min: 0, max: 10, init: 0, step: 1, once: true },
    picks: osmosisTubeCases.map(({ name }) => ({
      label: name, title: name, detail: ["Hacimleri ve her kolda kalan şeker miktarını oku."],
    })),
    draw: (amount, _step, pick) => draw(Math.max(0, pick ?? 0), amount, true),
  },
  [osmosisTubeExampleTitle]: {
    caption: "Sağ kol 10 mL su alırken iki koldaki şeker kendi tarafında kalır.",
    alt: "Su oku sağa. Sol kol 90 mL ve 4 gram şeker. Sağ kol 110 mL ve 10 gram şeker.",
    draw: () => draw(0, 10),
  },
} satisfies Record<string, FigureDef>;
