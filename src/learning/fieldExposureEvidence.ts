import type { WorkedExample } from "./guides/types";

export const transmissionPhotoTitle = "İletim hattında hangi parçalar görülüyor?";
export const substationPhotoTitle = "Trafo merkezinde görülen düzenek";
export const fieldExposureEvidenceTitle = "Fotoğraf, alan ölçümü ve sağlık kanıtı";
export const fieldExposureExampleTitle = "İletim hattı ve trafo fotoğrafından çıkarım";
export const transmissionPhotoURL = "https://commons.wikimedia.org/w/index.php?title=File:Electric_transmission_power_tower.jpg&oldid=1227292171";
export const substationPhotoURL = "https://commons.wikimedia.org/w/index.php?title=File:Transformer_at_substation.jpg&oldid=957454383";
export const fieldExposurePhotoLicence = "https://creativecommons.org/publicdomain/zero/1.0/";

const example: WorkedExample = {
  title: fieldExposureExampleTitle,
  prompt: "İletim hattı ile trafo merkezinin benzer uzaklıktan fotoğrafları var. Akım ve ölçüm bilgisi verilmemiş. Fotoğraflara bakarak hangi noktadaki manyetik alanın daha büyük olduğunu söyleyebilir misin?",
  strategy: "Önce fotoğraftan okunan bilgiyi, ölçümle öğrenilecek büyüklükten ayır.",
  steps: [
    { label: "Görüneni adlandır", explanation: "Fotoğrafta direkler ve taşıdıkları iletkenler görülür. Çekim anındaki akım ve yerel alan görünmez.", figureTitle: transmissionPhotoTitle },
    { label: "Fiziksel büyüklüğü belirle", explanation: "Aynı uzaklıkta B’nin büyüklüğü akıma ve düzeneğe bağlıdır. Trafo ile çok iletkenli hattı tek bir ideal düz tel sayamayız.", figureTitle: substationPhotoTitle },
    { label: "Çıkarımı sınırla", explanation: "Verilenlerle alan büyüklüklerini sıralayamayız. Ölçümler nokta, frekans, işletim koşulu ve zaman bilgisiyle birlikte değerlendirilir." },
  ],
  answer: "Fotoğraflar düzenekleri tanımaya yeter, iki noktadaki manyetik alan büyüklüğünü sıralamaya yetmez.",
  check: "Çekim uzaklığı eşit olsa da çekim anındaki akımlar eşit olmak zorunda değildir.",
  pitfall: "Direk yüksekliğini, gerilim etiketini veya fotoğraftaki yakınlığı tek başına B ya da sağlık kanıtı sayma.",
};

export const fieldExposureSupplements = [
  {
    title: transmissionPhotoTitle,
    figureTitle: transmissionPhotoTitle,
    paragraphs: ["Fotoğrafta birden çok iletken taşıyan metal direkler var. Her iletkendeki akım bulunduğu bölgede bir manyetik alan katkısı oluşturabilir. Fotoğraf, katkıların büyüklüğünü veya ölçüm yapılan noktayı bildirmez."],
    summary: "İletim hattını fotoğraftan tanı. Yerel alanı belirlemek için akım, iletken düzeni ve ölçüm gerekir.",
    appendSection: true as const,
  },
  {
    title: substationPhotoTitle,
    figureTitle: substationPhotoTitle,
    paragraphs: ["Açık hava trafo merkezinde bağlantılar, izolatörler ve güç transformatörü görülür. Trafo değişken manyetik alanla çalışır. Bu görüntüden belirli bir noktadaki alan şiddeti veya kişinin maruziyeti ölçülemez."],
    summary: "Trafo ile hat farklı düzeneklerdir. Görüntüler sınıflandırmaya yardım eder, alan ölçümünün yerine geçmez.",
    appendSection: true as const,
  },
  {
    title: fieldExposureEvidenceTitle,
    paragraphs: [
      "Bir yerin alanını araştırırken elektrik ve manyetik alanı ayrı düşün. B’nin birimi tesla, çevresel ölçümlerde çoğu zaman mikrotesladır. Kaynak çalışırken akım, uzaklık, iletken yerleşimi ve zaman gibi koşulları bilmek gerekir.",
      "Bazı nüfus çalışmaları, düşük frekanslı manyetik alanların görece yüksek düzeylerine uzun süre maruz kalma ile çocukluk çağı lösemisi arasında ilişki bildirdi. Bu gözlemler nedenselliği kanıtlamadı. Dünya Sağlık Örgütü ve ARPANSA, gündelik düşük düzeylerdeki etkiler üzerine eldeki kanıtın sınırlarını açıklar.",
      "Çok yüksek alan düzeylerinin vücutta oluşturabileceği doğrudan etkiler ayrı bir sorudur. Kaynak fotoğrafı veya hattın yakın görünmesi, belirli bir konumdaki alan ölçümü ve sağlık sonucu için yeterli değildir.",
    ],
    summary: "Fotoğraftan düzeneği, ölçümden yerel alanı öğrenirsin. Bazı nüfus çalışmalarında düşük frekanslı manyetik alan ile çocukluk çağı lösemisi arasında ilişki gözlendi. Bu gözlemler nedenselliği kanıtlamadı.",
    table: {
      layout: "table" as const,
      headers: ["Kanıt türü", "Tek başına ne sağlar?"],
      rows: [
        ["Fotoğraf", "Düzeneğin görünüşü ve kaynağın türü"],
        ["Alan ölçümü", "Belirtilen noktada, koşulda ve birimde B değeri"],
        ["Nüfus çalışmasında ilişki", "İki durumun birlikte görülüp görülmediğine dair bulgu"],
        ["Nedensellik", "Araştırma tasarımı, tekrar ve alternatif açıklamaları sınayan ek kanıt gerektirir"],
      ],
    },
    examples: [example],
    appendSection: true as const,
  },
];
