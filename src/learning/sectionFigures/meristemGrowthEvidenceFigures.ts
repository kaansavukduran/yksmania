import { arrow, box, pad } from "./biologyFigures059Kit";
import { circle, poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

const anatomySteps = [
  { label: "Kök ve sürgün", text: "Kök su ve mineral alır. Sürgün sistemi gövde, yaprak, çiçek ve meyveyi taşır." },
  { label: "Uç meristemler", text: "Sürgün ucu gövdenin uzamasına katkı verir. Kök ucu meristemi kaliptranın gerisinde yer alır ve kökün uzamasına katkı verir." },
  { label: "Yanal meristem", text: "Örnekte odunsu gövdenin dışa doğru çapı artabilir. Uç ve yanal büyüme aynı bitkide birlikte görülebilir." },
] as const;

export const plantSystemsFigure: FigureDef = {
  caption: "Şemada bitkinin organlarını, sonra uzama ve kalınlaşma bölgelerini seç.",
  alt: "Bir çiçekli bitkinin toprak çizgisi üstünde gövde, yaprak, meyve ve çiçek; altında dallanan kökler bulunur. İkinci adım uçları, üçüncü adım gövdenin yan büyümesini gösterir.",
  steps: anatomySteps.map(({ label }) => label),
  draw: (_value, step) => {
    const leaves: El[] = [[0, 1.63, -1], [0.06, 1.22, 1], [0, 0.65, -1]].map(([x, y, direction]) =>
      poly([v(x, y), v(x + 0.64 * direction, y + 0.37), v(x + 1.19 * direction, y + 0.22),
        v(x + 0.79 * direction, y - 0.12), v(x + 0.31 * direction, y - 0.11)], { tone: "a", fill: "a", smooth: true })
    );
    const roots: El[] = [[-0.50, -1.15, -1.25, -1.55], [0.60, -1.18, 1.25, -1.70], [-0.34, -1.70, -0.76, -2.15]]
      .map(([x, y, endX, endY]) => poly([v(0, y + 0.35), v(x, y), v(endX, endY)], { tone: "warn", open: true }));
    const els: El[] = [
      ...pad(v(-4.9, -2.96), v(4.9, 3.21)),
      seg(v(-4.5, -0.57), v(4.5, -0.57), { tone: "muted", dash: true }),
      seg(v(0, -0.60), v(0, 2.28), { tone: "a", bold: true }),
      poly([v(0, -0.60), v(0, -1.40), v(0.21, -2.16), v(0.12, -2.52)], { tone: "warn", bold: true, open: true }),
      ...roots,
      ...leaves,
      seg(v(0.06, 1.22), v(1.56, 1.06), { tone: "a" }),
      circle(v(1.56, 0.89), 0.24, { tone: "warn", fill: "warn" }),
      ...[v(-0.15, 2.38), v(0.15, 2.38), v(0, 2.55)].map(petal => circle(petal, 0.16, { tone: "b", fill: "b" })),
    ];
    if (step === 0) {
      els.push(
        txt(v(-3.34, 2.0), "Sürgün sistemi", "c", { bold: true }),
        txt(v(-3.34, -1.13), "Kök sistemi", "c", { bold: true }),
        txt(v(2.56, 2.46), "Çiçek", "e", { small: true }),
        seg(v(0.44, 2.39), v(2.36, 2.46), { tone: "muted" }),
        txt(v(2.56, 1.62), "Yaprak", "e", { small: true }),
        seg(v(0.95, 1.44), v(2.36, 1.62), { tone: "muted" }),
        txt(v(2.56, 0.89), "Meyve", "e", { small: true }),
        seg(v(1.83, 0.89), v(2.36, 0.89), { tone: "muted" }),
        txt(v(2.56, 0.10), "Gövde", "e", { small: true }),
        seg(v(0.18, 0.16), v(2.36, 0.10), { tone: "muted" }),
      );
    } else if (step === 1) {
      els.push(
        txt(v(-2.49, 2.70), "Sürgün ucu", "c", { tone: "b", bold: true }),
        arrow(v(-1.14, 2.67), v(-0.25, 2.58), "b"),
        txt(v(-2.60, -2.41), "Kök ucu", "c", { tone: "b", bold: true }),
        arrow(v(-1.26, -2.41), v(-0.14, -2.31), "b"),
      );
    } else {
      els.push(
        txt(v(2.42, -1.36), "Yanal meristem", "c", { tone: "b", bold: true }),
        arrow(v(-0.13, -0.06), v(-1.19, -0.06), "b", { bold: true }),
        arrow(v(0.13, -0.06), v(1.19, -0.06), "b", { bold: true }),
        seg(v(0.71, -0.26), v(1.88, -1.11), { tone: "muted" }),
      );
    }
    return { els, readout: [anatomySteps[step].text] };
  },
};

const tissueRows = [
  { source: "Protoderma", tissue: "Örtü doku", tone: "a" },
  { source: "Temel meristem", tissue: "Temel doku", tone: "b" },
  { source: "Prokambiyum", tissue: "İletim doku", tone: "warn" },
] as const satisfies readonly { source: string; tissue: string; tone: Tone }[];

export const primaryTissuesFigure: FigureDef = {
  caption: "Şemada bölünme, büyüme ve farklılaşmayı adım adım izle.",
  alt: "Uç meristemde bir hücre bölünür; bir hücre meristemde kalır, diğer hücre büyüyüp birincil doku yollarına katılabilir. Son adımda üç ana doku yolu görülür.",
  steps: ["Bölünme", "Büyüme", "Farklılaşma"],
  draw: (_value, step) => {
    const bounds = pad(v(-4.99, -2.64), v(4.99, 2.70));
    if (step === 2) {
      return {
        els: [
          ...bounds,
          ...tissueRows.flatMap(({ source, tissue, tone }, index) => {
            const y = 1.4 - index * 1.47;
            return [
              ...box(-2.82, y, 3.9, 0.85, source, { tone, fill: tone }),
              arrow(v(-0.73, y), v(0.73, y), tone),
              ...box(2.82, y, 3.9, 0.85, tissue, { tone, fill: tone }),
            ];
          }),
        ],
        readout: ["Örtü doku protodermadan, temel doku temel meristemden, birincil iletim dokusu prokambiyumdan gelişir."],
      };
    }
    const growing = step === 1;
    return {
      els: [
        ...bounds,
        ...box(0, 1.62, 4.1, 0.90, "Uç meristem hücresi", { tone: "a", fill: "a" }),
        arrow(v(-0.72, 1.11), v(-2.69, 0.32), "a"),
        arrow(v(0.72, 1.11), v(2.69, 0.32), "b"),
        ...box(-2.66, -0.50, 3.97, 1.0, "Meristemde kalır", { tone: "a", fill: "a" }),
        ...box(2.66, -0.50, 3.97, growing ? 1.24 : 1.0, growing ? "Büyüyebilir" : "Yeni hücre", { tone: "b", fill: "b" }),
      ],
      readout: growing
        ? ["Yeni hücre boyut kazanabilir. Yalnız büyüme sırasında hücre sayısının artması gerekmez."]
        : ["Bölünme iki yavru hücre oluşturur. Bir hücre meristem özelliğini sürdürebilir."],
    };
  },
};
