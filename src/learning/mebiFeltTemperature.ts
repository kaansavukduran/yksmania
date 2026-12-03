import type { GuideSection, WorkedExample } from "./guides/types";

export const feltTemperatureTitle = "Terleme ve hissedilen sıcaklık";

export const measuredAirTemperature = 35;

// MGM institutional chart, selected cells from the 35 °C row.
export const feltTemperatureCases = [
  { humidity: 5, estimate: 32 },
  { humidity: 40, estimate: 37 },
  { humidity: 50, estimate: 41 },
  { humidity: 70, estimate: 50 },
] as const;

export const feltTemperatureTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Hava sıcaklığı (°C)", "Bağıl nem (%)", "Tablodaki sıcaklık indeksi (°C)"],
  rows: feltTemperatureCases.map(({ humidity, estimate }) => [
    String(measuredAirTemperature), String(humidity), String(estimate),
  ]),
};

export const feltTemperatureExample: WorkedExample = {
  title: "İki termometre de neden 35 °C gösterir?",
  prompt: "A’da ve B’de hava sıcaklığı 35 °C. Bağıl nem A’da %5, B’de %50. Kaynak tablosunda 32 ve 41 °C değerleri görülüyor. Hangileri ölçülen, hangileri tablodaki sıcaklık indeksidir?",
  strategy: "Önce termometre değerini sabit tut. Sonra aynı tablo satırında iki nem sütununu karşılaştır.",
  steps: [
    { label: "A ve B’de ortak ölçüm", explanation: "Her iki ortamda da termometre 35 °C gösterir." },
    { label: "Nem sütunları", explanation: "%5 için tabloda 32 °C, %50 için 41 °C yazıyor. 41 − 32 = 9 °C indeks farkı var.", figureTitle: feltTemperatureTitle },
  ],
  answer: "35 °C ölçülmüş hava sıcaklığıdır. 32 ve 41 °C tablodaki indeks değerleridir.",
  check: "%5 nem, MGM’nin günlük tahmininde indeks yayımladığı %40 alt sınırının altında kalır. Burada MGM’nin öğretim tablosundaki hücre okunur.",
  pitfall: "İndeksi termometre ölçümü veya herkesin aynı biçimde hissedeceği sıcaklık saymak.",
};
