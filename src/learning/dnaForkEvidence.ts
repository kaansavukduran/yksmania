import type { GuideSection } from "./guides/types";

export const circularOriginTitle = "Halkasal DNA’da iki çatal karşılaşır";
export const linearOriginsTitle = "Orijin, kabarcık ve çatal: başlangıçla ilerleyen sınırı ayır";
export const replicationForkTitle = "Neden biri kesintisiz, öteki parçalı?";

const roles: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["İşlev", "Örnek görevli", "Şekildeki yeri"],
  rows: [
    ["Atasal zincirleri ayırır", "Helikaz", "Açılan ve açılmamış DNA’nın sınırındaki çatal"],
    ["Uygun bir başlangıç ucu sağlar", "Primaz", "Yeni zincirde primerin belirdiği yer"],
    ["Yeni zincirin 3′ ucuna nükleotit ekler", "DNA polimeraz", "5′→3′ yönünde uzayan yeni zincirin ucu"],
    ["Omurgadaki komşu uçları birleştirir", "DNA ligaz", "Primer işlendikten sonra parçalar arasındaki bağlantı"],
  ],
};

export const replicationForkSupplements = [
  {
    title: linearOriginsTitle,
    figureTitle: linearOriginsTitle,
    paragraphs: ["Doğrusal modelde üç orijin vardır. Önce her orijinden iki çatal ilerler. İçteki çatallar karşılaşınca birleşen alanın uçlarında iki çatal kalabilir. Modelin sağ ve sol ucu da kopyalandığında iki tamamlanmış DNA molekülü ortaya çıkar."],
    summary: "Kabarcıklar karşılaşsa bile uçlar açık kalabilir. Tamamlanmada başlangıçtaki tek DNA’nın iki kopyası vardır.",
  },
  {
    title: circularOriginTitle,
    figureTitle: circularOriginTitle,
    appendSection: true as const,
    paragraphs: ["Bir bakteri kromozomunu temsil eden bu basit halkada tek bir başlangıç noktası vardır. İki çatal bu başlangıçtan halkanın iki yönüne gider. Karşı noktada karşılaştıklarında model iki ayrı halka DNA gösterir. Halkasal ve doğrusal DNA’ya ait örnekleri karşılaştır. Orijin sayısı türe ve DNA’ya göre değişebilir."],
    summary: "Orijin başlangıç konumudur. Çatal ilerleyen sınırdır. İki yol birleşse de kopya sayısı başlangıç noktalarının sayısından bulunmaz.",
  },
  {
    title: replicationForkTitle,
    figureTitle: replicationForkTitle,
    paragraphs: [],
    table: roles,
    summary: "İki yeni zincir de 5′→3′ uzar. Eşlenme çatalı ilerlerken bir zincir kesintisiz, diğeri parçalı görünür. Tablo her enzimin rolünü ayrı gösterir.",
  },
];
