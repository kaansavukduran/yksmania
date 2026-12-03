import type { GuideSection } from "./guides/types";

export const macronutrientFormsTitle = "Makroelementlerin alınan biçimleri";
export const micronutrientFormsTitle = "Mikroelementlerin alınan biçimleri";
export const spruceMycorrhizaTitle = "Beyaz ladinde kökün çevresindeki mantar iplikleri";
export const cloverNodulesTitle = "Yonca kökünde nodülleri ayırt et";

const nutrientForms = (rows: string[][]): GuideSection["table"] => ({
  layout: "table", rowHeaders: true, headers: ["Element", "Yaygın kaynak veya alınan biçim"], rows,
});

const macroForms = nutrientForms([
  ["Karbon (C)", "Yapraktan alınan karbondioksit (CO₂)"],
  ["Hidrojen (H)", "Su (H₂O)"],
  ["Oksijen (O)", "Organik maddenin oluşumunda CO₂ ve H₂O, solunumda O₂"],
  ["Azot (N)", "Nitrat (NO₃⁻) ve amonyum (NH₄⁺)"],
  ["Fosfor (P)", "Fosfat biçimleri H₂PO₄⁻ ve HPO₄²⁻"],
  ["Kükürt (S)", "Sülfat (SO₄²⁻)"],
  ["Kalsiyum (Ca)", "Ca²⁺"],
  ["Potasyum (K)", "K⁺"],
  ["Magnezyum (Mg)", "Mg²⁺"],
]);

const microForms = nutrientForms([
  ["Demir (Fe)", "Fe²⁺ veya bitkiye bağlı olarak demir(III) kompleksleri"],
  ["Klor (Cl)", "Klorür (Cl⁻)"],
  ["Manganez (Mn)", "Mn²⁺"],
  ["Bor (B)", "Çoğu toprak çözeltisinde başlıca borik asit, B(OH)₃"],
  ["Bakır (Cu)", "Koşula göre Cu⁺ ve Cu²⁺ ile ilişkili biçimler"],
  ["Çinko (Zn)", "Zn²⁺"],
  ["Nikel (Ni)", "Ni²⁺"],
  ["Molibden (Mo)", "Molibdat (MoO₄²⁻)"],
]);

export const mineralFormSupplements = [
  {
    title: macronutrientFormsTitle, table: macroForms, appendSection: true as const,
    paragraphs: [
      "Tablo, bitkinin daha çok miktarda gereksindiği elementlerin yaygın kaynaklarını ve alınan biçimlerini gösterir. Karbonun büyük kısmı yaprakların aldığı CO₂’den gelir. Azot veya fosfor gibi elementler, örneğin nitrat ve fosfat biçiminde kökten alınabilir.",
      "Mg klorofil molekülünün merkez atomudur. Kökten Mg²⁺ alınması, magnezyumun daha sonra organik molekülün yapısına katılmasına olanak verir.",
    ],
    summary: "Kökte alınan iyon ile bitkide oluşan organik molekülü ayrı düşün. Mg klorofilin merkez atomudur.",
  },
  {
    title: micronutrientFormsTitle, table: microForms, appendSection: true as const,
    paragraphs: [
      "Mikroelement eksikliği de önemli işlevleri aksatabilir. Demir klorofilin merkez atomu değildir, ancak klorofil oluşumuyla ilişkili süreçler için gerekir. Demir eksikliğinde özellikle genç yapraklarda sararma görülebilir. Sararma tek başına eksik elementi kesinleştirmez.",
      "Demirin ve borun baskın kimyasal biçimi ortam ve bitkiye bağlıdır. Örneğin nötre yakın pH’lı toprak çözeltisinde borun büyük bölümü yüksüz borik asit biçimindedir. Fosforu veya magnezyumu artırmak demirin yaptığı işi üstlenmez.",
    ],
    summary: "Mikroelement sözcüğü gereken az miktarı anlatır. Demir klorofilin oluşumuyla ilişkili süreçlere katılır. Magnezyum klorofilin yapısına girer.",
  },
];

export const rootAllySupplements = [
  {
    title: spruceMycorrhizaTitle, figureTitle: spruceMycorrhizaTitle, appendSection: true as const,
    paragraphs: [
      "Fotoğraftaki beyaz ağ, beyaz ladinin kahverengi kökleriyle ilişkili ektomikoriza mantarının miselyumudur. Miselyum, hif adı verilen ipliklerin oluşturduğu ağdır. Kök çevresindeki beyaz bölgeleri köklerin kahverengi yüzeyiyle karşılaştır.",
      "Toprağa uzanan hifler kökün doğrudan erişemediği yerlere ulaşabilir. Birçok ortaklıkta mantar, fosfat gibi minerallerin alınmasına katkı verir ve bitki mantara fotosentezle ürettiği organik karbonu sağlar. Bu görüntüde geçen su veya fosfat miktarı ölçülmemiştir.",
    ],
    summary: "Beyaz iplik ağı mantarın, kahverengi çizgiler kökün parçasıdır. Mikorizada hifler toprağa uzanır ve madde alışverişine katkı verebilir.",
  },
  {
    title: cloverNodulesTitle, figureTitle: cloverNodulesTitle, appendSection: true as const,
    paragraphs: [
      "Yonca örneğinde kökün çizgisel dalları üzerinde yuvarlağa yakın nodüller görülür. Uygun bakterilerle kurulan ortaklıkta bu yapılar atmosferik N₂’nin bağlanıp amonyak ve amonyum yoluyla bitki tarafından kullanılabilen azot bileşiklerine katılmasına ortam sağlar.",
      "Bitki bakteriye organik karbon ve uygun yaşam ortamı sağlar. Fotoğraf, bu kökteki nodüllerin biçimini gösterir. Azot bağlama hızını veya her kök şişliğinin nedenini fotoğraftan çıkaramayız.",
    ],
    summary: "Yonca kökündeki açık renkli yuvarlak yapıları dal çizgilerinden ayır. Nodül ortaklığında bakteri azot bağlar ve bitki organik karbon sağlar.",
  },
];
