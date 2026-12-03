import { waterStockGroups, waterStockNumber } from "../mebiWaterStock";
import { seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";
import { box, pad } from "./physicsFigures058Kit";

const width = 6;
const tones: readonly Tone[] = ["b", "a", "warn"];

export const mebiWaterStockFigure: FigureDef = {
  caption: "Tüm su ile yalnız tatlı su arasında geçiş yap. Çubuğun tamamı, seçilen paydanın her seferinde yüzde 100’üdür.",
  alt: "İlk görünümde su hacminin çoğu tuzlu, küçük kısmı tatlı. İkinci görünüm tatlı suyu büyütür ve buz, yer altı, yüzey ve diğer su olarak böler.",
  steps: waterStockGroups.map(({ denominator }) => denominator),
  draw: (_value, step) => {
    const { denominator, parts } = waterStockGroups[step];
    const els: El[] = [txt(v(3, 1.43), denominator, "n", { tone: "ink", bold: true })];
    let start = 0;
    for (const [index, part] of parts.entries()) {
      const end = start + width * part.share / 100;
      els.push(box(start, 0.20, end, 0.82, tones[index]));
      if (index > 0) els.push(seg(v(start, 0.2), v(start, 0.82), { tone: "ink", thin: true }));
      start = end;
      const row = 0.4 + index * 0.51;
      els.push(box(0.13, -row - 0.12, 0.31, -row + 0.04, tones[index]),
        txt(v(0.43, -row), part.label, "e", { small: true }),
        txt(v(5.92, -row), `%${waterStockNumber.format(part.share)}`, "w", { small: true, bold: true }));
    }
    els.push(...pad(-0.3, 1.92, width + 0.3, -1.83));
    return { els, readout: [
      `Seçilen payda ${denominator} hacmi.`,
      parts.map(({ label, share }) => `${label} %${waterStockNumber.format(share)}`).join(" · "),
    ] };
  },
};
