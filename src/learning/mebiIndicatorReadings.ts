import type { GuideSection } from "./guides/types";

export const indicatorReadingTitle = "İndikatör bir aralık okur";
export const naturalIndicatorTitle = "Bitkisel göstergelerin örnek renkleri";

export const indicatorReadings = [
  { name: "Metil oranj", lo: 3.1, hi: 4.4, acid: "kırmızı", base: "sarı" },
  { name: "Turnusol", lo: 4.5, hi: 8.3, acid: "kırmızı", base: "mavi" },
  { name: "Fenolftalein", lo: 8.2, hi: 10, acid: "renksiz", base: "pembe" },
] as const;

export const indicatorSwatches = {
  kırmızı: "#bd2341", sarı: "#e4c738", mavi: "#355fcb", pembe: "#d952a0",
  renksiz: undefined, geçiş: undefined, solabilir: undefined,
} as const;

export const naturalIndicators = [
  { name: "Siyah üzüm", acid: "Kırmızı", acidColor: "#bd2341", base: "Açık yeşil", baseColor: "#aac779", note: "Bitki özütünün içeriği tonu değiştirebilir." },
  { name: "Kuşburnu", acid: "Açık kırmızı", acidColor: "#e3747f", base: "Açık kahverengi", baseColor: "#bb9067", note: "Bu örnek renkler kesin pH değeri vermez." },
  { name: "Çay", acid: "Sarı", acidColor: "#e4c738", base: "Kahverengi", baseColor: "#885336", note: "Çay türü ve özütün içeriği tonu değiştirebilir." },
] as const;

export const indicatorReadingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Gösterge", "Asidik örnek", "Bazik örnek", "Okuma sınırı"],
  rows: [
    ...naturalIndicators.map(({ name, acid, base, note }) => [name, acid, base, note]),
    ["Turnusol", "Kırmızı", "Mavi", "Yaklaşık pH 4,5–8,3 aralığında geçiş."],
    ["Fenolftalein", "Renksiz", "Pembe", "Yaklaşık pH 8,2–10,0 aralığında geçiş. Nötr örnek de renksiz olabilir."],
    ["Metil oranj", "Kırmızı", "Sarı", "Yaklaşık pH 3,1–4,4 aralığında geçiş. Sarı, bazı asidik örneklerde de görülür."],
  ],
};

export const dailyPhTitle = "Günlük numuneyi kanıtla tanı";

export const dailyPhTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kaynak örneği", "Örnek pH", "25 °C’de sınıf"],
  rows: [
    ["Mide öz suyu", "1,0–2,0", "Asidik"],
    ["Limon suyu", "2,0–2,4", "Asidik"],
    ["Turşu", "2,8", "Asidik"],
    ["Sirke", "3,0", "Asidik"],
    ["Gazoz", "3,5", "Asidik"],
    ["Kabartma tozu örneği", "9,0", "Bazik"],
    ["Sabunlu su", "9,0–11,0", "Bazik"],
    ["Amonyaklı çözelti", "11,5", "Bazik"],
    ["Lavabo açıcı örneği", "13", "Bazik"],
  ],
};

export const acidMetalReadingTitle = "Amfoterliği iki gözlemle ayır";

export const acidMetalReadingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sınıf", "Örnek", "Koşula bağlı gözlem"],
  rows: [
    ["Aktif", "Ca, Mg, Fe", "Uygun yükseltgen olmayan asitle tepkimede H₂ görülebilir."],
    ["Yarı soy", "Cu, Ag, Hg", "Bazı yükseltgen asitlerde tepkime görülebilir. Ürün gazı her zaman H₂ değildir."],
    ["Soy", "Au, Pt", "Okul örneklerindeki sıradan koşullarda tepkime beklenmez. Özel kimyasal ortamlar ayrı değerlendirilir."],
    ["Amfoter", "Al, Zn, Sn", "Uygun koşulda asit ve güçlü bazla tepkime verebilir. Yüzey tabakası gözlemi değiştirebilir."],
  ],
};
