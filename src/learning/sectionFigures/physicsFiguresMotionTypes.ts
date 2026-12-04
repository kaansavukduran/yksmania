import { motionSample, motionTypeNames, motionTypesSolutionTitle, motionTypesTitle, rotationPeriod, stringPeriod, translationSpeed } from "../mebiMotionTypes";
import { ball, circle, fmt, pol, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

function train(travel: number): El[] {
  const x = -2.8 + travel;
  return [
    seg(v(-4.3, -.42), v(4.1, -.42), { tone: "ink", bold: true }),
    seg(v(-4.3, -.64), v(4.1, -.64), { tone: "ink", thin: true }),
    poly([v(x - .75, -.08), v(x + .52, -.08), v(x + .96, .26), v(x + .48, .76), v(x - .75, .76)], { tone: "b", fill: "b" }),
    ball(v(x - .46, -.19), .17, "ink"),
    ball(v(x + .43, -.19), .17, "ink"),
    seg(v(-2.8, -.45), v(-2.8, .98), { tone: "c", dash: true }),
    txt(v(-2.8, 1.22), "Başlangıç", "c", { small: true }),
    txt(v(x, -.99), `x − x₀ = ${fmt(travel, 2)} m`, "c", { bold: true }),
  ];
}

function wheel(angle: number): El[] {
  const radius = 1.65;
  const origin = v(0, 2.18);
  const els: El[] = [
    poly([v(-.87, -.25), v(.87, -.25), origin], { tone: "ink", open: true, bold: true }),
    circle(origin, radius, { tone: "b" }),
    ball(origin, .12, "ink"),
    txt(v(0, 4.42), `Açı ${fmt(angle, 2)}°`, "c", { bold: true }),
  ];
  for (let i = 0; i < 6; i++) {
    const [x, y] = pol(radius, angle + 60 * i, origin);
    const tone = i === 0 ? "c" : "muted";
    els.push(seg(origin, v(x, y), { tone, thin: true }));
    els.push(poly([v(x - .24, y), v(x + .24, y), v(x + .24, y - .35), v(x - .24, y - .35)], { tone, fill: tone }));
  }
  return els;
}

function drawString(midpoint: number): El[] {
  const length = 7;
  const curve = Array.from({ length: 33 }, (_, i) => {
    const f = i / 32;
    return v(length * (f - .5), 1.24 * midpoint * Math.sin(Math.PI * f));
  });
  return [
    seg(v(-3.5, 0), v(3.5, 0), { tone: "ink", dash: true }),
    poly(curve, { tone: "c", open: true, bold: true }),
    ball(v(-3.5, 0), .13, "ink"),
    ball(v(3.5, 0), .13, "ink"),
    ball(v(0, 1.24 * midpoint), .1, "c"),
    txt(v(0, 1.97), `Orta nokta: ${fmt(midpoint, 2)}A`, "c", { bold: true }),
  ];
}

function motionFrame(time: number, step: number) {
  const { travel, angle, midpoint } = motionSample(time);
  const scenes = [
    () => ({
      els: train(travel),
      readout: [`Tren, ${fmt(time, 2)} s içinde ${fmt(travel, 2)} m ötelenir. Modelde gövdenin her noktası ${fmt(translationSpeed)} m/s ile sağa gider.`],
    }),
    () => ({
      els: wheel(angle),
      readout: [`Dönme dolabın açısı ${fmt(angle, 2)}°. Merkez sabit, kabinlerin merkeze uzaklığı aynı. Tam tur ${rotationPeriod} s.`],
    }),
    () => ({
      els: drawString(midpoint),
      readout: [`Telin orta noktası denge çizgisine göre ${fmt(midpoint, 2)}A konumunda. Uçlar sabit. Örnek bir tam salınım ${stringPeriod} s alır.`],
    }),
  ];
  return scenes[step]();
}

export const motionTypeFigures = {
  [motionTypesTitle]: {
    caption: "Tren, dönme dolap ve teli seç. Zamanı değiştirip hangi noktanın yerinde kaldığını izle. Süreler öğretim için seçildi.",
    alt: "Zamana bağlı üç hareket modeli: doğrusal yol, sabit merkez etrafında dönen kabinler ve sabit uçlu tel.",
    steps: [...motionTypeNames],
    param: { label: "Zaman", min: 0, max: 4, step: .25, init: .5, unit: " s" },
    draw: motionFrame,
  },
  [motionTypesSolutionTitle]: {
    caption: "Seçili kabin merkez çevresinde 90° yer değiştirdi. Merkeze uzaklığı aynı.",
    alt: "Dönme dolap görünüşünde vurgulu kabin merkezin üstündedir. Dönüş açısı 90 derece.",
    draw: () => motionFrame(2, 1),
  },
} satisfies Record<string, FigureDef>;
