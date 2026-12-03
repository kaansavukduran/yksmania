import { oxideExamples, periodicTrends } from "../mebiPeriodicTrends";
import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

export const periodicTrendsFigure: FigureDef = {
  caption: "Her adımda bir özellik seçilir. Yatay ok, aynı periyotta sağa gitmeyi gösterir. Düşey ok, aynı grupta aşağı inmeyi gösterir. Okların metni o yöndeki genel eğilimdir.",
  alt: "Periyodik tablo biçiminin üzerinde sağa, yanında aşağı bakan iki ok ve yönlü eğilim etiketleri. Sekiz adımda yarıçap, iyonlaşma enerjisi, elektronegatiflik, elektron ilgisi, metalik ve ametalik özellik, asidik ve bazik oksitler okunur.",
  steps: periodicTrends.map(({ label }) => label),
  draw: (_val, step) => {
    const { label, across, down, why } = periodicTrends[step];
    const horizontal = step === 3 ? "Daha çok enerji açığa çıkar" : across;
    const vertical = step === 3 ? "Daha az enerji açığa çıkar" : down;
    const els: El[] = [
      poly([v(0, 1.85), v(0.68, 1.85), v(0.68, 1.1), v(1.23, 1.1), v(1.23, 0.62), v(4.35, 0.62), v(4.35, 1.14), v(6.03, 1.14), v(6.03, 1.85), v(6.62, 1.85), v(6.62, -0.6), v(0, -0.6)], { tone: "muted", fill: "muted", thin: true }),
      vec(v(0.1, 2.62), v(6.55, 2.62), { tone: "b", bold: true }),
      txt(v(3.3, 3.33), `Sağa: ${horizontal}`, "c", { bold: true }),
      vec(v(-0.51, 1.72), v(-0.51, -0.61), { tone: "c", bold: true }),
      txt(v(3.3, -1.24), `Aşağı: ${vertical}`, "c", { bold: true }),
      txt(v(-0.85, 3.86), " ", "c"),
      txt(v(6.92, -1.71), " ", "c"),
    ];
    return { els, readout: [`${label}. Periyotta sağa: ${across.toLocaleLowerCase("tr")}. Grupta aşağı: ${down.toLocaleLowerCase("tr")}.`, why] };
  },
};

const oxideTones: Record<string, Tone> = { Bazik: "b", Amfoter: "c", Asidik: "a" };

export const oxideTrendsFigure: FigureDef = {
  caption: "İleri ile üçüncü periyotta soldan sağa seçilmiş oksitleri gör. Formülün altındaki sınıf, o oksidin asit–baz tepkimeleriyle ilgilidir.",
  alt: "Üçüncü periyotta Na, Mg, Al, Si ve P konumları bir şerit üzerinde. Her adımda seçilen konumun oksidi ve bazik, amfoter veya asidik niteliği okunur.",
  steps: oxideExamples.map(({ symbol }) => symbol),
  source: { label: "RSC üçüncü periyot oksitleri", url: "https://edu.rsc.org/download?ac=531990" },
  draw: (_val, step) => {
    const { symbol, className, detail } = oxideExamples[step];
    const tone = oxideTones[className];
    const els: El[] = [];
    ["Na", "Mg", "Al", "Si", "P"].forEach((label, index) => {
      const x = index * 1.3;
      const fill = index === step ? tone : "muted";
      els.push(poly([v(x - 0.49, 1.45), v(x + 0.49, 1.45), v(x + 0.49, 0.6), v(x - 0.49, 0.6)], { tone: fill, fill, thin: true }));
      els.push(txt(v(x, 1.03), label, "c", { bold: index === step }));
    });
    els.push(txt(v(2.6, -0.16), symbol, "c", { bold: true, tone }), txt(v(2.6, -0.84), className, "c", { bold: true, tone }));
    els.push(txt(v(-0.8, 1.8), " ", "c"), txt(v(6.02, -1.16), " ", "c"));
    return { els, readout: [`${symbol}: ${className}.`, detail] };
  },
};
