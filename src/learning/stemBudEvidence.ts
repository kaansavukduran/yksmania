export const twigGrowthTitle = "Tomurcuk izleri arasında sürgün büyümesini izle";
export const axillaryBudTitle = "Yaprak koltuğunda tomurcuk ve genç dal";
export const maizeStemCrossTitle = "Mısır gövdesinde demetlerin yerini karşılaştır";
export const sunflowerStemCrossTitle = "Ayçiçeği gövdesinde öz ve demet halkası";
const monocotDiagram = "Tipik tek çenekli kesitte demetleri izle";
const eudicotDiagram = "Tipik çift çenekli kesitte halkayı kur";

export const stemBudSupplements = [
  {
    title: twigGrowthTitle, figureTitle: twigGrowthTitle, appendSection: true as const,
    paragraphs: [
      "Odunsu bir dalda büyüme dönemi sonunda kapanan tepe tomurcuğunu pullar koruyabilir. Yeni sürgün açılınca pulların döküldüğü yerde kısa izler bir halka oluşturabilir. İki ardışık tomurcuk pulu izi halkası, modelde bir tamamlanmış büyüme dönemine karşılık gelir.",
      "Yaprak izi tek bir düğümde, yaprağın kopma yerindedir. Tomurcuk pulu izleri gövdeyi çevreler. İlki organın nerede bağlandığını, ikincisi sürgünün nerede bir büyüme dönemi kapattığını bulmana yardım eder. Model, yılda bir belirgin dönem oluşan bir dalı gösterir.",
    ],
    summary: "Yaprak izi düğümdedir. Ardışık tomurcuk pulu izi halkaları, bir yıllık uzamanın gerçekleştiği sürgün bölümünü sınırlayabilir.",
  },
  {
    title: axillaryBudTitle, figureTitle: axillaryBudTitle, appendSection: true as const,
    paragraphs: [
      "Fotoğrafta solda yaprak koltuğundaki küçük tomurcuk henüz sürmemiş. Sağda bir yaprak koltuğundan uzayan genç yan dal görülür. Koltuk, yaprağın gövdeye bağlanırken oluşturduğu açının iç tarafıdır.",
      "Bir tomurcuğun bir süre sürmemesine uyku hâli denir. Mevsim, çevre koşulları ve bitkinin iç düzeni tomurcuğun etkinleşmesini etkileyebilir. Yanal tomurcukta uyku hâli ile tepenin yan dal gelişimine etkisi farklı kavramlardır.",
    ],
    summary: "Yaprak ile gövde arasındaki açıya bak. Küçük yanal tomurcuk orada kalabilir veya uygun koşullarda yan dal oluşturabilir.",
  },
  {
    title: maizeStemCrossTitle, figureTitle: maizeStemCrossTitle, appendSection: true as const,
    paragraphs: [
      "Mısır gövdesinden alınan kesit alanında küçük koyu adalar iletim demetleridir. Dışa yakın bölgede daha sık, içte de daha seyrek demetler vardır. Bu örnekte onları tek bir sıra üzerinde çizemezsin. Ksilem ve floemi ayırmak için eşlik eden büyütülmüş çizimi kullan.",
    ],
    summary: "Mısır gövdesinde demetler temel dokuya dağılır. Dışa yakın kesimde daha sık görülürler.",
  },
  {
    title: sunflowerStemCrossTitle, figureTitle: sunflowerStemCrossTitle, appendSection: true as const,
    paragraphs: [
      "Genç ayçiçeği kesitinde ortadaki geniş açık bölge özdür. Koyu demetler özle dış bölge arasında düzenli bir halka boyunca yerleşir. Her demette öz yönünde ksilem, dış yönünde floem bulunur. Kambiyum halkasının nasıl geliştiğini karşılaştırma şemasından izle.",
    ],
    summary: "Ayçiçeği örneğinde demetler özün çevresinde halka kurar. Ksilem demetin merkez tarafında, floem dış tarafındadır.",
  },
  { title: monocotDiagram, figureTitle: monocotDiagram, paragraphs: [] },
  { title: eudicotDiagram, figureTitle: eudicotDiagram, paragraphs: [] },
];
