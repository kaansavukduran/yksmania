import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanDiscoveryMatchesTitle = "Coğrafi Keşiflerde neden ve sonuç";
export const ottomanDiscoveryMatchesSource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=29";

const records = [
  {
    name: "Baharat", tone: "a", tag: "Ticaret",
    what: "Hint denizlerine ulaşan yeni rotalar baharat ticaretinde rekabet yarattı. Eski limanların ve Akdeniz ticaretinin bir anda ortadan kalktığını söylemek için kanıt yok.",
  },
  {
    name: "Amerika", tone: "b", tag: "Coğrafya",
    what: "Atlas’ı aşan Avrupa seferleri Amerika ile düzenli bağlantılar kurdu. Bu bağlantı Avrupalılar için yeniydi. Kıtada yaşayan toplumların tarihini bu seferler başlatmadı.",
  },
  {
    name: "İngiltere", tone: "c", tag: "Deniz gücü",
    what: "İngiltere, zamanla Atlas Okyanusu’ndaki deniz ticareti ve sömürge rekabetinde etkili olan ülkelerden biriydi. İspanya, Portekiz ve Hollanda’nın rolleri her dönemde aynı değildi.",
  },
  {
    name: "Sanayi", tone: "warn", tag: "Üretim",
    what: "Deniz ticaretinden biriken sermaye sonraki üretim yatırımlarını destekleyebildi. Sanayileşme daha sonra ve teknoloji, enerji, emek ile pazarlar gibi başka koşullarla gelişti.",
  },
  {
    name: "Aztekler", tone: "a", tag: "Fetih",
    what: "İspanyol güçleri ve yerli müttefikleri, Aztek başkenti Tenochtitlan’ı 1521’de kuşatıp aldı. Bu olay ticaret artışının yanı sıra fetih ve zorla yönetim değişikliği de yaşandığını gösterir.",
  },
] as const;

export const ottomanDiscoveryMatchesFigure: FigureDef = {
  ...boardFig(
    records.map((record) => ({ ...record })),
    1,
    "Bir kavram seç. Onu hangi değişimin örneği olarak kullanabileceğini oku.",
    "Baharat ticaret, Amerika coğrafya, İngiltere deniz gücü, sanayi üretim, Aztekler fetih ile ilişkilendirilen beş seçilebilir kayıt.",
    "Her kayıt için neyin değiştiğini, kimlerin etkilendiğini ve sonucun hangi döneme ait olduğunu söyle.",
    6.6,
    1.4,
    true,
  ),
  source: { label: "TTKB Tarih 10 · Coğrafi Keşifler tablosu", url: ottomanDiscoveryMatchesSource },
};

const discoveryExample: WorkedExample = {
  title: "Yeni rota açıldığında eski limanı kontrol et",
  scopeNote: "TTKB eşleştirme etkinliğine bağlı özgün örnek",
  prompt: "Bir ticaret kaydında yeni rota üzerinden Avrupa’ya ulaşan baharat yükleri var. Başka bir kayıt aynı dönemde bir Akdeniz limanında ticaretin sürdüğünü gösteriyor. Bu iki kayıt hangi değişimi birlikte doğrular?",
  strategy: "Önce yeni yolun neyi değiştirdiğini, sonra eski yolda neyin sürdüğünü söyle.",
  steps: [
    { label: "Yeni bağlantıyı belirle", explanation: "Yeni bir deniz yolu açılması, baharatın eski ağlardan başka güzergâhlarla da taşınabilmesini sağlar.", figureTitle: ottomanDiscoveryMatchesTitle },
    { label: "Eski limanın kaydını oku", explanation: "Aynı dönemde işlem gören bir liman, eski ağların eş zamanlı olarak çalışabildiğini gösterir." },
    { label: "Hacim için ek kayıt ara", explanation: "İki kayıt rota çeşitliliğini ve rekabeti gösterir. Eski limanın payını ölçmek için karşılaştırılabilir yük miktarı ve tarih bilgisi gerekir." },
  ],
  answer: "Baharat ticaretine yeni bir yol eklendi. Eski Akdeniz ticareti sürdü, yollar arasındaki payın değişimini bu iki kayıtla ölçemeyiz.",
  check: "Aynı malın iki güzergâhta görünmesi, bu iki yolun eşit pay aldığını gösterir mi? Miktar verilirse payları ayrı hesapla.",
  pitfall: "Bir yeni seçeneğin varlığından eskisinin hemen sona erdiği sonucunu çıkarmak.",
};

export const ottomanDiscoveryMatchesSupplement = {
  title: ottomanDiscoveryMatchesTitle,
  figureTitle: ottomanDiscoveryMatchesTitle,
  appendSection: true as const,
  paragraphs: [
    "Coğrafi Keşifler, Avrupa’dan yapılan uzun deniz seferlerinin rotaları ve siyasi ilişkileri değiştirdiği dönemi anlatır. Liman ağlarını, devletlerin rekabetini, üretimi ve yerli toplumların karşılaştığı fetihleri ayrı izleyerek bir olayın sonuçlarını daha iyi okuyabilirsin.",
  ],
  summary: "Baharat yeni ve eski ağları karşılaştırmaya, Amerika yeni bağlantıları, İngiltere deniz rekabetini, sanayi uzun dönemli üretim değişimini, Aztekler fethin toplum üzerindeki etkisini incelemeye yardım eder.",
  table: {
    headers: ["Kavram", "İlgili değişim"],
    rows: records.map(({ name, tag }) => [name, tag]),
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [discoveryExample],
};
