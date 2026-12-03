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
const plotEnd = 11.0;

type ClimateSeries = {
  city: string;
  temperature: readonly number[];
  precipitation: readonly number[];
};
const standardAxes = {
  rainTicks: [0, 100, 200, 300],
  rainTop: 350,
  rainScale: 0.0131,
  temperatureTicks: [0, 10, 20, 30],
  temperatureTop: 33,
  format: fmt,
};
const monthParameter = { label: "Ay (1 Ocak, 12 Aralık)", min: 1, max: 12, step: 1, init: 10 };

function drawClimate(month: number, series: ClimateSeries, axis = standardAxes) {
  const rainY = (rain: number) => rain * axis.rainScale;
  const monthIndex = Math.min(months.length, Math.max(1, Math.round(month))) - 1;
  const monthX = x(monthIndex);
  const els: El[] = [
    seg(v(0, 0), v(plotEnd, 0), { tone: "ink" }),
    seg(v(0, 0), v(0, rainY(axis.rainTop)), { tone: "ink" }),
    seg(v(0, temperatureY(axis.temperatureTicks[0])), v(plotEnd, temperatureY(axis.temperatureTicks[0])), { tone: "ink" }),
    seg(v(0, temperatureY(axis.temperatureTicks[0])), v(0, temperatureY(axis.temperatureTop)), { tone: "ink" }),
    txt(v(plotEnd / 2, rainY(axis.rainTop)), "Yağış (mm)", "n", { small: true }),
    txt(v(0, temperatureY(axis.temperatureTop)), "Sıcaklık (°C)", "nw", { small: true }),
    ...axis.rainTicks.flatMap((value) => [
      seg(v(0, rainY(value)), v(plotEnd, rainY(value)), { thin: true, tone: "muted" }),
      txt(v(0, rainY(value)), String(value).replace("-", "−"), "w", { small: true }),
    ]),
    ...axis.temperatureTicks.flatMap((value) => [
      seg(v(0, temperatureY(value)), v(plotEnd, temperatureY(value)), { thin: true, tone: "muted" }),
      txt(v(0, temperatureY(value)), String(value).replace("-", "−"), "w", { small: true }),
    ]),
    seg(v(monthX, temperatureY(axis.temperatureTicks[0])), v(monthX, temperatureY(axis.temperatureTop - 2)), { dash: true, tone: "c" }),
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
    readout: [`${series.city} · ${months[monthIndex]}: ${axis.format(series.temperature[monthIndex])} °C, ${axis.format(series.precipitation[monthIndex])} mm.`],
  };
}

export const mgmClimateFigure: FigureDef = {
  caption: "MGM’nin 1991–2020 il normalleri. Üstte ortalama sıcaklık çizgisi, altta aylık toplam yağış ortalaması. Şehir ve ayı değiştir. Aynı ay iki grafikte de işaretlenir.",
  alt: "Aylar iki grafikte aynı sırada. Üst grafik derece Celsius cinsinden sıcaklığı çizgiyle, alt grafik milimetre cinsinden yağışı sütunlarla gösterir. Şehir seçimi iki grafiği değiştirir. Seçili ayın değerleri okunabilir.",
  param: monthParameter,
  steps: mgmClimateNormals.map(({ city }) => city),
  draw: (month, step) => drawClimate(month, mgmClimateNormals[step] ?? mgmClimateNormals[0]),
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

export const kayseriClimateTitle = "Kayseri’de yağış ve sıcaklığı birlikte oku";
export const kayseriClimateExampleTitle = "Kayseri grafiğinde kış ve yazı karşılaştır";
// MGM Kayseri, k=H, 1991–2020. Preserve the monthly source precision.
export const kayseriClimateNormals = {
  city: "Kayseri",
  temperature: [-1.0, 0.5, 5.6, 10.7, 15.1, 19.3, 22.7, 22.6, 18.0, 12.4, 5.4, 0.8],
  precipitation: [38.0, 38.9, 49.6, 46.9, 57.9, 40.6, 11.9, 9.5, 14.0, 32.3, 29.3, 39.3],
} as const;

const climateNormalFormatter = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const formatClimateNormal = (value: number) => climateNormalFormatter.format(value).replace("-", "−");

const kayseriAxes = {
  rainTicks: [0, 20, 40, 60],
  rainTop: 72,
  rainScale: 0.059,
  temperatureTicks: [-5, 0, 10, 20],
  temperatureTop: 27,
  format: formatClimateNormal,
};

export const kayseriClimateFigure: FigureDef = {
  caption: "MGM’nin 1991–2020 Kayseri normalleri. Ayı değiştir. Sıcaklığı üstteki çizgiden, yağışı alttaki sütundan oku.",
  alt: "Aynı ay sırasını paylaşan iki grafik. Üstte sıcaklığın sıfırın altına da inebildiği derece Celsius ölçeği, altta milimetre cinsinden yağış sütunları.",
  param: { ...monthParameter, init: 7 },
  draw: (month) => drawClimate(month, kayseriClimateNormals, kayseriAxes),
};

const kayseriComparison: WorkedExample = {
  title: kayseriClimateExampleTitle,
  prompt: "Kayseri’nin aylık iklim normallerine göre ortalama sıcaklık farkı en geniş iki ay hangisi? Sıcak yaz aylarında yağış en yüksek düzeyinde mi?",
  strategy: "Sıcaklık çizgisinin uçlarını ve yağış sütunlarını ayrı ölçülerde incele.",
  steps: [
    { label: "Sıcaklık aralığını oku", explanation: "En soğuk ortalama ocakta −1,0 °C, en sıcak temmuzda 22,7 °C. Fark 22,7 − (−1,0) = 23,7 °C.", figureTitle: kayseriClimateTitle },
    { label: "Aynı ayın yağışına bak", explanation: "Temmuzda 11,9 mm, ağustosta 9,5 mm. Mayıs sütunu 57,9 mm ile en yüksek. En sıcak ve en yağışlı ay aynı değil." },
    { label: "İki işareti birlikte yorumla", explanation: "Kış ve yaz sıcaklıkları belirgin ayrılıyor. Yazın en sıcak iki ayda yağış da ilkbahara göre düşük." },
  ],
  answer: "Ocak ile temmuz arasında 23,7 °C var. Yazın en sıcak aylar yağışın en yüksek olduğu zaman değil.",
  check: "Grafikte iki ayrı eksen adı var. 22,7 °C ve 11,9 mm aynı aya ait iki farklı ölçü.",
  pitfall: "Aynı ayın sıcaklık çizgisi ile yağış sütununu aynı ölçekte karşılaştırma.",
};

export const kayseriClimateSupplement = {
  title: kayseriClimateTitle,
  figureTitle: kayseriClimateTitle,
  appendSection: true as const,
  paragraphs: [
    "Meteoroloji Genel Müdürlüğü’nün 1991–2020 Kayseri normallerinde sıcaklık çizgisi ocakta sıfırın altındadır. Ayı seçtiğinde iki panelde aynı aya ait değerleri oku.",
    "Yağışın en çok olduğu ayı sütunlardan, en sıcak ayı çizgiden bul. Bu iki ayın farklı olması, yaz sıcaklığına bakarak yağışın da yüksek olduğunu söylemeyi engeller.",
  ],
  summary: "Kayseri’nin ocak ve temmuz sıcaklık farkı 23,7 °C. Mayısta yağış 57,9 mm, temmuzda 11,9 mm. Sıcaklık ve yağışı ayrı eksenlerden oku.",
  table: {
    headers: ["Ay", "Sıcaklık (°C)", "Yağış (mm)"],
    rows: months.map((month, index) => [month, formatClimateNormal(kayseriClimateNormals.temperature[index]), formatClimateNormal(kayseriClimateNormals.precipitation[index])]),
    layout: "table" as const,
  },
  examples: [kayseriComparison],
};

export const seasonalClimateTitle = "Ankara ile Antalya’nın kış yağışı payını karşılaştır";
export const seasonalClimateProfiles = [mgmClimateNormals[0], {
  city: "Antalya",
  temperature: [9.8, 10.8, 13.1, 16.4, 20.9, 25.7, 28.9, 29, 25.6, 20.9, 15.3, 11.4],
  precipitation: [210.6, 112.7, 94.5, 63.1, 37, 10.1, 4, 5, 22, 76.6, 152.1, 271.7],
}] as const;

export function seasonalClimateMeasures({ temperature, precipitation }: ClimateSeries) {
  const rain = precipitation.map(value => Math.round(value * 10));
  const total = rain.reduce((sum, month) => sum + month, 0);
  const winter = rain[11] + rain[0] + rain[1];
  return {
    temperatureSpread: Math.round(10 * (Math.max(...temperature) - Math.min(...temperature))) / 10,
    rainTotal: total / 10,
    winter: winter / 10,
    winterShare: Math.round(1000 * winter / total) / 10,
  };
}

export const seasonalClimateFigure: FigureDef = {
  caption: "MGM’nin 1991–2020 il normalleri. Ayı ve ili değiştir. İki ilin sıcaklık ve yağış eksenleri aynı ölçeklerde kalır.",
  alt: "Üstte derece Celsius cinsinden sıcaklık çizgisi, altta milimetre cinsinden yağış sütunları var. Seçilen ayın iki değeri ve ilin yıllık ölçüleri metinle de gösterilir.",
  param: { ...monthParameter, init: 1 },
  steps: seasonalClimateProfiles.map(({ city }) => city),
  source: { label: "MGM il normalleri", url: "https://www.mgm.gov.tr/veridegerlendirme/il-ve-ilceler-istatistik.aspx?k=H" },
  draw: (month, step) => {
    const profile = seasonalClimateProfiles[step] ?? seasonalClimateProfiles[0];
    const frame = drawClimate(month, profile);
    const { temperatureSpread, rainTotal, winterShare } = seasonalClimateMeasures(profile);
    return {
      ...frame,
      readout: [
        ...frame.readout,
        `Sıcaklık farkı ${formatClimateNormal(temperatureSpread)} °C. Yıllık yağış toplamı ${formatClimateNormal(rainTotal)} mm.`,
        `Kış yağışının payı %${formatClimateNormal(winterShare)}.`,
      ],
    };
  },
};

const [ankaraSeason, antalyaSeason] = seasonalClimateProfiles.map(seasonalClimateMeasures);
const seasonalClimateExample: WorkedExample = {
  title: "Kış yağışı yıllık toplamın ne kadarını oluşturur?",
  prompt: "MGM’nin Ankara ve Antalya normallerine göre kış yağışının yıllık toplam içindeki payı hangi ilde büyüktür?",
  strategy: "Önce aynı üç ayı topla. Her ili kendi yıllık yağış toplamına böl.",
  steps: [
    { label: "Kış aylarını seç", explanation: "Aralık, ocak ve şubat değerlerini tabloda bul. Gerekirse şehir ve ayı grafikten değiştir.", figureTitle: seasonalClimateTitle },
    {
      label: "İki payı karşılaştır",
      explanation: "Kış yağışı miktarını o ilin yıllık toplamına böl ve 100 ile çarp.",
      expression: `Ankara: ${formatClimateNormal(ankaraSeason.winter)} ÷ ${formatClimateNormal(ankaraSeason.rainTotal)} × 100 ≈ %${formatClimateNormal(ankaraSeason.winterShare)}. Antalya: ${formatClimateNormal(antalyaSeason.winter)} ÷ ${formatClimateNormal(antalyaSeason.rainTotal)} × 100 ≈ %${formatClimateNormal(antalyaSeason.winterShare)}.`,
    },
  ],
  answer: "Kış yağışının payı Antalya’da daha büyük.",
  check: "İki yüzde de 0 ile 100 arasında. Kış yağışı üç aylık toplam, yıllık yağış on iki aylık toplamdır.",
  pitfall: "Aylık normallerin toplamından tek bir yılın yağışını veya yarının hava durumunu çıkarma.",
};

export const seasonalClimateSupplement = {
  title: seasonalClimateTitle,
  figureTitle: seasonalClimateTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir yerin yağışı yılın bütün aylarına eşit dağılmayabilir. MGM’nin 1991–2020 il normallerinde aylık ortalama sıcaklık °C ile, aylık toplam yağışların ortalaması mm ile verilir.",
    "Aynı ölçekli çizimlerde ili ve ayı değiştir. Yıllık toplamı elde etmek için 12 yağış değerini topla. Kışın payı için aralık, ocak ve şubatın yağış toplamını yıllık değere böl. İki ilin aynı aya göre farkını veya kış payını karşılaştırabilirsin.",
  ],
  summary: "Sıcaklık aralığı en yüksek ve en düşük aylık ortalamaların farkıdır. Kış payı aralık, ocak ve şubat yağış toplamının 12 ayın toplamına oranıdır.",
  table: {
    headers: ["Ay", "Ankara °C", "Ankara mm", "Antalya °C", "Antalya mm"],
    rows: months.map((month, index) => [month, ...seasonalClimateProfiles.flatMap(({ temperature, precipitation }) =>
      [formatClimateNormal(temperature[index]), formatClimateNormal(precipitation[index])])]),
    layout: "table" as const,
  },
  examples: [seasonalClimateExample],
};
