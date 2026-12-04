import type { GuideSection } from "./guides/types";

export const ovarianFeedbackTitle = "Yumurtalık hormonlarında geri bildirim";

export const ovarianFeedbackStages = [
  {
    name: "Erken folikül",
    tissue: "Büyüyen folikül",
    signal: "Düşük östrojen",
    sign: "−",
    targets: ["Hipotalamus", "Ön hipofiz"],
    outcome: "GnRH, FSH ve LH uyarısı sınırlanır.",
    detail: "Folikül evresinin büyük bölümünde düşük veya orta düzey östrojen baskılayıcı geri bildirime katkı verir.",
  },
  {
    name: "Geç folikül",
    tissue: "Baskın folikül",
    signal: "Yüksek östrojen",
    sign: "+",
    targets: ["Hipotalamus", "Ön hipofiz"],
    outcome: "LH hızla yükselir. FSH’de daha küçük bir artış görülebilir.",
    detail: "Östrojen yeterince yüksek kalınca geri bildirim değişir. LH’nin tepeye çıkması yumurtlamaya giden olayları tetikler.",
  },
  {
    name: "Luteal steroidler",
    tissue: "Korpus luteum",
    signal: "Progesteron ve östrojen",
    sign: "−",
    targets: ["Hipotalamus", "Ön hipofiz"],
    outcome: "GnRH ve gonadotropin uyarısı baskılanır.",
    detail: "Progesteron ve östrojen, luteal dönemde yeni bir folikülün gelişmeye başlamasını sınırlar. Progesteron ayrıca rahim iç tabakasının salgı işlevine katkı verir.",
  },
  {
    name: "Luteal inhibin",
    tissue: "Korpus luteum",
    signal: "İnhibin",
    sign: "−",
    targets: ["Ön hipofiz"],
    outcome: "Öncelikle FSH salgısı azalır.",
    detail: "İnhibin ile progesteronu ayır. İnhibinin karşılaştırılan doğrudan etkisi ön hipofizde FSH salgısının azalmasıdır.",
  },
] as const;

export const lutealSupportTitle = "Sarı cismin devamı ve yeni döngü";

const lutealSupportTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "Korpus luteum", "Rahim iç tabakası"],
  rows: [
    ["Yerleşme sonrası hCG desteği", "Trofoblasttan gelen hCG, LH reseptörü üzerinden korpus luteumu destekler.", "Progesteron desteği sürer. Plasentanın hormon üretimi ilerleyen haftalarda artar."],
    ["Gebelik desteği yok", "Korpus luteum geriler. Progesteron ve östrojen düşer.", "İşlevsel tabaka dökülür. Kanamanın ilk günü yeni döngünün birinci günü sayılır."],
  ],
};

export const ovarianFeedbackSupplements = [
  {
    title: "Östrojenin iki geri bildirim bağlamı",
    figureTitle: ovarianFeedbackTitle,
    paragraphs: [
      "İlk iki adımda aynı hormonun hangi koşulda farklı etki yaptığını karşılaştır. Ardından luteal dönemdeki steroidleri ve inhibinin ön hipofize etkisini ayrı izle.",
    ],
    summary: "Östrojenin etkisi evreye, düzeye ve süreye bağlıdır. Luteal inhibin başlıca FSH’yi baskılar.",
  },
  {
    title: lutealSupportTitle,
    table: lutealSupportTable,
    appendSection: true as const,
    paragraphs: [
      "Yerleşmeden sonra trofoblastın salgıladığı hCG, korpus luteumun progesteron üretimini sürdürmesine yardım eder. Uygun destek oluşmadığında korpus luteum geriler. Hormon desteği azalınca endometriyumun işlevsel tabakası dökülür ve yeni döngü başlar.",
    ],
    summary: "Korpus luteumun durumu progesteron desteğini, progesteron da işlevsel rahim iç tabakasını etkiler.",
  },
];
