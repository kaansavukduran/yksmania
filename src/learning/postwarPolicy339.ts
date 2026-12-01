import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const postwarAlignmentTitle = "Savaş sonrasında yardım, kurum ve ittifakı ayır";

const events = [
  { title: "Truman Doktrini", date: "12 Mart 1947", year: 1947, lane: 1,
    kind: "Acil destek", text: "ABD Başkanı Truman, Kongre’den Türkiye ve Yunanistan için güvenlik ve ekonomik destek istedi. Bu adımın işlevi acil destek sağlamaktı." },
  { title: "NATO’nun kuruluşu", date: "4 Nisan 1949", year: 1949, lane: 0,
    kind: "Ortak savunma", text: "Washington Antlaşması imzalandı ve Atlantik ittifakı kuruldu. Türkiye’nin katılışı 1952’de gerçekleşti." },
  { title: "Avrupa Konseyi daveti", date: "8 Ağustos 1949", year: 1949, lane: 1,
    kind: "Avrupa işbirliği", text: "Komite Türkiye’yi davet etti, Türkiye ertesi gün ilk kez katıldı. Konseyin ülke kaydı üyelik tarihi olarak 13 Nisan 1950’yi verir." },
  { title: "Kore’ye asker gönderilmesi", date: "1950", year: 1950, lane: 2,
    kind: "BM çerçevesinde katılım", text: "Türkiye Birleşmiş Milletler’in Güney Kore’ye desteğine askerle katıldı. Bu karar Türkiye’nin Batı ile güvenlik işbirliğini gösteren etkenlerden biriydi." },
  { title: "Türkiye’nin NATO üyeliği", date: "18 Şubat 1952", year: 1952, lane: 0,
    kind: "Ortak savunma", text: "Türkiye ve Yunanistan ittifaka katıldı. Yeni üyeler 20 Şubat’taki Lizbon toplantısında resmen karşılandı." },
  { title: "Varşova Paktı", date: "14 Mayıs 1955", year: 1955, lane: 0,
    kind: "Sovyet öncülüğünde ittifak", text: "SSCB ile bazı Doğu Avrupa ülkeleri Varşova Antlaşması’nı imzaladı ve askerî ittifak kurdu. NATO ve Varşova Paktı’nın oluşumları Soğuk Savaş’ta Avrupa’daki bloklaşmayı güçlendirdi." },
] as const;

const x = (year: number) => (year - 1947) * 1.03 + 1.30;
const tracks = ["İttifak", "Destek ve kurum", "BM katılımı"];

export const postwarAlignmentFigure: FigureDef = {
  caption: "Yıl noktaları eşit aralıklıdır. Olayın günü biliniyorsa aşağıda okunur. İttifak, destek ve kurum, BM katılımı farklı sıralarda gösterilir. İleri ile olayın gerekçesini oku. Aynı yıla yakın iki olay aynı görevi üstlenmeyebilir.",
  alt: "1947’den 1955’e uzanan üç satırlı zaman şeridi. Savunma ittifakları, destek ve Avrupa kurumları, Birleşmiş Milletler katılımı ayrı satırdadır. Adımla seçilen olay ve satırı işaretlenir.",
  steps: events.map(({ title }) => title),
  draw: (_value, step) => {
    const event = events[step];
    return {
      els: [
        ...tracks.flatMap((name, lane) => {
          const y = 4.7 - lane * 1.52;
          return [
            txt(v(x(1947), y + 0.36), name, "ne", { small: true, bold: lane === event.lane }),
            seg(v(x(1947), y), v(x(1956), y), { tone: lane === event.lane ? "a" : "muted" }),
          ];
        }),
        ...[1947, 1949, 1951, 1953, 1955].map((year) => txt(v(x(year), 0.85), String(year), "s", { small: true })),
        ...events.map((point, index) => ball(v(x(point.year), 4.7 - point.lane * 1.52), step === index ? 0.16 : 0.10, step === index ? "a" : "ink")),
        txt(v(x(1947) - 0.5, 0.1), "", "c"),
        txt(v(x(1956) + 0.6, 5.9), "", "c"),
      ],
      readout: [`${event.date} · ${event.title}. ${event.text}`],
    };
  },
};

const eventTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Olay", "Tarih", "İşlev"],
  rows: events.map(({ title, date, kind }) => [title, date, kind]),
};

const comparison: WorkedExample = {
  title: "Türkiye’nin NATO’ya katıldığı olayı seç",
  prompt: "Truman Doktrini’nin duyurulması, NATO’nun kurulması ve Türkiye’nin Kore’ye asker göndermesi olayları göz önüne alındığında Türkiye’nin NATO üyeliği için hangi tarihi kullanırsın?",
  strategy: "Yardım, bir örgütün kuruluşu, BM görevi ve üyeliğin kabulünü ayrı düşün.",
  steps: [
    { label: "Kuruluşu ayır", explanation: "1949, NATO’nun kurulduğu yıldır. Türkiye bu örgüte daha sonra katıldı." },
    { label: "Kore’ye gönderilen birliği ayır", explanation: "1950’de Türkiye BM’nin Kore’deki çabasına askerle katıldı. İttifaka katıldığını gösteren hukukî işlem bu karar değildi." },
    { label: "Üyelik tarihini oku", explanation: "Çizelgede 18 Şubat 1952, Türkiye’nin NATO üyeliği olarak yer alır.", figureTitle: postwarAlignmentTitle },
  ],
  answer: "18 Şubat 1952.",
  check: "NATO’nun 1949 kuruluşu, Türkiye’nin 1952 üyeliği ve Varşova Paktı’nın 1955 kuruluşu kronolojik olarak ayrıdır.",
  pitfall: "Kore’ye asker gönderilen 1950 yılını üyelik tarihi sanma.",
};

export const postwarAlignmentSupplement = {
  title: postwarAlignmentTitle,
  figureTitle: postwarAlignmentTitle,
  paragraphs: [
    "Savaşın ardından ABD ve SSCB iki büyük güç olarak öne çıktı. Avrupa’daki güvenlik sistemi zamanla iki askerî ittifak etrafında biçimlendi. NATO 1949’da kuruldu. SSCB öncülüğündeki Varşova Paktı 1955’te kuruldu. Aradaki olayları tarihlerine ve işlevlerine göre oku.",
    "Türkiye’nin güvenlik kaygıları ve Batı’yla ilişkileri Truman Doktrini kapsamındaki destekle ve Kore’ye asker gönderilmesi gibi adımlarla gelişti. Türkiye 18 Şubat 1952’de NATO’ya katıldı. Avrupa Konseyi, Avrupa’da demokratik kurumlar, insan hakları ve hukuk alanlarında işbirliğini hedefler. Bu iki kuruluşun üyelikleri ve görevleri ayrı değerlendirilir.",
  ],
  summary: "1947 Truman Doktrini destek, 1949 NATO kuruluş, 1950 Kore BM katılımı, 1952 Türkiye’nin NATO üyeliği ve 1955 Varşova Paktı birbirinden farklı olaylardır. Avrupa Konseyi’nin kuruluş ve üyelik kayıtları ayrı okunur.",
  appendSection: true as const,
  table: eventTable,
  examples: [comparison],
};

export const postwarEconomyTitle = "Dış destekten tarıma ve ulaşım ağına";

const economyPaths = [
  {
    label: "Tarım ve göç",
    nodes: ["Tarımda makineleşme", "Bazı işlere daha az emek", "Kente göçü etkiler"],
    explanation: "Makineleşme üretimi genişletebilir ve bazı tarım işlerinde işgücü ihtiyacını azaltabilir. Kente göçte kentteki iş olanakları, toprağa erişim ve geçim koşulları da rol oynar.",
  },
  {
    label: "Ulaşım ve pazar",
    nodes: ["Karayolu yatırımı", "Karayolu ağı genişler", "Pazara erişim değişir"],
    explanation: "1950’lerde karayolu yatırımları öncelik kazandı. Bir ürünün farklı pazarlara taşınması kolaylaşabilir. Yatırım önceliğinin kayması, demiryolu taşımacılığının sona erdiği anlamına gelmez.",
  },
] as const;

export const postwarEconomyFigure: FigureDef = {
  caption: "Tarım ve ulaşım zincirlerini sırayla aç. İlk kutu değişen uygulamayı, ortadaki kutu aracıyı, son kutu olası sonucu gösterir. Oklar tek bir etkenin herkeste aynı sonucu verdiğini söylemez.",
  alt: "Üstten alta üç kutu. Seçilen adım tarımda makine, emek ihtiyacı ve göç arasındaki ilişkiyi ya da karayolu yatırımı, ağ ve pazar erişimini gösterir.",
  steps: economyPaths.map(({ label }) => label),
  draw: (_value, step) => {
    const selected = economyPaths[step];
    return {
      els: [
        ...selected.nodes.flatMap((label, index) => {
          const y = 5.5 - index * 2.4;
          const tone = index === 1 ? "a" : "b";
          return [
            poly([v(0.15, y - 0.7), v(8.85, y - 0.7), v(8.85, y + 0.7), v(0.15, y + 0.7)], { tone, fill: tone, thin: true }),
            txt(v(4.5, y), label, "c", { tone, small: true, bold: true }),
          ];
        }),
        vec(v(4.5, 4.7), v(4.5, 3.88), { tone: "ink" }),
        vec(v(4.5, 2.3), v(4.5, 1.48), { tone: "ink" }),
      ],
      readout: [selected.explanation],
    };
  },
};

const economyTable: GuideSection["table"] = {
  layout: "table",
  headers: ["İlk değişim", "Aracı süreç", "Olası sonuç"],
  rows: economyPaths.map(({ nodes }) => [...nodes]),
};

const economyExample: WorkedExample = {
  title: "Göçü tek bir değişiklikle açıklama",
  prompt: "Bir köyde makineli hasat için daha az mevsimlik işçi gerekiyor. Yakındaki şehirde de yeni iş olanakları doğuyor. Karayolu bağlantısı iyileşiyor. Göçü bu bilgilerle nasıl açıklarsın?",
  strategy: "Köyde değişen işi, şehirdeki fırsatı ve ulaşımı ayrı koşullar olarak oku.",
  steps: [
    { label: "Köydeki değişimi bul", explanation: "Makineleşme aynı iş için gereken kişi sayısını azaltabilir. Bu, bazı hanelerin başka geçim yolları aramasına yol açabilir.", figureTitle: postwarEconomyTitle },
    { label: "Kentin çekici koşulunu bul", explanation: "Yeni işler, köy dışındaki seçenekleri artırır. Yol bağlantısı işe veya pazara erişimi etkiler." },
    { label: "Birlikte yorumla", explanation: "Köydeki iş değişimi, kentteki fırsatlar ve bağlantı birlikte göç kararını etkileyebilir." },
  ],
  answer: "Makineleşme göçü etkileyen etkenlerden biridir. Kentteki iş olanakları ve ulaşım da kararda rol oynar.",
  check: "Her köyde aynı iş durumu ve ulaşım koşulları oluşmaz. Verilen bilgiler göçün büyüklüğünü hesaplamaya yetmez.",
  pitfall: "Tek bir sebep verip bütün ailelerin aynı kararı verdiğini varsayma.",
};

export const postwarEconomySupplement = {
  title: postwarEconomyTitle,
  figureTitle: postwarEconomyTitle,
  paragraphs: [
    "Marshall Planı savaş sonrasında Avrupa ekonomilerinin toparlanmasını hedefledi. Türkiye’nin ekonomik işbirliği anlaşması 4 Temmuz 1948’de imzalandı. Sağlanan destek modern tarım araçlarının kullanımına ve karayolu altyapısına katkıda bulundu. Truman Doktrini, bundan önce gelen 1947 acil destek adımıydı.",
    "Tarımda traktör ve başka araçların kullanımı üretim yöntemlerini değiştirdi. Bazı işlerde birim üretim için daha az emek gerekti. Kırsaldan kente göçü açıklarken bu değişikliğin yanında iş ve yaşam koşullarını da düşün. Ulaşım yatırımlarında karayolu önceliğinin artması ulaştırma tercihini ve pazarlara erişimi etkiledi.",
  ],
  summary: "Marshall ekonomik toparlanmayı hedefledi. Tarımda makineleşme işgücünü ve göçü etkiledi. 1950’lerde karayolunun yatırım önceliği arttı.",
  appendSection: true as const,
  table: economyTable,
  examples: [economyExample],
};
