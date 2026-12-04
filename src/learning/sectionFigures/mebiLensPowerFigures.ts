import { lensIndex, lensPowerAt, lensPowerModes, lensPowerSolutionTitle, lensPowerTitle } from "../mebiLensPower";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

function lens(radius: number, step: number) {
  const { shape, medium, focus } = lensPowerAt(radius, step);
  const cx = 266, cy = 250, xScale = 6, yScale = 13;
  const x = (n: number) => cx + xScale * n;
  const y = (n: number) => cy - yScale * n;
  const fmt = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const edgeHeight = 4.2;
  const sag = (height: number) => radius - Math.sqrt(radius ** 2 - height ** 2);
  const thickness = (height: number) => shape > 0 ? 0.42 + sag(edgeHeight) - sag(height) : 0.42 + sag(height);
  const profile = [-1, 1].flatMap(side => Array.from({ length: 41 }, (_, i) => {
    const h = side * edgeHeight * (1 - 2 * i / 40);
    return [x(side * thickness(h)), y(h)] as [number, number];
  }));
  const positive = focus !== null && focus > 0;
  const extent = positive ? Math.max(20, focus + 4) : 20;
  const focusPoints = focus === null ? [] : [focus, -focus];
  const rays = [-2.5, 2.5].flatMap(height => {
    const out = focus === null ? height : height * (1 - extent / focus);
    return [
      A(x(-31), y(height), cx, y(height), "a"),
      A(cx, y(height), x(extent), y(out), "b", { bold: true }),
      ...(focus !== null && focus < 0 ? [L(cx, y(height), x(focus), cy, { tone: "b", dash: true })] : []),
    ];
  });
  return {
    els: [
      T(cx, 25, shape > 0 ? "İnce kenarlı mercek" : "Kalın kenarlı mercek", "c", { bold: true }),
      T(cx, 63, `Çevre indisi: ${fmt(medium)}`, "c", { bold: true }),
      L(x(-37), cy, x(37), cy, { tone: "muted", dash: true }),
      PL(profile, { tone: "ink", fill: "b", bold: true }),
      ...rays,
      C(cx, cy, 3, { tone: "ink", fill: "ink" }),
      ...focusPoints.map(pos => C(x(pos), cy, 4, { tone: pos === focus ? "b" : "ink", fill: pos === focus ? "b" : "ink" })),
      ...focusPoints.map(pos => T(x(pos), cy + 44, "F", "c", { bold: true })),
      T(cx, cy + 44, "O", "c", { bold: true }),
      T(cx, 422, focus === null ? "Işınlar paralel kalır" : `Odak uzaklığı: ${fmt(Math.abs(focus))} cm`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Çevre indisi ${fmt(medium)}. Mercek indisi ${fmt(lensIndex)}.`,
      focus === null ? "Sonlu odak yok. Paralel ışınlar paralel kalır." :
        `${positive ? "Işınlar arkadaki gerçek odakta" : "Geri uzantılar öndeki sanal odakta"} buluşur. Odak uzaklığı ${fmt(Math.abs(focus))} cm.`,
    ],
  };
}

export const lensPowerFigures = {
  [lensPowerTitle]: mk({
    caption: "Eğrilik yarıçapını veya çevreyi değiştir. F odakları, O optik merkezi gösterir. Düşey boylar okunabilsin diye büyütülmüştür.",
    alt: "İnce mercek yaklaşımında paralel gelen iki ışın. İndis ve eğrilik değişince ışınlar arka odakta birleşir, paralel kalır veya ön odaktan geliyormuş gibi ayrılır.",
    steps: lensPowerModes.map(mode => mode.label),
    param: { label: "Eğrilik yarıçapı", min: 10, max: 16, step: 2, init: 12, unit: " cm" },
    h: 452,
    draw: lens,
  }),
  [lensPowerSolutionTitle]: mk({
    caption: "Çevre indisi 1,2 iken paralel ışınlar merceğin arkasında 24 cm’de buluşur.",
    alt: "İki paralel ışın merceğin arkasındaki 24 santimetre uzaklıktaki odakta birleşiyor.",
    h: 452,
    draw: () => lens(12, 1),
  }),
};
