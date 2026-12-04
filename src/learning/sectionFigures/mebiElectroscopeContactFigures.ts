import { chargeInNanocoulombs, electroscopeContact, electroscopeContactExampleTitle, electroscopeContactTitle, initialScopeCharge } from "../mebiElectroscopeContact";
import { ball, poly, seg, txt, v, type FigureDef, type Tone } from "./figureKit";

const stages = ["Temastan önce", "Temas sona erdi"];

function draw(objectCharge: number, stage: number) {
  const state = electroscopeContact(objectCharge);
  const scopeCharge = stage === 0 ? initialScopeCharge : state.sharedCharge;
  const separatedCharge = stage === 0 ? objectCharge : state.sharedCharge;
  const opening = scopeCharge === 0 ? 0.025 : Math.abs(scopeCharge) === initialScopeCharge ? 0.48 : Math.abs(scopeCharge) < initialScopeCharge ? 0.26 : 0.72;
  const tone: Tone = scopeCharge === 0 ? "muted" : scopeCharge > 0 ? "warn" : "b";
  const hinge = v(0, 0.72);
  const top = v(0, 2.85);
  return {
    els: [
      txt(v(0, 5.03), chargeInNanocoulombs(separatedCharge), "c", { bold: true }),
      ball(v(0, 4.34), 0.35, "muted"),
      seg(v(0.36, 4.34), v(1.42, 4.34), { tone: "ink", thin: true }),
      txt(v(0, 3.76), stage === 0 ? "Gelen cisim" : "Ayrılan cisim", "c", { small: true }),
      seg(top, hinge, { tone: "ink", bold: true }),
      ball(top, 0.33, "muted"),
      poly([v(-0.46, 2.35), v(-1.39, 1.91), v(-1.54, -0.82), v(1.54, -0.82), v(1.39, 1.91), v(0.46, 2.35)], { tone: "c", open: true, thin: true }),
      ...[-1, 1].map(direction => seg(hinge, v(direction * 1.84 * Math.sin(opening), hinge[1] - 1.84 * Math.cos(opening)), { tone, bold: true })),
      txt(v(0, -1.72), chargeInNanocoulombs(scopeCharge), "c", { bold: true }),
      txt(v(0, -2.31), "Elektroskop", "c", { small: true }),
    ],
    readout: [
      stages[stage],
      `Cisim ${chargeInNanocoulombs(separatedCharge)}. Elektroskop ${chargeInNanocoulombs(scopeCharge)}.`,
      stage === 0 ? `Birlikte toplam ${chargeInNanocoulombs(state.total)}.` : `Birlikte toplam ${chargeInNanocoulombs(state.total)}. Yapraklar: ${state.observation.toLocaleLowerCase("tr")}.`,
    ],
  };
}

export const electroscopeContactFigures = {
  [electroscopeContactTitle]: {
    caption: "Gelen yükü seç. Temas öncesiyle cisim tekrar ayrıldıktan sonraki yaprak açıklığını karşılaştır.",
    alt: "Üstte yükü yazan iletken cisim, altta topuzu ve iki yaprağı görünen elektroskop. Açıklık ve iki yük etkin adıma göre değişir.",
    steps: stages,
    param: { label: "Gelen cismin yükü", unit: "nC", min: -22, max: 10, step: 2, init: -6 },
    draw,
  },
  [electroscopeContactExampleTitle]: {
    caption: "İki eşit sığalı cismin yükleri birbirini dengeliyor. Yalıtılmış çiftin toplam yükü iki adımda da aynı.",
    alt: "İlk adımda cisim −6 nC, elektroskop +6 nC ve yaprakları açık. Son adımda ikisi 0 nC ve yapraklar kapalı.",
    steps: stages,
    draw: (_value, stage) => draw(-6, stage),
  },
} satisfies Record<string, FigureDef>;
