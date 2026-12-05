import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, fmt, pol, poly, pt, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const triangleTrigSignsTitle = "Çemberde sinüs ve kosinüsün işareti";

const exact = new Map<number, readonly [string, string]>([
  [0, ["1", "0"]],
  [30, ["√3/2", "1/2"]],
  [45, ["√2/2", "√2/2"]],
  [60, ["1/2", "√3/2"]],
  [90, ["0", "1"]],
]);

function formattedRatio(value: number) {
  const rounded = Math.round(value * 1000) / 1000;
  return `${Math.abs(value - rounded) < 1e-9 ? "=" : "≈"} ${fmt(rounded, 3)}`;
}

function angleReadout(degrees: number, x: number, y: number) {
  const sharp = degrees > 90 ? 180 - degrees : degrees;
  const known = exact.get(sharp);
  const cosine = known ? (x < -1e-10 ? "−" : "") + known[0] : `yaklaşık ${fmt(x, 3)}`;
  const sine = known?.[1] ?? `yaklaşık ${fmt(y, 3)}`;
  const tan = degrees === 90 ? "tan tanımsız, çünkü x = 0." : `tan = y/x ${formattedRatio(y / x)}.`;
  const cot = degrees === 0 || degrees === 180 ? "cot tanımsız, çünkü y = 0." : `cot = x/y ${formattedRatio(x / y)}.`;
  return [
    `${degrees}° için x = cos = ${cosine} ve y = sin = ${sine}.`,
    tan,
    cot,
  ];
}

export const triangleTrigSignsFigure: FigureDef = {
  caption: "Açıyı sağa bakan x ekseninden başlayarak ölç. P’nin yatay konumu kosinüsü, düşey konumu sinüsü gösterir.",
  alt: "Birim yarıçaplı çember ve dik eksenler. P, 0 ile 180 derece arasında üst yarıda ilerler. Kesikli çizgiler P’nin iki eksene izdüşümünü gösterir.",
  param: { label: "Merkez açısı", min: 0, max: 180, step: 15, init: 150, unit: "°", plain: true },
  draw: (degrees) => {
    const x = degrees === 90 ? 0 : Math.cos(degrees * Math.PI / 180);
    const y = degrees === 0 || degrees === 180 ? 0 : Math.sin(degrees * Math.PI / 180);
    const O = v(0, 0), P = v(x, y);
    return {
      els: [
        circle(O, 1, { tone: "muted", thin: true }),
        vec(v(-1.22, 0), v(1.24, 0), { tone: "ink", thin: true }),
        vec(v(0, -1.17), v(0, 1.25), { tone: "ink", thin: true }),
        seg(O, P, { tone: "a", bold: true }),
        seg(P, v(x, 0), { tone: "b", dash: true }),
        seg(P, v(0, y), { tone: "c", dash: true }),
        ...(degrees > 0 ? [poly(Array.from({ length: 22 }, (_, i) => pol(0.28, degrees * i / 21)), { tone: "a", bold: true, open: true })] : []),
        pt(P, "P", x < 0 ? "nw" : "ne", "a"),
        txt(v(-0.12, -0.15), "O", "w", { small: true }),
        txt(v(1.29, 0), "x", "e", { small: true }),
        txt(v(0.08, 1.31), "y", "e", { small: true }),
        txt(v(-1.5, -1.27), " ", "c"),
        txt(v(1.5, 1.53), " ", "c"),
      ],
      readout: angleReadout(degrees, x, y),
    };
  },
};

const signExample: WorkedExample = {
  title: "150°’nin sinüs ve kosinüs işaretini bul",
  prompt: "Birim çemberde açı 150°. Sinüs ve kosinüsün işaretleri ile değerleri nedir? 90° için tanjant neden hesaplanamaz?",
  strategy: "Önce noktanın sağda mı solda mı ve yatay eksenin üstünde mi olduğunu belirle. Sonra 30°’lik yardımcı üçgenin oranlarını kullan.",
  steps: [
    { label: "Noktanın yerini oku", explanation: "150°’de P sol üsttedir. Yatay değer negatiftir, düşey değer pozitiftir.", figureTitle: triangleTrigSignsTitle },
    { label: "30°’lik oranları taşı", expression: "sin 150° = 1/2, cos 150° = −√3/2", explanation: "30° ile 150° aynı düşey konumu paylaşır. Yatay konumun işareti tersine döner." },
    { label: "90°’de paydayı kontrol et", expression: "tan 90° = sin 90° / cos 90°", explanation: "P dikey eksen üzerindedir. Kosinüs sıfır olduğu için tanjant tanımsızdır." },
  ],
  answer: "Sinüs 1/2, kosinüs −√3/2. 90°’de tanjant tanımsızdır.",
  check: "(1/2)² + (−√3/2)² = 1. P, birim çember üzerindedir.",
  pitfall: "Yardımcı üçgenin pozitif kenar uzunluğunu, soldaki noktanın yatay koordinatı yerine yazmak.",
};

export const triangleTrigSignsSupplement = {
  title: triangleTrigSignsTitle,
  figureTitle: triangleTrigSignsTitle,
  appendSection: true as const,
  paragraphs: [
    "Dik bir üçgende seçilen dar açıya göre karşı ve komşu kenar değişir. 3–4–5 üçgeninde 3’ün karşısındaki açı için sinüs 3/5, kosinüs 4/5, tanjant 3/4 ve kotanjant 4/3’tür.",
    "Daha büyük açının oranlarını okumak için pozitif x ekseninden çember üzerinde dön. P’nin x konumu kosinüs, y konumu sinüstür. P, 0° ile 180° arasında üst yarıda kalır. 90°’den sonra sola geçer, x değeri negatif olur.",
  ],
  summary: "Birim çemberde P = (cos, sin). 150° için P = (−√3/2, 1/2). 90°’de kosinüs sıfır ve tanjant tanımsız.",
  table: {
    headers: ["Oran", "3’ün karşısı", "4’ün karşısı"],
    rows: [["Sinüs", "3/5", "4/5"], ["Kosinüs", "4/5", "3/5"], ["Tanjant", "3/4", "4/3"], ["Kotanjant", "4/3", "3/4"]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [signExample],
};
