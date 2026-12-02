import type { WorkedExample } from "./guides/types";
import { modelGravity, waterDensity, waterPressureKPa } from "./mebiHydrostaticFilling";
import { fmt, poly, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const oilWaterDepthTitle = "Üstte yağ, altta su: iki basınç katkısı";
export const oilColumnTitle = "U borusunda aynı yatay düzeyden başla";

const oilDensity = 800;
const fixedWaterDepth = 0.4;
const initialUtubeWaterLevel = 0.34;

export function layerContributions(oilCentimetres: number) {
  const oilHeight = oilCentimetres / 100;
  const oilKPa = oilDensity * modelGravity * oilHeight / 1000;
  const waterKPa = waterPressureKPa(fixedWaterDepth);
  return { oilHeight, oilKPa, waterKPa, gauge: oilKPa + waterKPa };
}

export function openOilColumn(oilCentimetres: number) {
  const oilHeight = oilCentimetres / 100;
  const waterHeight = oilHeight * oilDensity / waterDensity;
  return {
    oilHeight,
    waterHeight,
    oilKPa: oilDensity * modelGravity * oilHeight / 1000,
    leftWaterLevel: initialUtubeWaterLevel - waterHeight / 2,
    rightWaterLevel: initialUtubeWaterLevel + waterHeight / 2,
  };
}

const filledLayer = (left: number, right: number, bottom: number, top: number, tone: Tone) =>
  poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone, fill: tone, thin: true });

export const sourceOilWaterFigures: Record<string, FigureDef> = {
  [oilWaterDepthTitle]: {
    caption: "Açık kap. Su 0,40 m ve 1000 kg/m³. Yağ 800 kg/m³. Atmosferi ayrı tut.",
    alt: "Açık kabın altında su, üstünde karışmayan yağ bulunur. Yağın yüksekliği kaydırıcıyla değişir. Suyun yüzeyle tabanı arasındaki kalınlık sabittir.",
    param: { label: "Yağ kalınlığı", min: 0, max: 50, step: 5, init: 30, unit: " cm" },
    draw: (centimetres) => {
      const { oilHeight, oilKPa, waterKPa, gauge } = layerContributions(centimetres);
      const waterTop = fixedWaterDepth * 10;
      const oilTop = waterTop + oilHeight * 10;
      return {
        els: [
          filledLayer(0, 6, 0, waterTop, "b"),
          ...(oilHeight ? [filledLayer(0, 6, waterTop, oilTop, "c")] : []),
          poly([v(0, 9.6), v(0, 0), v(6, 0), v(6, 9.6)], { open: true, bold: true }),
          txt(v(3, waterTop / 2), "Su", "c", { bold: true }),
          ...(oilHeight ? [txt(v(6.4, (waterTop + oilTop) / 2), "Yağ", "e", { bold: true })] : []),
        ],
        readout: [
          `Yağ ${fmt(oilHeight, 2)} m → ${fmt(oilKPa, 2)} kPa. Su 0,40 m → ${fmt(waterKPa)} kPa.`,
          `Tabanda atmosferin üzerinde ${fmt(oilKPa, 2)} + ${fmt(waterKPa)} = ${fmt(gauge, 2)} kPa.`,
        ],
      };
    },
  },
  [oilColumnTitle]: {
    caption: "İki kol açık. Kesikli çizgi yağ ile suyun temas ettiği düzeyi izler.",
    alt: "Açık U borusunda sol kolda su üstünde yağ, sağ kolda yalnız su vardır. Kesikli yatay düzey soldaki yağ-su sınırı ile sağdaki su içinde aynı yüksekliği birleştirir.",
    param: { label: "Üstteki yağ sütunu", min: 10, max: 40, step: 5, init: 25, unit: " cm" },
    draw: (centimetres) => {
      const { oilHeight, waterHeight, oilKPa, leftWaterLevel, rightWaterLevel } = openOilColumn(centimetres);
      const interfaceLevel = leftWaterLevel * 10;
      const oilTop = (leftWaterLevel + oilHeight) * 10;
      const waterTop = rightWaterLevel * 10;
      return {
        els: [
          poly([v(0, interfaceLevel), v(0, 0), v(8, 0), v(8, waterTop), v(6, waterTop), v(6, 1.4), v(2, 1.4), v(2, interfaceLevel)], { tone: "b", fill: "b", thin: true }),
          filledLayer(0, 2, interfaceLevel, oilTop, "c"),
          poly([v(0, 7.4), v(0, 0), v(8, 0), v(8, 7.4)], { open: true, bold: true }),
          poly([v(2, 7.4), v(2, 1.4), v(6, 1.4), v(6, 7.4)], { open: true, bold: true }),
          seg(v(-0.4, interfaceLevel), v(8.4, interfaceLevel), { dash: true, tone: "a", bold: true }),
          txt(v(1, oilTop + 0.2), "Yağ", "n", { small: true }),
          txt(v(7, waterTop + 0.2), "Su", "n", { small: true }),
        ],
        readout: [
          `Ortak düzeyin üstünde yağ ${fmt(oilHeight, 2)} m ve su ${fmt(waterHeight, 2)} m.`,
          `Yağın katkısı ${fmt(oilKPa, 2)} kPa. Sağ koldaki suyun katkısı da ${fmt(oilKPa, 2)} kPa.`,
        ],
      };
    },
  },
};

const examples: WorkedExample[] = [
  {
    title: "Yağı ve suyu ayrı çarp",
    scopeNote: "Ek pratik",
    prompt: "Açık kapta 0,30 m yağ (800 kg/m³) ve altında 0,40 m su (1000 kg/m³) var. g = 10 m/s². Taban basıncı atmosfer basıncını kaç pascal aşar?",
    strategy: "Aşağı inerken karşılaştığın her katmanın yoğunluğunu kendi kalınlığıyla çarp.",
    steps: [
      { label: "Yağ", expression: "800 × 10 × 0,30 = 2400 Pa", explanation: "Yağ kalınlığı 30 cm. ρgh bağıntısında metreye çevir.", figureTitle: oilWaterDepthTitle },
      { label: "Su", expression: "1000 × 10 × 0,40 = 4000 Pa", explanation: "Alttaki su tabakasının kalınlığı 0,40 m." },
      { label: "Katkıları topla", expression: "2400 + 4000 = 6400 Pa", explanation: "Atmosfer üstündeki fark istendiği için P₀ bu sonuca eklenmez." },
    ],
    answer: "6400 Pa = 6,4 kPa.",
    check: "0,70 m tamamen su olsaydı 7000 Pa çıkardı. Yağın özkütlesi daha küçük olduğu için gerçek katkı daha az.",
    pitfall: "Bütün 0,70 m sütunu suyun özkütlesiyle çarpma.",
  },
  {
    title: "Yağın taşıdığı basıncı suyla eşleştir",
    scopeNote: "Ek pratik",
    prompt: "Aynı atmosfere açık U borusunun bir kolunda su üstünde 0,25 m yağ (800 kg/m³) var. Su 1000 kg/m³. Diğer kolda yağ-su sınırıyla aynı düzeyden serbest su yüzeyine kaç metre çıkarız?",
    strategy: "Aynı düzeyi bağlı su içinde kur. İki açık yüzeyden o düzeye in.",
    steps: [
      { label: "Denge çizgisi", explanation: "Solda yağ-su sınırını seç ve çizgiyi sağda bağlı suya kadar uzat.", figureTitle: oilColumnTitle },
      { label: "Katkıları eşitle", expression: "800 × g × 0,25 = 1000 × g × h", explanation: "İki yüzey de aynı atmosfere açık olduğundan hava basıncı eşit. Ortak g çarpanı sadeleşir." },
      { label: "Su yüksekliğini bul", expression: "h = 0,20 m", explanation: "Bu yükseklik, sağdaki su yüzeyiyle sol yağ-su sınırı arasında." },
    ],
    answer: "0,20 m.",
    check: "Yağın 0,25 m’si 2 kPa ekler. Suyun 0,20 m’si de 2 kPa.",
    pitfall: "Yağın serbest yüzeyi ile suyun serbest yüzeyini aynı çizgiye getirme. Eşitlenen, bağlı su içindeki aynı seviyedeki basınçtır.",
  },
];

export const sourceOilWaterSupplements = [
  {
    title: oilWaterDepthTitle,
    figureTitle: oilWaterDepthTitle,
    appendSection: true as const,
    paragraphs: ["İki sıvının özkütlesi farklı. Basınç hesabında yağın kalınlığı ile suyun kalınlığını aynı sayı gibi alma. Önce yağın, sonra suyun katkısını yaz.", "Yağ kalınlığı değişince alttaki 0,40 m suyun kendi katkısı 4 kPa kalır. Toplam basınç, yalnız yağın kattığı miktar kadar değişir."],
    summary: "0,30 m yağ 2,4 kPa, 0,40 m su 4 kPa ekler. Atmosferin üzerindeki fark 6,4 kPa.",
  },
  {
    title: oilColumnTitle,
    figureTitle: oilColumnTitle,
    appendSection: true as const,
    paragraphs: ["İki kol aynı havaya açık. Yağ-su sınırından geçen yatay çizginin sağ ucu, bağlı su içinde kalmalı. Aynı seviyedeki basınçları bu yüzden eşitleyebiliriz.", "Yağ aynı etkiyi sağlamak için daha uzun bir sütun ister. 25 cm yağ 20 cm suyla denge kurar. Eş kesitli kollarda sol su düzeyi ne kadar inerse sağdaki o kadar yükselir. İki açık yüzeye farklı basınç uygulanırsa yüzey terimleri de eşitliğe girer."],
    summary: "Üst yüzey basınçları aynı ve su bağlı ise ρyağ · hyağ = ρsu · hsu. 0,25 m yağ için su yüksekliği 0,20 m.",
    examples,
  },
];
