import { seatPairCount, seatRelation } from "../oppositeSeats";
import { circle, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

const printedNumber = new Intl.NumberFormat("tr-TR");

export const oppositeSeatsFigure: FigureDef = {
  caption: "Masadaki sütun sayısını seç. Sırayla aynı sıradaki komşu, karşılıklı ve uygun bir çifti karşılaştır.",
  alt: "Bir masanın iki uzun kenarında karşı karşıya olacak biçimde numaralanmış iki koltuk sırası. Seçili iki koltuğun ilişkisi hem çizgiyle hem metinle gösterilir.",
  param: { label: "Kenar başına koltuk", min: 2, max: 5, step: 1, init: 4, plain: true },
  steps: ["Yan yana çifti incele", "Karşılıklı çifti incele", "Uygun çifti incele"],
  draw: (columns, step) => {
    const counts = seatPairCount(columns);
    const second = [1, columns, columns + 1][step];
    const relation = seatRelation(0, second, columns);
    const left = -(columns - 1) * 0.85;
    const center = (index: number) => v(left + index % columns * 1.7, index < columns ? 1.3 : -1.3);
    const els: El[] = [
      poly([v(left - 0.8, 0.65), v(-left + 0.8, 0.65), v(-left + 0.8, -0.65), v(left - 0.8, -0.65)], { tone: "muted", fill: "muted" }),
      seg(center(0), center(second), { tone: relation === "Uygun" ? "a" : "warn", dash: true, bold: true }),
    ];
    for (let index = 0; index < counts.seats; index++) {
      const selected = index === 0 || index === second;
      const position = center(index);
      els.push(circle(position, 0.41, { tone: selected ? "b" : "muted", fill: selected ? "b" : "muted", bold: selected }));
      els.push(txt(position, String(index + 1), "c", { tone: "ink", bold: selected }));
    }
    return { els, readout: [
      `1 ile ${second + 1} numaralı koltuklar: ${relation.toLocaleLowerCase("tr-TR")}.`,
      `${counts.total} sırasız çiftten ${counts.adjacent} yan yana ve ${counts.opposite} karşılıklı. Uygun çift: ${counts.allowed}.`,
      `İki özel kişi ve diğerleri yerleştirildiğinde ${printedNumber.format(counts.seatings)} düzen var.`,
    ] };
  },
};
