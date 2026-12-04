export const earOverviewTitle = "Dış, orta ve iç kulak sınırlarını kur";
export const cochlearSectionTitle = "Kokleayı katman ve sıvıyla oku";

export const earAnatomySupplements = [
  { title: earOverviewTitle, figureTitle: earOverviewTitle, paragraphs: [] },
  { title: cochlearSectionTitle, figureTitle: cochlearSectionTitle, paragraphs: [] },
  {
    title: "Sese maruz kalma süresi önemlidir",
    paragraphs: ["NIOSH işyeri gürültüsü için 8 saatlik ortalama maruziyet sınırı olarak 85 dBA’yı kullanır. Gürültü düzeyi yükseldikçe önerilen süre kısalır. 85 dBA, duyulan her sesin o anda kulak zarını zedelediğini gösteren bir sınır değildir. İç kulaktaki tüylü hücreler de gürültüden etkilenebilir."],
    summary: "İşitme riski ses düzeyi ve maruziyet süresiyle birlikte değerlendirilir. 85 dBA, NIOSH’un 8 saatlik işyeri ölçütüdür.",
    appendSection: true as const,
  },
];
