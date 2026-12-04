export const earOverviewTitle = "Dış, orta ve iç kulak sınırlarını kur";
export const cochlearSectionTitle = "Kokleayı katman ve sıvıyla oku";
export const hearingSequenceTitle = "Sesi kulak kepçesinden işitme korteksine izle";
export const vestibularMechanismsTitle = "Dönme ile doğrusal ivmenin duyu yapılarını karşılaştır";

export const earAnatomySupplements = [
  { title: earOverviewTitle, figureTitle: earOverviewTitle, paragraphs: [] },
  { title: cochlearSectionTitle, figureTitle: cochlearSectionTitle, paragraphs: [] },
  {
    title: hearingSequenceTitle,
    figureTitle: hearingSequenceTitle,
    paragraphs: ["Yol havadaki sesle başlar. Kemikçikler titreşimi sıvıya aktarır. Tüylü hücreler mekanik hareketi algılar ve işitme siniri lifleri sinyali beyne taşır."],
    summary: "Titreşim kulak zarı ve kemikçiklerden kokleaya ulaşır. İşitme sinyali daha sonra beyin sapı ve talamus üzerinden kortekse gider.",
    appendSection: true as const,
  },
  {
    title: vestibularMechanismsTitle,
    figureTitle: vestibularMechanismsTitle,
    paragraphs: ["Yarım daire kanallarındaki şişkin bölüm ampulladır. İçindeki kubbemsi kupulaya tüylü hücrelerin uzantıları girer. Tulumcuk ve kesecikte ise jel üzerindeki otolitler doğrusal ivme ve baş eğimine duyarlı farklı bir düzenek oluşturur."],
    summary: "Kupula dönmedeki değişimle, otolitli duyu yüzeyi doğrusal ivme ve baş eğimiyle ilişkilidir.",
    appendSection: true as const,
  },
  {
    title: "Sese maruz kalma süresi önemlidir",
    paragraphs: ["NIOSH işyeri gürültüsü için 8 saatlik ortalama maruziyet sınırı olarak 85 dBA’yı kullanır. Gürültü düzeyi yükseldikçe önerilen süre kısalır. 85 dBA, duyulan her sesin o anda kulak zarını zedelediğini gösteren bir sınır değildir. İç kulaktaki tüylü hücreler de gürültüden etkilenebilir."],
    summary: "İşitme riski ses düzeyi ve maruziyet süresiyle birlikte değerlendirilir. 85 dBA, NIOSH’un 8 saatlik işyeri ölçütüdür.",
    appendSection: true as const,
  },
];
