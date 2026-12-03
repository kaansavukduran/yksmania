import type { GuideSection } from "./guides/types";

export const tulipThermonastyTitle = "Lalede sıcaklığı değiştir ve açıklığı izle";
export const tulipClosedTitle = "Fotoğrafta dar açıklıklı lale";
export const tulipOpenTitle = "Fotoğrafta açık lalenin içi";
export const mimosaObservationTitle = "Küstüm otunda dokunmadan önce ve sonra";
export const flytrapObservationTitle = "Böcekkapan yaprağının kapanması";
export const nastiComparisonTitle = "Tropizma ve nastiyi dört özellikle ayır";
export const tulipStudyUrl = "https://doi.org/10.1093/pcp/pch069";
export const flytrapStudyUrl = "https://doi.org/10.1038/nature03185";

export const tulipTemperatureStages = [
  { label: "5 °C", open: false, readout: "Başlangıçta laleler karanlık ve serin koşullarda. Yaprakların açıklığı dar." },
  { label: "20 °C", open: true, readout: "Karanlık korunup sıcaklık 20 °C’ye çıkarıldığında çiçek örtüsü açılır." },
  { label: "Tekrar 5 °C", open: false, readout: "Ortam yeniden 5 °C’ye soğutulduğunda açılmış çiçek örtüsü kapanır." },
] as const;

const comparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Karşılaştırma", "Tropizma", "Nasti"],
  rows: [
    ["Uyaranın yönü", "Büyümenin yönü uyaranın yönüne bağlı.", "Yanıtın biçimi uyaranın hangi yönden geldiğine bağlı değildir."],
    ["Değişen yapı", "Tipik olarak büyüyen organın iki tarafı farklı uzar.", "Organın biçimi turgor değişimi veya farklı büyümeyle değişebilir."],
    ["Örnek mekanizma", "Koleoptilde oksin dağılımı farklılaşabilir.", "Küstüm otunda motor hücrelerin turgoru değişir. Lalede farklı doku uzaması ve su taşınması katkı verebilir."],
    ["Hız ve yön etiketi", "Büyüme çoğu örnekte daha yavaş. Pozitif ve negatif, uyarana göre yönü anlatır.", "Kapanan yaprak hızlı, açılan çiçek daha yavaş olabilir. Ayırt edici ölçüt yön bağlantısıdır."],
  ],
};

export const nastiObservationSupplements = [
  {
    title: tulipThermonastyTitle, figureTitle: tulipThermonastyTitle, paragraphs: [
      "Termonasti, sıcaklık değişimine bağlı biçim değişimidir. Sıcaklık bütün çiçeği etkilerken çiçek örtüsünün açılması, üç adımlı lale deneyindeki gözlemdir. Araştırmacılar karanlıkta sıcaklığı 5 °C’den 20 °C’ye yükselttiğinde açılma, yeniden 5 °C’ye soğuttuğunda kapanma gördü.",
      "Bu değerler bahsi geçen lale deneyine aittir. Başka lale çeşitlerinin veya bitkilerin eşikleri farklı olabilir. Çiçek örtüsünün iki yüzeyinin uzaması ve su taşınması açıklığın değişmesine katkı verebilir. Çizimde geçen süre veya açılma açısı ölçülmez.",
    ], appendSection: true as const,
    summary: "Aynı karanlık koşulunda 5 °C → 20 °C değişiminde açılma, 20 °C → 5 °C değişiminde kapanma gözlendi. Sıcaklık bu deneyde değiştirilen koşuldur.",
  },
  {
    title: tulipClosedTitle, figureTitle: tulipClosedTitle, paragraphs: [
      "Bu fotoğrafta sarı lalenin çiçek örtüsü dik ve içe doğru yakın. Örtü yapraklarının arası dar olduğu için çiçeğin merkezi az görünür. Fotoğraftaki çiçeğin sıcaklığı ölçülmemiş. İkinci fotoğraf başka bir çiçektir.",
    ], appendSection: true as const,
    summary: "Dar açıklığın görünüşünü incele. Fotoğrafın çekim sıcaklığı kayıtlı değildir.",
  },
  {
    title: tulipOpenTitle, figureTitle: tulipOpenTitle, paragraphs: [
      "Açık örneğe üstten bakıldığında çiçek örtüsü dışa açılmış, merkezdeki koyu başçıklar görünür. İki fotoğraf biçimleri gösterir. Sıcaklığın etkisi aynı karanlık koşulda sıcaklığın değiştirilmesiyle sınanır.",
    ], appendSection: true as const,
    summary: "Açık çiçeğin merkezi görünür. Sıcaklık karşılaştırması için deney çiziminin aynı koşullardaki üç adımını izle.",
  },
  {
    title: mimosaObservationTitle, figureTitle: mimosaObservationTitle, paragraphs: [
      "Üst karede küstüm otunun yaprakçıkları açık. Alt karede temas edilen yaprakçıklar birbirine yaklaşmış. Uyarı, küçük motor bölgelerde iyon ve su hareketini tetikleyebilir. Turgor, hücre içindeki suyun çepere uyguladığı basınçtır. Motor hücrelerde turgor farkı oluşunca yaprakçıkların konumu değişir.",
      "Yaprak aynı kapanma biçimini farklı yönlerden gelen temasa da gösterebildiğinde bu hareket sismonasti olarak ele alınır. Bir desteğin yerine göre asma sülüğünün büyüme yönünün değişmesi farklı bir durumdur.",
    ], appendSection: true as const,
    summary: "Dokunmadan önce yaprakçıklar açık. Sonrasında temas edilen yaprağın yaprakçıkları kapanıyor. Motor bölgelerdeki turgor farkı hızlı hareketin parçasıdır.",
  },
  {
    title: flytrapObservationTitle, figureTitle: flytrapObservationTitle, paragraphs: [
      "Böcekkapanın kapanı iki parçalı bir yapraktır. Açık karede kırmızımsı iç yüzey, kapalı karede kenarların birbirine yaklaşması görünür. İç yüzdeki duyu tüyleri uyarıldığında elektriksel sinyaller oluşabilir. Uygun uyarı koşullarında yaprağın eğriliği hızla değişir ve iki yüz birbirine yaklaşır.",
      "Buradaki fotoğraflar kapanma biçimini gösterir. Çenelerin hızı bu fotoğraflardan ölçülmez. Kapanmanın kısa sürede gerçekleşmesinde, yaprak dokusunun biriktirdiği elastik gerilimin hızlı biçim değişimine dönüşmesi rol alır.",
    ], appendSection: true as const,
    summary: "Duyu tüyündeki uygun uyarı kapanmayı tetikleyebilir. Yaprağın eğriliğinin hızla değişmesi iki yanın birbirine ulaşmasını sağlar.",
  },
  {
    title: nastiComparisonTitle, paragraphs: [
      "Önce uyaranın yerini veya geliş yönünü değiştir. Hareketin yönü de düzenli olarak değişiyorsa tropizma açıklaması güçlenir. Organ hep aynı biçimde açılıyor veya kapanıyorsa nasti açıklaması güçlenir. Sonra hangi doku veya mekanizmanın etkili olduğunu örneğe göre incele.",
    ], table: comparison, appendSection: true as const,
    summary: "Belirleyici ölçüt uyarana göre yön bağımlılığıdır. Hız, hormon ve turgor her örnek için ayrıca değerlendirilir.",
  },
];
