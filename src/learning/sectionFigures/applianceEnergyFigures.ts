import { applianceEnergyExampleTitle, applianceEnergyTitle, applianceEnergyUse, applianceRows } from "../applianceEnergyUse";
import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { poly, seg, txt, v, type FigureDef, type Tone } from "./figureKit";

const zeroX = -3.83;
const zeroY = -2.31;
const x = (hours: number) => zeroX + hours * .296;
const y = (power: number) => zeroY + power * 2.34;

function axes() {
  return [
    seg(v(zeroX, zeroY), v(x(24) + .36, zeroY)),
    seg(v(zeroX, zeroY), v(zeroX, y(2) + .35)),
    txt(v(zeroX, y(2) + .75), "Güç (kW)", "c", { small: true }),
    txt(v(x(24) + .08, zeroY - 1.0), "Süre (saat)", "c", { small: true }),
    txt(v(zeroX, zeroY - .42), "0", "c", { small: true }),
    ...[6, 12, 18, 24].flatMap(hours => [
      seg(v(x(hours), zeroY), v(x(hours), zeroY - .14)),
      txt(v(x(hours), zeroY - .43), String(hours), "c", { small: true }),
    ]),
    ...[1, 2].flatMap(power => [
      seg(v(zeroX - .12, y(power)), v(zeroX, y(power))),
      txt(v(zeroX - .37, y(power)), String(power), "w", { small: true }),
    ]),
  ];
}

function panel(index: number, percent: number, tone: Tone) {
  const state = applianceEnergyUse(index, percent);
  return [
    ...(state.hours > 0 ? [poly([
      v(zeroX, zeroY), v(x(state.hours), zeroY), v(x(state.hours), y(state.power)), v(zeroX, y(state.power)),
    ], { fill: tone, tone })] : []),
    seg(v(zeroX, y(state.power)), v(x(24), y(state.power)), { tone, dash: true }),
  ];
}

export const applianceEnergyFigures = {
  [applianceEnergyTitle]: {
    caption: "Süreyi azaltınca alan küçülür. Alanı güç ile sürenin çarpımı olarak oku.",
    alt: "Sabit güç yatay çizgiyle, kullanım süresi dikdörtgen tabanıyla gösterilir. Dikdörtgenin alanı tüketilen enerjidir.",
    steps: applianceRows.map(({ name }) => name),
    param: { label: "Referans sürenin payı", unit: "%", min: 0, max: 100, step: 25, init: 100 },
    draw: (percent, step) => {
      const state = applianceEnergyUse(step, percent);
      return {
        els: [...panel(step, percent, "b"), ...axes()],
        readout: [`${applianceRows[step].name}. ${f(state.power)} kW × ${f(state.hours)} saat = ${f(state.energy)} kWh.`],
      };
    },
  },
  [applianceEnergyExampleTitle]: {
    caption: "İki cihazı aynı ölçekle sırayla incele. Buzdolabının alçak ve geniş alanı 7,2 kWh, fırının dar ve yüksek alanı 2 kWh.",
    alt: "Güç ve kullanım süresi eksenlerinde seçilen cihazın kWh alanı gösterilir.",
    steps: ["Buzdolabı", "Elektrikli fırın"],
    draw: (_, step) => {
      const state = applianceEnergyUse(step, 100);
      return {
        els: [...panel(step, 100, step === 0 ? "b" : "a"), ...axes()],
        readout: [
          `${applianceRows[step].name}: ${f(state.power)} kW × ${f(state.hours)} saat = ${f(state.energy)} kWh.`,
          "Buzdolabı 7,2 kWh. Fırın 2 kWh.",
        ],
      };
    },
  },
} satisfies Record<string, FigureDef>;
