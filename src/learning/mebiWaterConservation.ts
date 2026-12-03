import type { GuideSection, WorkedExample } from "./guides/types";

export const waterConservationTitle = "Kaynağı koru, kullanım zincirini izle";
export const minutesPerDay = 24 * 60;
export const leakLitresPerDay = (millilitresPerMinute: number) => millilitresPerMinute * minutesPerDay / 1000;

export const conservationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Önlem", "Zincirde ne değişir?"],
  rows: [
    ["Kaçağı onar", "Kullanım olmasa da sayaçtan geçen su azalır."],
    ["Musluk başlığını ve debiyi ayarla", "Aynı süre açık kalan musluktan daha az su geçebilir."],
    ["Boşa akışı kapat", "Yıkama ya da temizlikte gereksiz açık kalma süresi azalır."],
    ["Makineyi uygun dolulukta çalıştır", "Aynı miktar çamaşır ya da bulaşık için daha az çevrim gerekebilir."],
    ["Kirleticiyi kaynağında tut", "Yağ, boya ve kimyasal atık daha sonra suya karışmaz."],
    ["Uygun arıtılmış suyu yeniden kullan", "Hedef kullanıma gereken kalite sağlanırsa yeni su çekişi azalabilir."],
    ["Bitkinin ihtiyacına göre damla sulama yap", "Su kök bölgesine verilir. Süreyi ve debiyi ayarlamak gerekir."],
    ["Sebze yıkama suyunu uygun bitkide değerlendir", "Su uygun kalitedeyse ayrı sulama ihtiyacı azalabilir."],
    ["Yağışa göre sulamayı ayarla", "Toprak zaten yeterince ıslaksa gereksiz sulama azalır."],
    ["Temizlikte akışı kontrol et", "Sürekli açık hortum yerine gereken suyu ölçerek kullan."],
  ],
};

export const conservationExample: WorkedExample = {
  title: "Küçük bir kaçak bir günde kaç litre eder?",
  prompt: "Bir bağlantı, varsayımsal ölçümde dakikada 50 mL kaçırıyor. Debi gün boyu sabitse bir günde kaç litre su kaybolur?",
  strategy: "Önce günü dakikaya çevir. Sonucu litreye dönüştür.",
  steps: [
    { label: "Toplam süre", expression: "24 × 60 = 1440 dakika", explanation: "Kaçak kullanım anları dışında da sürüyor." },
    { label: "Hacim", expression: "50 × 1440 = 72 000 mL = 72 L", explanation: "Debiyi süreyle çarpınca toplam hacim çıkıyor.", figureTitle: waterConservationTitle },
  ],
  answer: "Örnek kaçak, sabit debiyle günde 72 L su kaybettirir.",
  check: "Kaçak kesilirse debi sıfır, bu bağlantıdan günlük kayıp da sıfır olur.",
  pitfall: "Yalnız musluğun kullanıldığı dakikaları saymak.",
};
