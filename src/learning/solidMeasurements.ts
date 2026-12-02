import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, fmt, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { rect } from "./sectionFigures/mathFigures060TytKit";

export const faceTitle = "Boyalı yüzleri açınımda ayrı ayrı çıkar";
export const faceExampleTitle = "Üç eksik toplamdan prizmanın bütün alanı";
export const tankTitle = "İki farklı kesitte eşit su hacmi";
export const tankExampleTitle = "Eşit debiden iç ve dış yarıçap oranı";

const width = 5;
const depth = 4;
export function boxFaceAreas(height: number) {
  const red = depth * height;
  const blue = width * height;
  const yellow = width * depth;
  const total = 2 * (red + blue + yellow);
  return { red, blue, yellow, total, complements: [total - red, total - blue, total - yellow] };
}

export const faceFigure: FigureDef = {
  caption: "Her adım bir tek boyalı yüzü çıkarır. Aynı büyüklükteki karşı yüz toplamda kalır.",
  alt: "Dikdörtgenler prizmasının altı yüzü bir açınım üzerinde yer alır. K kırmızı, M mavi, S sarı yüzü gösterir. Toplamdan çıkarılan yüzün içi boş kalır. Altında kalan alan yazılır.",
  param: { label: "Prizmanın yüksekliği (birim)", min: 2, max: 6, step: 1, init: 3 },
  steps: ["Kırmızıyı çıkar", "Maviyi çıkar", "Sarıyı çıkar", "Üç toplamı birleştir"],
  draw: (height, step) => {
    const { red, blue, yellow, total, complements } = boxFaceAreas(height);
    const faces: { x: number; y: number; w: number; h: number; code: string; area: number; tone: Tone; id?: number }[] = [
      { x: 0, y: 0, w: width, h: height, code: "M", area: blue, tone: "b", id: 1 },
      { x: width, y: 0, w: depth, h: height, code: "K", area: red, tone: "warn", id: 0 },
      { x: width + depth, y: 0, w: width, h: height, code: "", area: blue, tone: "muted" },
      { x: 2 * width + depth, y: 0, w: depth, h: height, code: "", area: red, tone: "muted" },
      { x: 0, y: height, w: width, h: depth, code: "S", area: yellow, tone: "c", id: 2 },
      { x: 0, y: -depth, w: width, h: depth, code: "", area: yellow, tone: "muted" },
    ];
    const sum = complements.reduce((result, area) => result + area, 0);
    return {
      els: faces.flatMap(({ x, y, w, h, code, area, tone, id }) => [
        rect(x, y, w, h, tone, id !== step),
        txt(v(x + w / 2, y + h / 2), [code, area].filter(Boolean).join(" "), "c", { small: true }),
      ]),
      readout: step < 3
        ? [`${["Kırmızı", "Mavi", "Sarı"][step]} yüz çıkarılınca ${total} − ${[red, blue, yellow][step]} = ${complements[step]} birim² kalır.`]
        : [`${complements.join(" + ")} = ${sum} birim². Bu, bütün alanın 5/2 katı. Bütün alan ${sum} × 2/5 = ${total} birim².`],
    };
  },
};

const innerRadius = 2;
const tankHeight = 6;
export function equalTankVolumes(heightRatio: number) {
  const outerRadius = innerRadius * Math.sqrt(heightRatio + 1);
  const annularDepth = tankHeight / heightRatio;
  const innerAreaPi = innerRadius ** 2;
  const ringAreaPi = heightRatio * innerAreaPi;
  return { outerRadius, annularDepth, innerAreaPi, ringAreaPi, volumePi: tankHeight * innerAreaPi };
}

export const tankFigure: FigureDef = {
  caption: "İç haznenin dolu yüksekliğini dış halkadaki suyla karşılaştır. Dışarıdaki su kısaldıkça aynı hacim için halka tabanı büyür.",
  alt: "İlk adımda üstten bakınca iç daire ve onu çevreleyen halka görünür. İkinci adım bir düşey kesittir. Ortadaki iç hazne doludur. Aynı halkanın iki yanında daha alçak ve eş yükseklikte su var.",
  param: { label: "Yükseklik oranı H/h", min: 2, max: 6, step: 1, init: 4 },
  steps: ["Tabanları karşılaştır", "Su seviyelerini karşılaştır"],
  draw: (ratio, step) => {
    const { outerRadius, annularDepth, innerAreaPi, ringAreaPi, volumePi } = equalTankVolumes(ratio);
    const o = v(0, 0);
    if (step === 0) {
      return {
        els: [
          circle(o, outerRadius, { tone: "a", fill: "a" }),
          circle(o, innerRadius, { tone: "b", fill: "b" }),
          seg(o, v(innerRadius, 0), { tone: "b" }),
          seg(o, v(0, outerRadius), { tone: "a", dash: true }),
          txt(v(innerRadius / 2, 0), "r", "s", { small: true }),
          txt(v(0, outerRadius * 0.78), "R", "e", { small: true }),
        ],
        readout: [
          `İç taban ${innerAreaPi}π, halka taban ${ringAreaPi}π birim².`,
          `π(R² − r²) = ${ratio}πr². R/r = √${ratio + 1}.`,
        ],
      };
    }
    const ringWidth = outerRadius - innerRadius;
    return {
      els: [
        rect(-outerRadius, 0, 2 * outerRadius, tankHeight, "muted", false),
        rect(-outerRadius, 0, ringWidth, annularDepth, "a"),
        rect(innerRadius, 0, ringWidth, annularDepth, "a"),
        rect(-innerRadius, 0, 2 * innerRadius, tankHeight, "b"),
        txt(v(0, tankHeight / 2), "H", "c", { small: true, bold: true }),
        txt(v((outerRadius + innerRadius) / 2, annularDepth), "h", "n", { small: true }),
      ],
      readout: [
        `H = ${tankHeight}, h = ${fmt(annularDepth, 2)} birim. H/h = ${ratio}.`,
        `İç hazne ve dış halka aynı sürede ayrı ayrı ${volumePi}π birim³ su aldı.`,
      ],
    };
  },
};

const faceExample: WorkedExample = {
  title: faceExampleTitle,
  prompt: "Dikdörtgenler prizmasında kırmızı yüz dışındaki alan 82, mavi dışındaki 79, sarı dışındaki 74 birim². Üç alan farklı. Bütün yüzey alanı kaç birim²?",
  strategy: "Üç renkli yüz birer karşı yüz çiftini temsil eder. Bunların alanları toplamı bütün alanın yarısıdır.",
  steps: [
    { label: "Her dışarıda kalanı ayrı göster", explanation: "Bütün alan A. Kırmızı k ise ilk toplam A − k. Mavi ve sarı için aynı işlemi kur.", figureTitle: faceTitle },
    { label: "Üç toplamı birleştir", explanation: "82 + 79 + 74 = 235. Her boyuttan bir yüz çıkarıldığı için çıkarılan alan A/2. Toplam 3A − A/2 = 5A/2." },
    { label: "Bütün alanı bul", explanation: "A = 235 × 2/5 = 94 birim²." },
  ],
  answer: "94 birim².",
  check: "Boyalı yüzler 12, 15 ve 20. Karşılarıyla birlikte 2(12 + 15 + 20) = 94.",
  pitfall: "Kırmızı yüzü çıkarırken aynı boyuttaki karşı yüzü de çıkarma. Toplamda beş yüz kalır.",
};

const tankExample: WorkedExample = {
  title: tankExampleTitle,
  prompt: "Eş yükseklikte iki iç içe silindirin iç haznesi tamamen dolduğunda dış halkadaki su yüksekliği içtekinin dörtte biri. Aynı süre boyunca eşit debilerle dolduruluyor. Dış yarıçapın iç yarıçapa oranı nedir?",
  strategy: "Su seviyeleri farklı olsa da eklenen hacimler aynı. Her hacmi o bölmenin taban alanı ile su yüksekliğinin çarpımı olarak yaz.",
  steps: [
    { label: "İki taban alanını ayır", explanation: "İçeride πr². Dış halkada π(R² − r²). Halka hesabına iç alanı katma.", figureTitle: tankTitle },
    { label: "Yükseklikleri ekle", explanation: "İçte H, dışta H/4. Eşit hacim πr²H = π(R² − r²)H/4." },
    { label: "Yarıçap oranını bul", explanation: "4r² = R² − r², yani R² = 5r². Yarıçaplar pozitif, R/r = √5." },
  ],
  answer: "√5.",
  check: "Halka tabanı iç tabanın dört katı. Yüksekliği dörtte bir olduğundan hacimleri eşit.",
  pitfall: "Debilerin eşitliği yüksekliklerin eşitliğini vermez. Her bölmenin taban alanı farklıdır.",
};

export const faceSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: faceTitle,
  figureTitle: faceTitle,
  paragraphs: [
    "Dikdörtgenler prizmasının üç karşı yüz çifti vardır. Birbiriyle karşılıklı yüzlerin boyutları ve alanları eşittir.",
    "Çıkarıldığında geride farklı alan toplamları bırakan üç boyalı yüz, üç farklı boyutu temsil eder. Bu yüzler birer kez çıkarılınca toplamda bütün alanın yarısı gider.",
  ],
  summary: "Bir boyalı yüz çıkarıldığında karşı yüz kalır. Üç farklı boyutu çıkararak oluşan toplamları toplarsan 5A/2 elde edersin.",
  appendSection: true,
  examples: [faceExample],
};

export const tankSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: tankTitle,
  figureTitle: tankTitle,
  paragraphs: [
    "Aynı sürede eşit debi eşit hacim demektir. Her haznenin su hacmi, kendi taban alanıyla yüksekliğinin çarpımıdır.",
    "İç su H, dış halka suyu h ise r²H = (R² − r²)h. Buradan R/r = √(H/h + 1) bulunur.",
  ],
  summary: "Eşit hacimde alan ile yükseklik ters orantılıdır. Dış haznenin tabanı tam daireden iç dairenin çıkarılmasıyla bulunur.",
  appendSection: true,
  examples: [tankExample],
};
