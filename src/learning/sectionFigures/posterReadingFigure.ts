import { workshopPoster } from "../posterReading";
import { poly, txt, v, type El, type FigureDef } from "./figureKit";

const groups = [
  { name: "Etkinlik", rows: [0], readout: "Başlık ne duyurulduğunu, zaman satırı ne zaman başlayacağını bildirir." },
  { name: "Yaş ve kayıt", rows: [1, 2], readout: "Yaş ve ön kayıt iki ayrı koşuldur. Yalnız yaş koşulunu sağlamak yeterli değildir." },
  { name: "Ücret ve yer", rows: [3, 4], readout: "Ücret ile kontenjan farklı bilgilerdir. Kaç yer kaldığı afişte yazmıyor." },
] as const;

export const posterReadingFigure: FigureDef = {
  caption: "Özgün örnek afiş. İlgili satırları sırayla vurgula ve her satırın hangi soruya cevap verdiğini düşün.",
  alt: `${workshopPoster.title}. ${workshopPoster.details.map(({ label, value }) => `${label}: ${value}`).join(". ")}.`,
  steps: groups.map(({ name }) => name),
  draw: (_value, step) => {
    const group = groups[step];
    const els: El[] = [
      poly([v(0, 0), v(11, 0), v(11, 7.2), v(0, 7.2)], { tone: "muted", fill: "muted" }),
      txt(v(5.5, 6.45), workshopPoster.title, "c", { bold: true }),
    ];
    workshopPoster.details.forEach(({ label, value }, index) => {
      const y = 5.20 - index * 1.02;
      const selected = group.rows.some((row) => row === index);
      if (selected) {
        els.push(poly([v(0.52, y - 0.40), v(10.48, y - 0.40), v(10.48, y + 0.40), v(0.52, y + 0.40)], { tone: "a", fill: "a", bold: true }));
      }
      els.push(
        txt(v(0.82, y), label, "e", { bold: true, small: true }),
        txt(v(10.18, y), value, "w"),
      );
    });
    return { els, readout: [group.readout] };
  },
};
