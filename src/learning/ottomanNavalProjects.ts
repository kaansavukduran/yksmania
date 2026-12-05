import type { GuideSection, WorkedExample } from "./guides/types";
import { seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";
import { node } from "./sectionFigures/historyFigures059Kit";

export const ottomanNavalProjectsTitle = "Kanal girişimi ile gerçekleşen seferi ayır";
export const ottomanNavalProjectsSource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=29";

const routes = [
  {
    title: "Don–Volga",
    upper: "Don",
    lower: "Volga",
    link: "Planlanan kanal",
    proposed: true,
    goal: "Karadeniz ve Hazar arasında su yolu",
    outcome: "1569’da kanal açılmadı.",
    explanation: "Don Azak Denizi’ne, Volga Hazar Denizi’ne dökülür. Nehirlerin bağlanması, Karadeniz’den Hazar’a yük ve kuvvet taşıma imkânı sağlayabilirdi. 1569 Astrahan seferi ve kanal girişimi kalıcı bir geçiş açmadı.",
  },
  {
    title: "Süveyş",
    upper: "Akdeniz",
    lower: "Kızıldeniz",
    link: "Planlanan kanal",
    proposed: true,
    goal: "Akdeniz ile Kızıldeniz arasında geçiş",
    outcome: "1568’de hazırlık istendi. Bugünkü kanal 1869’da açıldı.",
    explanation: "1568’de Akdeniz’den Kızıldeniz’e bir çıkış hazırlanması istendi. O girişim döneminde iki denizi birleştiren kanal açılmadı. Bugünkü Süveyş Kanalı 1869’da, ayrı bir dönemde hizmete girdi.",
  },
  {
    title: "Hint seferi",
    upper: "Süveyş limanı",
    lower: "Diu",
    link: "Gerçekleşen sefer",
    proposed: false,
    goal: "Portekiz baskısını azaltma, deniz yollarını koruma",
    outcome: "Sefer yapıldı. Diu kalesi alınamadı.",
    explanation: "Hadım Süleyman Paşa 1538’de Süveyş’ten Kızıldeniz ve Hint denizleri üzerinden Diu’ya ulaştı. Osmanlı donanması Portekiz baskısını sınırlamaya ve ticaret ile hac yollarını korumaya çalıştı. Kaleyi alamadı.",
  },
] as const;

export const ottomanNavalProjectsFigure: FigureDef = {
  caption: "Bir kayıt seç. Kesik çizgi önerilen kanalı, düz çizgi gerçekleşen seferi gösterir. Şema uzaklık veya sınır ölçmez.",
  alt: "Üç adımda iki uç ve aralarındaki bağ türü gösterilir. Don ile Volga ve Akdeniz ile Kızıldeniz planlanan iki kanaldır. Süveyş limanı ile Diu 1538’de yapılan deniz seferinin iki ucudur.",
  source: { label: "TTKB Tarih 10 · Kara ve deniz gücü çalışma kâğıdı", url: ottomanNavalProjectsSource },
  steps: routes.map(({ title }) => title),
  draw: (_value, step) => {
    const route = routes[step];
    const tone = route.proposed ? "warn" : "b";
    const els: El[] = [
      ...node(v(3.4, 4.5), 3.9, 0.78, route.upper, "a", { small: false }),
      ...node(v(3.4, 0.9), 3.9, 0.78, route.lower, "b", { small: false }),
      seg(v(3.4, 4.1), v(3.4, 1.3), { tone, dash: route.proposed, bold: true }),
      txt(v(3.72, 2.7), route.link, "e", { tone: "ink", bold: true }),
      txt(v(0, 5.2), " ", "c"),
      txt(v(7, 0.2), " ", "c"),
    ];
    return { els, readout: [route.explanation, route.outcome] };
  },
};

const evidenceExample: WorkedExample = {
  title: "Kara üssü, kanal tasarısı ve sefer kaydını karşılaştır",
  scopeNote: "TTKB çalışma kâğıdına bağlı özgün örnek",
  prompt: "Üç kayıt var. Belgrad 1521’de kara üssü oldu. Bir ferman 1568’de Süveyş’te bir su yolu hazırlanmasını istedi. Osmanlı gemileri 1538’de Diu’yu kuşattı, kaleyi alamadı. Kayıtlar güç kullanımı, hedef ve sonuç hakkında ne gösteriyor?",
  strategy: "Kayıtların her birini kara harekâtı, proje veya gerçekleşen deniz seferi olarak ayır. Sonra her birinin gerçekleşen sonucunu ayrı yaz.",
  steps: [
    { label: "Kara hareketinin amacını bul", explanation: "Belgrad’ın alınması bir kara kazanımıdır. Bölge sonraki seferlere üs sağladı. Bu kayıt denizdeki yetenekler hakkında kendi başına sonuç vermez." },
    { label: "Tasarlanan yolu bul", explanation: "Süveyş tasarısı Akdeniz ile Kızıldeniz’i bağlamayı hedefledi. Bir ferman çıkması, kanalın o yıl açıldığı anlamına gelmez.", figureTitle: ottomanNavalProjectsTitle },
    { label: "Denizde yapılanı ve sonucu ayır", explanation: "Diu’ya sefer yapıldı ve kuşatma gerçekleşti. Kale alınamadı. Donanmanın uzak mesafeye erişmesi ile hedefi ele geçirmesi ayrı sonuçlardır.", figureTitle: ottomanNavalProjectsTitle },
  ],
  answer: "Belgrad kara üssünü, Süveyş planlanan bağlantıyı, Diu ise gerçekleşen deniz seferi ile sınırlı sonucu gösterir.",
  check: "Diu’ya ulaşılmış olmasının su yolu tasarısının tamamlandığına kanıt olup olmadığını, tarihleri karşılaştırarak kontrol et.",
  pitfall: "Varılan limanı fethedilmiş saymak ya da yazılı bir projeyi hizmete açılmış kanal olarak okumak.",
};

export const ottomanNavalProjectsSupplement = {
  title: ottomanNavalProjectsTitle,
  figureTitle: ottomanNavalProjectsTitle,
  appendSection: true as const,
  paragraphs: [
    "Osmanlı, sınırları güvenceye almak, üs edinmek ve rakiplerle güç ilişkisini değiştirmek için karada seferler düzenledi. Limanları, boğazları, ticaret ve hac bağlantılarını korumak için de deniz gücü kullandı. Hangi araca ağırlık verildiği yere ve döneme göre değişti.",
    "İki kanal düşüncesi, farklı coğrafyalarda yeni bağlantı kurmayı amaçladı. Hint Deniz Seferleri ise gerçekleşen harekâtlardı. Üçünde de hedefi, hazırlığı ve gözlenen sonucu birbirinden ayırarak düşün.",
  ],
  summary: "Kara üssü, tasarlanan bir su yolu ve gerçekleşen deniz seferi üç ayrı kanıttır. Rota açmak, bir yere varmak ve hedefi ele geçirmek aynı sonuç değildir.",
  table: {
    headers: ["Kayıt", "Amaç", "Sonuç"],
    rows: routes.map(({ title, goal, outcome }) => [title, goal, outcome]),
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [evidenceExample],
};
