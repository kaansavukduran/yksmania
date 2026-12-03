import type { WorkedExample } from "./guides/types";
import { modelGravity } from "./mebiHydrostaticFilling";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const vestDisplacementTitle = "Can yeleğiyle yüzerken toplam batan hacim";
export const toyDisplacementTitle = "Oyuncağın dengesini üç adımda kur";
const waterDensity = 1000;

export function floatingDisplacement(weight: number, density = waterDensity) {
  const cubicMetres = weight / (density * modelGravity);
  return { cubicMetres, litres: cubicMetres * 1000 };
}

function waterMeasure(litres: number | undefined, capacity: number): El[] {
  const left = 4.6;
  const right = 7.2;
  const height = litres === undefined ? 0 : 4 * litres / capacity;
  return [
    ...(height > 0 ? [poly([v(left, 0), v(right, 0), v(right, height), v(left, height)], { fill: "b", tone: "b" })] : []),
    poly([v(left, 4), v(left, 0), v(right, 0), v(right, 4)], { open: true, bold: true }),
    ...(litres === undefined ? [txt(v(5.9, 2), "Hacim kapalı", "c", { small: true })] : []),
    ...[0, 1, 2, 3, 4].flatMap((mark) => [
      seg(v(right, mark), v(right + 0.25, mark), { tone: "muted" }),
      txt(v(right + 0.45, mark), `${fmt(mark * capacity / 4, 3)} L`, "e", { small: true }),
    ]),
    txt(v(5.8, -0.42), "Yer değiştiren su", "s", { small: true }),
  ];
}

function equilibrium(weight: number, showAnswer: boolean): El[] {
  return [
    poly([v(0.5, 1.28), v(2.9, 1.28), v(2.9, 2.25), v(0.5, 2.25)], { fill: "muted", tone: "ink" }),
    seg(v(0, 1.62), v(3.7, 1.62), { tone: "b", dash: true }),
    vec(v(1.7, 2.25), v(1.7, 3.53), { tone: "a", bold: true }),
    vec(v(1.7, 1.28), v(1.7, 0), { tone: "c", bold: true }),
    txt(v(1.7, 3.83), showAnswer ? `Fk = ${fmt(weight)} N` : "Kaldırma", "n", { small: true }),
    txt(v(1.7, -0.30), showAnswer ? `G = ${fmt(weight)} N` : "Ağırlık", "s", { small: true }),
  ];
}

export const sourceBuoyancyTransferFigures: Record<string, FigureDef> = {
  [vestDisplacementTitle]: {
    caption: "Kişi ve yelek tek sistem. Şema kuvvet dengesini ve yer değiştiren suyu gösterir.",
    alt: "Solda eş uzunlukta zıt yönlü kaldırma ve ağırlık okları. Sağdaki ölçü kabı kişinin ve yeleğin su altında kalan toplam hacmini gösterir.",
    param: { label: "Sıvının özkütlesi", min: 1000, max: 1250, step: 50, init: 1000, unit: " kg/m³" },
    draw: (density) => {
      const weight = 750;
      const { cubicMetres, litres } = floatingDisplacement(weight, density);
      return {
        els: [...equilibrium(weight, true), ...waterMeasure(litres, 100)],
        readout: [
          "Kişi ve yeleğin toplam ağırlığı 750 N. Dış destek yoksa kaldırma 750 N.",
          `Batan toplam hacim 750 ÷ (${density} × ${modelGravity}) = ${fmt(cubicMetres, 4)} m³ = ${fmt(litres, 2)} L.`,
        ],
      };
    },
  },
  [toyDisplacementTitle]: {
    caption: "Oyuncak durgun suda serbest yüzüyor, kaba değmiyor. Hesabını yazdıktan sonra adımları aç.",
    alt: "Kaldırma ve ağırlık okları aynı büyüklükte, yönleri zıt. Yanlarındaki ölçü kabında sıvının hacim karşılığı son adımda görünür.",
    steps: ["Verilenleri oku", "Kuvvetleri karşılaştır", "Batan hacmi kontrol et"],
    draw: (_, step) => {
      const mass = 0.45;
      const weight = mass * modelGravity;
      const { cubicMetres, litres } = floatingDisplacement(weight);
      return {
        els: [...equilibrium(weight, step > 0), ...waterMeasure(step === 2 ? litres : undefined, 1)],
        readout: [
          "Kütle 0,45 kg, su 1000 kg/m³ ve g = 10 m/s².",
          step === 0 ? "Ağırlığı bul ve serbest yüzmede kaldırmayla karşılaştır."
            : `G = 0,45 × 10 = ${fmt(weight)} N. Serbest dengede Fk = G.`,
          step < 2 ? "Kuvveti ρg’ye böl ve metreküpü litreye çevir."
            : `Batan hacim ${fmt(cubicMetres, 5)} m³ = ${fmt(litres, 2)} L.`,
        ],
      };
    },
  },
};

const vestExample: WorkedExample = {
  title: "Yeleği ve kişiyi tek sistem say",
  scopeNote: "Ek pratik",
  prompt: "Su üzerinde serbestçe yüzen kişi ve can yeleği toplam 750 N ağırlığında. Suyun özkütlesi 1000 kg/m³, g = 10 m/s². İkisinin batan toplam hacmini bul.",
  strategy: "İkisinin ayrı ayrı ne kadar battığını aramak yerine toplam düşey kuvvetleri dengele.",
  steps: [
    { label: "Denge", expression: "Fk = G = 750 N", explanation: "Kişi ve yelek birlikte yüzüyor. Kenardan tutunma, tabana temas veya başka bir dış destek verilmemiş." },
    { label: "Yer değiştiren hacim", expression: "750 ÷ (1000 × 10) = 0,075 m³", explanation: "Yer değiştiren suyun ağırlığı kaldırmaya eşit. Özkütle ile yerçekimi ivmesini çarp ve kaldırmayı bu değere böl.", figureTitle: vestDisplacementTitle },
    { label: "Litreye çevir", expression: "0,075 × 1000 = 75 L", explanation: "Bir metreküp bin litredir. Sonuç sistemin su altında kalan toplam hacmidir." },
  ],
  answer: "750 N dengelenirken 75 L su yer değiştirir.",
  check: "75 L tatlı su 75 kg gelir ve bu modelde 750 N ağırlığındadır.",
  pitfall: "75 L değerini yalnız yeleğin hacmi gibi kullanma. Havada kalan kısmı bu hesabın dışında tut.",
};

export const sourceBuoyancyTransferSupplements = [
  {
    title: vestDisplacementTitle,
    figureTitle: vestDisplacementTitle,
    appendSection: true as const,
    paragraphs: ["Suda yüzen kişi ve can yeleği birlikte 750 N ağırlığındadır. Dış destek olmadığında toplam kaldırma bu değere eşit olur.", "Özkütleyi artırarak karşılaştır. Ağırlık ve toplam kaldırma aynı kaldığı halde, daha yoğun sıvının daha küçük hacmi 750 N ağırlığa ulaşır."],
    summary: "Tatlı suda 750 N ağırlığı dengelemek için 75 L su yer değiştirir. Daha yoğun sıvıda gereken hacim küçülür.",
    examples: [vestExample],
  },
  {
    title: toyDisplacementTitle,
    figureTitle: toyDisplacementTitle,
    appendSection: true as const,
    paragraphs: ["0,45 kg’lık oyuncak tatlı suda serbest yüzüyor. Önce g ile çarpıp ağırlığını yaz. Düşey dengeden kaldırmayı bul. Ardından ρg çarpımına bölerek batan hacmi hesapla.", "İlk adımı açınca yalnız kuvvet karşılaştırmasını görürsün. Litre değerini kendin hesaplayıp sonra son adımı aç."],
    summary: "Kütle 0,45 kg. Önce kuvvet dengesini kur, ardından batan hacmi metreküp ve litre olarak yaz.",
  },
];
