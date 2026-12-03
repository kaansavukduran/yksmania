import type { GuideSection, WorkedExample } from "./guides/types";

export const healthContextTitle = "Etkiyi madde biçimi ve maruziyetle oku";
export const ecosystemContextTitle = "Bir maddenin çevrede izlediği yol";

export const substanceContext = [
  { name: "Sodyum iyonu", marker: "Na⁺", health: "Sıvı dengesi ve sinir iletiminde rol oynar. Besinlerdeki sodyum, elementel sodyum metali anlamına gelmez.", environment: "Toprak ve sudaki sodyum miktarı tuzluluğu etkiler. Yüksek tuzluluk bazı bitkilerde su alımını zorlaştırabilir." },
  { name: "Potasyum iyonu", marker: "K⁺", health: "Sinir ve kas işlevlerinde rolü vardır.", environment: "Bitkiler için gerekli bir besin elementidir. Toprak incelemesinde bitkinin erişebildiği miktar önemlidir." },
  { name: "Demir içeren türler", marker: "Fe", health: "Hemoglobinde oksijen taşınmasına katkı verir. Vücuttaki demir genellikle başka moleküllerle bağlıdır.", environment: "Bitkilerde ve mikroorganizmalarda bazı enzimlerin çalışmasına katılır. Toprak koşulları erişilebilirliği değiştirir." },
  { name: "Kalsiyum iyonu", marker: "Ca²⁺", health: "Kemik ve diş minerallerinde, kas ve sinir işlevlerinde rol alır.", environment: "Canlılar için gerekli bir elementtir. Kalsiyum bileşikleri suyun sertliğine ve toprağın özelliklerine katkı verebilir." },
  { name: "Magnezyum iyonu", marker: "Mg²⁺", health: "Bazı enzimlerin, sinirlerin ve kasların çalışmasına katkı verir.", environment: "Klorofilin merkezindeki magnezyum, bitkilerde ışık enerjisinin kullanılmasına katılan yapının parçasıdır." },
  { name: "Su", marker: "H₂O", health: "Çözücü olarak görev yapar, vücut sıcaklığı ve madde taşınmasında rol oynar.", environment: "Canlı yaşamı ve madde döngüleri için önemlidir. Kullanılabilir su miktarı kalitesine ve konumuna bağlıdır." },
  { name: "Cıva", marker: "Hg", health: "Elementel cıva buharı ile metilcıva farklı yollarla alınabilir. Bazı biçimler sinir sistemine ve gelişime zarar verebilir.", environment: "Bazı su ortamlarında cıva metilcıvaya dönüşebilir. Metilcıva besin ağına girer ve bazı balıklarda birikebilir." },
  { name: "Kurşun", marker: "Pb", health: "Sinir sistemi ve kan yapımı etkilenebilir. Çocuklarda gelişmekte olan sinir sistemi özellikle duyarlıdır.", environment: "Toprak ve tozda kalabilir. Kirli parçacık veya su yoluyla canlılara ulaşabilir." },
  { name: "Karbon dioksit", marker: "CO₂", health: "Havada doğal olarak bulunur. Kapalı bir alanda çok yüksek derişim sağlık riski doğurabilir.", environment: "Isının atmosferden uzaya çıkışını etkileyen bir sera gazıdır. Atmosferdeki artışı iklimi etkiler." },
  { name: "Azot dioksit", marker: "NO₂", health: "Solunum yollarını tahriş edebilir ve bazı solunum sorunlarını ağırlaştırabilir.", environment: "Azot oksitleri hava tepkimelerinde asit birikimine ve bazı koşullarda yer seviyesi ozonuna katkı verir." },
  { name: "Kükürt trioksit", marker: "SO₃", health: "Nemle asidik ürün oluşturabilir. Maruziyet göz ve solunum yollarına zarar verebilir.", environment: "Suyla sülfürik asitle ilişkili asidik ürünler oluşabilir. Atmosferdeki kükürt dioksit tepkimeleri de asit birikiminde önemli bir kaynaktır." },
  { name: "Karbon monoksit", marker: "CO", health: "Hemoglobine bağlanarak oksijen taşınmasını bozar. Renk ve kokuyla güvenilir biçimde fark edilmez.", environment: "Hava kimyasına katılan bir yanma kirleticisidir. Yer seviyesi ozonu güneş ışığında ilerleyen birden çok tepkimeyle oluşur." },
  { name: "Klor gazı", marker: "Cl₂", health: "Göz, cilt ve solunum yollarına zarar verebilir. Klorür iyonu aynı kimyasal tür değildir.", environment: "Çevreye salındığında özellikle sucul canlılara zarar verebilir. Etki miktara ve temas koşullarına bağlıdır." },
] as const;

export const healthContextTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Madde veya tür", "Vücutla ilişkisi"],
  rows: substanceContext.map(({ name, marker, health }) => [`${name} · ${marker}`, health]),
};

export const ecosystemContextTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Madde veya tür", "Çevreyle ilişkisi"],
  rows: substanceContext.map(({ name, marker, environment }) => [`${name} · ${marker}`, environment]),
};

export const substancePaths = [
  { name: "Sodyum", labels: ["Besin", "Na⁺", "Sıvı dengesi"], detail: "Na⁺ besinlerde bileşiklerden gelir. Bir etikette tuz ve sodyum farklı kütlelerdir. Yaklaşık 5 g saf sofra tuzunda 2 g sodyum bulunur." },
  { name: "Magnezyum", labels: ["Toprak çözeltisi", "Bitki kökü", "Klorofil"], detail: "Magnezyum iyonu kökten alınabilir. Klorofilde başka atomlarla belirli bir yapıda bulunur." },
  { name: "Metilcıva", labels: ["Su ortamı", "Küçük canlı", "Balık"], detail: "Bazı ortamlarda metilcıva besin ağına katılır. Canlıların türü ve tükettiği besinler birikimi etkileyebilir." },
  { name: "Karbon monoksit", labels: ["Solunan hava", "CO", "Hemoglobin"], detail: "CO solunum yoluyla kana ulaşabilir. Hemoglobine bağlanması, dokulara taşınan oksijen miktarını azaltabilir." },
] as const;

export const sodiumAndSaltExample: WorkedExample = {
  title: "Etikette sodyum ile tuz kütlesi",
  prompt: "NaCl’nin bir formül biriminde yaklaşık bağıl kütleler Na için 23 ve Cl için 35,5. 5 g saf NaCl içindeki sodyum kütlesi yaklaşık kaç gramdır?",
  strategy: "Sodyumun kütlece payını bul, örnek kütlesiyle çarp.",
  steps: [
    { label: "Toplam bağıl kütle", expression: "23 + 35,5 = 58,5", explanation: "NaCl örgüsünde her Na⁺ için bir Cl⁻ bulunur." },
    { label: "Sodyumun payı", expression: "5 g × 23 / 58,5 ≈ 1,97 g", explanation: "Tuz kütlesinin tamamı sodyumdan gelmez.", figureTitle: ecosystemContextTitle },
  ],
  answer: "Yaklaşık 2 g sodyum.",
  check: "23/58,5 yarıdan küçük olduğundan sonuç 2,5 gramdan daha az olmalıdır.",
  pitfall: "Tuz kütlesiyle sodyum kütlesini aynı değer olarak okumak.",
};
