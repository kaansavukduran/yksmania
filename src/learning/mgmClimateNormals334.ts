import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, fmt, poly, seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const mgmClimateTitle = "Ankara ve Rize’nin aylık iklim normallerini karşılaştır";

const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

// MGM, İllere Ait Mevsim Normalleri (1991–2020), k=H. The two series retain
// the source's precision and order. Climate normals are not a weather forecast.
export const mgmClimateNormals = [
  {
    city: "Ankara",
    temperature: [0.9, 2.7, 6.7, 11.5, 16.5, 20.6, 24.2, 24.3, 19.6, 13.9, 7.3, 2.8],
    precipitation: [38.6, 36.6, 46.9, 44.5, 51.0, 40.2, 14.8, 14.6, 17.9, 33.4, 31.9, 43.2],
  },
  {
    city: "Rize",
    temperature: [6.9, 6.8, 8.7, 11.8, 16.6, 21.2, 23.8, 24.5, 21.2, 17.2, 12.1, 8.7],
    precipitation: [223.1, 170.5, 154.0, 90.5, 96.6, 148.4, 163.4, 192.5, 265.1, 307.3, 246.0, 252.1],
  },
] as const;

const x = (index: number) => 0.55 + index * 0.92;
const temperatureY = (temperature: number) => 5.45 + temperature * 0.132;
const rainY = (rain: number) => rain * 0.0131;
const plotEnd = 11.0;

export const mgmClimateFigure: FigureDef = {
  caption: "MGM’nin 1991–2020 il normalleri. Üstte ortalama sıcaklık çizgisi, altta aylık toplam yağış ortalaması. Şehir ve ayı değiştir. Aynı ay iki grafikte de işaretlenir.",
  alt: "Aylar iki grafikte aynı sırada. Üst grafik derece Celsius cinsinden sıcaklığı çizgiyle, alt grafik milimetre cinsinden yağışı sütunlarla gösterir. Şehir seçimi iki grafiği değiştirir. Seçili ayın değerleri okunabilir.",
  param: { label: "Ay (1 Ocak, 12 Aralık)", min: 1, max: 12, step: 1, init: 10 },
  steps: mgmClimateNormals.map(({ city }) => city),
  draw: (month, step) => {
    const series = mgmClimateNormals[step] ?? mgmClimateNormals[0];
    const monthIndex = Math.min(months.length, Math.max(1, Math.round(month))) - 1;
    const monthX = x(monthIndex);
    const els: El[] = [
      seg(v(0, 0), v(plotEnd, 0), { tone: "ink" }),
      seg(v(0, 0), v(0, rainY(350)), { tone: "ink" }),
      seg(v(0, temperatureY(0)), v(plotEnd, temperatureY(0)), { tone: "ink" }),
      seg(v(0, temperatureY(0)), v(0, temperatureY(33)), { tone: "ink" }),
      txt(v(0, rainY(350)), "Yağış (mm)", "nw", { small: true }),
      txt(v(0, temperatureY(33)), "Sıcaklık (°C)", "nw", { small: true }),
      ...[0, 100, 200, 300].flatMap((value) => [
        seg(v(0, rainY(value)), v(plotEnd, rainY(value)), { thin: true, tone: "muted" }),
        txt(v(0, rainY(value)), String(value), "w", { small: true }),
      ]),
      ...[0, 10, 20, 30].flatMap((value) => [
        seg(v(0, temperatureY(value)), v(plotEnd, temperatureY(value)), { thin: true, tone: "muted" }),
        txt(v(0, temperatureY(value)), String(value), "w", { small: true }),
      ]),
      seg(v(monthX, temperatureY(0)), v(monthX, temperatureY(31)), { dash: true, tone: "c" }),
      poly(series.temperature.map((temperature, index) => v(x(index), temperatureY(temperature))), { open: true, tone: "a", bold: true }),
      ball(v(monthX, temperatureY(series.temperature[monthIndex])), 0.1, "a"),
      ...series.precipitation.map((rain, index) => {
        const left = x(index) - 0.30;
        const right = x(index) + 0.30;
        const height = rainY(rain);
        const tone = index === monthIndex ? "c" : "b";
        return poly([v(left, 0), v(right, 0), v(right, height), v(left, height)], { fill: tone, tone, thin: true });
      }),
      ...[0, 3, 6, 9].map((index) => txt(v(x(index), -0.18), months[index].slice(0, 3), "s", { small: true })),
    ];
    return {
      els,
      readout: [`${series.city} · ${months[monthIndex]}: ${fmt(series.temperature[monthIndex], 1)} °C, ${fmt(series.precipitation[monthIndex], 1)} mm.`],
    };
  },
};

const climateTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Ay", "Ankara °C", "Ankara mm", "Rize °C", "Rize mm"],
  rows: months.map((month, index) => [month, ...mgmClimateNormals.flatMap(({ temperature, precipitation }) =>
    [fmt(temperature[index], 1), fmt(precipitation[index], 1)])]),
};

const octoberIndex = 9;
const [ankara, rize] = mgmClimateNormals.map(({ precipitation }) => precipitation[octoberIndex]);
const difference = fmt(rize - ankara, 1);
const comparison: WorkedExample = {
  title: "Aynı ayın yağış değerlerini karşılaştır",
  prompt: "MGM’nin aylık normallerine göre ekimde Rize ile Ankara arasındaki yağış miktarı farkı kaç milimetredir?",
  strategy: "Ayı ve ölçüyü eşitle. İki il için de ekim ayının yağış sütununu veya tablo satırını oku.",
  steps: [
    { label: "Ekim ayını seç", explanation: "Ay sürgüsünü 10’a getir. Ankara ile Rize arasında geçiş yapınca seçili ay aynı kalır.", figureTitle: mgmClimateTitle },
    { label: "Farkı hesapla", explanation: "Her iki okuma da milimetre cinsinden aylık toplam yağış ortalamasıdır.", expression: `${fmt(rize, 1)} − ${fmt(ankara, 1)} = ${difference} mm.` },
  ],
  answer: `Rize’nin ekim yağış normali ${difference} mm daha yüksek.`,
  check: `Ankara’nın ${fmt(ankara, 1)} mm değerine ${difference} mm ekleyince Rize’nin ${fmt(rize, 1)} mm değerine ulaşırsın.`,
  pitfall: "Sıcaklık çizgisindeki sayıyı yağış olarak okumak veya farklı ayları karşılaştırmak.",
};

export const mgmClimateSupplement = {
  title: mgmClimateTitle,
  figureTitle: mgmClimateTitle,
  appendSection: true as const,
  paragraphs: [
    "İklim normali, bir dönemdeki gözlemleri ortak bir ölçüyle özetler. Burada Meteoroloji Genel Müdürlüğü’nün 1991–2020 Ankara ve Rize il normalleri kullanılıyor. Yağış sütununda o aya ait toplam yağışların ortalaması verilir.",
    "Ayı sabit tutarak iki ili, ili sabit tutarak iki ayı karşılaştır. Sıcaklığı üstteki çizgiden ve °C ölçeğinden, yağışı alttaki sütunlardan ve mm ölçeğinden oku. Uzun yılların düzenini aynı günün hava durumundan ayrı yorumla.",
  ],
  summary: "MGM 1991–2020 normalleri. İki ilin aynı ayını karşılaştırırken ölçü ve birimi eşitle. Üst grafik sıcaklık (°C), alt grafik yağış (mm).",
  table: climateTable,
  examples: [comparison],
};
