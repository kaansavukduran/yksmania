import { codonA021 } from "../forge021BiologyA";
import { box, pad } from "./biologyFigures059Kit";
import { seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

export const codonDirectionsTitle = "Kodon ile antikodonun yönlerini karşılaştır";
const positions = [-1.6, 0, 1.6];
const start = codonA021("AUG");
const stop = codonA021("UGA");

function strand(label: string, bases: string, y: number, tone: Tone, leftToRight: boolean): El[] {
  const labelSide = leftToRight ? 1 : -1;
  const left = v(-2.25, y + 0.72 * labelSide), right = v(2.25, y + 0.72 * labelSide);
  return [
    txt(v(0, y + 1.22 * labelSide), label, "c", { tone, bold: true }),
    ...positions.flatMap((x, index) => box(x, y, 1.18, 0.96, bases[index], { tone, bold: true })),
    txt(v(-3, y), leftToRight ? "5′" : "3′", "c", { tone: "ink", bold: true }),
    txt(v(3, y), leftToRight ? "3′" : "5′", "c", { tone: "ink", bold: true }),
    vec(leftToRight ? left : right, leftToRight ? right : left, { tone, thin: true }),
  ];
}

export const codonDirectionsFigure: FigureDef = {
  source: {
    label: "TTKB 2026 · 12.1.2.1",
    url: "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=221",
  },
  caption: "İleri ile antikodonu önce kodonun karşısında, sonra kendi 5′→3′ yönünde oku. Son adımda duruş kodonunu karşılaştır.",
  alt: "RNA üçlüleri ve uçları. İlk adımda üç dik çizgi karşılıklı bazları bağlar. İkinci adımda aynı antikodon tek satırda ters sırada görünür. Son adımda duruş kodonunun altında eşleşen tRNA çizilmez.",
  steps: ["Karşılıklı hizala", "Aynı üçlüyü yeniden yaz", "Duruş kodonunu oku"],
  draw: (_value, step) => {
    const border = pad(v(-3.65, -3.15), v(3.65, 3.65));
    if (step === 1) return {
      els: [...border, ...strand("tRNA antikodonu", start.anticodon5!, 0, "b", true)],
      readout: [`Aynı antikodon 5′${start.anticodon5}3′.`, "Önceki adımda sağdaki 5′ uçtan başlayıp sola doğru okuduğun harfler bunlar."],
    };
    if (step === 2) return {
      els: [...border, ...strand("mRNA duruş kodonu", stop.codon, 0.65, "a", true)],
      readout: [`5′${stop.codon}3′ standart duruş kodonudur.`, "Bu durumda bir tRNA antikodonu eşleşmez. Salıverme faktörü çevirinin bitmesini sağlar."],
    };
    return {
      els: [
        ...border,
        ...positions.map(x => seg(v(x, 1.47), v(x, -0.77), { tone: "muted", dash: true, thin: true })),
        ...strand("mRNA kodonu", start.codon, 1.95, "a", true),
        ...strand("tRNA antikodonu", start.anticodonAligned!, -1.25, "b", false),
      ],
      readout: [`mRNA 5′${start.codon}3′ ile tRNA 3′${start.anticodonAligned}5′ karşılıklı.`, `A–U ve G–C eşleşmesine dikkat et. AUG, ${start.aminoName.toLocaleLowerCase("tr-TR")} kodonudur.`],
    };
  },
};
