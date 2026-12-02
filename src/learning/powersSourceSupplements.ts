import type { GuideSection } from "./guides/types";

export const powersMethodRoutesTitle = "Aynı sonucu iki yöntemle bul";
export const powersMethodsTitle = "Yöntemi işlemin yapısına göre seç";
export const powersMethodsSheetTitle = "Yöntem, denetim ve hatırlama";
export const powersAnatomyTitle = "Çarpan sayısını sıkıştıran bir yazım";
export const powersScaleTitle = "Günlük veriyi birim başına ölçekle";
export const powersDecayTitle = "Yüzde azalmadan kalan çarpana geç";
export const powersFadedTitle = "Ortak tabanı kurarken üç boşluğu doldur";
export const powersSourceAxisTitle = "10’un kuvvetlerinde gerçek konum";

const methodsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Soruda ne var?", "İlk hamle", "Koşulu kontrol et"],
  rows: [
    ["Aynı tabanda çarpım veya bölüm", "Çarpımda üsleri topla. Bölümde paydanın üssünü payınkinden çıkar.", "Bölümde ortak taban sıfırdan farklı olmalı."],
    ["İç içe kuvvet", "Dış üs ile iç üssü çarp.", "Tam sayı üslerde ifadeleri, kesirli üslerde önce tabanı denetle."],
    ["Toplam veya fark", "Ortak en küçük kuvveti dışarı al.", "Dağıtıp başlangıç ifadesine dön."],
    ["İki kuvvet eşit", "Ortak tabanı kurup üsleri eşitle.", "Gerçek üslerde taban pozitif ve 1’den farklı olmalı."],
    ["Ortak pozitif tabanda karşılaştırma", "Tabanın 1’e göre yerini belirle.", "0 < a < 1 ise üs büyüdükçe değer küçülür."],
    ["Bilimsel gösterim", "Katsayıyı ayarla, 10’un üssünü dengele.", "Katsayının mutlak değeri 1’e eşit veya büyük, 10’dan küçük olmalı."],
    ["Katlanarak değişme", "Başlangıcı 0. adıma yaz.", "Çarpanı tamamlanan adım sayısı kadar uygula."],
  ],
};

export const powersSourceSupplements = [
  {
    title: powersMethodsTitle,
    sheetTitle: powersMethodsSheetTitle,
    table: methodsTable,
    paragraphs: [],
  },
  {
    title: powersDecayTitle,
    sheetTitle: "Toplam, kesirli üs ve yüzde azalma",
    figureTitle: powersDecayTitle,
    paragraphs: [],
  },
  {
    title: powersAnatomyTitle,
    sheetTitle: "Tanım ve parantez",
    figureTitle: powersAnatomyTitle,
    paragraphs: [],
  },
  {
    title: powersScaleTitle,
    sheetTitle: "Birim başına ölçekleme ve geri kontrol",
    figureTitle: powersScaleTitle,
    paragraphs: [],
  },
  {
    title: powersSourceAxisTitle,
    figureTitle: powersSourceAxisTitle,
    appendSection: true as const,
    paragraphs: [
      "Her işaret 10’un üssünü 3 artırır. 8,1 × 10⁸ işaretini 10⁹’un hemen solunda bul. Küçük sayıya geçince 4,2 × 10⁻⁴, 10⁻⁶ ve 10⁻³ arasına gelir.",
    ],
    summary: "Logaritmik doğruda 3 üs farkı, 1000 kat oranı gösterir. Sayının konumu 10’un o sayıyı veren üssüdür.",
  },
  {
    title: powersFadedTitle,
    figureTitle: powersFadedTitle,
    appendSection: true as const,
    paragraphs: [
      "9² · 27 payını ve 3⁴ paydasını ayrı oku. Önce 9 ile 27’yi 3 tabanında yaz. Paydaki ortak tabana geçince üsleri çarpma ve toplama adımlarında ayrı işle.",
    ],
    summary: "Önce iki tabanı 3’ün kuvveti olarak yaz. Parantez dışındaki 2’yi yalnız 9’un üssüne uygula.",
    recall: [{
      prompt: "9² · 27 ÷ 3⁴ için üç boşluk. 9 = 3 üzeri □, 27 = 3 üzeri □, pay = 3 üzeri □. Sonuç kaç?",
      answer: "Sırasıyla 2, 3 ve 7. Payda ile bölüm 3⁷ ÷ 3⁴ = 3³ = 27.",
    }],
  },
  {
    title: powersMethodRoutesTitle,
    figureTitle: powersMethodRoutesTitle,
    appendSection: true as const,
    paragraphs: [
      "Önce doğrudan hesapla. Kısa yolu açınca iki ifadede ortak taban, aynı üs, ortak çarpan veya bilimsel yazım koşulunu ara. En sonda biçim değişse de değerin aynı kaldığını denetle.",
    ],
    summary: "Kısa yöntemi uygun koşulda seç. Ortak kuvveti açarak ve bilimsel yazımı sayıya çevirerek sonucu kontrol et.",
  },
];
