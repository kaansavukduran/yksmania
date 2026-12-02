import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const ironPlatinumCellTitle = "Demir ve platin hangi işi yapar?";
export const ironPlatinumCellExampleTitle = "Aynı element, iki ayrı yarı hücre";

const ironReduction = -0.440;
const ferricReduction = 0.771;
const standardVoltage = ferricReduction - ironReduction;
const voltageText = (volts: number) => volts.toFixed(3).replace(".", ",").replace("-", "−");

function vessel(x: number, electrode: string, liquid: string, tone: Tone): El[] {
  return [
    poly([v(x - 1.2, 2), v(x - 1.2, 0), v(x + 1.2, 0), v(x + 1.2, 2)], { tone, open: true }),
    seg(v(x - 1.2, 1.5), v(x + 1.2, 1.5), { tone, thin: true, dash: true }),
    seg(v(x, 1.0), v(x, 3.1), { tone, bold: true }),
    txt(v(x, 2.3), electrode, "n", { bold: true }),
    txt(v(x, 0.55), liquid, "c", { small: true }),
  ];
}

export const ironPlatinumCellFigure: FigureDef = {
  caption: "Önce katı elektrotları ayır. Sonra teldeki elektronları ve tuz köprüsündeki iki iyon yönünü ayrı izle.",
  alt: "Solda Fe elektrodu ve Fe²⁺ çözeltisi, sağda platin ve Fe³⁺ ile Fe²⁺ çözeltisi. Elektron oku telde soldan sağa. Köprüde nitrat sola ve potasyum sağa yöneliyor.",
  steps: ["İki elektrodu ayır", "Elektronları izle", "Tuz köprüsünü izle"],
  draw: (_, step) => {
    const els: El[] = [
      ...vessel(-2.1, "Fe", "Fe²⁺", "b"),
      ...vessel(2.1, "Pt", "Fe³⁺ ve Fe²⁺", "c"),
      seg(v(-2.1, 3.1), v(2.1, 3.1), { tone: "ink", thin: true }),
      poly([v(-1.05, 1.2), v(-1.05, 2.05), v(1.05, 2.05), v(1.05, 1.2)], { tone: "muted", open: true }),
    ];
    if (step === 1) {
      els.push(vec(v(-1.6, 3.46), v(1.6, 3.46), { tone: "b", bold: true }), txt(v(0, 3.48), "e⁻", "n", { bold: true }));
    }
    if (step === 2) {
      els.push(
        vec(v(-0.12, 2.18), v(-1.03, 2.18), { tone: "b", bold: true }),
        vec(v(0.12, 2.18), v(1.03, 2.18), { tone: "c", bold: true }),
        txt(v(-0.64, 2.27), "NO₃⁻", "n", { small: true }),
        txt(v(0.64, 2.27), "K⁺", "n", { small: true }),
      );
    }
    const readout = [
      ["Demir anot. Fe katısı yükseltgenir ve çözeltiye Fe²⁺ geçer.", "Platin katot yüzeyidir. Çözeltideki Fe³⁺, Fe²⁺’ye indirgenir."],
      ["Elektronlar dış telde demirden platine gider.", `E° = ${voltageText(ferricReduction)} − (${voltageText(ironReduction)}) = ${voltageText(standardVoltage)} V.`],
      ["NO₃⁻ anoda, K⁺ katoda gider.", "Tuz köprüsü çözeltilerde yük birikimini önlemeye yardım eder."],
    ];
    return { els, readout: readout[step] };
  },
};

const example: WorkedExample = {
  title: ironPlatinumCellExampleTitle,
  prompt: "Standart bir pilin bir yarısında Fe ve Fe²⁺, diğerinde platinle temas eden Fe³⁺ ve Fe²⁺ var. İndirgenme potansiyelleri sırasıyla −0,440 V ve +0,771 V. Platin neden kullanılır, telde ve köprüde neler hareket eder?",
  strategy: "İndirgenme potansiyeli büyük olan yarıyı katot olarak seç. Katının tepkimeye girip girmediğine ayrı bak.",
  steps: [
    { label: "Katot ile anodu seç", explanation: "Fe³⁺, katotta Fe²⁺ olur. İki tür de çözeltide. Platin elektron aktarımı için iletken yüzey sağlar. Demir katısı anot tepkimesine katılır.", figureTitle: ironPlatinumCellTitle },
    { label: "Tel yönünü ve gerilimi bul", explanation: "Elektron anottan katoda gider. Standart pil gerilimi 0,771 − (−0,440) = 1,211 V.", figureTitle: ironPlatinumCellTitle },
    { label: "Köprüde yükü dengele", explanation: "Anotta Fe²⁺ artar, NO₃⁻ o yarıya gider. Katotta Fe³⁺, Fe²⁺’ye dönüştüğünden pozitif yük azalır. K⁺ katot yarısına gider.", figureTitle: ironPlatinumCellTitle },
  ],
  answer: "Platin iletken katot yüzeyidir. Elektron demirden platine, NO₃⁻ anoda, K⁺ katoda gider. E° = 1,211 V.",
  check: "Fe yükseltgenmesi iki elektron verir. İki Fe³⁺ iyonu birer elektron alır. Gerilimi bu katsayılarla çarpma.",
  pitfall: "Katotta gerçekleşen indirgenmeyi katı platine yüklemek.",
};

export const ironPlatinumCellSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: ironPlatinumCellTitle,
  figureTitle: ironPlatinumCellTitle,
  paragraphs: [
    "Yarı hücredeki yükseltgenen veya indirgenen tür, her zaman elektrodun malzemesi değildir. İki etkin tür çözeltideyse platin gibi inert bir elektrot tel ile çözelti arasındaki elektron aktarımına yüzey sağlar.",
    "Standart gerilimi hesaplamak için katot ve anot indirgenme potansiyellerinin farkını al. Elektronlar telde, katyon ve anyonlar çözeltiler ile tuz köprüsünde hareket eder.",
  ],
  summary: "Demir anot tepkimesine katılır. Platin yüzeyinde Fe³⁺ indirgenir. 1,211 V standart pil gerilimidir.",
  appendSection: true,
  examples: [example],
};
