import { readingRoomFacades } from "../facadeTeaching";
import { poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

function frame(left: number, bottom: number, width: number, height: number, tone: Tone): El {
  return poly([
    v(left, bottom), v(left + width, bottom),
    v(left + width, bottom + height), v(left, bottom + height),
  ], { tone, fill: tone });
}

export const facadeFigure: FigureDef = {
  caption: "İki taslak aynı genişlikte. Çizimde pencerelerin tekrarı ve büyük pencerenin vurgusu ayrı okunur.",
  alt: "Özgün okuma salonu cephe çizimleri. " + readingRoomFacades.map((facade) => facade.name + ". " + facade.observation).join(" "),
  steps: ["İki cephe", "A’da tekrar", "B’de vurgu"],
  draw: (_values, step) => {
    const elements: El[] = [];
    for (const [index, facade] of readingRoomFacades.entries()) {
      const base = index === 0 ? 4.4 : 0.4;
      const selected = step === index + 1;
      elements.push(
        txt(v(0, base + 3.0), facade.name, "e", { bold: true }),
        frame(0, base, facade.width, 2.5, "muted"),
        frame(facade.door, base, 1.4, 1.75, "ink"),
      );
      for (const window of facade.windows) {
        const highlight = selected && (index === 0 || window.width > 2);
        elements.push(frame(window.start, base + 0.95, window.width, 0.85, highlight ? "a" : "b"));
      }
      if (selected && index === 0) {
        const center = facade.width / 2;
        elements.push(seg(v(center, base - 0.2), v(center, base + 2.5), { tone: "a", dash: true }));
      }
    }
    const current = readingRoomFacades[step - 1];
    return {
      els: elements,
      readout: current
        ? [current.observation, current.interpretation]
        : ["İki cephe aynı genişlikte. “A’da tekrar” ve “B’de vurgu” adımlarını açıp pencere düzenini karşılaştır."],
    };
  },
};
