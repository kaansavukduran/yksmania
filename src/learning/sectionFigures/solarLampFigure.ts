import { solarLampDesign, solarLampFullPower, solarLampLoads } from "../solarLampDesign";
import { A, B, C, L, R, T, mk } from "./biologyFigures060Kit";
import { fmt, type El, type Tone } from "./figureKit";

export const solarLampFigure = mk({
  h: 233,
  caption: "Panel tam ışıkta 4 W verecek şekilde modellenmiştir. Sürgüdeki ışık oranı panel gücünü bu örnekte doğrusal değiştirir. Kayıpsız düzenleyici yeterli güç yoksa LED’i kapatır.",
  alt: "Soldan sağa güneş paneli, güç düzenleyici ve etiket aydınlatması. Panelden gelen güç ile seçilen LED’in istediği güç yazılı. Güç yetince LED yanar.",
  steps: solarLampLoads.map(({ light, watts }) => `${light} (${watts} W)`),
  param: { label: "Göreli ışık", min: 0, max: 100, init: 50, step: 25, unit: "%" },
  draw: (light, step) => {
    const { watts } = solarLampLoads[step] ?? solarLampLoads[0];
    const { panelWatts, runs, energyWh } = solarLampDesign(light, watts);
    const tone: Tone = runs ? "a" : "muted";
    const els: El[] = [
      C(50, 49, 16, { tone: light > 0 ? "warn" : "muted", fill: light > 0 ? "warn" : undefined }),
      A(70, 63, 104, 103, light > 0 ? "warn" : "muted", { dash: light === 0 }),
      R(62, 108, 162, 170, { tone: "a", fill: "a" }),
      L(112, 108, 112, 170),
      L(62, 139, 162, 139),
      T(112, 202, "Panel", "c", { bold: true }),
      T(112, 85, `${fmt(panelWatts)} W`, "c", { bold: true }),
      A(169, 138, 216, 138, panelWatts === 0 ? "muted" : "a"),
      ...B(278, 138, "Düzenleyici", { w: 110, tone: "b" }),
      A(341, 138, 382, 138, tone, { dash: !runs }),
      C(425, 136, 25, { tone, fill: runs ? "warn" : undefined }),
      L(415, 168, 435, 168, { tone: "ink" }),
      T(425, 202, runs ? "LED yanıyor" : "LED kapalı", "c", { bold: true }),
      T(425, 85, `${watts} W LED`, "c", { bold: true }),
    ];
    return {
      els,
      readout: [
        `Işık %${fmt(light)}. Panel ${fmt(panelWatts)} W verebilir. LED ${watts} W ister.`,
        runs
          ? `LED çalışır. 30 dakikada ${fmt(energyWh)} Wh enerji kullanır.`
          : "Güç yetmediği için LED kapalı. Bu düzenekte depolama yok.",
        `Model: tam ışıkta ${solarLampFullPower} W panel çıkışı, sabit ışıkta yarım saat.`,
      ],
    };
  },
});
