import { refractionPairAngles } from "../mebiRefractionPair";
import { snellReverseSolutionTitle, snellReverseTitle } from "../mebiSnellReverse";
import { A, C, L, R, T, mk } from "./biologyFigures060Kit";

const direction = ["Havadan suya", "Sudan havaya"];

function reversibleRay(airAngle: number, step: number) {
  const reversed = step === 1;
  const { rad, transmitted, exitDegrees } = refractionPairAngles(airAngle);
  const x = 266;
  const y = 232;
  const fromAir = [x - 142 * Math.sin(rad), y - 142 * Math.cos(rad)] as const;
  const fromWater = [x + 142 * Math.sin(transmitted), y + 142 * Math.cos(transmitted)] as const;
  const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const incidence = reversed ? exitDegrees : airAngle;
  const exit = reversed ? airAngle : exitDegrees;
  return {
    els: [
      T(x, 26, direction[step] ?? direction[0], "c", { bold: true }),
      R(99, y, 440, 382, { tone: "muted", fill: "b" }),
      L(99, y, 440, y, { tone: "ink", bold: true }),
      L(x, 79, x, 381, { tone: "muted", dash: true }),
      reversed ? A(x, y, ...fromAir, "a", { bold: true }) : A(...fromAir, x, y, "a", { bold: true }),
      reversed ? A(...fromWater, x, y, "b", { bold: true }) : A(x, y, ...fromWater, "b", { bold: true }),
      C(x, y, 3, { tone: "ink", fill: "ink" }),
      T(107, 65, "Hava", "e", { bold: true }),
      T(107, 394, "Su", "e", { bold: true }),
      T(x, 420, `Geliş ${fmt(incidence)}°`, "c", { bold: true }),
      T(x, 451, `Çıkış ${fmt(exit)}°`, "c", { bold: true }),
    ],
    readout: [
      `Geliş açısı ${fmt(incidence)}°. Çıkış açısı ${fmt(exit)}°.`,
      `İkinci ortamın birinciye göre indisi ${reversed ? "3/4" : "4/3"}.`,
      "Işın sınırdaki aynı noktadan geçer. Normale göre yolun iki parçası yer değiştirmez.",
    ],
  };
}

export const snellReverseFigures = {
  [snellReverseTitle]: mk({
    caption: "İki adımda aynı ışını ileri ve geri izle. Kontrol, ışının hava tarafındaki açısını değiştirir.",
    alt: "Hava-su sınırı ve düşey normal. İleri ve geri adımlarında aynı iki ışın çizgisinin yalnız ok yönleri değişir.",
    steps: direction,
    param: { label: "Havadaki ışın açısı", min: 0, max: 60, step: 5, init: 30, unit: "°" },
    h: 473,
    draw: reversibleRay,
  }),
  [snellReverseSolutionTitle]: mk({
    caption: "Suda yaklaşık 22° ile gelen ters ışın havada yaklaşık 30° ile çıkar.",
    alt: "Sudaki ışın sınır noktasına geliyor, aynı yoldan havaya 30 dereceyle çıkıyor.",
    h: 473,
    draw: () => reversibleRay(30, 1),
  }),
};
