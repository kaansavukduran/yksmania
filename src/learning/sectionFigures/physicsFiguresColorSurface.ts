import { channelNames214, colours214, commonChannels214, lightText214, type ColourName214, type Rgb214 } from "../depth214";
import { colorSurfaceSolutionTitle, colorSurfaceTitle } from "../mebiColorSurface";
import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

export const surfaceScenes = [
  ["beyaz", "kırmızı"], ["beyaz", "yeşil"], ["beyaz", "mavi"],
  ["beyaz", "sarı"], ["beyaz", "macenta"], ["beyaz", "camgöbeği"],
  ["kırmızı", "yeşil"], ["mavi", "kırmızı"], ["yeşil", "mavi"],
  ["sarı", "sarı"], ["mavi", "sarı"], ["camgöbeği", "yeşil"],
] as const satisfies readonly (readonly [ColourName214, ColourName214])[];

const tones: Tone[] = ["warn", "c", "b"];
const letters = ["K", "Y", "M"];
const channels = (values: Rgb214) => channelNames214.filter((_, index) => values[index]).join(", ");
const swatch = (values: Rgb214): `#${string}` => `#${values.map(value => value ? "ff" : "00").join("")}`;

const drawSurface: FigureDef["draw"] = (_value, step) => {
  const [source, surface] = surfaceScenes[step];
  const incoming = colours214[source];
  const reflected = commonChannels214(incoming, colours214[surface]);
  const ports = [-1.15, 0, 1.15];
  const labelY = [2.4, 3.25, 4.1];
  const els: El[] = [
    txt(v(-3.7, 4.95), "Gelen", "c", { bold: true }),
    txt(v(3.7, 4.95), "Yansıyan", "c", { bold: true }),
    poly([v(-1.95, 0), v(1.95, 0), v(1.95, -.55), v(-1.95, -.55)], { swatch: swatch(colours214[surface]), bare: true }),
    txt(v(0, -.9), `${surface} yüzey`, "s", { tone: "ink", bold: true }),
  ];
  channelNames214.forEach((_, index) => {
    const port = v(ports[index], 0);
    const y = labelY[index];
    if (incoming[index]) {
      els.push(vec(v(-3.6, y), port, { tone: tones[index], bold: true }), txt(v(-3.6, y), letters[index], "w", { tone: "ink" }));
    }
    if (reflected[index]) {
      els.push(vec(port, v(3.6, y), { tone: tones[index], bold: true }), txt(v(3.6, y), letters[index], "e", { tone: "ink" }));
    }
  });
  if (!channels(reflected)) els.push(txt(v(3.6, 3.25), "Yok", "c", { tone: "muted", bold: true }));
  return {
    els,
    readout: [
      `Gelen ışık: ${channels(incoming)}.`,
      `Yansıtılabilen: ${channels(colours214[surface])}.`,
      channels(reflected) ? `Göze ulaşan: ${channels(reflected)}. Kart ${lightText214(reflected)} görünür.` : "Göze yansıyan ışık yok. İdeal kart koyu görünür.",
    ],
  };
};

export const surfaceFigures = {
  [colorSurfaceTitle]: {
    caption: "Yüzeyin beyaz ışıktaki rengini alttaki şeritten oku. Sağ oklar göze yansıyan kanalları gösterir. K kırmızı, Y yeşil, M mavi.",
    alt: "Kanal okları soldan renkli karta gelir. Kartın yansıttığı kanallar sağa doğru gider. Gelmeyen veya soğurulan kanal sağ bölümde çizilmez.",
    steps: surfaceScenes.map(([source, surface]) => `${source} ışık, ${surface} yüzey`),
    draw: drawSurface,
  },
  [colorSurfaceSolutionTitle]: {
    caption: "Sarı kartın yansıtabildiği kırmızı ve yeşil kanallar mavi ışıkta yoktur.",
    alt: "Mavi ok sarı yüzeye ulaşır. Karşı tarafta yansıyan ok yoktur.",
    draw: value => drawSurface(value, 10),
  },
} satisfies Record<string, FigureDef>;
