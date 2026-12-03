import type { GuideSection } from "./guides/types";

export const pearSclereidTitle = "Armutta taş hücresi kümeleri";
export const sunflowerFiberTitle = "Ayçiçeğinde floemin dışındaki destek lifleri";

const supportComparison: GuideSection["table"] = {
  layout: "table",
  headers: ["Ölçüt", "Parankima", "Kollenkima", "Sklerenkima"],
  rows: [
    ["Hücre olgunluğu", "Çoğunlukla canlı", "Canlı, çekirdek ve sitoplazma bulunur", "Çoğu destek hücresi olgunlukta canlılığını yitirir"],
    ["Çeper", "Genellikle ince birincil çeper", "Yer yer kalın birincil çeper. Selüloz ve pektin içerir", "Ligninle güçlenen kalın ikincil çeper"],
    ["Örnek görev", "Özümleme, depo ve yerel aktarım", "Büyüyen kısmı esnek biçimde destekler", "Sert destek sağlar. Uzun lifler çekme ve bükülmeye dayanabilir"],
    ["Örnek konum", "Kök, gövde ve yaprak", "Genç gövde, sürgün ve yaprak sapı", "İletim demetinin dışındaki lifler ve meyve dokusundaki taş hücreleri"],
    ["Bu dersteki örnekler", "Patateste depo parankiması", "Köşe ve levha kollenkiması", "Uzun sklerenkima lifleri ve taş hücreleri"],
  ],
};

export const supportCellSupplements = [
  {
    title: "Lif ile taş hücresini ayır",
    figureTitle: "Lif ile taş hücresini ayır",
    paragraphs: [],
  },
  {
    title: "Üç dokuyu karşılaştırma ölçütü",
    paragraphs: [],
    table: supportComparison,
  },
  {
    title: sunflowerFiberTitle,
    figureTitle: sunflowerFiberTitle,
    paragraphs: [
      "Ayçiçeği gövdesinin dış yüzü fotoğrafın sağındadır. Ortaya yakın demette, floemin dış tarafındaki küçük, kalın çeperli kırmızı hücreler bir destek başlığı oluşturur. Demetin daha iç tarafındaki geniş açıklıklı ksilem elemanlarını bu küçük destek hücrelerinden ayır.",
      "Bu fotoğraf enine kesittir. Hücrelerin uzun lifler olduğunu bu tek kesitte ölçemeyiz. Lifin boyunu görmek için boyuna kesit veya dersteki lif şeması gerekir.",
    ],
    summary: "Floem lifleri iletim demetine dıştan destek verir. Demetin iç tarafında geniş lümenli ksilem elemanları seçilir.",
    appendSection: true as const,
  },
  {
    title: pearSclereidTitle,
    figureTitle: pearSclereidTitle,
    paragraphs: [
      "Armut etindeki büyütülmüş kesitte koyu kırmızı, sık kümelenmiş hücreler sklereiddir. Taş hücresi adı da verilen bu hücrelerin kalın çeperleri, çevrelerindeki daha ince çeperli parankimadan ayırt edilir. Armut yerken hissedilen kumlu doku bu kümelerle ilişkilidir.",
      "Ayva eti ile ceviz veya fındığın sert kabuğu da taş hücreleri içerebilir. Bu örnek armut meyvesinin etinden alınmıştır ve bütün meyvenin aynı hücrelerden oluştuğunu göstermez.",
    ],
    summary: "Armutta taş hücreleri, daha ince çeperli parankima arasında kümeler hâlinde görülebilir.",
    appendSection: true as const,
  },
];
