import { headspaceTemperatures, vaporHeadspace } from "../mebiVaporHeadspace";
import { circle, fmt, poly, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

export const vaporHeadspaceFigure = {
  caption: "Dolu noktalar su buharını, boş halkalar kuru havayı gösterir. Nokta sayıları karşılaştırma için ölçeklendi.",
  alt: "Kapalı kapta su altta, doygun buhar üstte. İkinci adımda üst boşlukta kuru hava da var. Gösterge üstteki gazların toplam basıncını okuyor.",
  steps: ["Su ve buharı", "Su, buhar ve hava"],
  param: { label: "Sıcaklık", unit: " °C", min: 25, max: 50, step: 25, init: 25 },
  draw: (temperature, step) => {
    const selected = temperature === 25 ? headspaceTemperatures[0] : headspaceTemperatures[1];
    const { water, air, total } = vaporHeadspace(selected, step === 1);
    const baseDensity = vaporHeadspace(25, false).water / 298.15;
    const count = Math.round(5 * (water / (selected + 273.15)) / baseDensity);
    const gauge = v(2.65, 3.62);
    const needle = Math.PI * (1.22 - total / 108);
    return {
      els: [
        poly([v(0, 0), v(5.3, 0), v(5.3, 2.98), v(0, 2.98)], { tone: "ink", fill: "muted" }),
        poly([v(0, 0), v(5.3, 0), v(5.3, 1.03), v(0, 1.03)], { tone: "b", fill: "b" }),
        seg(v(0, 1.03), v(5.3, 1.03), { tone: "b", bold: true }),
        txt(v(2.65, .53), "Sıvı su", "c", { small: true, bold: true }),
        ...Array.from({ length: count }, (_, index) => pt(
          v(.48 + (index % 6) * .82, 1.39 + Math.floor(index / 6) * .48),
          undefined, "c", "c",
        )),
        ...(step === 1 ? Array.from({ length: 6 }, (_, index) => pt(
          v(.87 + (index % 3) * 1.64, 1.64 + Math.floor(index / 3) * .8), undefined, "c", "ink", true,
        )) : []),
        seg(v(2.65, 2.98), v(2.65, 3.23), { tone: "ink" }),
        circle(gauge, .39, { tone: "ink" }),
        vec(gauge, v(gauge[0] + .29 * Math.cos(needle), gauge[1] + .29 * Math.sin(needle)), { tone: "a" }),
        txt(v(2.65, 4.22), `Toplam ${fmt(total, 2)} kPa`, "c", { small: true, bold: true }),
      ],
      readout: [
        `${selected} °C. Su buharı ${fmt(water, 2)} kPa. Kuru hava ${fmt(air, 2)} kPa.`,
        `Gösterge toplamı ${fmt(total, 2)} kPa.`,
      ],
    };
  },
} satisfies FigureDef;
