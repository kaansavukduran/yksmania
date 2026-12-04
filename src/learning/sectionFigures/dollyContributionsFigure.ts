import { dollyHistoricalSource } from "../dollyEvidence";
import { A, B, T, mk } from "./biologyFigures060Kit";

export const dollyContributionsFigure = {
  ...mk({
    caption: "Dolly’nin üç ayrı biyolojik katkısını gösteren şema. Aynı ırktan iki koyunun rolleri ayrıdır.",
    alt: "Finn Dorset kutusundan Dolly’ye çekirdek DNA’sı oku. Scottish Blackface yumurta vericisinden mitokondri DNA’sı oku. Ayrı Scottish Blackface taşıyıcıdan gebelik ortamı oku.",
    h: 366,
    draw: () => ({
      els: [
        ...B(134, 47, "Finn Dorset\nÇekirdek vericisi", { w: 238, bold: true, tone: "a" }),
        ...B(398, 47, "Scottish Blackface\nYumurta vericisi", { w: 238, bold: true, tone: "c" }),
        A(134, 124, 216, 181, "a"),
        A(398, 124, 316, 181, "c"),
        T(119, 112, "Çekirdek DNA’sı", "c", { tone: "a", bold: true }),
        T(407, 112, "Mitokondri DNA’sı", "c", { tone: "c", bold: true }),
        ...B(266, 205, "Dolly · 1996", { w: 156, bold: true }),
        A(266, 285, 266, 232, "b"),
        T(282, 263, "Gebelik ortamı", "e", { tone: "b", bold: true }),
        ...B(266, 325, "Scottish Blackface\nTaşıyıcı", { w: 254, bold: true, tone: "b" }),
      ],
      readout: ["Çekirdek, yumurta ve gebelik ortamı üç katkıdır. Yumurta vericisi ile taşıyıcı aynı ırktandır ve iki ayrı koyundur."],
    }),
  }),
  source: dollyHistoricalSource,
};
