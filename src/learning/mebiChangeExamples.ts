import type { GuideSection, WorkedExample } from "./guides/types";

export const retainedIdentityTitle = "Yeni tür oluşmadan görülen değişimler";
export const formedIdentityTitle = "Yeni tür oluştuğunu gösteren değişimler";
export const observedPropertyTitle = "Özellik gözlemi ile değişimi ayır";

type Row = [example: string, reason: string];
export const retainedIdentityExamples: Row[] = [
  ["Camın kırılması", "Parçaların boyutu ve biçimi değişir."],
  ["Kâğıdın yırtılması", "Aynı kâğıt iki veya daha çok parçaya ayrılır."],
  ["Şekerin suda çözünmesi", "Şeker molekülleri suda dağılır."],
  ["Karışım yapılı bir alaşım oluşturma", "Uygun örnekte metal bileşenler karışır. Yeni intermetalik bileşik oluşumu ayrıca değerlendirilir."],
  ["Buğdaydan un elde edilmesi", "Öğütme taneleri küçük parçalara ayırır."],
  ["Yoğurttan ayran elde edilmesi", "Su ekleyip karıştırma yoğurdu seyreltir."],
  ["Sütten tereyağının ayrılması", "Fiziksel ayrımda yağ damlacıkları bir araya getirilir."],
  ["Şeker pancarından şekerin ayrılması", "Ayırma ve kristallendirme, var olan sakkarozu geri kazanır."],
  ["Petrolün damıtılması", "Bileşen grupları kaynama aralıklarına göre ayrılır."],
  ["Kar ve yağmur oluşumu", "Su soğudukça sıvı damla veya buz kristali oluşturur."],
  ["Suyun buharlaşması", "Sıvı H₂O’nun molekülleri gaz hâline geçer."],
  ["Sofra tuzunun suda çözünmesi", "Kristaldeki Na⁺ ve Cl⁻ su molekülleri arasında dağılır."],
];
export const observedProperties: Row[] = [
  ["Metalin ısı ve elektrik iletimi", "Gözlenen şey fiziksel bir özelliktir. İletim tek başına yeni maddenin oluştuğunu göstermez."],
  ["Gökkuşağının oluşması", "Işık su damlalarında kırılır ve renklerine ayrılır. Görülmesi suyun kimliğini değiştirmez."],
];
export const formedIdentityExamples: Row[] = [
  ["Fotosentez", "Karbondioksit ve sudan organik ürünler ve oksijen oluşur."],
  ["Yanma", "Yakıtın türüne göre oksitler gibi yeni ürünler oluşur."],
  ["Nötralleşme", "Uygun sulu asit ve bazda H₃O⁺ ile OH⁻ birleşerek su oluşturur."],
  ["Mayalanma", "Kullanılan türe ve koşula göre şekerden farklı ürünler oluşur."],
  ["Elektroliz", "Elektrotlarda gerçekleşen elektron aktarımı yeni ürünler oluşturur."],
  ["Hücresel solunum", "Oksijenli örnekte besinlerin dönüşümüyle karbondioksit ve su oluşur."],
  ["Paslanma", "Demirden demir oksit ve hidroksit türleri oluşur."],
  ["Sütten yoğurt oluşumu", "Bakteriler sütteki şekerin bir bölümünden laktik asit oluşturur."],
  ["Üzümden sirke oluşumu", "Sirkeleşme sırasında etanol asetik aside dönüşür."],
  ["Sodyumun suyla etkileşmesi", "Başlangıç türleri değişir ve hidrojen gazı da oluşur."],
  ["Çimento harcının sertleşmesi", "Su ile hidratlaşma tepkimeleri yeni katı fazlar oluşturur."],
  ["Yiyeceklerin pişirilmesi", "Birçok pişirme işleminde yeni koku ve renk bileşikleri oluşur. Buharlaşma gibi fiziksel süreçler de eşlik edebilir."],
  ["Yaprağın sararması", "Klorofil parçalanır ve sarı renkli pigmentler daha görünür olur."],
  ["Suyun elementlerine ayrışması", "Su yerine H₂ ve O₂ oluşur."],
  ["Çinkonun tepkime veren asitte çözünmesi", "Çinko metali Zn²⁺ iyonuna dönüşür. Örneğin uygun seyreltik asitte H₂ de oluşur."],
];

const table = (rows: Row[]): NonNullable<GuideSection["table"]> => ({
  layout: "table", headers: ["Gözlem", "Kimlik kanıtı"], rows,
});
const dairyExample: WorkedExample = {
  title: "Sütten yoğurt, yoğurttan ayran",
  prompt: "A kabında sütteki laktozun bir bölümü laktik aside dönüşüyor. B kabında hazırlanmış yoğurda su eklenip karıştırılıyor. Hangi işlemde yeni tür oluştuğunu verilenlerden çıkarabiliriz?",
  strategy: "İki kapta görünüşü ve tür listesini ayrı düşün. Önce yeni adı verilen türü bul.",
  steps: [
    { label: "A kabı", explanation: "Laktik asit oluşur. Verilen olay kimyasal değişim içerir." },
    { label: "B kabı", explanation: "Tarif edilen adım suyla seyreltmedir. Bu adım fiziksel değişimdir." },
  ],
  answer: "A’da yeni tür oluşur. B’de yalnız verilen karıştırma ve seyreltme adımı fiziksel değişimdir.",
  check: "A’daki tür listesine laktik asit eklenir. B’de su eklenir ve bileşenlerin oranı değişir.",
  pitfall: "Görünüşün değişmesini tek başına kimyasal tepkime kanıtı saymak.",
};

export const mebiChangeSupplements = [{
  title: retainedIdentityTitle,
  paragraphs: ["Öğütme, ayırma ve hâl değişiminde görünüş farklı olabilir. Verilen işlemde maddelerin türünü ayrıca denetle."],
  summary: "Faz, biçim ve dağılım değişebilir. Tür listesini karşılaştır.",
  table: table(retainedIdentityExamples),
  appendSection: true as const,
}, {
  title: observedPropertyTitle,
  paragraphs: ["Bazı örnekler doğrudan değişimden çok bir fiziksel davranış gösterir. Akım ve renk gözlemi tek başına kimyasal türü belirlemez."],
  summary: "Gözlenen fiziksel özellikten tek başına yeni madde sonucu çıkarma.",
  table: table(observedProperties),
  appendSection: true as const,
}, {
  title: formedIdentityTitle,
  paragraphs: ["Yeni tür için adı verilen ürünü, değişen bağları veya tepkimenin kimlik kanıtını bul. Bir olay fiziksel ve kimyasal basamakları birlikte içerebilir."],
  summary: "Kimyasal değişimi yeni tür kanıtıyla açıkla. Aynı olayda fiziksel basamak da bulunabilir.",
  table: table(formedIdentityExamples),
  appendSection: true as const,
  examples: [dairyExample],
}];
