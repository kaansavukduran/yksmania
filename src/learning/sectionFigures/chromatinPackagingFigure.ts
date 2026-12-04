import { chromatinPackagingSteps } from "../chromatinPackagingEvidence";
import { C, R, S, T, mk } from "./biologyFigures060Kit";

const wave = (x: number, y: number, phase: number): [number, number][] => Array.from({ length: 45 }, (_, i) => [x + i * 9, y + 30 * Math.sin(i * Math.PI / 9 + phase)]);

export const chromatinPackagingFigure = mk({
  caption: "DNA’nın paketlenme düzeylerinin nitel modeli. Renkli çizgi DNA’yı, daireler histon çekirdeklerini simgeler.",
  alt: "Dört adım. Önce DNA üzerinde seçilmiş bir gen parçası. Sonra bir histon çekirdeğinin çevresinde DNA. Ardından art arda bağlı nükleozomlar. Son olarak X biçiminde, iki kardeş kromatitli bir kromozom.",
  h: 370,
  steps: chromatinPackagingSteps.map(item => item.name),
  draw: (_value, step) => {
    const detail = chromatinPackagingSteps[step].detail;
    if (step === 0) {
      return { els: [
        R(165, 104, 351, 229, { tone: "a", fill: "a", dash: true }),
        S(wave(64, 166, 0), { tone: "c", open: true, bold: true }),
        S(wave(64, 166, Math.PI), { tone: "c", open: true, bold: true }),
        T(266, 63, "Gen bölgesi", "c", { bold: true }),
        T(266, 269, "DNA", "c", { bold: true }),
      ], readout: [detail] };
    }
    if (step === 1) {
      return { els: [
        C(266, 176, 62, { tone: "b", fill: "b" }),
        S([[70, 239], [139, 229], [206, 211], [225, 125], [291, 125], [325, 162], [306, 217], [233, 216], [214, 154], [250, 110], [320, 133], [361, 201], [462, 222]], { tone: "c", bold: true, open: true }),
        T(266, 170, "Histon", "c", { bold: true }),
        T(266, 197, "çekirdeği", "c", { bold: true }),
        T(266, 62, "Nükleozom", "c", { bold: true }),
      ], readout: [detail] };
    }
    if (step === 2) {
      return { els: [
        T(266, 62, "Kromatin", "c", { bold: true }),
        ...[105, 212, 319, 426].flatMap(x => [
          C(x, 172, 30, { tone: "b", fill: "b" }),
          S([[x - 52, 195], [x - 25, 184], [x - 20, 153], [x + 9, 145], [x + 31, 174], [x + 19, 195], [x - 16, 194], [x - 21, 162], [x + 3, 148], [x + 34, 178], [x + 54, 195]], { tone: "c", open: true, bold: true }),
        ]),
        T(266, 269, "DNA boyunca nükleozomlar", "c"),
      ], readout: [detail] };
    }
    return { els: [
      T(266, 43, "Tek eşlenmiş kromozom", "c", { bold: true }),
      S([[174, 106], [200, 164], [266, 207], [201, 248], [162, 307]], { tone: "c", open: true, bold: true }),
      S([[367, 106], [337, 164], [266, 207], [337, 248], [372, 307]], { tone: "b", open: true, bold: true }),
      C(266, 207, 5, { tone: "ink", fill: "ink" }),
      T(132, 342, "Kromatit 1", "c", { tone: "c" }),
      T(398, 342, "Kromatit 2", "c", { tone: "b" }),
    ], readout: [detail] };
  },
});
