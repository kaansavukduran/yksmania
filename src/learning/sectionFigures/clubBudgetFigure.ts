import { budgetNumber, clubBudget, defaultBookExpense } from "../clubBudget";
import { poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

function budgetBar(x: number, value: number, title: string, tone: Tone): El[] {
  const y = value / 200;
  return [
    poly([v(x - 1, 0), v(x + 1, 0), v(x + 1, y), v(x - 1, y)], { tone, fill: tone }),
    txt(v(x, y + 0.35), budgetNumber.format(value), "n", { bold: true }),
    txt(v(x, -0.50), title, "c", { bold: true }),
  ];
}

export const clubBudgetFigure: FigureDef = {
  caption: "Kurgu okul kulübü bütçesi. Ekim kitap giderini değiştir ve her ayın gelirini, giderini ve kalan bakiyesini karşılaştır.",
  alt: "Her adım aynı lira ekseninde iki sütun gösterir. Gelir solda, toplam gider sağda. Aylık fark ve devreden bakiye aşağıdaki metinde yazılı.",
  steps: clubBudget().map(({ month }) => month),
  param: { label: "Ekim kitap gideri", min: 0, max: 900, step: 50, init: defaultBookExpense, unit: "TL" },
  draw: (bookExpense, step) => {
    const row = clubBudget(bookExpense)[step];
    const els: El[] = [];
    for (let value = 0; value <= 2000; value += 500) {
      const y = value / 200;
      els.push(seg(v(0, y), v(7, y), { tone: "muted", thin: true }));
      els.push(txt(v(-0.25, y), budgetNumber.format(value), "w", { small: true }));
    }
    els.push(
      txt(v(0, 10.9), "TL", "w", { small: true }),
      ...budgetBar(2.1, row.income, "Gelir", "b"),
      ...budgetBar(5.15, row.expense, "Gider", "c"),
    );
    return {
      els,
      readout: [
        `${row.month}: gelir ${budgetNumber.format(row.income)} TL, gider ${budgetNumber.format(row.expense)} TL.`,
        `Aylık fark ${budgetNumber.format(row.difference)} TL. Ay sonu bakiye ${budgetNumber.format(row.balance)} TL.`,
      ],
    };
  },
};
