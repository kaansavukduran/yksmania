import {
  pazarcikCityLevels, pazarcikMagnitude, seismicIntensityLevels, seismicIntensityTitle,
} from "../mebiSeismicIntensity";
import { C, L, R, T, mk } from "./biologyFigures060Kit";

const levelStart = seismicIntensityLevels[0].value;
const levelX = (value: number) => 225 + 80 * (value - levelStart);

export const mebiSeismicIntensityFigure = {
  [seismicIntensityTitle]: mk({
    caption: "Bir şehir seç. İşaretli yerel sınıfı oku. Yukarıdaki moment büyüklüğü bütün şehirlerde aynı deprem kaydına aittir.",
    alt: "Altı ile dokuz arasındaki Mercalli basamakları Roma rakamlarıyla yazılı. Üç satırda Adana, Gaziantep ve Antakya için birer şiddet işareti var.",
    h: 360,
    steps: pazarcikCityLevels.map(({ city }) => city),
    draw: (_, selected) => {
      const { city, level } = pazarcikCityLevels[selected];
      return {
        els: [
          T(266, 29, `Pazarcık · Mw ${pazarcikMagnitude.toLocaleString("tr-TR")}`, "c", { bold: true }),
          T(345, 72, "Yerel şiddet (MMI)", "c", { bold: true }),
          ...seismicIntensityLevels.map(({ value, numeral }) => T(levelX(value), 112, numeral, "c")),
          ...pazarcikCityLevels.flatMap(({ city, level }, index) => {
            const y = 154 + index * 66;
            const active = index === selected;
            const tone = active ? "a" : "ink";
            return [
              ...(active ? [R(20, y - 26, 509, y + 25, { tone: "a", thin: true })] : []),
              T(101, y, city, "c", { tone, bold: active }),
              L(196, y, 492, y, { tone: "muted", dash: true, thin: true }),
              C(levelX(level.value), y, active ? 10 : 8, { tone, fill: tone }),
            ];
          }),
          T(266, 342, "USGS PAGER · Yerel tahmin", "c"),
        ],
        readout: [
          `${city} · ${level.numeral} · ${level.reading}.`,
          "Burada rakamlar sıralı şiddet sınıflarıdır. Enerji ya da hasar oranı değildir.",
        ],
      };
    },
  }),
};
