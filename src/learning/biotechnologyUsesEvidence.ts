import type { GuideSection } from "./guides/types";

export const biotechnologyProductsTitle = "Protein ürünü ve metabolik ürün";
export const biotechnologyEthicsTitle = "Biyogüvenlik ve biyoetik";
export const biohazardSymbolTitle = "Biyolojik tehlike işareti neyi bildirir?";

const products: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek", "Temel işlev"],
  rows: [
    ["Aşı", "Bağışıklık sisteminin hedefi tanımaya ve yanıt vermeye hazırlanmasına yardım eder."],
    ["Antibiyotik", "Duyarlı bakterilerin çoğalmasını engeller veya onları öldürür. Ürünlerin birçoğu küçük moleküldür."],
    ["İnsülin", "Kan glikozunun düzenlenmesine katılan bir protein hormondur."],
    ["İnterferon", "Bazı bağışıklık yanıtlarında hücreler arasında sinyal taşıyan proteinlerin ortak adıdır."],
    ["Yapay doku veya organ", "Belirli bir doku ya da organ işlevini karşılamayı hedefler. Her tasarımın karşılayabildiği işlev ayrıdır."],
  ],
};

const ethicsQuestions: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "Sorulacak soru"],
  rows: [
    ["Bir ürünün hedeflenen yararı", "Hangi özellik hangi koşulda ölçülmüş? Karşılaştırma nasıl yapılmış?"],
    ["Biyogüvenlik", "Olası bir zarara kimler veya hangi çevre bileşenleri maruz kalabilir?"],
    ["Biyoetik", "Veri paylaşımına kim rıza verdi? Yararlar ve yükler kimlere dağılıyor?"],
    ["Genetik danışmanlık", "Eldeki bilgi ve belirsizlikler kişiye nasıl açıklanıyor?"],
  ],
};

export const biotechnologyUsesSupplements = [
  { title: biotechnologyProductsTitle, paragraphs: [], table: products, summary: "Ürünleri amaç ve işlevine göre karşılaştır. Antibiyotik, aşı ve insülin farklı görevler üstlenir." },
  { title: biotechnologyEthicsTitle, paragraphs: [], table: ethicsQuestions, summary: "Ölçülen yararı, olası zararı ve rızayla ilgili soruyu ayrı değerlendir." },
  {
    title: biohazardSymbolTitle,
    figureTitle: biohazardSymbolTitle,
    appendSection: true as const,
    paragraphs: ["Üç kıvrımlı kollu biyolojik tehlike sembolü, biyolojik bir tehlike olabileceğini bildirir. Etikette veya işaretin kullanıldığı alanda hangi kuralların geçerli olduğu ayrıca belirtilir. Sembolden tehlikenin ne olduğunu veya düzeyini tek başına çıkaramazsın."],
    summary: "Biyolojik tehlike işaretini görünce ilgili etikete ve alanın yönergesine bak.",
  },
];
