export const translationInitiationTitle = "Başlamada ilk tRNA'nın yeri";

export const translationInitiationSteps = [
  {
    title: "Küçük alt birim",
    readout: "Küçük alt birim mRNA üzerinde başlangıç konumuna yerleşir. Örnekte başlangıç kodonu 5′–AUG–3′ olarak verilmiştir.",
  },
  {
    title: "Başlatıcı tRNA",
    readout: "Metiyonin taşıyan başlatıcı tRNA, 3′–UAC–5′ antikodonuyla başlangıç kodonuna antiparalel eşleşir. Bu tRNA P konumundadır.",
  },
  {
    title: "Büyük alt birim",
    readout: "Büyük alt birim katılır. Başlatıcı tRNA P’de kalır. Sıradaki kodon A konumundadır ve A, uzamada gelecek tRNA için boştur.",
  },
] as const;

export const proteinSynthesisVisualSupplements = [
  {
    title: translationInitiationTitle,
    figureTitle: translationInitiationTitle,
    paragraphs: [],
    summary: "Başlatıcı tRNA P’ye yerleşir. Uzamada sıradaki yüklü tRNA önce A’ya gelir.",
  },
  {
    title: "Öncül RNA ile olgun mRNA",
    figureTitle: "Öncül RNA ile olgun mRNA",
    paragraphs: [],
    summary: "Öncül RNA’dan intronlar çıkarılır. Olgun mRNA’da çevrilmeyen uç bölgeler bulunabilir.",
  },
  {
    title: "A, P ve E bölgeleri",
    figureTitle: "A, P ve E bölgeleri",
    paragraphs: [],
    summary: "Yeni taşıyıcı A’ya gelir. Zincir A’daki amino aside aktarılır. Bir kodon ilerleyince zincirli tRNA P’ye, boş tRNA E’ye geçer.",
  },
  {
    title: "Sonlanma ve ürünün serbest kalması",
    figureTitle: "Sonlanma ve ürünün serbest kalması",
    paragraphs: [],
    summary: "A’da duruş kodonu okunduğunda salım faktörü polipeptidin serbest kalmasına yardım eder.",
  },
];
