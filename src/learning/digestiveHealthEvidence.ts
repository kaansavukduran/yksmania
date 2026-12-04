import type { GuideSection } from "./guides/types";

export const ulcerRepairTitle = "Mide yüzeyindeki yaranın kapanmasını izle";
export const analCushionLocationTitle = "Anal kanalda iç ve dış bölgeyi ayır";
export const intestinalTransitComparisonTitle =
  "Kabızlık ve ishalde su dengesini karşılaştır";

export const gastricHealthSupplements = [
  {
    title: ulcerRepairTitle,
    figureTitle: ulcerRepairTitle,
    appendSection: true as const,
    paragraphs: [
      "Reflüde mide içeriği yemek borusuna geri çıkar. Gastritte mide mukozası iltihaplanır. Ülserde ise doku yüzeyinde daha derin bir yara vardır. Bazı iltihaplar yaraya dönüşmeden giderilebilir.",
      "Peptik ülserin sık nedenleri arasında H. pylori enfeksiyonu ve bazı iltihap giderici ağrı kesiciler bulunur. Kapanma şeması yaranın yüzeydeki görünümünü karşılaştırır. İyileşmenin süresi ve seyri kişiye ve nedene göre değişebilir.",
    ],
    summary:
      "Geri kaçış, mukoza iltihabı ve doku kaybı üç farklı olaydır. Kapanma adımları yaranın yüzeyini gösterir.",
  },
];

const transitTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek durum", "Bağırsakta değişen", "Gözlenen sonuç"],
  rows: [
    [
      "Kabızlık",
      "İçerik kolonda daha uzun kaldığında daha fazla su çekilebilir.",
      "Dışkı kuru ve sert olabilir, geçişi güçleşebilir.",
    ],
    [
      "İshal",
      "Su ve iyon emilimi azalabilir veya bağırsak boşluğuna sıvı salgısı artabilir.",
      "Dışkı sulu olabilir, vücudun su ve elektrolit kaybı artabilir.",
    ],
  ],
};

export const intestinalHealthSupplements = [
  {
    title: analCushionLocationTitle,
    figureTitle: analCushionLocationTitle,
    appendSection: true as const,
    paragraphs: [
      "Anal kanalın damar ve bağ dokusu yastıkçıkları normal yapının parçasıdır. Şişip belirti verdiklerinde hemoroit olarak adlandırılır. İç hemoroit anal kanalın dişli çizginin üstündeki kısmında, dış hemoroit ise çizginin altında ve anüs çevresindedir.",
    ],
    summary:
      "İç ve dış konumu ayırmak için anal kanaldaki dişli çizgiyi referans al.",
  },
  {
    title: intestinalTransitComparisonTitle,
    table: transitTable,
    appendSection: true as const,
    paragraphs: [
      "Kalın bağırsak içeriğin su ve iyon dengesini değiştirir. Su dengesi hareket hızına, emilime ve salgıya bağlıdır. Yalnız dışkının kıvamına bakarak altında yatan nedeni belirleyemeyiz. Dengeli beslenme, yeterli su, lif ve düzenli hareket bağırsak işlevini destekler.",
    ],
    summary:
      "Kolonda suyun emilimi ve salgısı dışkı kıvamına birlikte etki eder.",
  },
];
