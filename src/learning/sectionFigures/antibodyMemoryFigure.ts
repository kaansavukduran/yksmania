import type { El } from "./figureKit";
import { A, PL, T, mk } from "./biologyFigures060Kit";
import { graph } from "./biologyFigures061Kit";

function response(x: number, encounter: number, height: number, delay: number, rise: number) {
  const phase = Math.max(0, x - encounter - delay) / rise;
  return height * phase * Math.exp(1 - phase);
}

export const antibodyMemoryFigure = mk({
  caption:
    "Antijen A ile ilk karşılaşmadan sonra ikinci karşılaşmayı değiştir. Eksenleri aynı kalan bu şemada A ve B için nitel antikor yanıtlarını oku. Eğriler ölçüm verisi içermez.",
  alt: "Yatay eksen zaman, düşey eksen antikor düzeyi. A ile ilk karşılaşmanın ardından aynı A veya farklı B seçilebilir. Çizimin altındaki metin değişen antikor yanıtını açıklar.",
  h: 335,
  steps: ["Yeniden A", "İlk kez B"],
  draw: (_value, step) => {
    const sameAntigen = step === 0;
    const first = 0.7;
    const next = 5.2;
    const g = graph({ x0: 100, yb: 250, w: 382, h: 148, xmax: 10, ymax: 1.05, xl: "zaman", yl: "antikor", xlBelow: true });
    const firstA = (x: number) => response(x, first, 0.29, 0.65, 0.85);
    const antiA = (x: number) => firstA(x) + (sameAntigen ? response(x, next, 0.89, 0.18, 0.85) : 0);
    const antiB = (x: number) => response(x, next, 0.29, 0.65, 0.85);
    const els: El[] = [
      ...g.els,
      PL(g.plot(antiA, 0, 10, 100), { open: true, bold: true, tone: "a" }),
      A(g.X(first), 281, g.X(first), 254, "warn"),
      A(g.X(next), 281, g.X(next), 254, "warn"),
      T(g.X(first), 306, "İlk A", "c", { tone: "warn", bold: true }),
      T(g.X(next), 306, sameAntigen ? "Yeniden A" : "İlk B", "c", { tone: "warn", bold: true }),
      T(g.X(2.2), 175, "Birincil A yanıtı", "c", { tone: "a", bold: true }),
    ];
    if (sameAntigen) {
      els.push(T(g.X(6.8), 76, "İkincil A yanıtı", "c", { tone: "a", bold: true }));
    } else {
      els.push(PL(g.plot(antiB, next + 0.64, 10, 64), { open: true, bold: true, tone: "b" }));
      els.push(T(g.X(6.7), 175, "Birincil B yanıtı", "c", { tone: "b", bold: true }));
    }
    return { els, readout: [sameAntigen
      ? "A antijeni yeniden görüldüğünde A’ya özgü bellek daha hızlı ve yüksek bir antikor yanıtını destekleyebilir."
      : "B antijeniyle ilk karşılaşmada B’ye özgü birincil yanıt oluşur. Bu sırada ilk karşılaşmadan kalan A antikoru azalır."] };
  },
});
