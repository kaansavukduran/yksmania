import { displaySurvival, logSurvivalFraction, survivalAges, survivalTypes } from "../survivalCohortEvidence";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const x = (age: number) => 110 + age * 37;
const y = (count: number) => 330 - logSurvivalFraction(count) * 268;
const ticks = [1, 10, 100, 1000];
const tones = ["b", "c", "warn"] as const;

export const survivalCohortFigure = mk({
  caption: "Üç varsayımsal doğum grubu, düşey eksen logaritmik. Her grup 1.000 bireyle başlar. Sol eksen yalnız pozitif değerleri gösterir.",
  alt: "Yaşa göre hayatta kalanlar. Sol eksendeki 1, 10, 100 ve 1.000 eşit aralıklıdır. Tip I sonda, Tip III başta daha hızlı düşer. Tip II logaritmik grafikte doğrusaldır. İşaretlerin o yaştaki değerleri metinde okunur.",
  h: 435,
  param: { label: "Göreli yaş adımı", min: 0, max: 10, step: 1, init: 3, plain: true },
  draw: (age) => {
    const selected = Math.max(0, Math.min(10, Math.round(age)));
    return {
      els: [
        T(266, 29, "Hayatta kalan birey sayısı", "c", { bold: true }),
        ...ticks.flatMap(count => [L(110, y(count), 480, y(count), { tone: "muted", thin: true }), T(77, y(count), displaySurvival.format(count), "c")]),
        L(110, 61, 110, 330),
        L(110, 330, 480, 330),
        L(x(selected), 60, x(selected), 330, { tone: "muted", dash: true }),
        ...[0, 2, 4, 6, 8, 10].map(ageTick => T(x(ageTick), 353, String(ageTick), "c")),
        T(296, 384, "Göreli yaş adımı", "c"),
        ...survivalTypes.flatMap((type, index) => [
          PL(survivalAges.map(ageStep => [x(ageStep), y(type.counts[ageStep])]), { open: true, bold: true, tone: tones[index], dash: index === 2 }),
          C(x(selected), y(type.counts[selected]), 6 + index * 2, { tone: tones[index], thin: true }),
          T(151 + index * 115, 415, type.label, "c", { tone: tones[index], bold: true }),
        ]),
      ],
      readout: [`Yaş adımı ${selected}. ${survivalTypes.map(type => `${type.label}: ${displaySurvival.format(type.counts[selected])}`).join(" · ")} birey.`],
    };
  },
});
