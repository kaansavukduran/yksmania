import type { GuideSection, WorkedExample } from "./guides/types";
import { timelineFig } from "./sectionFigures/historyFigures059Kit";

export const cyprusTimelineTitle = "Kıbrıs’ta antlaşma, harekât ve ilanı sıraya koy";

const events = [
  { y: 1955, date: "1955", s: "EOKA", what: "Yunanistan’la birleşmeyi hedefleyen EOKA, Britanya yönetimine karşı silahlı eylemlere başladı. Enosis birleşme hedefinin, EOKA bu amaçla örgütlenen grubun adıdır.", kind: "Örgüt ve siyasî hedef" },
  { y: 1959, date: "1959", s: "Zürih ve Londra", what: "Zürih ve Londra görüşmeleri bağımsız Kıbrıs Cumhuriyeti’nin anayasal ve uluslararası düzenine zemin hazırladı.", kind: "Uzlaşma ve hazırlık" },
  { y: 1960, date: "16 Ağustos 1960", s: "Kıbrıs Cumhuriyeti", what: "Kıbrıs Cumhuriyeti kuruldu. Garanti Antlaşması bağımsızlığı ve anayasal düzeni güvenceye aldı. Türkiye, Yunanistan ve Birleşik Krallık garantör oldu.", kind: "Kuruluş ve Garanti Antlaşması" },
  { y: 1964, date: "4 Mart 1964", s: "BM barış gücü", what: "1963 sonundan itibaren artan toplumlar arası şiddetin ardından BM Güvenlik Konseyi 186 sayılı kararla Kıbrıs’ta barış gücünün kurulmasını önerdi.", kind: "BM kararı" },
  { y: 1974, date: "15 Temmuz–16 Ağustos 1974", s: "Darbe ve harekât", what: "15 Temmuz’da Makarios’a karşı darbe yapıldı. Türkiye Garanti Antlaşması’nı gerekçe göstererek 20 Temmuz’da harekâta başladı. Cenevre görüşmeleri sonuç vermeyince 14 Ağustos’ta ikinci harekât başladı. BM kaydı fiilî ateşkesi 16 Ağustos’a tarihler.", kind: "Darbe, müdahale ve ateşkes" },
  { y: 1975, date: "13 Şubat 1975", s: "Federe devlet", what: "Kıbrıs Türk Federe Devleti ilan edildi. 1983’te yapılan bağımsızlık ilanı ayrı bir siyasî olaydır.", kind: "Siyasî ilan" },
  { y: 1983, date: "15 ve 18 Kasım 1983", s: "KKTC ve BM kararı", what: "15 Kasım’da Kuzey Kıbrıs Türk Cumhuriyeti’nin kuruluşu ilan edildi. Türkiye tanıdı. BM Güvenlik Konseyi 18 Kasım’da 541 sayılı kararla ilanı hukukî açıdan geçersiz saydı ve diğer devletlere tanımama çağrısı yaptı.", kind: "İlan ve uluslararası karşılık" },
];

export const cyprusTimelineFigure = timelineFig({
  events,
  a0: 1955,
  a1: 1983,
  ticks: [1955, 1960, 1967, 1974, 1983],
  caption: "Bir olay seç. Noktanın yeri yılı, seçimin altındaki metin kesin günü ve olayın neyi değiştirdiğini gösterir.",
  alt: "1955–1983 arasında Kıbrıs’la ilgili yedi olay. Antlaşma, BM kararı, 1974’teki harekât ve sonraki ilanlar ayrı satırlarda gösterilir.",
  foot: "Darbe, harekât, ateşkes ve bağımsızlık ilanını farklı olaylar olarak tarihle.",
});

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Tarih", "Olay", "Türü"],
  rows: events.map(({ date, s, kind }) => [date, s, kind]),
};

const example: WorkedExample = {
  title: "Garantörlük ile harekâtın tarihini ayır",
  prompt: "Bir kayıtta Türkiye, Yunanistan ve Birleşik Krallık garantör olarak geçiyor. Bir diğerinde Türkiye’nin 20 Temmuz’daki müdahalesi anlatılıyor. İki kaydı hangi olaylara bağlarsın?",
  strategy: "Antlaşmanın imza tarihi ile daha sonra o antlaşmaya dayanılarak yapılan harekâtı ayrı bul.",
  steps: [
    { label: "Antlaşmayı bul", explanation: "Garanti Antlaşması, 16 Ağustos 1960’ta Kıbrıs Cumhuriyeti’nin kuruluş düzeniyle birlikte yürürlüğe girdi.", figureTitle: cyprusTimelineTitle },
    { label: "Olayın türünü kontrol et", explanation: "Türkiye 20 Temmuz 1974’te Garanti Antlaşması’nı gerekçe göstererek harekâta başladı. 14 Ağustos ikinci harekât, 16 Ağustos fiilî ateşkes tarihidir." },
  ],
  answer: "Garantörlük 1960 antlaşmasına, 20 Temmuz 1974 ise ilk harekâta aittir.",
  check: "1974 fiilî ateşkesi 1983’teki bağımsızlık ilanından önce gelir.",
  pitfall: "1974 harekât tarihiyle 1983 KKTC ilan tarihini aynı olayda birleştirme.",
};

export const cyprusTimelineSupplement = {
  title: cyprusTimelineTitle,
  figureTitle: cyprusTimelineTitle,
  paragraphs: [
    "Megali İdea, Yunan siyasetinde tarihsel bir genişleme ülküsünü ifade eder. Kıbrıs bağlamında enosis, adanın Yunanistan’la birleşmesi hedefidir. EOKA bu doğrultuda silahlı eylemler yürüten örgüttür. Bir hedefi, örgütü ve onun yöntemini ayrı kavramlar olarak öğren.",
    "Zürih ve Londra görüşmelerinden sonra 1960’ta Kıbrıs Cumhuriyeti kuruldu. 1963’ten sonra toplumlar arası şiddet arttı. 1974 darbesinin ardından Türkiye’nin “Kıbrıs Barış Harekâtı” adıyla yürüttüğü askerî harekâtın iki başlangıç tarihi bulunur. Sonraki ilanları ve BM kararını ayrı tarihlerle oku.",
  ],
  summary: "1960 kuruluş ve garantörlük, 1974 darbe ve harekât, 1975 federe devlet, 1983 KKTC ilanı ve BM karşılığıdır.",
  appendSection: true as const,
  table,
  examples: [example],
};
