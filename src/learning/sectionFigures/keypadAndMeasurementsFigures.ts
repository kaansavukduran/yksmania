import {
  firstKeypad, keypadTitle, mapKeypad, scalePairs, scalesErrors, scalesTitle, secondKeypad,
} from "../keypadAndMeasurements";
import { seg, txt, v, type El, type FigureDef } from "./figureKit";
import { cell, nf } from "./mathFigures060TytKit";

const keySpacing = 0.87;
const leftWidth = 3 * keySpacing;
const rightStart = 3.42;
const keyPosition = (position: number) => position === 9
  ? { x: keySpacing, y: -3 * keySpacing }
  : { x: (position % 3) * keySpacing, y: -Math.floor(position / 3) * keySpacing };

const keypadFigure: FigureDef = {
  caption: "İlk düzende bir rakam seç. İkinci düzende aynı satır ve sütunu oku.",
  alt: "Yan yana iki hesap makinesi rakam dizilimi. Seçili basamağın konumu iki tarafta da vurgulanır.",
  param: { label: "İlk düzende basılan rakam", min: 0, max: 9, step: 1, init: 1 },
  draw: (digit) => {
    const selected = firstKeypad.indexOf(digit);
    const match = mapKeypad(digit, firstKeypad, secondKeypad);
    const h = 0.73, w = 0.74;
    const els: El[] = [
      txt(v(leftWidth / 2, 1.05), "İlk düzen", "n", { bold: true }),
      txt(v(rightStart + leftWidth / 2, 1.05), "İkinci düzen", "n", { bold: true }),
    ];
    const { y } = keyPosition(selected);
    els.push(seg(v(leftWidth, y + h / 2), v(rightStart - 0.07, y + h / 2), { tone: "b", dash: true, thin: true }));
    for (const [index, keypad] of [firstKeypad, secondKeypad].entries()) {
      keypad.forEach((key, position) => {
        const { x, y } = keyPosition(position);
        els.push(...cell(x + index * rightStart, y, w, h, String(key), position === selected ? "b" : "muted", { small: false }));
      });
    }
    return { els, readout: [`İlk düzende ${digit} olan tuş, ikinci düzende ${match}.`] };
  },
};

const errorHeading = (offset: number) => offset === -1 ? "−1" : offset === 1 ? "+1" : "0";
const measurementFigure: FigureDef = {
  caption: "İki gerçek kütle arasındaki farkı değiştir. Eşit ölçüm veren hata çiftleri vurgulanır.",
  alt: "Üç satır ilk tartımın, üç sütun ikinci tartımın hatasını gösterir. Her hücrede iki bağımsız hatanın ortak olasılığı yazılıdır.",
  param: { label: "İkinci paketin kütle farkı (kg)", min: 0, max: 3, step: 1, init: 1 },
  draw: (gap) => {
    const { rows, matchingBasisPoints } = scalePairs(gap);
    const w = 1.26, h = 0.8;
    const els: El[] = [
      txt(v(2.5 * w, 1.14), "İkinci hata (kg)", "n", { bold: true }),
      txt(v(0, -3.13), "İlk hata (kg)", "e", { bold: true }),
    ];
    for (const [index, { offset }] of scalesErrors.entries()) {
      els.push(...cell((index + 1) * w, 0, w, h, errorHeading(offset), "muted", { small: false }));
      els.push(...cell(0, -(index + 1) * h, w, h, errorHeading(offset), "muted", { small: false }));
    }
    const matches: string[] = [];
    rows.forEach((row, first) => row.forEach(({ first: firstError, second: secondError, product, equal }, second) => {
      if (equal) matches.push(`(${errorHeading(firstError)}; ${errorHeading(secondError)})`);
      els.push(...cell((second + 1) * w, -(first + 1) * h, w, h, `%${nf(product / 100, 0)}`, equal ? "b" : "muted", { fill: equal, small: false }));
    }));
    return { els, readout: [
      `İki ölçümün eşit olma olasılığı %${nf(matchingBasisPoints / 100, 0)}.`,
      matches.length ? `Eşit ölçüm veren hata çiftleri ${matches.join(", ")}.` : "Eşit ölçüm veren hata çifti yok.",
    ] };
  },
};

export const keypadAndMeasurementsFigures = {
  "sayi-basamaklari": { [keypadTitle]: keypadFigure },
  "tyt-mat-olasilik-kaynak-036": { [scalesTitle]: measurementFigure },
};
