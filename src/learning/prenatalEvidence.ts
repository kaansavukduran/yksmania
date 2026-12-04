import type { GuideSection } from "./guides/types";

export const prenatalEvidenceTitle = "Gebelik izlemi hangi bilgiyi verir?";
export const prenatalDevelopmentTitle = "Gelişimi etkileyen etkenleri ayır";

export const prenatalEvidenceStages = [
  {
    name: "Anne sağlığı",
    source: "Tansiyon ve kan",
    finding: "Anneye ait ölçümler",
    detail: "Tansiyon, kan değerleri ve uygun enfeksiyon testleri anne sağlığı hakkında bilgi verir. Bazı sonuçlar fetüsün izlemini de etkileyebilir.",
    rows: ["Tansiyon, kan ve öykü", "Anne sağlığı ve izlem gereksinimi"],
  },
  {
    name: "Ultrason",
    source: "Ultrason görüntüsü",
    finding: "Yapı ve gelişim",
    detail: "Ultrason ses dalgalarıyla görüntü oluşturur. Ölçüler, yerleşim ve bazı yapı özellikleri izlenebilir. Tek görüntü her genetik durumu belirlemez.",
    rows: ["Ultrason görüntüsü ve ölçüm", "Fetüsün yapısı ve gelişimi hakkında gözlem"],
  },
  {
    name: "Tarama",
    source: "Tarama verileri",
    finding: "Bir olasılık",
    detail: "Tarama, seçilen bir durumun olasılığı hakkında bilgi verir. Daha yüksek olasılık tespit edilmesi tek başına kesin tanı koymaz.",
    rows: ["Kan testi, görüntü veya birlikte değerlendirme", "İncelenen durum için olasılık"],
  },
  {
    name: "Tanı örneği",
    source: "Amniyon sıvısı\nveya koryon villusu",
    finding: "İncelenen genetik\ndurum",
    detail: "Amniyosentez ve koryon villus örneklemesi farklı dokulardan örnek alır. Laboratuvar incelemesi test edilen genetik durum için bilgi verir. Uygunluk ve zamanlama sağlık ekibince değerlendirilir.",
    rows: ["Amniyon sıvısı veya plasentaya ait koryon villusu", "Test edilen genetik durum konusunda tanısal bilgi"],
  },
] as const;

const prenatalEvidenceTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["İzlem", "Veri kaynağı", "Verdiği bilgi"],
  rows: prenatalEvidenceStages.map(stage => [stage.name, ...stage.rows]),
};

const developmentTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Etken", "Gelişimle ilişkisi"],
  rows: [
    ["Folat ve folik asit", "Erken hücre çoğalması ve nöral tüp gelişimiyle ilişkilidir."],
    ["Demir ve B12", "Kan hücresi yapımına katkı verir. B12 sinir sistemi için de önemlidir."],
    ["Kalsiyum, fosfat ve D vitamini", "Gelişen kemiklerin mineral yapısıyla ilişkilidir."],
    ["C ve K vitaminleri", "C vitamini bağ dokusu ve bağışıklık işlevlerini, K vitamini pıhtılaşmayı destekler."],
    ["Tütün, alkol ve ilaçlar", "Gebelikte gelişimi etkileyebilir. İlaçların gerekliliği ve güvenliği sağlık ekibiyle değerlendirilir."],
    ["İyonlaştırıcı ışınlar", "Görüntüleme gerekliliği ve maruziyet tek tek değerlendirilir. Tıbben gerekli incelemeler yalnız gebelik nedeniyle otomatik olarak dışlanmaz."],
    ["Ruhsal sağlık ve destek", "Ruhsal sağlık izlemin bir parçasıdır. Tek bir stres olayı doğum sonucunu belirlemez."],
  ],
};

export const prenatalEvidenceSupplements = [
  {
    title: prenatalDevelopmentTitle,
    table: developmentTable,
    appendSection: true as const,
    paragraphs: [
      "Gelişim, genetik ve çevresel koşulların etkisiyle ilerler. Özellikle organların ilk oluştuğu dönemde maruziyetin türü, miktarı ve zamanı önemlidir. Besin öğelerinin görevlerini ayırmak tek bir yiyeceğe veya takviyeye kesin sonuç yüklemenin önüne geçer.",
    ],
    summary: "Besin öğesinin, maruziyetin ve izlemin rolünü ayrı oku. Zaman ve koşullar önemlidir.",
  },
  {
    title: prenatalEvidenceTitle,
    figureTitle: prenatalEvidenceTitle,
    table: prenatalEvidenceTable,
    appendSection: true as const,
    paragraphs: [
      "Tansiyon ve kan değerleri, ultrason, tarama ve tanı farklı bilgi verir. Anne yaşı, öykü ve tarama sonucu değerlendirmeye katılabilir. Tek bir yaş sınırı her kişide bir girişimi zorunlu kılmaz.",
    ],
    summary: "Tarama olasılık verir. Ultrason görüntü ve ölçüm sağlar. Tanı, seçilen durum için uygun örneğin değerlendirilmesine dayanır.",
  },
];
