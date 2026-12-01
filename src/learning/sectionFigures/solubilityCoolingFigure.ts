import { coolingBalance, coolingSaltMass, coolingSolubilities } from "../solubilityCooling";
import { A, C, L, P, T, mk } from "./biologyFigures060Kit";
import { poly, type El } from "./figureKit";

const min = coolingSolubilities[0].temperature;
const warmest = coolingSolubilities[coolingSolubilities.length - 1];
const max = warmest.temperature;
const x = (temperature: number) => 76 + (temperature - min) * 9.3;
const y = (grams: number) => 206 - grams * 1.75;

export const solubilityCoolingFigure = mk({
  h: 297,
  caption: "Öğretim için oluşturulan X ve Y tuzlarının örnek verileri. Sürgüyle sıcaklığı değiştir. İlk durumda 100 g suda 60 g X çözünmüş. Soğurken su kütlesi sabit kalıyor ve karışım dengeye geliyor.",
  alt: "Yatay eksen derece Celsius cinsinden sıcaklık, dikey eksen 100 gram su başına çözünebilen tuz. X eğrisi Y eğrisinden daha hızlı yükseliyor. Seçilen sıcaklıkta iki eğrinin noktası da işaretleniyor.",
  param: { label: "Sıcaklık", min, max, init: max, step: 10, unit: " °C" },
  draw: (temperature) => {
    const selected = coolingSolubilities.find((row) => row.temperature === temperature) ?? warmest;
    const { dissolved, crystals, state } = coolingBalance(selected.saltX);
    const els: El[] = [
      A(75, 207, 482, 207),
      A(75, 207, 75, 30),
      T(16, 17, "Çözünürlük (g/100 g su)", "e", { bold: true }),
      T(265, 274, "Sıcaklık (°C)", "c", { bold: true }),
      T(475, y(warmest.saltX), "X", "c", { bold: true, tone: "a" }),
      T(475, y(warmest.saltY), "Y", "c", { bold: true, tone: "b" }),
    ];
    for (const grams of [0, 20, 40, 60, 80]) {
      els.push(L(70, y(grams), 75, y(grams)), T(58, y(grams), String(grams), "w"));
    }
    for (const point of coolingSolubilities) {
      els.push(L(x(point.temperature), 207, x(point.temperature), 214));
      els.push(T(x(point.temperature), 229, String(point.temperature)));
    }
    els.push(
      L(x(selected.temperature), y(selected.saltX), x(selected.temperature), 206, { tone: "muted", dash: true }),
      poly(coolingSolubilities.map((point) => P(x(point.temperature), y(point.saltX))), { open: true, tone: "a", bold: true }),
      poly(coolingSolubilities.map((point) => P(x(point.temperature), y(point.saltY))), { open: true, tone: "b", dash: true }),
      C(x(selected.temperature), y(selected.saltX), 7, { tone: "a", bold: true }),
      C(x(selected.temperature), y(selected.saltY), 4, { tone: "b", fill: "b" }),
    );
    return {
      els,
      readout: [
        `${selected.temperature} °C’de 100 g su için X sınırı ${selected.saltX} g, Y sınırı ${selected.saltY} g.`,
        `${coolingSaltMass} g X’in ${dissolved} g’ı çözünmüş, ${crystals} g’ı kristal. Sıvı ${state}.`,
      ],
    };
  },
});
