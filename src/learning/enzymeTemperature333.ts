import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const enzymeTemperatureTitle = "Sıcaklık grafiğinde ölçümü tahminden ayır";
const observations = [{ temperature: 20, rate: 4 }, { temperature: 30, rate: 7 }, { temperature: 40, rate: 5 }] as const;
const maximum = observations.reduce((best, sample) => sample.rate > best.rate ? sample : best);

const list = new Intl.ListFormat("tr-TR");
const examplePrompt = `${list.format(observations.map(({ temperature }) => String(temperature)))} °C’de hızlar sırasıyla ${list.format(observations.map(({ rate }) => String(rate)))} birim. Ölçümler arasında en yüksek hız hangisinde?`;
const exampleExplanation = [
  `En büyük ölçülen hız ${maximum.rate} birim.`,
  `${maximum.rate} birim ${maximum.temperature} °C’de ölçüldü. Ölçülmeyen sıcaklıklar hakkında kesin hüküm yok.`,
];
export const enzymeTemperatureAcademyExample = { question: examplePrompt, steps: exampleExplanation };

export const enzymeTemperatureFigure: FigureDef = {
  caption: "Bu üç temsili ölçüm aynı enzimin sıcaklığa tepkisini gösteriyor. Noktaları sırayla seç. En yüksek hızı yalnız verilen ölçümler arasında karşılaştır.",
  alt: `Yatay eksen sıcaklık, düşey eksen göreli tepkime hızı. Noktalar ${observations.map(({ temperature, rate }) => `${temperature} °C ve ${rate} birim`).join(", ")}. Aradaki sıcaklıklarda ölçüm gösterilmiyor.`,
  maxHeight: 295,
  steps: observations.map(({ temperature }) => `${temperature} °C`),
  draw: (_value, step) => {
    const sample = observations[step] ?? observations[0];
    const x = (temperature: number) => (temperature - 10) / 6;
    const y = (rate: number) => rate / 2;
    const location = v(x(sample.temperature), y(sample.rate));
    return {
      els: [
        seg(v(0, 0), v(5.8, 0), { tone: "ink" }),
        seg(v(0, 0), v(0, 4.45), { tone: "ink" }),
        txt(v(5.8, -0.55), "Sıcaklık (°C)", "e", { small: true }),
        txt(v(0, 4.6), "Göreli hız", "w", { small: true }),
        ...[0, 2, 4, 6, 8].flatMap((rate) => [
          seg(v(0, y(rate)), v(5.5, y(rate)), { tone: "muted", thin: true }),
          txt(v(0, y(rate)), String(rate), "w", { small: true }),
        ]),
        seg(location, v(location[0], 0), { tone: "a", dash: true }),
        seg(location, v(0, location[1]), { tone: "a", dash: true }),
        ...observations.flatMap(({ temperature, rate }) => [
          ball(v(x(temperature), y(rate)), 0.11, temperature === sample.temperature ? "a" : "b"),
          txt(v(x(temperature), -0.16), String(temperature), "s", { small: true }),
        ]),
      ],
      readout: [`${sample.temperature} °C’de göreli hız ${sample.rate} birim.`, "Hız, sıcaklık ekseninden okunmaz. Seçili noktanın düşey değerini oku."],
    };
  },
};

const temperatureTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sıcaklık (°C)", "Göreli hız (birim)"],
  rows: observations.map(({ temperature, rate }) => [String(temperature), String(rate)]),
};

const example: WorkedExample = {
  title: "Üç ölçümü aynı koşulda karşılaştır",
  prompt: examplePrompt,
  strategy: "Tabloda veya grafikte hız değerlerini karşılaştır. En yüksek hıza karşılık gelen sıcaklığı oku.",
  steps: [
    { label: "Düşey ekseni oku", explanation: exampleExplanation[0], figureTitle: enzymeTemperatureTitle },
    { label: "Sıcaklığı aynı noktadan oku", explanation: exampleExplanation[1] },
  ],
  answer: `${maximum.temperature} °C.`,
  check: `${maximum.temperature} °C noktasını seç. Okuma satırındaki ${maximum.rate} birim, tablodaki değerle eşleşir.`,
  pitfall: "Yalnız üç sıcaklık denenmişken bunlardan birini bütün sıcaklıkların kesin optimumu saymak.",
};

export const enzymeTemperatureSupplement = {
  title: enzymeTemperatureTitle,
  figureTitle: enzymeTemperatureTitle,
  appendSection: true as const,
  paragraphs: [
    "Aynı enzim ve pH için yalnız sıcaklığın değiştirildiği örnek tabloyu oku. Yatay eksendeki her değer bir ölçüm koşulunu, düşey eksen göreli tepkime hızını gösterir. İki eksenin birimi farklıdır.",
    "Bu üç noktada hızı karşılaştırabilirsin. Örneğin 30 °C’deki nokta 40 °C’deki noktadan daha yukarıda. Noktaların arasındaki sıcaklıklarda ölçüm yok. Grafikte bir eğri çizip ölçülmemiş sıcaklıkların hızını kesinleştiremezsin.",
  ],
  summary: "Sıcaklık yatay, göreli hız düşey eksendedir. En yüksek ölçümü yalnız sınanan sıcaklıklar arasında raporla.",
  table: temperatureTable,
  examples: [example],
};
