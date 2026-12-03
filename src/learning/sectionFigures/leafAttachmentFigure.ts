import { C, L, PL, R, S, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const leafAttachmentFigure = mk({
  alt: "İki aşamalı gövde ve yaprak şeması. İlk aşamada geniş yaprak ayası, dar bir sapla gövde düğümüne uzanır ve birleşim yerinde koltuk tomurcuğu bulunur. İkinci aşamada yaprak tabanı gövdeyi bir kın gibi sarar.",
  caption: "Bir yaprak gövdeye sapla bağlanabilir veya tabanındaki kınla gövdeyi sarabilir. Çizimler ölçekli değildir.",
  h: 280,
  steps: ["Yaprak sapıyla bağlantı", "Yaprak kınıyla bağlantı"],
  draw: (_value, step) => {
    const stem: El[] = [R(124, 46, 147, 252, { tone: "ink", fill: "muted", bold: true })];
    if (step === 0) {
      return {
        els: [
          ...stem,
          L(145, 156, 225, 115, { tone: "c", bold: true }),
          S([[224,115],[262,80],[319,68],[352,78],[321,121],[260,133]], { tone: "c", fill: "c" }),
          C(152, 140, 6, { tone: "b", fill: "b" }),
          ...lead(313, 99, 354, 127, "aya", "c", true),
          ...lead(183, 137, 223, 158, "sap", "ink", true),
          ...lead(151, 140, 123, 114, "tomurcuk", "b", true),
          ...lead(135, 156, 97, 168, "düğüm", "ink"),
        ],
        readout: ["Dar sapı ayadan gövdeye kadar izle. Yaprak koltuğunda tomurcuk, bağlantıda düğüm bulunur."],
      };
    }
    return {
      els: [
        ...stem,
        S([[116, 113], [154, 113], [154, 197], [116, 197]], { tone: "b", fill: "b", bold: true }),
        S([[153, 115], [194, 82], [248, 64], [332, 72], [269, 82], [211, 106], [153, 146]], { tone: "c", fill: "c" }),
        PL([[118, 113], [134, 108], [152, 113]], { tone: "b", bold: true }),
        ...lead(132, 177, 100, 193, "kın", "b", true),
        ...lead(236, 81, 275, 114, "aya", "c", true),
        ...lead(135, 196, 216, 202, "düğüm", "ink"),
        ...lead(135, 58, 191, 48, "gövde", "ink"),
      ],
      readout: ["Yaprağın tabanı kın olarak gövdeyi sarar. Aya, kının üst ucundan yana uzanır."],
    };
  },
});
