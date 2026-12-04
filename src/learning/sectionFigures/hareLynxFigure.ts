import { formatPeltCount, hareLynxRecords } from "../hareLynxEvidence";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";

const firstYear = hareLynxRecords[0][0];
const lastYear = hareLynxRecords[hareLynxRecords.length - 1][0];
const markers = [1850, 1875, 1900, 1925];
const x = (year: number) => 89 + 407 * (year - firstYear) / (lastYear - firstYear);
const y = (count: number) => 320 - 222 * count / 160_000;

export const hareLynxFigure = mk({
  caption: "Tarihsel kayıtlara dayanan ölçekli grafik. Düz çizgi tavşan, kesikli çizgi vaşak. Düşey eksen ticarete kaydedilen kürk sayısını binlik birimle gösterir.",
  alt: "1845–1935 arasında aynı sayı eksenindeki iki seri. Seçilen yılın tam tavşan ve vaşak kayıtları metin olarak da verilir.",
  h: 388,
  param: { label: "Yıl", min: firstYear, max: lastYear, step: 1, init: 1863, plain: true },
  draw: (year) => {
    const [, hare, lynx] = hareLynxRecords[year - firstYear];
    return {
      els: [
        L(37, 21, 79, 21, { tone: "b", bold: true }),
        T(88, 21, "Tavşan", "e", { tone: "b", bold: true }),
        L(286, 21, 328, 21, { tone: "warn", dash: true, bold: true }),
        T(337, 21, "Vaşak", "e", { tone: "warn", bold: true }),
        T(88, 64, "Kürk (bin)", "e", { bold: true }),
        ...[0, 40, 80, 120, 160].flatMap(mark => [
          L(x(firstYear), y(mark * 1000), x(lastYear), y(mark * 1000), { tone: "muted", thin: true }),
          T(x(firstYear) - 7, y(mark * 1000), String(mark), "w"),
        ]),
        L(x(firstYear), y(0), x(lastYear), y(0), { bold: true }),
        L(x(firstYear), y(160_000), x(firstYear), y(0), { bold: true }),
        ...markers.map(marker => T(x(marker), 344, String(marker))),
        T(284, 372, "Yıl", "c", { bold: true }),
        L(x(year), y(160_000), x(year), y(0), { tone: "muted", dash: true }),
        PL(hareLynxRecords.map(([time, count]) => [x(time), y(count)]), { tone: "b", open: true, bold: true }),
        PL(hareLynxRecords.map(([time, , count]) => [x(time), y(count)]), { tone: "warn", open: true, dash: true, bold: true }),
        C(x(year), y(hare), 6, { tone: "b", fill: "b", bold: true }),
        C(x(year), y(lynx), 6, { tone: "warn", fill: "warn", bold: true }),
      ],
      readout: [`${year} · Tavşan: ${formatPeltCount(hare)} · Vaşak: ${formatPeltCount(lynx)} kürk kaydı.`],
    };
  },
});
