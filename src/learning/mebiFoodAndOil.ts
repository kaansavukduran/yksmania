import type { GuideSection, WorkedExample } from "./guides/types";

export const foodLabelComparisonTitle = "Gıda görünüşü, içerik ve işlem";
export const foodProcessingTitle = "Katkı maddesi ile işlemi ayır";
export const oilAppearanceTitle = "Yağ örneklerini hâl ve koşulla oku";
export const oilOxidationTitle = "Yağın bozunmasında koşullar";

type LessonTable = NonNullable<GuideSection["table"]>;

export const foodSamples = [
  { id: "fresh", label: "Taze gıda", evidence: "Görünen ürün", detail: "Sebze ve meyvenin türü görünüşten ayırt edilebilir. Üretim yöntemi, içerik ölçümü ve saklama geçmişi için ek bilgi gerekir." },
  { id: "canned", label: "Konserve örneği", evidence: "Ürün etiketi", detail: "Kap bir ambalajdır. İçerik listesi, besin tablosu, saklama koşulu ve tarih farklı bilgiler verir. Ambalaj tek başına besin kalitesini belirlemez." },
] as const;

export const foodProcesses = [
  { label: "Koruyucu", role: "Bileşen", purpose: "Uygun formülde mikrobiyal bozulmayı yavaşlatmaya yardımcı olur." },
  { label: "Renklendirici", role: "Bileşen", purpose: "Ürünün rengini verir veya korur." },
  { label: "Emülgatör", role: "Bileşen", purpose: "Yağ ve su gibi fazların dağılımını kararlı tutmaya yardımcı olabilir." },
  { label: "Tatlandırıcı", role: "Bileşen", purpose: "Tatlılık sağlar. Kullanılan madde etiketinden okunur." },
  { label: "Pastörizasyon", role: "Isıl işlem", purpose: "Belirli koşullarda mikrobiyal yükü azaltır. Saklama talimatı ayrıca dikkate alınır." },
  { label: "UHT", role: "Isıl işlem", purpose: "Aseptik ambalajlamayla birlikte açılmamış üründe uzun raf ömrü sağlayabilir." },
] as const;

export const foodProcessingTable: LessonTable = {
  layout: "table",
  headers: ["Örnek", "Tür", "İşlev"],
  rows: foodProcesses.map(({ label, role, purpose }) => [label, role, purpose]),
};

export const oilSamples = [
  { id: "butter", label: "Tereyağı örneği", state: "Yayılabilir katı", detail: "Tereyağı ve bazı margarinler belirli sıcaklıklarda yayılabilir katı davranabilir. Hâl sıcaklık ve bileşime bağlıdır." },
  { id: "olive", label: "Zeytinyağı örneği", state: "Sıvı yağ", detail: "Zeytinyağı, mısır, ayçiçeği ve fındık yağları oda sıcaklığında çoğunlukla sıvı örneklerdir. Bir görüntü üretim yöntemini belirlemez." },
] as const;

export const oilOxidationCases = [
  { label: "Saklama", factor: "Isı, hava, ışık", detail: "Uygun olmayan saklama koşulları yağın oksidasyonunu hızlandırabilir. Sıcaklık, oksijen teması, ışık ve formül birlikte önemlidir." },
  { label: "Yüksek ısı", factor: "Aşırı ısıtma", detail: "Aşırı ısıtma bozunmayı hızlandırabilir. Duman ve renk tek başına belirli kimyasal ürünün miktarını göstermez." },
  { label: "Tekrar ısıtma", factor: "Isı geçmişi", detail: "Yeniden ısıtma süresi ve sıcaklığı yağın kimyasal değişimini etkiler. Yalnız tekrar sayısından kesin güvenli eşik okunmaz." },
] as const;

export const oilHandlingTable: LessonTable = {
  layout: "table",
  headers: ["Koşul", "İzlenecek veri", "Kimyasal yorum"],
  rows: oilOxidationCases.map(({ label, factor, detail }) => [label, factor, detail]),
};

export const oilHandlingExample: WorkedExample = {
  title: "Aynı yağ iki farklı yerde saklanırsa",
  prompt: "Aynı yağın iki örneğinden A kapalı ve ışık almayan yerde, B açık, daha sıcak ve ışık alan yerde saklanıyor. Diğer koşullar eşitse oksidasyon hangi örnekte daha hızlı olabilir?",
  strategy: "Aynı yağ türünde hava teması, ışık ve sıcaklığı karşılaştır.",
  steps: [
    { label: "Hava ve ışık", explanation: "B örneğinde oksijenle temas ve ışık etkisi artabilir.", figureTitle: oilOxidationTitle },
    { label: "Sıcaklık ve sonucu düşün", explanation: "Daha yüksek sıcaklık bazı bozunma tepkimelerini hızlandırabilir. Bu örnekte etkenler B yönünde birleşir." },
  ],
  answer: "Verilen koşullarda B’de oksidasyon daha hızlı olabilir.",
  check: "Yağ türü sabit. Karşılaştırmada değişen koşullar hava, ışık ve sıcaklık.",
  pitfall: "Tek bir görüntüden bozunma hızını, oluşan maddeleri veya güvenli kullanım süresini çıkarmak.",
};
