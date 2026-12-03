import type { GuideSection } from "./guides/types";

export const leafSectionDepthTitle = "Yaprak kesitinde yüzeyden damara in";
export const lilacSectionTitle = "Leylak yaprağında mezofil ve ana damar";
export const lilacVascularTitle = "Leylak damarında ksilem ve floemi ayır";
export const leafHabitatTableTitle = "Su koşullarına göre yaprak ve kökü karşılaştır";

const habitatTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Özellik", "Suya erişimi yüksek ortam örneği", "Su kısıtlı ortamda görülebilen uyum"],
  rows: [
    ["Kök düzeni", "Yüzeye yayılan saçak kökler su ve minerallere ulaşabilir.", "Derine ulaşan kazık kök bazı bitkilerde su bulmayı kolaylaştırır. Yüzeye yayılan kökler de kısa yağışları kullanabilir."],
    ["Kök hücresindeki çözünenler", "Kökün su potansiyeli, toprakla arasındaki farkla birlikte yorumlanır.", "Bazı bitkiler çözünmüş madde biriktirerek ozmotik potansiyelini daha düşük değerlere getirebilir."],
    ["Emici tüyler", "Emilim genç kök yüzeyinden ve uygun koşullarda mantar ortaklıklarıyla gerçekleşir.", "Emici tüylerin yüzeyi artırması işe yarayabilir. Tüy sayısı bitkinin türüne ve kökün yaşına bağlıdır."],
    ["Yaprak ayası", "Geniş aya ışığı yakalayan yüzeyi büyütebilir.", "Küçük veya dar aya açıkta kalan yüzeyi azaltabilir."],
    ["Yaprak tüyleri", "Bazı örneklerde az sayıda örtü tüyü görülür.", "Sık örtü tüyleri bazı türlerde ışığı yansıtır ve yaprak çevresindeki havanın hareketini azaltabilir."],
    ["Kütikula", "Bazı örneklerde yüzeyde daha ince örtü bulunur.", "Kalın mumsu örtü yüzeyden su kaybını sınırlayabilir."],
    ["Gövde boyu", "Su erişimi elverişli bazı örneklerde sürgün uzundur.", "Kısa büyüme bazı ortamlarda işe yarayabilir. Gövde boyu tek başına kuraklık göstergesi değildir."],
    ["Stoma sayısı", "Yoğunluk tür ve yaprak yüzeyine bağlıdır.", "Daha az stoma bir uyum olabilir. Su kaybı, stoma sayısı kadar açıklık süresi ve genişliğine de bağlıdır."],
    ["Stoma büyüklüğü", "Türler arasında farklı büyüklükler bulunur.", "Küçük stomalar bazı örneklerde görülür. Sayı ile boyutu aynı özellik olarak değerlendirme."],
    ["Stoma açıklığı", "Uygun ışık ve su koşulunda gündüz gaz girişine olanak verir.", "Sıcak ve kuru saatlerde bazı bitkiler stomalarını kapatır. CAM bitkilerinde gece açılma görülebilir."],
    ["Stoma konumu", "İki yüzeyde veya birinde yoğunlaşmış türler vardır.", "Bazı türlerde alt yüzeyde veya çukurlarda bulunan stomalar daha korunaklıdır."],
  ],
};

export const leafSectionSupplements = [
  {
    title: leafSectionDepthTitle, figureTitle: leafSectionDepthTitle, appendSection: true as const,
    paragraphs: [
      "Yaprağı kenardan dilimlediğini düşün. Üst ve alt yüzeyin arasındaki dokular artık yan yana görülür. Kütikula üst epidermisin dışında yer alır. Üstte sık ve uzun palizat hücreleri, altta daha aralıklı sünger hücreleri görülür. Her iki bölge de mezofilin parçasıdır.",
      "Mezofildeki damarın üst tarafındaki ksilem su ve mineral getirir. Floem, organik maddelerin taşınmasına katılır. Stomadan giren havanın yolu ise damarın içinden değil, mezofilin hücreler arası boşluklarından geçer.",
    ],
    summary: "Yüzeyde örtü doku, içinde mezofil ve damarlar bulunur. Stoma hava boşluklarına, damar ise gövdedeki iletim sistemine bağlanır.",
  },
  {
    title: lilacSectionTitle, figureTitle: lilacSectionTitle, appendSection: true as const,
    paragraphs: [
      "Leylak yaprağının enine kesitinde ince yaprak ayası ortada kalınlaşır. Bu çıkıntı ana damarın çevresidir. Yanlarda kesitin üst yüzüne yakın daha sık hücreleri ve alt taraftaki düzensiz hücre düzenini ara. Boyalı kesitte görülen tonlar dokunun canlı yapraktaki rengini vermez.",
    ],
    summary: "Ana damar leylak kesitinde kalın orta bölümde, iki yana uzanan dokular mezofilde görülür.",
  },
  {
    title: lilacVascularTitle, figureTitle: lilacVascularTitle, appendSection: true as const,
    paragraphs: [
      "Büyütülmüş ana damar fotoğrafı, yaprağın üst yüzü üste gelecek şekilde çevrildi. Üst tarafa yakın belirgin boşluklu ksilem elemanları bulunur. Damarın alt tarafındaki daha küçük hücreli bölgede floem bulunur. Dokuyu sadece boyanın rengine göre sınıflandırma. Yaprağın üst ve alt yönünü ve hücrelerin konumunu birlikte izle.",
    ],
    summary: "Gösterilen demette ksilem üst tarafa, floem alt tarafa yakındır. Damar mezofilin içinde yer alır.",
  },
  {
    title: leafHabitatTableTitle, paragraphs: [
      "Nemli veya kurak yerde yaşayan iki bitkiyi karşılaştırırken birden çok özellik birlikte değişebilir. Aşağıdaki satırlar olası uyumları karşılaştırır. Bir yaprak kesiti, kök tipini veya bitkinin bütün stomalarının açık kalma süresini tek başına göstermez.",
    ], table: habitatTable, appendSection: true as const,
    summary: "Kuraklığa uyum için tek bir yapı şartı yoktur. Yaprak, stoma ve kök özelliklerini tür ve yetişme koşuluyla birlikte yorumla.",
  },
];
