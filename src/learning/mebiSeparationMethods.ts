import type { GuideSection, WorkedExample } from "./guides/types";

export const separationFamiliesTitle = "Ayırma hedefini önce seç";
export const membraneSeparationTitle = "Süzgeç ve zar aynı taneciği tutmaz";
export const metalMeltingTitle = "Saf metallerin erime sıcaklıkları";

export const separationFamiliesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Ayırt edilen özellik", "Yöntem veya örnek", "Başlangıç koşulu"],
  rows: [
    ["Yoğunluk ve parçacığın hareketi", "Savurma, santrifüj, aktarma, çöktürme veya ayırma hunisi", "Katı tanenin ya da karışmayan sıvı katmanının ortamda farklı hareket etmesi."],
    ["Yüzey özelliği", "Flotasyon", "Bazı tanecikler kabarcıklara farklı tutunur. Ayırmada yalnız yoğunluk kullanılmaz."],
    ["Manyetik veya elektriksel davranış", "Mıknatısla ayırma ve elektriklenme", "Bileşenlerden biri alanla belirgin farklı etkileşir."],
    ["Çözünürlük farkı", "Özütleme, kristallendirme ve ayrımsal kristallendirme", "Maddenin çözücüyü tercih etmesi veya soğutulduğunda farklı miktarda çözünmüş kalması."],
    ["Boyut ve geçirgenlik", "Ayıklama, eleme, süzme ve diyaliz", "Ayırıcı, seçilen taneciğin boyutuna ya da zardan geçişine göre davranır."],
    ["Faz değişimi koşulu", "Buharlaştırma, damıtma, ayrımsal damıtma, süblimleşme veya erime farkı", "Hangi bileşenin önce faz değiştirdiği ve hangi kısmın toplanacağı belirlenir."],
  ],
};

export const membraneCases = [
  { label: "Süzgeç", left: "İri katı", right: "Çözünmüş tuz", smallLeft: 0, smallRight: 6, detail: "Sıvı süzgeçten geçerken çözünmüş iyonlar onunla geçer. İri kum tanesi tutulur." },
  { label: "Seçici zar", left: "Büyük birimler", right: "Küçük birimler", smallLeft: 3, smallRight: 3, detail: "Bu şemada küçük birimlerin bir bölümü zarı geçer, büyükler solda kalır. Geçiş, zarın özelliğine ve derişim farkına bağlıdır." },
] as const;

export const membraneSeparationExample: WorkedExample = {
  title: "Süzüntüde çözünmüş tuz kalır mı?",
  prompt: "Kum ile tuzlu su birlikte süzülüyor. Süzüntüde tuzun kalıp kalmadığını ve suyu ayrı toplamak için kullanılan yöntemi söyle.",
  strategy: "Süzgeçten geçen çözünmüş iyonu, süzgeçte kalan iri katıdan ayır.",
  steps: [
    { label: "Katıyı ayır", explanation: "Kum süzgeçte kalır. Su ve içinde çözünmüş iyonlar geçer.", figureTitle: membraneSeparationTitle },
    { label: "Suyu topla", explanation: "Suyu ayrı kapta toplamak için damıtma ilkesini kullan. Su buharı yoğunlaşır, çoğu tuz başlangıç kabında kalır." },
  ],
  answer: "Süzüntü tuzlu su içerir. Suyu toplamak için basit damıtma uygundur.",
  check: "İlk işlemin hedefi kum, ikincinin alıcısı su. İki ayırma farklı özellik kullanır.",
  pitfall: "Görünür katı süzülünce çözünmüş iyonların da süzgeçte kaldığını varsaymak.",
};

export const metalMelting = [
  { label: "Cıva", symbol: "Hg", source: "−39", value: -38.829, shown: "−38,829" },
  { label: "Galyum", symbol: "Ga", source: "29", value: 29.7646, shown: "29,7646" },
  { label: "Çinko", symbol: "Zn", source: "419", value: 419.527, shown: "419,527" },
  { label: "Altın", symbol: "Au", source: "1063", value: 1064.18, shown: "1064,18" },
  { label: "Tungsten", symbol: "W", source: "3407", value: 3414, shown: "3414" },
] as const;

export const metalMeltingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Saf metal", "MEBİ tablosu (°C)", "RSC (°C)"],
  rows: metalMelting.map(({ label, symbol, source, shown }) => [`${label} (${symbol})`, source, shown]),
};
