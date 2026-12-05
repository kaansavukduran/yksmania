import { eyeHeightM, roadMirageAt, roadMirageSolutionTitle, roadMirageTitle, turningHeightM } from "../mebiRoadMirage";
import { A, C, L, PL, R, T, mk } from "./biologyFigures060Kit";
import { fmt } from "./figureKit";

const xStart = 61;
const roadY = 284;
const chartWidth = 420;
const largestReach = roadMirageAt(3).skyEndX;
const sx = (x: number) => xStart + chartWidth * x / largestReach;
const sy = (y: number) => roadY - 64 * y;

function mirageDiagram(gradient: number, step: number) {
  const { heightAt, turningX, skyEndX, apparentGroundX } = roadMirageAt(gradient);
  const points = Array.from({ length: 49 }, (_, i): [number, number] => {
    const x = skyEndX * (1 - i / 48);
    return [sx(x), sy(heightAt(x))];
  });
  const prior = points[32];
  const next = points[36];
  return {
    els: [
      R(23, 46, 499, roadY - 61, { tone: "b", fill: "b" }),
      R(23, roadY - 61, 499, roadY, { tone: "warn", fill: "warn" }),
      L(23, roadY, 499, roadY, { tone: "ink", bold: true }),
      T(395, 28, "Daha serin hava", "c", { tone: "b", bold: true }),
      T(400, 311, "Sıcak asfalt", "c", { tone: "warn", bold: true }),
      T(62, sy(eyeHeightM) - 20, "Göz", "c", { bold: true }),
      T(261, 390, "Yatay uzaklık (m)", "c"),
      ...[0, 200, 400, 600].filter(x => x <= largestReach).flatMap(x => [
        L(sx(x), roadY + 5, sx(x), roadY + 13, { tone: "muted", thin: true }),
        T(sx(x), roadY + 66, String(x), "c", { tone: "muted" }),
      ]),
      PL(points, { tone: "ink", open: true, bold: true }),
      A(prior[0], prior[1], next[0], next[1], "ink"),
      C(xStart, sy(eyeHeightM), 4, { tone: "ink", fill: "ink" }),
      C(sx(turningX), sy(turningHeightM), 4, { tone: "a", fill: "a" }),
      ...(step === 1 ? [
        L(xStart, sy(eyeHeightM), sx(apparentGroundX), roadY, { tone: "warn", dash: true, bold: true }),
        C(sx(apparentGroundX), roadY, 4, { tone: "warn", fill: "warn" }),
      ] : []),
    ],
    readout: [
      `Minimum: yolun 0,25 m üstünde ve gözden ${fmt(turningX, 1)} m ileride.`,
      step === 0 ? "Gerçek ışık, sıcak yolun üzerindeki hava içinde yön değiştirir."
        : `Düz geri uzantı yol düzeyine gözden yaklaşık ${fmt(apparentGroundX, 1)} m ileride ulaşır.`,
      "Yükseklik, yatay uzaklığa göre büyütülmüştür.",
    ],
  };
}

export const roadMirageFigures = {
  [roadMirageTitle]: mk({
    caption: "Metre başına indis artışını değiştir. İkinci adımda gözün aşağı doğru düz geri uzantısını aç.",
    alt: "Altta sıcak asfalt ve üstünde daha serin hava. Sağ yukarıdan başlayan ışık yere değmeden eğilip soldaki göze geliyor.",
    steps: ["Gerçek ışık yolu", "Gözün düz uzantısı"],
    param: { label: "Metre başına indis artışı (10⁻⁵)", min: 3, max: 9, step: 1, init: 6, unit: "" },
    h: 408,
    draw: mirageDiagram,
  }),
  [roadMirageSolutionTitle]: mk({
    caption: "Asfalta ulaşan kesikli çizgi, gözden geriye doğru çizilen doğrultudur. Eğri ışın zeminin üstünde kalır.",
    alt: "Sıcak yolun üstünde eğilen gerçek ışın soldaki göze gelir. Yola doğru düz kesik çizgi yalnız bakışın geri uzantısı.",
    h: 408,
    draw: () => mirageDiagram(6, 1),
  }),
};
