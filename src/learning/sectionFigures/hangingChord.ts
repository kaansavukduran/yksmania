import { circle, fmt, mid, pt, right, seg, txt, v, type El, type FigureDef } from "./figureKit";

const halfChord = 12;
export function hangingChord(drop: number) {
  const radius = (halfChord ** 2 + drop ** 2) / (2 * drop);
  return { halfChord, radius, centerToChord: radius - drop };
}

export const hangingChordFigure: FigureDef = {
  caption: "Her ayarda farklı bir yuvarlak plak seçilir. O plak, eşit uzunlukta düşey iplerle önce iki yerinden, sonra en üst noktasından asılır. İki taban arasındaki düşey farkı karşılaştır.",
  alt: "İlk görünümde aynı yuvarlak plak iki askıyla ve en üst çevre noktasından tek iple gösterilir. İkinci görünümde yatay kirişin yarısı, merkez dikmesi ve yarıçap bir dik üçgen oluşturur. Ölçüler şeklin altında da okunur.",
  steps: ["İki askıyı karşılaştır", "Dik üçgeni ve hesabı aç"],
  param: { label: "Plağın düşey inişi", min: 4, max: 12, step: 2, init: 8, unit: " cm" },
  draw: (drop, step) => {
    const { radius, centerToChord } = hangingChord(drop);
    const scale = 0.14;
    const p = (x: number, y: number) => v(x * scale, y * scale);
    const circleRadius = radius * scale;
    const m = p(0, 0);
    const a = p(-halfChord, 0);
    const b = p(halfChord, 0);
    const o = p(0, -centerToChord);

    if (step === 0) {
      const two = -25;
      const one = 25;
      const bottomTwo = -centerToChord - radius;
      const bottomOne = -2 * radius;
      return {
        els: [
          circle(p(two, -centerToChord), circleRadius, { tone: "a" }),
          circle(p(one, -radius), circleRadius, { tone: "b" }),
          seg(p(two - halfChord, 0), p(two + halfChord, 0), { tone: "a", bold: true }),
          seg(p(two - halfChord, 0), p(two - halfChord, 13), { tone: "ink" }),
          seg(p(two + halfChord, 0), p(two + halfChord, 13), { tone: "ink" }),
          seg(p(one, 0), p(one, 13), { tone: "ink" }),
          seg(p(two - halfChord - 3, 13), p(one + 9, 13), { tone: "muted" }),
          txt(p(two, 13), "İki ip", "n"),
          txt(p(one, 13), "Tek ip", "n"),
          seg(p(two, bottomTwo), p(0, bottomTwo), { tone: "a", dash: true }),
          seg(p(0, bottomOne), p(one, bottomOne), { tone: "b", dash: true }),
          seg(p(0, bottomOne), p(0, bottomTwo), { tone: "c", bold: true }),
          txt(p(0, bottomOne - 1), `${drop} cm iniş`, "s", { tone: "c" }),
        ],
        readout: [
          "İki bağlantı arası 24 cm. İp uzunluğu ve tavandaki yükseklik her iki durumda aynı.",
          `Tek ipte plağın en alt noktası ${drop} cm daha aşağıda.`,
        ],
      };
    }

    const els: El[] = [
      circle(o, circleRadius, { tone: "ink" }),
      seg(a, b, { tone: "a", bold: true }),
      seg(o, b, { tone: "b" }),
      pt(a, "A", "nw"),
      pt(b, "B", "ne"),
      pt(m, centerToChord === 0 ? "H = O" : "H", "n"),
      txt(mid(m, b), "12 cm", "n", { tone: "a" }),
    ];
    if (centerToChord > 0) {
      els.push(
        pt(o, "O", "sw"),
        seg(o, m, { tone: "c", dash: true }),
        right(m, o, b, "c"),
        txt(mid(o, m), `d = ${fmt(centerToChord)}`, "w", { tone: "c" }),
        txt(mid(o, b), `r = ${fmt(radius)}`, "se", { tone: "b" }),
      );
    }
    return {
      els,
      readout: [
        `Kirişin yarısı 12 cm. Merkezle kiriş arası d = r − ${drop}.`,
        `Pisagor: r² = 12² + (r − ${drop})². Yarıçap r = (144 + ${drop}²)/(2 × ${drop}) = ${fmt(radius)} cm.`,
        ...(centerToChord === 0 ? ["Merkez kirişin üzerinde. Kiriş çap, yarısı yarıçap olur."] : [`Merkezle kiriş arası ${fmt(centerToChord)} cm.`]),
      ],
    };
  },
};
