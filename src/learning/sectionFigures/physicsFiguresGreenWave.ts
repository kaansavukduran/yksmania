import { greenWaveArrival, greenWaveLeg, greenWaveSolutionTitle, greenWaveTarget, greenWaveTitle } from "../mebiGreenWave";
import { ball, circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function sign(): El[] {
  const position = v(0, 2.15);
  return [
    circle(position, .49, { tone: "warn", bold: true }),
    txt(position, String(greenWaveTarget), "c", { bold: true }),
    poly([v(-.97, 1.42), v(.97, 1.42), v(.97, 1), v(-.97, 1)], { tone: "c" }),
    txt(v(0, 1.2), "Yeşil dalga", "c", { tone: "c", small: true }),
    seg(v(0, 1), v(0, .05), { tone: "ink", thin: true }),
  ];
}

function draw(speed: number, step: number) {
  const light = step === 1 ? 1 : 0;
  const letter = light === 0 ? "B" : "C";
  const { distance, arrival, start, end, withinWindow } = greenWaveArrival(speed, light);
  const time = (seconds: number) => (seconds - start) * .28;
  const arrivalX = time(arrival);
  const begin = Math.min(-2.6, arrivalX - .75);
  const finish = Math.max(4, arrivalX + .75);

  return {
    els: [
      seg(v(-2.9, .18), v(2.9, .18), { tone: "ink", bold: true }),
      ...sign(),
      txt(v(-2.8, .4), "A", "n", { bold: true }),
      txt(v(2.8, .4), letter, "n", { bold: true }),
      txt(v(2.8, 1.3), `${distance} m`, "c", { small: true, tone: "b" }),
      vec(v(begin, -.92), v(finish, -.92), { tone: "ink", thin: true }),
      seg(v(0, -.92), v(time(end), -.92), { tone: "c", bold: true }),
      txt(v(time(3 + start), -.42), "Yeşil", "c", { tone: "c", small: true, bold: true }),
      txt(v(0, -1.22), `${start} s`, "sw", { small: true }),
      txt(v(time(end), -1.22), `${end} s`, "se", { small: true }),
      ball(v(arrivalX, -.92), .14, withinWindow ? "b" : "warn"),
      txt(v(arrivalX, -1.9), `Varış ${fmt(arrival, 2)} s`, "c", { small: true, bold: true }),
    ],
    readout: [
      `A–B ve B–C aralıkları ${greenWaveLeg} m. A’dan ${letter}’ye ${distance} m.`,
      `${letter} ışığı ${start}. saniyede yeşile geçer ve ${end}. saniyede kapanır.`,
      `Durmadan ${speed} km/sa ile varış ${fmt(arrival, 2)} s. ${withinWindow ? "Yeşil aralığında." : "Yeşil aralığının dışında."}`,
    ],
  };
}

export const greenWaveFigures = {
  [greenWaveTitle]: {
    caption: "İdeal güzergâhta sürati değiştir. Sonraki ışıklarda beklenen varış anının yeşil aralığa denk gelip gelmediğini oku.",
    alt: "70 yazılı yeşil dalga levhasının şeması, güzergâh ve seçili ışığın zaman çizgisi.",
    steps: ["B ışığı", "C ışığı"],
    param: { label: "Aracın sürati", min: 50, max: 70, step: 5, init: 70, unit: " km/sa" },
    draw,
  },
  [greenWaveSolutionTitle]: {
    caption: "60 km/sa ile C’ye varış 42 s. Bu anda yeşil aralık kapanmıştır.",
    alt: "C ışığının yeşil aralığı 36–42 saniye. Varış işareti kapanma sınırında.",
    draw: () => draw(60, 1),
  },
} satisfies Record<string, FigureDef>;
