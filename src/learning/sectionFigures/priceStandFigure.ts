import { frontChoices, standArrangements } from "../priceStand";
import { poly, txt, v, type El, type FigureDef } from "./figureKit";

const arrangementCount = standArrangements(frontChoices[0]).length;

export const priceStandFigure: FigureDef = {
  alt: "İki sıralı bir tezgâhta üç sütun. Arka ortadaki 22 TL sabit. Okunabilen her sütunda öndeki fiyat daha düşük.",
  caption: "Ön orta ürünü değiştir. İleri düğmesiyle aynı seçim için mümkün olan sol ve sağ sütunları sırayla gör.",
  param: { label: "Ön orta ürün", min: 6, max: 18, step: 4, init: 10, unit: "TL" },
  steps: Array.from({ length: arrangementCount }, (_, index) => `Düzen ${index + 1}`),
  draw: (frontMiddle, step) => {
    const { front, back } = standArrangements(frontMiddle)[step];
    const els: El[] = [];
    for (const [row, y, label] of [[back, 2.25, "Arka"], [front, -0.6, "Ön"]] as const) {
      els.push(txt(v(-6.6, y), label, "e", { bold: true }));
      row.forEach((price, column) => {
        const x = -3 + 4 * column;
        const fixed = row === back && column === 1;
        els.push(
          poly([v(x - 1.6, y - 1.05), v(x + 1.6, y - 1.05), v(x + 1.6, y + 1.05), v(x - 1.6, y + 1.05)],
            { tone: fixed ? "b" : "muted", fill: fixed ? "b" : "muted", bold: fixed }),
          txt(v(x, y), `${price} TL`, "c", { tone: "ink", bold: true }),
        );
      });
    }
    return {
      els,
      readout: [
        `Sol ${front[0]} < ${back[0]}, orta ${front[1]} < ${back[1]}, sağ ${front[2]} < ${back[2]} TL.`,
        `Bu ön orta seçimde ${arrangementCount} düzen. Tüm seçimler: ${frontChoices.length} × ${arrangementCount} = ${frontChoices.length * arrangementCount}.`,
      ],
    };
  },
};
