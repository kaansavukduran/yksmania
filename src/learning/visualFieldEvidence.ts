export const visualFieldsTitle = "Görme alanından karşı beyin yarısına";
export const astigmatismTitle = "Astigmatizmde iki doğrultunun odağını karşılaştır";
export const eyeRefractionTitle = "Kırılma kusurunda odak ile retinayı karşılaştır";

export const visualFieldSupplements = [
  {
    title: visualFieldsTitle,
    figureTitle: visualFieldsTitle,
    paragraphs: ["Bir görme alanı iki göze de ulaşabilir. Sol görme alanının ışığı iki retinanın sağ yarısına düşer, sağ görme alanının ışığı iki retinanın sol yarısına düşer. Her gözün burun tarafındaki retina lifleri optik kiyazmada karşıya geçer. Şakak tarafındaki retina lifleri kendi yanında ilerler."],
    summary: "Sol görme alanının bilgisi sağ kortekse, sağ görme alanının bilgisi sol kortekse gider. Burun tarafı lifleri çaprazlanır.",
    appendSection: true as const,
  },
  { title: eyeRefractionTitle, figureTitle: eyeRefractionTitle, paragraphs: [] },
  {
    title: astigmatismTitle,
    figureTitle: astigmatismTitle,
    paragraphs: ["Astigmatizmde gözün kırma gücü doğrultuya bağlı olarak değişebilir. Örneğin iki ana kesitte aynı ışınların odak uzaklıkları birbirinden farklıdır. Şema iki doğrultuyu aynı retina çizgisi üzerinden kıyaslar."],
    summary: "İki doğrultu farklı kırıldığında odaklar farklı düzlemlerde olabilir. Uygun yönsel düzeltme bu farkı azaltır.",
    appendSection: true as const,
  },
  {
    title: "Koni türleri ve renk görme farklılıkları",
    paragraphs: [
      "Kısa, orta ve uzun dalga boylarına duyarlı üç koni türünün yanıt aralıkları örtüşür. Beyin renkleri, aynı ışık karşısında bu hücrelerin verdiği yanıtları birlikte değerlendirerek ayırt eder.",
      "Doğuştan kırmızı ve yeşili ayırt etmede güçlük oluşturan bazı yaygın türler X kromozomuyla kalıtılır. Renk görmenin başka kalıtsal ve sonradan gelişen türleri vardır. Tek başına bir renk örneğiyle tür veya neden belirlenemez.",
    ],
    summary: "Renk algısı koni türlerinin birlikte verdiği yanıta dayanır. Yaygın kalıtsal kırmızı-yeşil ayrımının yanında başka renk görme farklılıkları da vardır.",
    appendSection: true as const,
  },
];
