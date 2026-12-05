import { depthInstrumentExample, measurementInstrumentsTitle, pressureInstrumentPhotoSupplements } from "./pressureInstruments";
import type { WorkedExample } from "./guides/types";
import { waterPressureKPa } from "./mebiHydrostaticFilling";
import { fmt, poly, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const waterManometerTitle = "Manometrede işareti su düzeyinden bul";
export const gasVesselComparisonTitle = "Rijit kap ve serbest piston aynı ısıda";
export { measurementInstrumentsTitle } from "./pressureInstruments";

const atmosphericKPa = 100;
const manometerModes = ["Gaz kolu aşağıda", "Gaz kolu yukarıda", "Kapalı kol vakum"] as const;
const initialTempK = 300;
const initialGasVolumeL = 2;

export function measuredGasKPa(heightCentimetres: number, mode: number) {
  const difference = waterPressureKPa(heightCentimetres / 100);
  return {
    difference,
    absolute: mode === 2 ? difference : atmosphericKPa + (mode === 1 ? -difference : difference),
  };
}

export function heatingComparison(temperatureK: number) {
  const ratio = temperatureK / initialTempK;
  return {
    rigidPressure: atmosphericKPa * ratio,
    rigidVolume: initialGasVolumeL,
    pistonPressure: atmosphericKPa,
    pistonVolume: initialGasVolumeL * ratio,
  };
}

const rectangle = (left: number, right: number, bottom: number, top: number, tone: Tone) =>
  poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone, fill: tone, thin: true });

export const sourcePressureGasFigures: Record<string, FigureDef> = {
  [waterManometerTitle]: {
    caption: "Sol uç ölçülen gaza bağlı. Sağ ucun havaya açık veya vakumlu olması hesabı değiştirir.",
    alt: "Suyla dolu U borusunda iki kolun su çizgileri farklı yükseklikte olabilir. Açık kolda atmosfer, kapalı vakumlu kolda yaklaşık sıfır basınç var. Sürgü çizgiler arasındaki düşey farkı değiştirir.",
    param: { label: "Su düzeyleri arasındaki fark", min: 0, max: 30, step: 5, init: 15, unit: " cm" },
    steps: [...manometerModes],
    draw: (height, mode) => {
      const { difference, absolute } = measuredGasKPa(height, mode);
      const delta = height * 0.069 * (mode === 1 ? -1 : 1);
      const left = 3.5 - delta / 2;
      const right = 3.5 + delta / 2;
      const boundary = mode === 2 ? 0 : atmosphericKPa;
      return {
        els: [
          poly([v(0, left), v(0, 0), v(8, 0), v(8, right), v(6, right), v(6, 1.4), v(2, 1.4), v(2, left)], { tone: "b", fill: "b", thin: true }),
          poly([v(0, 6), v(0, 0), v(8, 0), v(8, 6)], { open: true, bold: true }),
          poly([v(2, 6), v(2, 1.4), v(6, 1.4), v(6, 6)], { open: true, bold: true }),
          seg(v(0, 6), v(2, 6), { bold: true }),
          ...(mode === 2 ? [seg(v(6, 6), v(8, 6), { bold: true })] : []),
          seg(v(0, left), v(5, left), { tone: "c", dash: true }),
          seg(v(3, right), v(8, right), { tone: "c", dash: true }),
          txt(v(1, 6.3), "Gaz", "n", { bold: true }),
          txt(v(7, 6.3), mode === 2 ? "Vakum" : "Hava", "n", { bold: true }),
        ],
        readout: [
          `Yüzeylerin düşey farkı ${height} cm. Suyun basınç farkı ${fmt(difference, 2)} kPa.`,
          `Gazın mutlak basıncı ${boundary} ${mode === 1 ? "−" : "+"} ${fmt(difference, 2)} = ${fmt(absolute, 2)} kPa.`,
        ],
      };
    },
  },
  [gasVesselComparisonTitle]: {
    caption: "Gaz miktarı aynı. İlk durumda 300 K, 100 kPa ve 2 L. Son sıcaklığı değiştir.",
    alt: "Solda hacmi sabit kap, sağda aynı dış yük altındaki hareketli piston. Kaydırıcı sıcaklığı artırır. Sabit kaptaki hacim değişmez, pistonlu kaptaki gaz genleşir.",
    param: { label: "Son sıcaklık", min: 300, max: 600, step: 25, init: 450, unit: " K", plain: true },
    draw: (temp) => {
      const { rigidPressure, rigidVolume, pistonPressure, pistonVolume } = heatingComparison(temp);
      const expandedHeight = pistonVolume * 1.2;
      return {
        els: [
          rectangle(0, 3, 0, 2.4, "b"),
          poly([v(0, 0), v(3, 0), v(3, 2.4), v(0, 2.4)], { tone: "ink", bold: true }),
          rectangle(5, 8, 0, expandedHeight, "c"),
          poly([v(5, 5.3), v(5, 0), v(8, 0), v(8, 5.3)], { open: true, bold: true }),
          rectangle(5, 8, expandedHeight, expandedHeight + 0.28, "a"),
          seg(v(5, 2.4), v(8, 2.4), { tone: "muted", dash: true }),
          txt(v(1.5, -0.35), "Rijit kap", "s", { small: true }),
          txt(v(6.5, -0.35), "Serbest piston", "s", { small: true }),
        ],
        readout: [
          `Rijit kap ${fmt(rigidPressure, 2)} kPa ve ${rigidVolume} L.`,
          `Hareketli piston ${pistonPressure} kPa ve ${fmt(pistonVolume, 2)} L.`,
        ],
      };
    },
  },
};

const worked: WorkedExample[] = [
  {
    title: "On beş santimetrelik farkı kullan",
    scopeNote: "Ek pratik",
    prompt: "Açık kollu su manometresinde gazın bulunduğu koldaki su yüzeyi, açık yüzeyden 15 cm aşağıda. Su 1000 kg/m³, g = 10 m/s², dış hava 100 kPa. Gazın mutlak basıncını bul. Gaz kolu 15 cm yukarıda olsaydı ne olurdu?",
    strategy: "İşareti gaz kolunun hangi tarafta olduğundan değil, su yüzeyinin göreli yüksekliğinden seç.",
    steps: [
      { label: "Kolları karşılaştır", explanation: "Gaz kolu suyu daha aşağı itmiş. Gaz basıncı dış havadan büyük.", figureTitle: waterManometerTitle },
      { label: "Farkı bul", expression: "1000 × 10 × 0,15 = 1500 Pa = 1,5 kPa", explanation: "Su yüzeyleri arasındaki 15 cm’yi metreye çevir." },
      { label: "Mutlak basıncı yaz", expression: "100 + 1,5 = 101,5 kPa", explanation: "Gaz kolu daha yüksek olsaydı atmosferden farkı çıkarır ve 98,5 kPa bulurduk." },
    ],
    answer: "Gaz kolu aşağıdayken 101,5 kPa, yukarıdayken 98,5 kPa.",
    check: "Kapalı kol gerçek vakum olsaydı atmosferi eklemezdik. Su yüzeyleri arasındaki fark yalnız 1,5 kPa.",
    pitfall: "Borunun dibine kadar iki ayrı su sütunu yüksekliğini toplayıp Δh yazma.",
  },
  {
    title: "Aynı ısıtma iki sonucu nasıl değiştirir?",
    scopeNote: "Ek pratik",
    prompt: "İki düzeneğin her birinde aynı miktarda ideal gaz, 300 K sıcaklıkta 100 kPa basınç ve 2 L hacimde. Biri rijit, diğeri sabit dış yük altında serbest hareketli pistonlu. İkisi 450 K’ye ısıtılırsa son basınç ve hacimler nedir?",
    strategy: "Her düzeneğin sabit tuttuğu niceliği ayrı yaz.",
    steps: [
      { label: "Sıcaklık oranı", expression: "450 / 300 = 1,5", explanation: "Değerler kelvin. Birim dönüşümü gerekmez.", figureTitle: gasVesselComparisonTitle },
      { label: "Rijit kap", expression: "100 × 1,5 = 150 kPa", explanation: "Hacim sabit kalır, 2 L." },
      { label: "Serbest piston", expression: "2 × 1,5 = 3 L", explanation: "Dış basınç ile piston yükü sabit. Dengedeki gaz basıncı 100 kPa." },
    ],
    answer: "Rijit kap 150 kPa ve 2 L. Serbest piston 100 kPa ve 3 L.",
    check: "Piston kilitli olsaydı hacim sabit kalır ve basınç artardı.",
    pitfall: "Aynı sıcaklık oranından iki düzeneğin de basıncının aynı oranda arttığı sonucunu çıkarma.",
  },
];

export const sourcePressureGasSupplements = [
  {
    title: waterManometerTitle,
    figureTitle: waterManometerTitle,
    appendSection: true as const,
    paragraphs: ["Gaz kolu daha alçaksa gaz basıncı atmosferin üzerindedir. Gaz kolu daha yüksekse atmosferin altındadır. Boru boyunca gidilen toplam mesafe değil, su yüzeylerinin düşey farkı önemlidir.", "Karşı kol gerçekten vakumluysa başlangıç basıncı yaklaşık sıfırdır. Bu durumda su sütununun farkı, gazın mutlak basıncını verir."],
    summary: "Su, 15 cm ve 100 kPa dış hava için 101,5 veya 98,5 kPa. Vakumlu kolda farkın kendisi 1,5 kPa.",
  },
  {
    title: gasVesselComparisonTitle,
    figureTitle: gasVesselComparisonTitle,
    appendSection: true as const,
    paragraphs: ["Rijit kap genleşemez. Gaz miktarı sabitse mutlak basınç, kelvin sıcaklığıyla birlikte artar.", "Serbest ve sabit yük taşıyan piston yükseldiğinde gaz genişler. Gazın son denge basıncını dış basınç ve yük, hacmini sıcaklık oranı belirler."],
    summary: "300 → 450 K. Rijit kap 150 kPa ve 2 L. Serbest piston 100 kPa ve 3 L.",
    examples: worked,
  },
  {
    title: measurementInstrumentsTitle,
    figureTitle: measurementInstrumentsTitle,
    appendSection: true as const,
    examples: [depthInstrumentExample],
    paragraphs: ["Önce hangi büyüklüğün istendiğini söyle. Atmosfer basıncı, rakım ve su derinliği farklı ölçümlerdir.", "Barometrik altimetre basınçtan yükseklik çıkarır. Su derinliğinde kullanılan düzeneklerde basınç sensörü veya sesin gidiş-dönüş süresi gibi farklı yöntemler bulunabilir."],
    summary: "Atmosfer basıncı barometre, yükseklik altimetre, su derinliği batimetre. Manometre bir akışkanın basıncını veya iki uç arasındaki farkı ölçer.",
    table: {
      layout: "table" as const,
      headers: ["İstenen", "Araç", "Örnek kullanım"],
      rows: [
        ["Atmosfer basıncı", "Barometre", "Meteoroloji istasyonu"],
        ["Yükseklik", "Altimetre", "Uçak"],
        ["Su derinliği", "Batimetre", "Deniz ölçümü"],
        ["Kap içindeki gaz basıncı", "Manometre", "Gaz veya tesisatın basıncını denetle"],
      ],
    },
  },
  ...pressureInstrumentPhotoSupplements,
];
