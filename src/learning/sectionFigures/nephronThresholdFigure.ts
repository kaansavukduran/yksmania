import { nephron019 } from "../forge019Biology";
import { fmt, type El } from "./figureKit";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";

const capacity = 100;
const estimate = (filtered: number) => nephron019("proximal", false, filtered / 100, 100, capacity);
const xAt = (filtered: number) => 82 + 2.12 * filtered;
const yAt = (rate: number) => 280 - 1.82 * rate;

export const nephronThresholdFigure = mk({
  caption: "Oyuncak modelde süzülen yükü değiştir. Taşıma kapasitesine ulaşıldığında geri emilim sürer ve artan yükün bir bölümü atılır.",
  alt: "Yatay eksen süzülen yük, düşey eksen geri emilen ya da atılan miktar. Geri emilim yüz birime kadar yükselip yataylaşır. Atım yüz birimi aşan yüklerde yükselir. İki işaret aynı seçili yükü gösterir.",
  h: 386,
  param: { label: "Süzülen yük", min: 0, max: 180, step: 5, init: 150, unit: " mg/dakika" },
  draw: (filtered) => {
    const { reabsorbed, excreted } = estimate(filtered);
    const x = xAt(filtered);
    const inputs = [0, capacity, 180];
    const els: El[] = [
      A(xAt(0), yAt(0), xAt(0), 45),
      A(xAt(0), yAt(0), xAt(180) + 8, yAt(0)),
      T(251, 35, "Taşınan miktar (mg/dakika)", "c", { bold: true }),
      T(268, 343, "Süzülen yük (mg/dakika)", "c", { bold: true }),
      L(x, yAt(0), x, yAt(116), { tone: "muted", dash: true }),
      PL(inputs.map((load) => [xAt(load), yAt(estimate(load).reabsorbed)]), { open: true, tone: "b", bold: true }),
      PL(inputs.map((load) => [xAt(load), yAt(estimate(load).excreted)]), { open: true, tone: "warn", dash: true, bold: true }),
      C(x, yAt(reabsorbed), 6, { tone: "b", fill: "b" }),
      C(x, yAt(excreted), 6, { tone: "warn", fill: "warn" }),
    ];
    for (const tick of [0, 50, 100, 150, 180]) {
      const tickX = xAt(tick);
      els.push(T(tickX, 307, String(tick), "c", { tone: "muted" }));
    }
    for (const tick of [50, 100]) {
      const tickY = yAt(tick);
      els.push(T(71, tickY, String(tick), "w", { tone: "muted" }), L(75, tickY, 82, tickY, { thin: true }));
    }
    return {
      els,
      readout: [
        `Geri emilen ${fmt(reabsorbed)} mg/dakika. Atılan ${fmt(excreted)} mg/dakika.`,
        filtered > capacity ? "Taşıyıcılar kapasitesinde çalışır. Fazla süzülen miktar idrarla atılır." : "Süzülen yük kapasiteyi aşmadığı için bu modelde tamamı geri emilir.",
      ],
    };
  },
});
