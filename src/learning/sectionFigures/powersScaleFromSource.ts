import { seg, txt, v, vec, type FigureDef } from "./figureKit";
import { rect, sup, tn } from "./mathFigures062TytKit";

const dailyMillions = 6;
const days = 3;
const schoolsInSpot = 2;
const totalMillions = dailyMillions * days;
const perSchoolMillions = totalMillions / schoolsInSpot;
const sourceTarget = 81;

export const powersScaleFromSource: FigureDef = {
  caption: "Kamu spotundaki iki bilgiyi birlikte kullan. Önce okul başına karşılığı bul, sonra hedef okul sayısını değiştir.",
  alt: "İlk adımda günlük 6 milyon ekmek ve üç güne karşılık 2 okul verisi. Sonraki adımlarda toplamın iki eş parçaya ayrılması ve okul sayısı ile ölçeklenmesi.",
  steps: ["Spotun iki verisi", "Bir okulun karşılığı", "Hedef okul sayısı"],
  param: { label: "Hedef okul sayısı", min: 1, max: sourceTarget, step: 1, init: sourceTarget },
  draw: (target, step) => {
    if (step === 0) {
      return {
        els: [
          rect(0, 0, 10, 5.8, "muted", false),
          txt(v(5, 4.65), "Kamu spotunun verileri", "c", { bold: true }),
          seg(v(0.8, 3.7), v(9.2, 3.7), { tone: "muted" }),
          txt(v(5, 2.8), `${dailyMillions} milyon ekmek / gün`, "c", { tone: "a", bold: true }),
          txt(v(5, 1.3), `${days} günlük miktar → ${schoolsInSpot} okul`, "c", { tone: "b", bold: true }),
        ],
        readout: [
          "Spot günlük miktarı veriyor. Okul bilgisi üç günün toplamına ait.",
          `Soruda ${sourceTarget} ilin her biri için bir okulun karşılığı isteniyor.`,
        ],
      };
    }
    if (step === 1) {
      return {
        els: [
          txt(v(5, 3.9), `${totalMillions} milyon ekmek`, "c", { bold: true }),
          rect(0, 1.15, 5, 1.65, "a", true),
          rect(5, 1.15, 5, 1.65, "b", true),
          txt(v(2.5, 1.95), `${perSchoolMillions} milyon`, "c", { bold: true }),
          txt(v(7.5, 1.95), `${perSchoolMillions} milyon`, "c", { bold: true }),
          txt(v(2.5, 0.45), "1 okul", "c"),
          txt(v(7.5, 0.45), "1 okul", "c"),
        ],
        readout: [
          `${dailyMillions} · ${days} = ${totalMillions} milyon ekmek. Bu miktar ${schoolsInSpot} okula karşılık gelir.`,
          `${totalMillions} ÷ ${schoolsInSpot} = ${perSchoolMillions} milyon ekmek / okul.`,
        ],
      };
    }
    const scaledMillions = perSchoolMillions * target;
    const exponent = Math.floor(Math.log10(scaledMillions)) + 6;
    const coefficient = (scaledMillions / 10 ** (exponent - 6)).toLocaleString("tr-TR");
    return {
      els: [
        txt(v(5, 4.3), `${perSchoolMillions} milyon / okul`, "c", { tone: "a", bold: true }),
        vec(v(5, 3.6), v(5, 2.1), { tone: "b" }),
        txt(v(5.4, 2.85), `× ${target} okul`, "e"),
        txt(v(5, 1.2), `${scaledMillions} milyon ekmek`, "c", { bold: true }),
      ],
      readout: [
        `${perSchoolMillions} · ${target} = ${scaledMillions} milyon. Tam değer ${tn(scaledMillions * 10 ** 6)}, bilimsel yazım ${coefficient} × 10${sup(exponent)}.`,
        target === sourceTarget
          ? "81 = 3⁴ ve 9 = 3². Bu yüzden 81 · 9 · 10⁶ = 3⁶ · 10⁶ = 30⁶."
          : `Geri kontrol: ${scaledMillions} milyonu okul başına ${perSchoolMillions} milyona bölünce ${target} çıkar.`,
      ],
    };
  },
};
