import type { GuideSection, WorkedExample } from "./guides/types";

export const colorSurfaceTitle = "Aynı yüzey farklı ışık altında nasıl görünür?";
export const colorSurfaceSolutionTitle = "Mavi ışık sarı yüzeyden göze ulaşır mı?";

export const colorSurfaceSection: GuideSection = {
  title: colorSurfaceTitle,
  figureTitle: colorSurfaceTitle,
  paragraphs: [
    "Işık kaynağından yüzeye ulaşanla yüzeyin yansıtabildiği bileşenleri birlikte düşün. Beyaz ışıkta üç kanal da bulunduğundan ideal yüzey kendi yansıtabildiği renkleri gösterir. Örneğin camgöbeği yüzey yeşil ile maviyi birlikte yansıtır.",
    "Renkli ortamda yüzeyin görünümü değişebilir. Kırmızı ışık altındaki yeşil yüzey, kendisine hiç yeşil ışık ulaşmadığı için ideal modelde koyu görünür. Aynı sarı yüzey, sarı ışıkta sarı görünürken yalnız mavi ışıkta karanlık görünür. Camgöbeği ışığı yeşil yüzeye yöneltirsen mavi soğurulur ve yeşil göze ulaşır.",
    "Çizimde soldaki oklar gelen, sağdaki oklar yansıyan kanallardır. Oklar renk bileşenlerini ayırmak için çizilmiştir. Yüzeyin parlaklığını, pürüzünü ve yansıma açısını ölçmezler.",
  ],
};

export const colorSurfaceExample: WorkedExample = {
  title: "Işık değişince sarı kart neden kararır?",
  prompt: "İdeal sarı kart önce sarı, sonra yalnız mavi ışıkla aydınlatılıyor. Kartın malzemesi değişmiyor. İki durumda göze hangi ışık ulaşır?",
  strategy: "Kartın geri çevirebildiği kanalları her aydınlatmada gelen listeyle karşılaştır.",
  steps: [
    { label: "Sarı ışık", expression: "Gelen kırmızı ve yeşil. Kart kırmızı ve yeşili yansıtır.", explanation: "Her iki bileşen de göze ulaşır ve kart sarı görünür." },
    { label: "Mavi ışık", expression: "Gelen mavi. Kart kırmızı ve yeşili yansıtabilir.", explanation: "Ortak kanal olmadığı için ideal karttan göze ışık ulaşmaz.", figureTitle: colorSurfaceSolutionTitle },
  ],
  answer: "Sarı ışık altında sarı görünür. Mavi ışık altında ideal kart koyu görünür.",
  check: "Mavi ışık aşamasında çizimin solunda mavi ok var, sağında yansıyan ok yok.",
  pitfall: "Kart sarı olduğu için her ışık altında kendi başına sarı ışık yolladığını düşünmek.",
};
