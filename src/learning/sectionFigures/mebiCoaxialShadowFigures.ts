import { coaxialShadowAt, coaxialShadowCases, coaxialShadowExampleTitle, coaxialShadowTitle } from "../mebiCoaxialShadow";
import { C, L, T, mk } from "./biologyFigures060Kit";

const display = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function shadows(change: number, step: number) {
  const reading = coaxialShadowAt(step, change);
  const originY = 147;
  const xScale = 29;
  const discX = 267 + reading.discShift * xScale;
  const yScale = 19;
  const k = discX - reading.kToDisc * xScale;
  const l = discX - reading.lToDisc * xScale;
  const screen = 383 + reading.screenShift * xScale;
  return {
    els: [
      T(266, 30, "Yandan görünüş", "c", { bold: true }),
      L(38, originY, 476, originY, { tone: "muted", dash: true }),
      ...[-1, 1].flatMap(direction => [
        L(k, originY, screen, originY + direction * reading.kRadius * yScale, { tone: "a" }),
        L(l, originY, screen, originY + direction * reading.lRadius * yScale, { tone: "b", dash: true }),
      ]),
      C(k, originY, 5, { tone: "a", fill: "a" }),
      C(l, originY, 5, { tone: "b", fill: "b" }),
      T(k, 188, "K", "c", { bold: true, tone: "a" }),
      T(l, 188, "L", "c", { bold: true, tone: "b" }),
      L(discX, originY - yScale, discX, originY + yScale, { tone: "ink", bold: true }),
      T(discX, 198, "Disk", "c", { bold: true }),
      L(screen, 46, screen, 242, { tone: "ink", bold: true }),
      T(screen, 258, "Perde", "c", { bold: true }),
      T(266, 290, "Perdenin önden görünüşü", "c", { bold: true }),
      C(164, 378, reading.lRadius * 14, { tone: "b", fill: "b" }),
      C(164, 378, reading.kRadius * 14, { tone: "ink", fill: "ink" }),
      T(373, 356, "Tam gölge yarıçapı", "c"),
      T(373, 381, `${display(reading.kRadius)} m`, "c", { bold: true }),
      T(373, 415, "Dış yarıçap", "c"),
      T(373, 440, `${display(reading.lRadius)} m`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `K–disk ${reading.kToDisc} m. L–disk ${reading.lToDisc} m. Disk–perde ${reading.discToScreen} m.`,
      `K’nın gölge yarıçapı ${display(reading.kRadius)} m. L’nin gölge yarıçapı ${display(reading.lRadius)} m. İç daireye hiçbir kaynak, halkaya yalnız K ulaşır.`,
    ],
  };
}

export const mebiCoaxialShadowFigures = {
  [coaxialShadowTitle]: mk({
    caption: "Hangi uzaklığı değiştireceğini seç. Yandan çizimde iki kaynağın kenar ışınlarını, altta gölgelerin ortak merkezini izle.",
    alt: "Aynı doğru üzerinde iki noktasal kaynak, arkasında opak disk ve perde. K’nın iki sınırı düz, L’ninkiler kesik çizgidir. Perdeye önden bakınca tam gölge iç daire, yarı gölge dış halkadır.",
    steps: coaxialShadowCases.map(({ label }) => label),
    param: { label: "Uzaklık değişiminin büyüklüğü", min: 0, max: 2, step: 0.5, init: 0, unit: " m" },
    h: 477,
    draw: shadows,
  }),
  [coaxialShadowExampleTitle]: mk({
    caption: "K uzakta olduğu için küçük gölgeyi oluşturur. İki gölgenin kesişimi K’nın oluşturduğu iç dairedir.",
    alt: "Perdenin iç dairesi K’nın gölgesidir. L’nin daha geniş gölgesi çevresinde bir halka bırakır.",
    h: 477,
    draw: () => shadows(0, 0),
  }),
};
