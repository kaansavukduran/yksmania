import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const turkishReadingDataSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/10/turkdiliveedebiyati/files/basic-html/page635.html";
export const turkishInfographicSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/10/turkdiliveedebiyati/files/basic-html/page636.html";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];

const measurements = [56, 63, 59, 68] as const;
const observations = measurements.map((amount, index) => ({ month: index + 1, amount }));
const start = observations[0].amount;
const finish = observations[3].amount;
const afterSecond = observations[2].amount - observations[1].amount;

function timeGraph(title: string, alt: string, emphasizedInterval?: number): Geometry {
  const bottom = 179;
  const y = (amount: number) => bottom - 2 * amount;
  const points = observations.map(({ month, amount }) => [70 + 68 * (month - 1), y(amount)] as const);
  return {
    kind: "geometry", title, alt, caption: "İşaretler ay sonu ölçümleridir.",
    viewBox: [0, 0, 310, 218],
    segments: [
      { from: [43, 27], to: [43, bottom] }, { from: [43, bottom], to: [295, bottom] },
      ...[20, 40, 60].map(value => ({ from: [43, y(value)] as Point, to: [295, y(value)] as Point, dashed: true })),
      ...points.slice(1).map((to, i) => ({ from: points[i], to, emphasis: i === emphasizedInterval })),
    ],
    circles: points.map(center => ({ center, radius: 3.6 })),
    labels: [
      { at: [12, 19], text: "Su (m³)", anchor: "start", size: 18 },
      ...[0, 20, 40, 60].map(value => ({ at: [37, y(value) + 5] as Point, text: String(value), anchor: "end" as const, size: 16 })),
      ...observations.flatMap(({ month, amount }, i) => ([
        { at: [points[i][0], points[i][1] - 10] as Point, text: String(amount), anchor: "middle" as const, size: 18 },
        { at: [points[i][0], 203] as Point, text: `${month}. ay`, anchor: "middle" as const, size: 17 },
      ])),
    ],
  };
}

export const readingLineQuestionFigures = {
  figure: timeGraph("Depoda ay sonu su miktarı", "Sırasıyla 1. ay 56, 2. ay 63, 3. ay 59 ve 4. ay 68 metreküp. Dört nokta ölçümleri gösterir."),
  hintFigure: {
    kind: "table", title: "Eksenlerin görevini ayır",
    alt: "Yatay eksen ayları, düşey eksen ölçülen su miktarını gösterir.",
    headers: ["Eksen", "Okunan bilgi"],
    rows: [["Yatay", "Ay sonu sırası"], ["Düşey", "Su miktarı (m³)"]],
  },
  stepFigures: [
    {
      kind: "table", title: "Grafiğin ilk ve son noktasını karşılaştır",
      alt: `İlk ölçüm ${start}, son ölçüm ${finish} metreküp. Toplam fark ${finish - start} metreküp.`,
      headers: ["Ölçü", "Sonuç"],
      rows: [["İlk kayıt", `${start} m³`], ["Son kayıt", `${finish} m³`], ["Son − ilk", `${finish - start} m³`]],
    },
    timeGraph("İkinci ve üçüncü ayı karşılaştır", "Vurgulanan çizgi 63’ten 59 metreküpe iner.", 1),
    {
      kind: "table", title: "Başlangıç-sonuç ile ara değişim",
      alt: "Toplam artış 12 metreküp. İkinci aydan üçüncüye 4 metreküp düşüş görülür.",
      headers: ["Karşılaştırma", "Bulgu"],
      rows: [["İlk ve son", `+${finish - start} m³`], ["İkinci ve üçüncü", `−${Math.abs(afterSecond)} m³`]],
    },
  ],
} satisfies { figure: Geometry; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };

const halls = [{ label: "A", capacity: 70, attendees: 42 }, { label: "B", capacity: 50, attendees: 35 }] as const;
const fullness = halls.map(({ capacity, attendees }) => attendees / capacity * 100);

function twoBars(title: string, alt: string, values: readonly number[], max: number, unit: string): Geometry {
  const x0 = 43;
  const end = 255;
  const x = (value: number) => x0 + (end - x0) * value / max;
  return {
    kind: "geometry", title, alt, caption: null,
    viewBox: [0, 0, 308, 175],
    segments: [
      { from: [x0, 26], to: [x0, 143] }, { from: [x0, 143], to: [end, 143] },
      ...values.flatMap((value, i) => {
        const y = 53 + 45 * i;
        return [
          { from: [x0, y] as Point, to: [x(value), y] as Point, emphasis: true },
          { from: [x(value), y - 9] as Point, to: [x(value), y + 9] as Point, emphasis: true },
        ];
      }),
    ],
    labels: [
      ...halls.map(({ label }, i) => ({ at: [29, 59 + 45 * i] as Point, text: label, anchor: "end" as const, size: 20 })),
      ...values.map((value, i) => ({ at: [x(value) + 10, 59 + 45 * i] as Point, text: unit === "%" ? `%${value}` : String(value), anchor: "start" as const, size: 19 })),
      { at: [x0, 165], text: unit === "%" ? "%0" : "0", anchor: "middle", size: 17 },
      { at: [end, 165], text: unit === "%" ? "%100" : `${max} kişi`, anchor: "middle", size: 17 },
    ],
  };
}

export const readingCapacityQuestionFigures = {
  figure: {
    kind: "table", title: "Salona göre kapasite ve katılım",
    alt: "A salonda 70 yer ve 42 katılımcı, B salonda 50 yer ve 35 katılımcı var.",
    headers: ["Salon", "Kapasite", "Katılım"],
    rows: halls.map(({ label, capacity, attendees }) => [label, `${capacity} kişi`, `${attendees} kişi`]),
  },
  hintFigure: {
    kind: "table", title: "İki ölçüyü ayrı oku",
    alt: "Katılım doğrudan sayıdan okunur. Dolulukta her salonun kendi kapasitesi payda olur.",
    headers: ["Karşılaştırma", "Okuma yöntemi"],
    rows: [["Katılım", "Kişi sayısı"], ["Doluluk", "(Katılım ÷ kapasite) × 100"]],
  },
  stepFigures: [
    twoBars("Katılan kişi sayısı", "A salonu 42, B salonu 35 katılımcı. A’nın kişi sayısı daha büyük.", halls.map(hall => hall.attendees), 70, ""),
    twoBars("Salona göre doluluk yüzdesi", "A salonunun doluluğu yüzde 60, B salonunun doluluğu yüzde 70.", fullness, 100, "%"),
    {
      kind: "table", title: "Her yargıyı kendi sütunuyla denetle",
      alt: "A daha çok kişiyi ağırladı. B kendi kapasitesinin daha büyük bölümünü doldurdu.",
      headers: ["Ölçü", "Yüksek olan salon"],
      rows: [["Katılım", "A"], ["Doluluk", "B"]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
