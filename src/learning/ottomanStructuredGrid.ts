import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanStructuredGridTitle = "Kara ve deniz kayıtlarını sınıflandır";
export const ottomanStructuredGridSource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=28";

const categories = [
  {
    name: "Siyasi aktör", tone: "a", tag: "",
    what: "Orta Avrupa’da Habsburglar, doğuda Safeviler, Hint denizlerinde Portekiz ile farklı mücadeleler vardı. Venedik ve İspanya Akdeniz’deki deniz güçleri arasındaydı. İngiltere ve Hollanda’nın deniz ticaretindeki yeri, Osmanlı ile hangi dönemde çatışıp çatışmadıklarını tek başına göstermez.",
  },
  {
    name: "Yer ve olay", tone: "b", tag: "",
    what: "Preveze 1538’de yapılan bir deniz savaşıdır. Marmara ve Karadeniz boğazlarla bağlanır, Akdeniz ve Kızıldeniz farklı sefer ve ticaret alanlarıdır. Osmanlı’nın etkinliği her denizde aynı araçla, aynı tarihte ve aynı ölçüde gerçekleşmedi.",
  },
  {
    name: "İnsan ve araç", tone: "c", tag: "",
    what: "Süvari atlı askerdir. Levent sözcüğü bu etkinlikte Osmanlı denizcileri için kullanılır. Kalyon büyük yelkenli savaş gemisidir. XVI. yüzyıldaki Avrupa kalyonları, Osmanlı filosunun 1682’de kalyon düzenine yerleşmesinden ayrı değerlendirilir.",
  },
  {
    name: "Ticaret ve keşif", tone: "warn", tag: "",
    what: "İpek ve baharat birer ticaret malıdır. Malın izi limanları ve kara bağlantılarını araştırmaya götürür. Pusula yön bulmayı kolaylaştırdı. Harita, gemi yapımı ve seferlerin düzenlenmesi de Avrupalı denizcilerin uzun yolculuklarını mümkün kıldı.",
  },
] as const;

export const ottomanStructuredGridFigure: FigureDef = {
  ...boardFig(
    categories.map((category) => ({ ...category })),
    1,
    "Bir kayıt türü seç. Örnekleri yer, tarih ve görev bakımından karşılaştır.",
    "Dört seçim var. Siyasi aktör, yer ve olay, insan ve araç, ticaret ve keşif. Seçimler ilgili örnekleri gösterir.",
    "Aynı tabloda bir savaş, bir deniz ve bir gemi türü bulunabilir. Birlikte listelenmeleri aynı tür kanıt olduklarını göstermez.",
    6.6,
    0.85,
    true,
  ),
  source: { label: "TTKB Tarih 10 · Yapılandırılmış grid", url: ottomanStructuredGridSource },
};

const gridExample: WorkedExample = {
  title: "Üç kayıttan savaş, yer ve araç seç",
  scopeNote: "TTKB sınıflandırma etkinliğine bağlı özgün örnek",
  prompt: "Bir katalogda Preveze, Kızıldeniz ve kalyon yan yana yazılı. Hangisi bir olayı, hangisi bir denizi, hangisi bir gemi türünü anlatıyor? 1538 Preveze kaydı tek başına Osmanlı filosunda kalyonların temel gemi olduğunu gösterir mi?",
  strategy: "Önce her sözcüğün türünü bul. Sonra gemi kullanımının hangi dönem ve hangi donanma için doğrulandığını sor.",
  steps: [
    { label: "Olayı ve yeri ayır", explanation: "Preveze, 1538’de Akdeniz’de yapılan deniz savaşıdır. Kızıldeniz ise denizdir ve Hint denizlerine ulaşan seferlerle ilişkilidir.", figureTitle: ottomanStructuredGridTitle },
    { label: "Aracı döneme yerleştir", explanation: "Kalyon bir gemi türüdür. Osmanlıların Girit seferi sırasındaki girişimleri ve 1682’deki donanma düzeni XVII. yüzyıla aittir." },
    { label: "İddianın sınırını belirle", explanation: "Bir savaşın yeri ve tarihi, gemilerin türünü kendi başına bildirmez. Belirli filoda hangi gemilerin bulunduğu için o sefere ait kayıt gerekir." },
  ],
  answer: "Preveze olay, Kızıldeniz yer, kalyon araçtır. Preveze kaydı tek başına filonun temel gemi tipini göstermez.",
  check: "Benzer bir kayıtta önce ‘kim’, ‘nerede’, ‘ne yaptı’ ve ‘hangi araçla’ sorularını ayrı cevapla.",
  pitfall: "Aynı sayfadaki gemi, savaş ve deniz adlarını tek bir olayın parçaları saymak.",
};

export const ottomanStructuredGridSupplement = {
  title: ottomanStructuredGridTitle,
  figureTitle: ottomanStructuredGridTitle,
  appendSection: true as const,
  paragraphs: [
    "Osmanlı seferlerini ve ilişkilerini incelerken bir devletin karada ve denizde farklı araçlar kullanabileceğini düşün. ‘Kara savaşı’, ‘deniz ticareti’ ve ‘antlaşma’ aynı tür kayıt değildir. Hangi ülke, hangi olay, hangi yer ve hangi dönem sorularını tek tek sor.",
    "Bir genelleme yapmadan önce kaydın sınırını kontrol et. Örneğin 1538 Preveze bir deniz savaşıdır. Safevilerle 1555 Amasya Barışı ise bir antlaşmadır. Bu iki olgu iki ayrı alandaki gelişmeyi gösterir.",
  ],
  summary: "Savaş, rota, ticaret malı, asker ve gemi türünü ayrı tanı. Rakip ve araçla ilgili iddiayı belirli bir tarihe ve kayda bağla.",
  table: {
    headers: ["Kayıt türü", "Tanıma yardımcı örnekler"],
    rows: [
      ["Kara rekabeti", "Safevi Devleti · Habsburg hanedanı"],
      ["Denizci aktörler", "Venedik, Portekiz, İspanya, İngiltere ve Hollanda"],
      ["Yerler", "Marmara, Karadeniz, Akdeniz ve Kızıldeniz"],
      ["Savaş ve devlet", "Preveze Deniz Savaşı · Osmanlı Devleti"],
      ["İnsan ve gemi", "Süvari · levent · kalyon"],
      ["Ticaret ve yön bulma", "İpek · baharat · pusula · Coğrafi Keşifler"],
    ],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [gridExample],
};
