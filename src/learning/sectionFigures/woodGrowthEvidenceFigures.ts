import { arrow, box, pad } from "./biologyFigures059Kit";
import { circle, seg, txt, v, type FigureDef, type Tone } from "./figureKit";

const stemFrames = [
  {
    label: "Genç gövde",
    layers: [[2.09, "warn"], [1.90, "muted"], [1.34, "b"], [1.02, "a"], [0.84, "c"], [0.33, "muted"]],
    key: ["Birincil ksilem", "Damar kambiyumu", "Birincil floem", "Epidermis"],
    radii: [0.65, 0.93, 1.18, 2.01],
    readout: "Damar kambiyumu birincil ksilem ile birincil floem arasında yer alır.",
  },
  {
    label: "İkincil iletim dokuları",
    layers: [[2.38, "warn"], [2.20, "muted"], [1.82, "b"], [1.56, "a"], [1.39, "c"], [0.65, "c"], [0.33, "muted"]],
    key: ["İkincil ksilem", "Damar kambiyumu", "İkincil floem", "Epidermis gerilir"],
    radii: [1.10, 1.49, 1.69, 2.28],
    readout: "Damar kambiyumu içe ikincil ksilem, dışa ikincil floem üretir. En yeni hücreler kambiyuma yakın oluşur.",
  },
  {
    label: "Periderm",
    layers: [[2.52, "warn"], [2.28, "a"], [2.17, "warn"], [1.96, "b"], [1.65, "a"], [1.46, "c"], [0.33, "muted"]],
    key: ["İkincil ksilem", "Damar kambiyumu", "İkincil floem", "Dışta periderm"],
    radii: [1.10, 1.57, 1.82, 2.34],
    readout: "Mantar kambiyumu, damar kambiyumundan daha dışta yer alır. Oluşturduğu periderm yüzeyin korunmasına katkı verir.",
  },
] as const satisfies readonly { label: string; layers: readonly (readonly [number, Tone])[]; key: readonly string[]; radii: readonly number[]; readout: string }[];

export const woodGrowthFigure: FigureDef = {
  caption: "Gövdenin enine kesitini üç aşamada gösteren ölçekli olmayan şemayı incele.",
  alt: "İçten dışa odunsu gövde tabakaları ve adım karşılıkları. Genç gövdede dışta epidermis vardır. Son adımda dış koruyucu periderm, damar kambiyumundan ayrı gösterilir.",
  steps: stemFrames.map(({ label }) => label),
  draw: (_value, step) => {
    const frame = stemFrames[step];
    const center = v(-2.35, 0);
    const tones = ["c", "a", "b", "warn"] as const;
    const els = [
      ...pad(v(-5.08, -3.02), v(5.08, 3.02)),
      ...frame.layers.map(([radius, tone]) => circle(center, radius, { tone, fill: tone })),
      ...frame.key.flatMap((label, index) => {
        const y = 1.55 - index * 1.04;
        const angle = 0.63 - index * 0.41;
        const radius = frame.radii[index];
        const anchor = v(center[0] + radius * Math.cos(angle), radius * Math.sin(angle));
        return [
          seg(anchor, v(1.29, y), { tone: tones[index] }),
          circle(anchor, 0.075, { tone: tones[index], fill: tones[index] }),
          txt(v(1.51, y), label, "e", { small: true, bold: index === 1 }),
        ];
      }),
    ];
    return { els, readout: [frame.readout] };
  },
};

const peridermFrames = [
  { label: "Dışa mantar", index: 2, text: "Mantar kambiyumu dışa koruyucu mantar hücreleri üretir." },
  { label: "İçe felloderm", index: 0, text: "Mantar kambiyumu içe felloderm adı verilen canlı hücreleri üretebilir." },
] as const;

export const peridermFigure: FigureDef = {
  caption: "Şemada mantar kambiyumunun iki tarafında gelişen dokuları izle.",
  alt: "Yatay şeritte soldan sağa iç yön, felloderm, mantar kambiyumu, mantar ve dış yön. Seçilen adımda ok kambiyumdan ilgili dokuya gider.",
  steps: peridermFrames.map(({ label }) => label),
  draw: (_value, step) => {
    const { index, text } = peridermFrames[step];
    const destination = index === 2 ? 3.32 : -3.32;
    return {
      els: [
        ...pad(v(-5.02, -1.68), v(5.02, 2.05)),
        txt(v(-3.43, 1.43), "Gövdenin içi", "c", { small: true }),
        txt(v(3.43, 1.43), "Gövdenin dışı", "c", { small: true }),
        ...box(-3.26, -0.48, 2.71, 0.88, "Felloderm", { tone: "b", fill: index === 0 ? "b" : undefined }),
        ...box(0, -0.48, 3.40, 0.88, "Mantar kambiyumu", { tone: "a", fill: "a" }),
        ...box(3.26, -0.48, 2.71, 0.88, "Mantar", { tone: "warn", fill: index === 2 ? "warn" : undefined }),
        arrow(v(0, 0.61), v(destination, 0.61), index === 2 ? "warn" : "b", { bold: true }),
      ],
      readout: [text],
    };
  },
};
