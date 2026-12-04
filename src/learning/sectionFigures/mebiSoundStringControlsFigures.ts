import { soundStringControls, soundStringControlsTitle, soundStringExampleTitle, soundStringPair } from "../mebiSoundStringControls";
import { C, L, PL, T, mk } from "./biologyFigures060Kit";
import { fmt, type El, type Tone } from "./figureKit";

const stringComparison = mk({
  caption: "A teli sabit. B’de bir özellik değişir. Telin tek kamburu temel titreşimi gösterir. Daire iki telin kesitini aynı ölçekte karşılaştırır.",
  alt: "İki sabit uçlu tel üst üste gösterilir. Titreşen bölge bir yarım dalga çizgisi. Sağda her telin kesiti, altında uzunluk, gerilim ve temel frekans yazılı.",
  h: 361,
  param: { label: "Seçilen değişimin oranı", min: 1, max: 4, step: 1, init: 2, unit: " kat" },
  steps: [...soundStringControls],
  draw: (ratio, mode) => {
    const tones: readonly Tone[] = ["a", "b"];
    const els: El[] = [T(434, 31, "Kesit", "c", { bold: true })];
    const readout = soundStringPair(mode, ratio).map((string, index) => {
      const tone = tones[index];
      const y = 109 + index * 153;
      const x = 81;
      const length = 282 * string.lengthM / 0.5;
      const curve: [number, number][] = Array.from({ length: 41 }, (_, i) => [
        x + length * i / 40,
        y - 31 * Math.sin(Math.PI * i / 40),
      ]);
      const label = index === 0 ? "A teli" : "B teli";
      els.push(
        T(80, y - 54, label, "c", { tone, bold: true }),
        L(x, y - 13, x, y + 13, { tone: "ink", bold: true }),
        L(x + length, y - 13, x + length, y + 13, { tone: "ink", bold: true }),
        L(x, y, x + length, y, { tone: "muted", dash: true }),
        PL(curve, { open: true, tone, bold: true }),
        C(434, y, 10 * string.radiusMm / 0.2, { tone, fill: tone, bold: true }),
        T(151, y + 47, `${fmt(string.lengthM, 3)} m`, "c"),
        T(264, y + 47, `${string.tensionN} N`, "c"),
        T(414, y + 47, `${fmt(string.frequencyHz, 1)} Hz`, "c", { tone, bold: true }),
      );
      return `${label}. Yarıçap ${fmt(string.radiusMm, 2)} mm, boy ${fmt(string.lengthM, 3)} m, gerilim ${string.tensionN} N. Dalga sürati ${fmt(string.speedMps, 1)} m/s, dalga boyu ${fmt(string.wavelengthM, 3)} m ve frekans ${fmt(string.frequencyHz, 1)} Hz.`;
    });
    return { els, readout };
  },
});

export const mebiSoundStringControlsFigures = {
  [soundStringControlsTitle]: stringComparison,
  [soundStringExampleTitle]: { ...stringComparison, param: undefined, steps: undefined, draw: () => stringComparison.draw(2, 0) },
};
