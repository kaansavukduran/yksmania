import { feltTemperatureCases, measuredAirTemperature } from "../mebiFeltTemperature";
import { circle, seg, txt, v, vec, type FigureDef } from "./figureKit";
import { pad, xtick } from "./physicsFigures058Kit";

const coordinate = (temperature: number) => (temperature - 30) * 0.27;

export const mebiFeltTemperatureFigure: FigureDef = {
  caption: "Bağıl nemi değiştir. İndeks noktasının, sabit 35 °C ölçümünün hangi yanında kaldığını oku.",
  alt: "30–52 derece sıcaklık ekseni. İçi boş halka 35 derece ölçümü gösterir. Dolu nokta seçilen bağıl nemin tablodaki hissedilen sıcaklık indeksini gösterir.",
  steps: feltTemperatureCases.map(({ humidity }) => `%${humidity} bağıl nem`),
  draw: (_value, step) => {
    const { humidity, estimate } = feltTemperatureCases[step];
    const measured = coordinate(measuredAirTemperature);
    const index = coordinate(estimate);
    return {
      els: [
        vec(v(0, 0), v(coordinate(52), 0), { tone: "ink", thin: true }),
        ...[30, 35, 40, 45, 50].flatMap((t) => xtick(coordinate(t), 0, String(t))),
        txt(v(coordinate(52), 0), "°C", "se", { small: true }),
        seg(v(measured, 0.13), v(measured, 0.72), { tone: "a" }),
        circle(v(measured, 0.77), 0.12, { tone: "a", bold: true }),
        seg(v(index, 0.13), v(index, 1.70), { tone: "warn", dash: true }),
        circle(v(index, 1.73), 0.12, { tone: "warn", fill: "warn" }),
        txt(v(measured, 0.98), `${measuredAirTemperature} °C ölçüm`, "n", { small: true, tone: "a" }),
        txt(v(index, 1.94), `${estimate} °C indeks`, "n", { small: true, tone: "warn", bold: true }),
        ...pad(-0.6, 2.8, coordinate(54), -0.65),
      ],
      readout: [
        `Ölçüm ${measuredAirTemperature} °C. Bağıl nem %${humidity}. Tablodaki indeks ${estimate} °C.`,
        humidity < 40
          ? "Bu hücre kurumsal tablodan. Günlük tahminde MGM %40’ın altında indeks yayımlamaz."
          : "İndeks, aynı termometre ölçümüne nem etkisini ekleyen ölçekli bir tahmindir.",
      ],
    };
  },
};
