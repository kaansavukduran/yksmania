import type { GuideSection, WorkedExample } from "./guides/types";

export const boilingExternalPressureTitle = "Kaynama eşiğini dış basınçtan bul";
export const boilingKettleTitle = "Kaynamayı gösteren kabarcıklar";
export const boilingKettleSource = "https://commons.wikimedia.org/w/index.php?oldid=1300888545&title=File%3ABoiling_water_in_transparent_kettle.jpg";
export const boilingKettleLicence = "https://creativecommons.org/licenses/by-sa/4.0/";

const pressureAtmBar = 1.01325;
const kelvinZero = 273.15;
const antoine = { a: 5.08354, b: 1663.125, c: -45.622, minK: 344, maxK: 373 };

// NIST coefficients calculated from Bridgeman and Aldrich (1964).
function boilingTemperatureFromMmHg(pressure: number): number | undefined {
  if (!Number.isFinite(pressure) || pressure <= 0) return undefined;
  const bar = pressure * pressureAtmBar / 760;
  const kelvin = antoine.b / (antoine.a - Math.log10(bar)) - antoine.c;
  return kelvin >= antoine.minK && kelvin <= antoine.maxK ? kelvin - kelvinZero : undefined;
}

export const boilingPressureRows = [
  { pressure: 760, temperature: 100, basis: "Normal kaynama noktası" },
  ...[720, 700, 660].map((pressure) => ({
    pressure,
    temperature: boilingTemperatureFromMmHg(pressure)!,
    basis: "NIST eğrisinden yaklaşık değer",
  })),
];

export const degreesTR = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 1,
});

export const boilingExternalPressureTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Dış basınç (mmHg)", "Kaynama sıcaklığı (°C)", "Veri temeli"],
  rows: boilingPressureRows.map(({ pressure, temperature, basis }) => [
    String(pressure), degreesTR.format(temperature), basis,
  ]),
};

export const boilingExternalPressureExample: WorkedExample = {
  title: "98 °C’de iki açık kaptan hangisi kaynar?",
  prompt: "A ve B’deki saf su, oda sıcaklığından 98 °C hedefiyle ısıtılıyor. A’da dış basınç 700 mmHg, B’de 720 mmHg. Hangi kapta 98 °C’ye gelmeden kaynama eşiği görülür?",
  strategy: "İki dış basıncın kaynama sıcaklıklarını tablodan ayrı oku.",
  steps: [
    { label: "700 mmHg", explanation: "Kaynama sıcaklığı yaklaşık 97,7 °C. Isınan su 98 °C’den önce kaynama eşiğine ulaşır.", figureTitle: boilingExternalPressureTitle },
    { label: "720 mmHg", explanation: "Kaynama sıcaklığı yaklaşık 98,5 °C. 98 °C henüz eşiğin altında." },
  ],
  answer: "A kabında kaynama eşiği 98 °C’nin altında kalır. B’de 98 °C yetmez.",
  check: "Düşük dış basınçta aynı saf sıvı daha düşük sıcaklıkta kaynar.",
  pitfall: "Yüksekliğin kendisini kaynama sıcaklığına dönüştüren genel bir eşitlik varsaymak.",
};
