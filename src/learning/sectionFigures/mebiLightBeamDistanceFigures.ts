import { firstSurfaceM, lightBeamDistanceTitle, lightBeamExampleTitle, lightParallelExampleTitle, parallelBeamLx, pointBeamIlluminance } from "../mebiLightBeamDistance";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

const beamX = (metres: number) => 68 + 66 * metres;
const firstX = beamX(firstSurfaceM);
const formatLx = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

function beamDistanceScene(secondM: number, step: number) {
  const parallel = step === 1;
  const lastX = beamX(secondM);
  const firstLx = parallel ? parallelBeamLx : pointBeamIlluminance(firstSurfaceM);
  const secondLx = parallel ? parallelBeamLx : pointBeamIlluminance(secondM);
  const levels = [-2, -1, 0, 1, 2];
  return {
    els: [
      T(266, 29, parallel ? "Paralel demet" : "Noktasal kaynak", "c", { bold: true }),
      ...levels.map(level => A(70, 144 + (parallel ? level * 19 : 0), 480, 144 + level * (parallel ? 19 : 42), "a", { thin: true })),
      ...(parallel ? [] : [C(68, 144, 9, { tone: "a", fill: "a" })]),
      L(firstX, 107, firstX, 181, { tone: "b", bold: true }),
      L(lastX, 107, lastX, 181, { tone: "b", bold: true }),
      T(firstX, 69, "A", "c", { bold: true }),
      T(lastX, 69, "B", "c", { bold: true }),
      T(firstX, 237, `${firstSurfaceM} m`, "c"),
      T(lastX, 237, `${secondM} m`, "c"),
      T(firstX, 267, `${formatLx(firstLx)} lx`, "c", { bold: true }),
      T(lastX, 267, `${formatLx(secondLx)} lx`, "c", { bold: true }),
    ],
    readout: [`A, ${firstSurfaceM} m’de ${formatLx(firstLx)} lx. B, ${secondM} m’de ${formatLx(secondLx)} lx.`],
  };
}

export const mebiLightBeamDistanceFigures = {
  [lightBeamDistanceTitle]: mk({
    caption: "A sabit. B’yi kaydır ve iki demeti ayrı aç. Düşey çizgiler engel koymadan sırayla ölçülen iki sensör konumunu gösterir.",
    alt: "Solda ışık, sağda A ve B sensör konumları. Noktasal ışınlar açılıyor, paralel ışınlar aralıklarını koruyor. Konumların altında metre ve lüks değerleri var.",
    steps: ["Noktasal kaynak", "Paralel demet"],
    param: { label: "B konumunun uzaklığı", min: 3, max: 6, step: 1, init: 4, unit: " m", plain: true },
    h: 306,
    draw: beamDistanceScene,
  }),
  [lightBeamExampleTitle]: mk({
    caption: "Noktasal kaynakta uzaklık 2 m’den 4 m’ye çıkarken sonuç 36 lx’ten 9 lx’e iner.",
    alt: "Noktasal kaynaktan açılan ışınlarla 2 metrede 36 lüks, 4 metrede 9 lüks.",
    h: 306,
    draw: () => beamDistanceScene(4, 0),
  }),
  [lightParallelExampleTitle]: mk({
    caption: "İdeal paralel demette aydınlanma her iki ölçüm yerinde de 36 lx.",
    alt: "Aralıkları eşit kalan paralel ışınlarla 2 ve 4 metrede aynı 36 lüks ölçümü.",
    h: 306,
    draw: () => beamDistanceScene(4, 1),
  }),
};
