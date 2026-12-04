import { chargeInNanocoulombs } from "../mebiElectroscopeContact";
import { cavityStates, conductorCavity, conductingCavityExampleTitle, conductingCavityTitle, sampleCavityCharge } from "../chargedCavity";
import { ball, circle, pol, txt, v, type FigureDef, type Tone } from "./figureKit";

const origin = v(0, .10);
const innerRadius = 1.29;
const outerRadius = 1.74;

function chargeLabel(charge: number) {
  return charge > 0 ? "+" : charge < 0 ? "−" : "";
}

function chargeTone(charge: number): Tone {
  return charge > 0 ? "warn" : charge < 0 ? "b" : "muted";
}

function ringCharges(charge: number, radius: number) {
  return charge === 0 ? [] : [0, 60, 120, 180, 240, 300].map(degrees =>
    txt(pol(radius, degrees, origin), chargeLabel(charge), "c", { bold: true, small: true, tone: chargeTone(charge) }),
  );
}

function draw(charge: number, stage: number, selectable = false) {
  const { body, innerSurface, outerSurface } = conductorCavity(charge, stage);
  const center = stage === 0 ? v(-2.75, .10) : stage === 1 ? origin : v(0, .10 - innerRadius + .31);
  return {
    els: [
      ...(selectable ? ["+3 nC cisim", "−3 nC cisim"].map((label, pick) =>
        txt(v(pick === 0 ? -1.62 : 1.62, 3.43), label, "c", { small: true, bold: (pick === 0) === (charge > 0), pick })
      ) : []),
      circle(origin, innerRadius, { tone: "ink" }),
      circle(origin, outerRadius, { tone: "ink" }),
      ...ringCharges(innerSurface, 1.02),
      ...ringCharges(outerSurface, 2.02),
      ball(center, .31, chargeTone(body), chargeLabel(body) || "0"),
      txt(v(0, 2.57), cavityStates[stage], "c", { small: true, bold: true }),
      txt(v(0, -2.58), `İç yüzey ${chargeInNanocoulombs(innerSurface)}`, "c", { small: true }),
      txt(v(0, -3.10), `Dış yüzey ${chargeInNanocoulombs(outerSurface)}`, "c", { small: true }),
    ],
    readout: [
      `Cisim ${chargeInNanocoulombs(body)}. Kabuğun net yükü ${chargeInNanocoulombs(innerSurface + outerSurface)}.`,
      `İç yüzey ${chargeInNanocoulombs(innerSurface)}. Dış yüzey ${chargeInNanocoulombs(outerSurface)}. Sistemin toplamı ${chargeInNanocoulombs(body + innerSurface + outerSurface)}.`,
      "İşaretler yüzey yükünün işaretini gösterir. İşaret sayısı, ölçülen yük miktarı değildir.",
    ],
  };
}

export const conductingCavityFigures = {
  [conductingCavityTitle]: {
    caption: "Aynı yalıtılmış kabukta cismin yerini değiştir. Halkalar iç ve dış yüzeyi gösterir.",
    alt: "Eşmerkezli iki halka, yalıtılmış metal kabuğun kesitidir. Küçük cisim dışarıda, boşluk içinde veya iç yüzeye değiyor. İki yüzey yükü ayrı ayrı yazılır.",
    steps: [...cavityStates],
    picks: [
      { label: "+3 nC cisim", title: "Pozitif cisim", detail: ["Modeldeki cismin yükü +3 nC."] },
      { label: "−3 nC cisim", title: "Negatif cisim", detail: ["Cismin işareti değişince yüzey yüklerinin işaretini yeniden oku."] },
    ],
    draw: (_value, stage, charge) => draw(charge === 1 ? -sampleCavityCharge : sampleCavityCharge, stage, true),
  },
  [conductingCavityExampleTitle]: {
    caption: "Pozitif cisim iç yüzeye değmiştir. Toplam +3 nC dış yüzeydedir.",
    alt: "Metal kabuğun iç halkasına değen cisim nötr. İç yüzey 0 nC ve dış yüzey +3 nC.",
    draw: () => draw(sampleCavityCharge, 2),
  },
} satisfies Record<string, FigureDef>;
