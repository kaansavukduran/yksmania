import { celsiusMaximum, celsiusMinimum, compressionModel, kelvinFromCelsius, kelvinText } from "../mebiGasMeasurements";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

const cylinderWidth = 1.58;
const maximumPistonHeight = 2.72;

function cylinder(x: number, relativeVolume: number): El[] {
  const { relativeStartVolume, initialParticles } = compressionModel;
  const h = maximumPistonHeight * relativeVolume / relativeStartVolume;
  const els: El[] = [
    poly([v(x, 3.0), v(x, 0), v(x + cylinderWidth, 0), v(x + cylinderWidth, 3.0)], { tone: "ink", open: true }),
    seg(v(x - 0.03, h), v(x + cylinderWidth + 0.03, h), { tone: "a", bold: true }),
    seg(v(x + cylinderWidth / 2, h), v(x + cylinderWidth / 2, 3.25), { tone: "a" }),
  ];
  for (let token = 0; token < initialParticles; token++) {
    const column = token % 3;
    const row = Math.floor(token / 3);
    const y = 0.17 + (row + 0.5) * (h - 0.31) / 4;
    els.push(circle(v(x + 0.28 + column * 0.51, y), 0.07, { fill: "c", tone: "c" }));
  }
  return els;
}

export const mebiGasCompressionFigure: FigureDef = {
  caption: "Sürgüyle sağ silindirdeki gazın hacmini değiştir. Sıcaklık sabit ve iki silindirde de aynı sayıda tanecik var.",
  alt: "İki kapalı silindirde eşit sayıda nokta var. Sağ pistonun yüksekliği seçilen hacimle orantılıdır. Piston indikçe aynı gaz tanecikleri daha küçük hacme sığar.",
  param: { label: "Hacim", min: 1, max: compressionModel.relativeStartVolume, step: 0.25, init: 1.5, unit: " V" },
  draw: (volume) => {
    const initial = compressionModel.relativeStartVolume;
    const ratio = initial / volume;
    return {
      els: [
        ...cylinder(0, initial), ...cylinder(3.0, volume),
        vec(v(1.94, 1.64), v(2.65, 1.64), { tone: "warn", bold: true }),
        txt(v(0.79, -0.13), `${initial}V`, "s", { small: true, bold: true }),
        txt(v(3.79, -0.13), `${kelvinText.format(volume)}V`, "s", { small: true, bold: true }),
        ...pad(-0.42, 3.65, 5.0, -0.77),
      ],
      readout: [
        `İki durumda da ${compressionModel.initialParticles} tanecik var. Hacim ${initial}V → ${kelvinText.format(volume)}V.`,
        `Tanecik yoğunluğu ve ideal gaz basıncı ilk değerin ${kelvinText.format(ratio)} katı. T ve n sabit.`,
      ],
    };
  },
};

const yAt = (celsius: number) => 0.55 + celsius * 0.023;

export const mebiPairedThermometerFigure: FigureDef = {
  caption: "Sürgüyle sıcaklığı değiştir. İki ölçek aynı fiziksel sıcaklığı gösterir. Derece Celsius ve Kelvin adım büyüklükleri eşittir.",
  alt: "Solda Celsius, sağda Kelvin ölçeği var. 0 °C ile 273,15 K, 100 °C ile 373,15 K aynı yatay çizgilerde. Hareketli gösterge iki ölçekte aynı yükseklikte kalır.",
  param: { label: "Sıcaklık", min: celsiusMinimum, max: celsiusMaximum, step: 5, init: 25, unit: " °C" },
  draw: (celsius) => {
    const k = kelvinFromCelsius(celsius);
    const left = 1.3;
    const right = 4.7;
    const selected = yAt(celsius);
    const els: El[] = [];
    for (const x of [left, right]) {
      els.push(seg(v(x, 0.28), v(x, 3.1), { tone: "muted", bold: true }), seg(v(x, 0.28), v(x, selected), { tone: "a", bold: true }));
      els.push(circle(v(x, 0.21), 0.13, { tone: "a", fill: "a" }));
    }
    for (const reference of [celsiusMinimum, celsiusMaximum]) {
      const y = yAt(reference);
      els.push(seg(v(left - 0.13, y), v(right + 0.13, y), { tone: "muted", dash: true, thin: true }));
      els.push(txt(v(left - 0.22, y), `${reference} °C`, "w", { small: true }));
      els.push(txt(v(right + 0.22, y), `${kelvinText.format(kelvinFromCelsius(reference))} K`, "e", { small: true }));
    }
    els.push(seg(v(left, selected), v(right, selected), { tone: "c", bold: true }));
    els.push(circle(v(left, selected), 0.085, { tone: "c", fill: "c" }), circle(v(right, selected), 0.085, { tone: "c", fill: "c" }));
    els.push(txt(v(left, 3.35), "Celsius", "n", { small: true, bold: true }), txt(v(right, 3.35), "Kelvin", "n", { small: true, bold: true }));
    els.push(...pad(-0.2, 3.91, 6.8, -0.25));
    return {
      els,
      readout: [`${celsius} °C = ${kelvinText.format(k)} K. K için derece simgesi kullanılmaz.`],
    };
  },
};
