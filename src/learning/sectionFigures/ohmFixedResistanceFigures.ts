import { meterResistanceOhms, sourceOhmPoints } from "../mebiOhmReadings";
import {
  fixedResistanceReading, formatOhmMeasurement, ohmFixedResistanceExampleTitle, ohmFixedResistanceTitle,
} from "../ohmFixedResistance";
import { pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

function draw(ordinal: number, axis: number) {
  const voltageAxis = axis === 0;
  const selected = fixedResistanceReading(ordinal);
  const points = sourceOhmPoints.map(point => voltageAxis ? point.voltage : point.current);
  const selectedValue = points[ordinal - 1];
  const height = (value: number) => value * (voltageAxis ? .52 : 2.08);
  const x = 2.8;
  const yMax = height(points[3]) + .71;
  return {
    els: [
      vec(v(0, 0), v(5.9, 0), { tone: "ink" }),
      vec(v(0, 0), v(0, yMax), { tone: "ink" }),
      txt(v(0, yMax + .28), voltageAxis ? "V (V)" : "I (A)", "ne", { small: true }),
      txt(v(6.2, -.38), "R (Ω)", "c", { small: true }),
      txt(v(x, -.48), "4", "c", { small: true, bold: true }),
      seg(v(x, 0), v(x, height(points[3]) + .27), { tone: "b", bold: true }),
      ...points.flatMap(value => [
        seg(v(0, height(value)), v(x, height(value)), { tone: "muted", dash: true, thin: true }),
        txt(v(-.14, height(value)), formatOhmMeasurement(value), "w", { small: true }),
        pt(v(x, height(value)), undefined, "n", value === selectedValue ? "a" : "b"),
      ]),
      txt(v(x + .46, height(selectedValue) + .04), voltageAxis ? `${selected.voltage} V` : `${formatOhmMeasurement(selected.current)} A`, "e", { small: true, bold: true, tone: "a" }),
    ],
    readout: [
      `Ölçüm ${ordinal}. ${selected.voltage} V ve ${formatOhmMeasurement(selected.current)} A.`,
      `Dört ölçümün yatay konumu R = ${meterResistanceOhms} Ω.`,
    ],
  };
}

export const ohmFixedResistanceFigures = {
  [ohmFixedResistanceTitle]: {
    caption: "Yatayda hep direnç var. Düşey ekseni ve vurgulanan ölçümü değiştir.",
    alt: "Dört ayrı ölçüm R eşittir 4 ohm hizasında. Düşey eksen gerilim olarak seçilirse 2, 4, 6 ve 8 volt, akım olarak seçilirse 0,5, 1, 1,5 ve 2 amper görülür.",
    steps: ["Gerilim–direnç", "Akım–direnç"],
    param: { label: "Ölçüm sırası", min: 1, max: 4, step: 1, init: 1, plain: true, once: true },
    draw,
  },
  [ohmFixedResistanceExampleTitle]: {
    caption: "Gerilim 2 V’den 8 V’ye çıkarken yatay direnç konumu 4 Ω kalır.",
    alt: "İlk ölçüm 2 volt, son ölçüm 8 volt. İkisi de yatay eksende 4 ohm noktasına hizalanır.",
    draw: () => draw(4, 0),
  },
} satisfies Record<string, FigureDef>;
