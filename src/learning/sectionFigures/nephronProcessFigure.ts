import { renalBalance019 } from "../forge019Biology";
import type { El } from "./figureKit";
import { A, B, L, R, T, mk } from "./biologyFigures060Kit";

const balance = renalBalance019(100, 20, 90);
const operations = [
  { label: "Süzülme", detail: "Sıvı ve geçebilen bir madde kılcal kandan Bowman aralığına geçer.", quantity: balance.filtered },
  { label: "Geri emilim", detail: "Madde tüp sıvısından doku aralığı üzerinden kana döner.", quantity: balance.reabsorbed },
  { label: "Salgılama", detail: "Madde kan ve doku tarafından tüp sıvısına eklenir.", quantity: balance.secreted },
  { label: "Atım", detail: "Tüpte kalan madde idrarla vücuttan uzaklaşır.", quantity: balance.excreted },
];

export const nephronProcessFigure = mk({
  caption: "Nitel akış çiziminde dört yönü izle. Sayılar aynı maddeye ait örnek bir dakika bilançosudur.",
  alt: "Solda kan tarafı, sağda tüp sıvısı. Süzülme ve salgılama sağa, geri emilim sola, atım idrar yönünde aşağıya doğru. Her adımda bir ok vurgulanır.",
  h: 482,
  steps: operations.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [
      R(49, 73, 140, 385, { tone: "b", fill: "b" }),
      R(390, 73, 481, 385, { tone: "c", fill: "c" }),
      T(94, 48, "Kan tarafı", "c", { bold: true }),
      T(435, 48, "Tüp sıvısı", "c", { bold: true }),
      L(94, 96, 94, 353, { tone: "b", thin: true }),
      L(435, 96, 435, 353, { tone: "c", thin: true }),
    ];
    for (const [index, y] of [146, 240, 334].entries()) {
      const active = step === index;
      const sign = index === 1 ? -1 : 1;
      const tone = active ? "a" : "muted";
      els.push(A(266 - 104 * sign, y, 266 + 104 * sign, y, tone, { bold: active }), T(266, y - 27, operations[index].label, "c", { tone, bold: active }));
    }
    els.push(A(435, 387, 435, 425, step === 3 ? "a" : "muted", { bold: step === 3 }));
    els.push(...B(435, 449, "İdrar", { w: 100, h: 42, tone: step === 3 ? "a" : "muted" }));
    const { detail, quantity } = operations[step];
    return {
      els,
      readout: [
        detail,
        step === 3 ? `Atılan = ${balance.filtered} + ${balance.secreted} − ${balance.reabsorbed} = ${quantity} mg/dakika.` : `Örnek miktar ${quantity} mg/dakika.`,
      ],
    };
  },
});
