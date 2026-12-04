import type { GuideSection, WorkedExample } from "./guides/types";

export const lightColorMixTitle = "Işık birleştirmesi toplamsaldır";
export const paintColorMixTitle = "Işık ile boya aynı şekilde karışmaz";
export const paintColorMixSolutionTitle = "İki boya katmanından hangi ışık kalır?";

export const paintColorMixSection: GuideSection = {
  title: paintColorMixTitle,
  figureTitle: paintColorMixTitle,
  paragraphs: [
    "Rengi anlamak için ışığı gözden geriye doğru izle. Bir spot başka bir spotun yanına açıldığında yüzeye daha çok ışık bileşeni gelir. Uygun dengedeki kırmızı, yeşil ve mavi ışık birlikte beyaz görünür.",
    "Boya katmanında ışığın bir kısmı soğurulur. İdeal modelde camgöbeği boyadan yeşil ve mavi, sarı boyadan kırmızı ve yeşil kalır. İkisi örtüşünce yalnız yeşil kalır. Camgöbeği ile macenta mavi, sarı ile macenta kırmızı verir. Üçü örtüştüğünde modelde hiçbir kanal kalmaz. Gerçek boyanın sonucu pigment ve aydınlatmaya bağlıdır.",
    "Tamamlayıcı ışıklar, eksik kanalı birbirine ekler. Mavi spot, kırmızı ve yeşilden oluşan sarı ışığı beyaza tamamlar. Bu işlemde boya kullanılmaz.",
  ],
};

export const paintColorMixExample: WorkedExample = {
  title: "Sarı ışık ile sarı boya arasındaki fark",
  prompt: "Birinci düzende sarı ve mavi spotları beyaz perdeye yöneltiyoruz. İkinci düzende beyaz ışık altında sarı ve camgöbeği boya katmanlarını örtüştürüyoruz. İki düzende ortak alan ne renk görünür?",
  strategy: "Önce ışık kaynaklarının kanallarını birleştir. Boya katmanlarında ise ortak kalan kanalı bul.",
  steps: [
    { label: "Spotları birleştir", expression: "(kırmızı + yeşil) + mavi", explanation: "Spotlar aynı bölgeyi aydınlatır. Uygun dengede üç kanal birlikte beyaz görünür." },
    { label: "Boya katmanlarını izle", expression: "Sarı: kırmızı ve yeşil. Camgöbeği: yeşil ve mavi.", explanation: "Beyaz ışık altında ideal iki katmanın da bıraktığı tek kanal yeşildir.", figureTitle: paintColorMixSolutionTitle },
  ],
  answer: "Spotların örtüştüğü alan beyaz, ideal boyaların örtüştüğü alan yeşil görünür.",
  check: "Boya katmanlarına bakarken her birinde yeşilin kaldığını, kırmızı ve mavinin yalnız birer katmanda kaldığını doğrula.",
  pitfall: "Işıkta olduğu gibi boyada da iki katmanın kanal listelerini toplamak.",
};
