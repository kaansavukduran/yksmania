import type { WorkedExample } from "./guides/types";
import { modelGravity, waterDensity, waterPressureKPa } from "./mebiHydrostaticFilling";
import { fmt, pt, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const depthPressureTitle = "Basınç grafiğinde yüzey başlangıcını seç";

const airPressureKPa = 100;
const maxDepthMetres = 1;

export function pressureAtDepth(depthDecimetres: number) {
  const depth = depthDecimetres / 10;
  const gaugeKPa = waterPressureKPa(depth);
  return { depth, gaugeKPa, totalKPa: airPressureKPa + gaugeKPa };
}

export const depthPressureFigure: FigureDef = {
  caption: "Aynı derinlikte iki gösterimi karşılaştır. Su için ρ = 1000 kg/m³ ve g = 10 m/s².",
  alt: "Yatay eksen yüzeyden düşey derinliği metre cinsinden, düşey eksen basıncı kilopascal cinsinden gösterir. Seçime göre düşey eksen sıfırdan veya 100 kilopascaldan başlar. Kaydırıcı grafikte bir nokta seçer.",
  steps: ["Suyun katkısı", "Toplam basınç"],
  param: { label: "Düşey derinlik", min: 0, max: 10, step: 1, init: 8, unit: " dm", plain: true },
  draw: (depthDecimetres, step) => {
    const { depth, gaugeKPa, totalKPa } = pressureAtDepth(depthDecimetres);
    const offset = step ? airPressureKPa : 0;
    const maximumGauge = waterPressureKPa(maxDepthMetres);
    const x = depth * 8;
    const y = gaugeKPa / 2;
    return {
      els: [
        ...[0.5, 1].map((d) => seg(v(d * 8, 0), v(d * 8, maximumGauge / 2), { tone: "muted", thin: true, dash: true })),
        ...[5, 10].map((p) => seg(v(0, p / 2), v(8, p / 2), { tone: "muted", thin: true, dash: true })),
        vec(v(0, 0), v(8.65, 0), { tone: "ink" }),
        vec(v(0, 0), v(0, 5.7), { tone: "ink" }),
        txt(v(8.65, -0.25), "h (m)", "se", { small: true }),
        txt(v(0, 5.7), "P (kPa)", "ne", { small: true }),
        ...[0, 0.5, 1].map((d) => txt(v(d * 8, -0.4), fmt(d), "s", { small: true })),
        ...[0, 5, 10].map((p) => txt(v(-0.15, p / 2), fmt(offset + p), "w", { small: true })),
        seg(v(0, 0), v(8, maximumGauge / 2), { tone: "b", bold: true }),
        ...(depth > 0 ? [
          seg(v(x, 0), v(x, y), { tone: "c", dash: true }),
          seg(v(0, y), v(x, y), { tone: "c", dash: true }),
        ] : []),
        pt(v(x, y), "K", x >= 7 ? "nw" : "ne", "c"),
      ],
      readout: [
        `K noktası yüzeyden ${fmt(depth)} m derinde. ${step ? "Toplam basınç" : "Suyun katkısı"} ${step ? totalKPa : gaugeKPa} kPa.`,
        step ? "Bu eksen yüzeydeki 100 kPa’dan başlar. Her 1 m derinlik 10 kPa ekler."
          : "Yüzeyde suyun kendi katkısı 0 kPa. Her 1 m derinlik 10 kPa ekler.",
      ],
    };
  },
};

const depthPressureExample: WorkedExample = {
  title: "Suyun katkısını ve toplam basıncı ayır",
  scopeNote: "Ek pratik",
  prompt: "Açık kaptaki K noktası su yüzeyinden düşey olarak 0,8 m aşağıda. Suyun özkütlesi 1000 kg/m³, g = 10 m/s² ve atmosfer 100 kPa. Suyun yaptığı basınç nedir? Toplam basınç nedir?",
  strategy: "Grafikte önce yüzeyden gelen katkıyı ayır. Açık kaptaki toplam basınç için yüzey basıncını sonradan ekle.",
  steps: [
    { label: "Derinliği doğru al", explanation: "Kaba eğik bir cetvel yerleştirilirse cetvelin uzunluğu derinlik değildir. Yüzeyden K’ya düşey uzaklık 0,8 m." },
    { label: "Sıvının katkısını hesapla", expression: `${waterDensity} × ${modelGravity} × 0,8 = 8000 Pa = 8 kPa`, explanation: "Grafiği Suyun katkısı konumunda, derinliği 8 dm’de oku.", figureTitle: depthPressureTitle },
    { label: "Yüzey basıncını ekle", expression: "100 + 8 = 108 kPa", explanation: "Toplam basınç konumuna geç. Yüzey 100 kPa, aynı K noktası 108 kPa." },
  ],
  answer: "Suyun basıncı 8 kPa, toplam basınç 108 kPa.",
  check: "Derindeki mutlak basınç, açık yüzeydeki 100 kPa’dan büyük.",
  pitfall: "Kabın biçimi veya ne kadar su aldığı yerine K’nın düşey derinliğini kullan. Su eklenip derinlik artarsa basınç da artar.",
};

export const depthPressureSupplement = {
  title: depthPressureTitle,
  figureTitle: depthPressureTitle,
  appendSection: true as const,
  paragraphs: [
    "Durgun suyun her 1 metresi bu örnekte basınca 10 kPa ekler. 0, 0,5 ve 1 m derinlikleri grafikte 0, 5 ve 10 kPa’ya karşılık gelir. Bu doğruda eğim, suyun özkütlesi ile g’nin çarpımından gelir.",
    "Toplam basınçta yüzeye etki eden 100 kPa atmosfer basıncı da bulunur. Noktanın derinliği ve eğim değişmez. Toplam basınç grafiğinin düşey ekseni bu yüzden 100 kPa’dan başlar.",
  ],
  summary: "Suyun katkısı ρgh. Açık kaptaki toplam basınç P₀ + ρgh. Örnekte 0,8 m’de 8 kPa su, 108 kPa toplam.",
  examples: [depthPressureExample],
};
