import { atmosphereReadings } from "../mebiBarometerReadings";
import { waterInstrumentReading } from "../pressureInstruments";
import { fmt, poly, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

export const pressureInstrumentFigure = {
  caption: "Yükselen altimetrede hava basıncı örnek olarak azalır. Su altında derinliği değiştir ve ölçülen farkı izle.",
  alt: "Solda 0 ve 1500 metre hava basıncı örnekleri, sağda su yüzeyi ve derinliği değişen sensör. Basınçlar iki ortamda farklı yönde değişiyor.",
  param: { label: "Su derinliği", unit: " m", min: 0, max: 24, step: 3, init: 12 },
  draw: (depth) => {
    const [low, high] = atmosphereReadings;
    const { gauge, surface, absolute } = waterInstrumentReading(depth);
    const surfaceY = 2.55;
    const sensorY = surfaceY - depth * .086;
    return {
      els: [
        seg(v(.24, .62), v(2.55, .62), { tone: "a" }),
        seg(v(.24, 2.34), v(2.55, 2.34), { tone: "a", dash: true }),
        vec(v(.43, .69), v(.43, 2.26), { tone: "c", bold: true }),
        txt(v(1.54, 2.61), `${fmt(high.altitude)} m`, "c", { small: true }),
        txt(v(1.59, 1.95), `${high.pressure} mmHg`, "c", { small: true }),
        txt(v(1.54, .97), `${low.altitude} m`, "c", { small: true }),
        txt(v(1.59, .27), `${low.pressure} mmHg`, "c", { small: true }),
        txt(v(1.42, 3.14), "Hava", "c", { small: true, bold: true }),
        poly([v(3.32, .28), v(6.3, .28), v(6.3, surfaceY), v(3.32, surfaceY)], { fill: "b", tone: "b" }),
        seg(v(3.32, surfaceY), v(6.3, surfaceY), { tone: "b", bold: true }),
        txt(v(4.82, 3.14), "Su", "c", { small: true, bold: true }),
        txt(v(4.69, surfaceY + .32), "Yüzey", "c", { small: true }),
        ...(depth > 0 ? [vec(v(3.84, surfaceY - .11), v(3.84, sensorY), { tone: "c", dash: true })] : []),
        pt(v(4.47, sensorY), undefined, "c", "a"),
        txt(v(5.51, sensorY), `${fmt(depth)} m`, "c", { small: true }),
      ],
      readout: [
        `Hava örnekleri: ${low.altitude} m’de ${low.pressure} mmHg, ${fmt(high.altitude)} m’de ${high.pressure} mmHg.`,
        `Tatlı suda ${fmt(depth)} m derinlik: ${fmt(gauge)} kPa su katkısı. ${surface} kPa yüzey basıncıyla toplam ${fmt(absolute)} kPa.`,
      ],
    };
  },
} satisfies FigureDef;
