import { soundIntensityAt, soundIntensityExampleTitle, soundIntensityLevelDifference, soundIntensityRange, soundIntensityTitle, soundLevelExamples } from "../mebiSoundIntensity";
import { A, L, T, mk } from "./biologyFigures060Kit";
import { type El } from "./figureKit";

const x = (level: number) => 58 + level * 419 / soundIntensityRange.max;
const graduations = [...soundLevelExamples.keys()];
const printed = [0, 30, 60, 90, 120, 140];
const axis: El[] = [
  L(x(soundIntensityRange.min), 122, x(soundIntensityRange.max), 122, { tone: "ink", bold: true }),
  ...graduations.map((level) => L(x(level), 122, x(level), printed.includes(level) ? 140 : 130, { tone: "ink" })),
  ...printed.map((level) => T(x(level), 166, String(level), "c")),
  T(266, 220, "Düzey (dB)", "c", { bold: true }),
];

const soundIntensityFigure = mk({
  caption: "Ölçekte her 10 dB aralık eşit görünür. Bu aralıklarda fiziksel şiddet her seferinde 10 kat değişir.",
  alt: "Sıfırdan yüz kırka bir desibel cetveli. Seçilen düzeyin üstünde ok, altında aynı düzeyin watt bölü metrekare cinsinden şiddeti yazılı.",
  h: 324,
  param: { label: "Ses şiddeti düzeyi", ...soundIntensityRange, unit: " dB", plain: true },
  draw: (level) => {
    const state = soundIntensityAt(level);
    return {
      els: [
        ...axis,
        T(266, 43, `${state.levelDb} dB`, "c", { tone: "a", bold: true }),
        A(x(level), 71, x(level), 110, "a", { bold: true }),
        T(266, 280, state.intensityLabel, "c", { tone: "b", bold: true }),
      ],
      readout: [
        `${state.levelDb} dB → ${state.intensityLabel}. Referans şiddetin ${state.relativeIntensity.toLocaleString("tr-TR")} katı.`,
        `Cetveldeki örnek: ${soundLevelExamples.get(level)}.`,
      ],
    };
  },
});

const soundIntensityDifferenceFigure = mk({
  caption: "Aynı cetvelde 50 ve 70 dB işaretlenir. Aralarında iki tam 10 dB adımı vardır.",
  alt: "Düzey cetvelinde 50 ve 70 dB okları. Altta aynı referanstaki fiziksel şiddet oranı yüz kat.",
  h: 319,
  draw: () => ({
    els: [
      ...axis,
      T(x(50) - 38, 49, "50 dB", "c", { tone: "a", bold: true }),
      T(x(70) + 38, 49, "70 dB", "c", { tone: "b", bold: true }),
      A(x(50), 71, x(50), 110, "a", { bold: true }),
      A(x(70), 71, x(70), 110, "b", { bold: true }),
      T(266, 282, `Şiddet ${soundIntensityLevelDifference(50, 70)} kat`, "c", { bold: true }),
    ],
  }),
});

export const mebiSoundIntensityFigures = {
  [soundIntensityTitle]: soundIntensityFigure,
  [soundIntensityExampleTitle]: soundIntensityDifferenceFigure,
};
