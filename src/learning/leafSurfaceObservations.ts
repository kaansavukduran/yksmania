import type { GuideSection } from "./guides/types";

export const stomataPhotoTitle = "Telgraf çiçeğinin stomalarını yüzeyden incele";
export const stemHairTitle = "Gövde tüyünün hücrelerini ayır";
export const glandularHairTitle = "Salgı tüyünün ucuna bak";
export const rootHairTitle = "Emici tüylerin kök ucuna göre yeri";
export const hairTableTitle = "Bitki tüylerini görevine göre karşılaştır";

const hairTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Tüy", "Yapı veya yer", "İşlev"],
  rows: [
    ["Örtü tüyü", "Yaprak veya gövde yüzeyinde dışa uzanan hücreler", "Bazı türlerde ışığı yansıtır ve yüzeyin aşırı ısınmasını azaltır"],
    ["Salgı tüyü", "Uçta ya da başka bir bölümde salgı üreten hücreler", "Uçucu maddeler veya diğer salgıları oluşturabilir"],
    ["Emici tüy", "Genç kök epidermisinde tek hücrenin uzantısı", "Toprağa temas eden yüzeyi artırır"],
    ["Tutunma tüyü", "Destek yüzeyine temas eden çıkıntı", "Bazı tırmanıcı bitkilerde tutunmaya yardım eder"],
    ["Savunma tüyü", "Isırgan gibi türlerde yakıcı içeriği aktarabilen tüy", "Otçullara karşı caydırıcı olabilir"],
  ],
};

export const leafSurfaceSupplements = [
  {
    title: stomataPhotoTitle, figureTitle: stomataPhotoTitle, appendSection: true as const,
    paragraphs: [
      "Mikroskopta her yeşil çift bir stoma çevresindeki iki bekçi hücresini gösteriyor. Ortalarındaki koyu çizgi açıklık, çevredeki daha geniş çokgenler epidermis hücreleridir. Bekçi hücrelerinin yeşil tanecikleri kloroplastlardır.",
      "Gözenek açıkken gazlar derişim farkına göre geçer. Su buharının çıkışı terlemenin bir parçasıdır. Pek çok türün stomaları gündüz daha açık olur. Gece açılan CAM bitkileri, bu düzenin bütün türlerde aynı olmadığını gösterir. Bu görüntüde yalnız yapıyı gözle. Ölçek çubuğu verilmediği için boyut hesaplayamazsın.",
    ],
    summary: "Gözenek iki bekçi hücresi arasındadır. Kloroplastlar hücre içinde, komşu epidermis hücreleri ise dış taraftadır.",
  },
  {
    title: stemHairTitle, figureTitle: stemHairTitle, appendSection: true as const,
    paragraphs: [
      "Dokunma bana bitkisinin gövde yüzeyinden uzanan örnekte enine çeperler, tüyü ardışık hücrelere ayırıyor. Bazı tüyler tek hücreli, bazıları çok hücrelidir. Örtü tüyleri bir yüzey boyunca yayılıp ışığı yansıtabilir ve ısı yükünü azaltabilir.",
    ],
    summary: "Görünen enine sınırlar, fotoğraftaki gövde tüyünün birden çok hücresi olduğunu gösterir.",
  },
  {
    title: glandularHairTitle, figureTitle: glandularHairTitle, appendSection: true as const,
    paragraphs: [
      "Biber yaprağındaki çıkıntıları gövdeden uca doğru izle. Bu gözlemde salgı tüyleri yaprak yüzeyini ve damar çevresini kaplıyor. Salgının içeriği yalnız fotoğraftan belirlenemez. Nane gibi bitkilerde bazı salgı tüyleri uçucu bileşikler üretir.",
    ],
    summary: "Salgı tüyünün işlevini ürettiği maddeden anlarsın. Tüyün görüntüsü tek başına salgının içeriğini göstermez.",
  },
  {
    title: rootHairTitle, figureTitle: rootHairTitle, appendSection: true as const,
    paragraphs: [
      "Floresan görüntüde kıvrık uç sağ altta. Emici tüyler uçtan gerideki farklılaşma bölgesinde, ince yan uzantılar olarak görülüyor. Her biri tek epidermis hücresinin uzantısıdır. Toprakla temas eden yüzey arttığında su ve mineral alımı kolaylaşır. Ölçek çubuğu 200 µm’dir.",
    ],
    summary: "Emici tüyler kök ucunun gerisinde başlar. İnce uzantılar emilim için temas yüzeyini artırır.",
  },
  {
    title: hairTableTitle, paragraphs: [], table: hairTable, appendSection: true as const,
    summary: "Tüyün hangi organda geliştiği ve ne yaptığı, işlevini adlandırmana yardım eder.",
  },
];
