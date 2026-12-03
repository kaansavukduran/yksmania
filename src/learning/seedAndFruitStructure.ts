import type { GuideSection } from "./guides/types";

export const seedStorageTitle = "Mısır ve fasulyede embriyoyu ve depoyu ayır";
export const cherryFruitTitle = "Kirazda her meyveyi ayrı say";
export const blackberryFruitTitle = "Böğürtlenin birleşik görünen taneciklerine bak";
export const pineappleFruitTitle = "Ananasın yüzeyinde çok çiçeğin izini ara";
export const appleFruitTitle = "Elma kesitinde etli bölüm ile çekirdek evini ayır";

export const seedSections = [
  { title: "Mısır", cotyledons: 1, detail: "Bu mısır tanesinin embriyosunda bir çenek bulunur. Olgun tanenin büyük bölümünü besin depolayan endosperm kaplar." },
  { title: "Fasulye", cotyledons: 2, detail: "Fasulyenin embriyosunda iki büyük çenek görülür. Olgun tohumda besin çoğunlukla bu çeneklerde depolanır." },
];

const distinction: GuideSection["table"] = {
  layout: "table", rowHeaders: true, headers: ["Meyve", "Geliştiği yapı", "Sınıflandırma"],
  rows: [
    ["Kiraz", "Tek çiçekteki bir yumurtalık", "Basit meyve"],
    ["Böğürtlen", "Tek çiçeğin çok sayıda ayrı yumurtalığı", "Küme meyve"],
    ["Ananas", "Çok sayıda çiçeğin dokuları", "Bileşik meyve"],
    ["Elma", "Tek çiçekteki bir yumurtalık ve çevresindeki çiçek dokuları", "Basit ve ek dokulu (yalancı) meyve"],
  ],
};

export const seedAndFruitSupplements = [
  {
    title: seedStorageTitle, figureTitle: seedStorageTitle, appendSection: true as const,
    paragraphs: [
      "Tohum taslağından gelişen tohumda embriyo, onu koruyan kabuk ve besin depoları ayırt edilir. Çenek, embriyonun tohum yaprağıdır. Embriyonik kök ile sürgün gelecekteki kök ve sürgün sistemlerinin başlangıcıdır.",
      "Mısır tanesi bir kuru meyve tipidir. Meyve duvarı tohum kabuğuyla birleşir. Mısırda endosperm, fasulyenin olgun tohumunda büyük çenekler başlıca depodur.",
      "Hipokotil embriyonik gövdenin çeneklerin altında kalan parçasıdır. Çenek sayısı ile çekirdek sayısını veya tohumun ne kadar büyük olduğunu eşleştirme.",
    ],
    summary: "Mısırda bir çenek ve belirgin endosperm, fasulyede iki depo çeneği ve embriyonun ekseni. Şekilde kabuk ile embriyo ayrı çizilir.",
  },
  {
    title: "Basit, küme ve bileşik meyve", paragraphs: [
      "Basit, küme ve bileşik ayrımında gelişime katılan çiçek ve yumurtalık sayılarına bak. Yalancı meyve ayrımında, etli yapıya yumurtalık dışındaki dokuların da katılıp katılmadığını düşün. Bir meyve iki farklı ölçütle tarif edilebilir.",
      "Dut çok sayıda çiçekten gelişen bileşik bir örnektir. Böğürtlen tek çiçekteki çok sayıda ayrı yumurtalıktan gelişir. Tohumsuz meyve oluşumu bazı bitkilerde döllenme gerçekleşmeden de başlayabilir.",
    ],
    table: distinction,
    summary: "Çiçek ve yumurtalık sayısı bir ölçüt, yumurtalık dışı dokunun katılması ayrı ölçüttür.",
  },
  {
    title: cherryFruitTitle, figureTitle: cherryFruitTitle, appendSection: true as const,
    paragraphs: ["Bir dal üzerinde birkaç kiraz yan yana görünebilir. Her kiraz bir çiçekteki tek yumurtalıktan gelişir. Daldaki meyve sayısı ile bir meyveyi oluşturan yumurtalık sayısını karıştırma."],
    summary: "Daldaki her bağımsız kiraz bir basit meyve örneğidir.",
  },
  {
    title: blackberryFruitTitle, figureTitle: blackberryFruitTitle, appendSection: true as const,
    paragraphs: ["Yakın görüntüde yan yana duran siyah küçük parçaları görürsün. Bunlar tek çiçeğin ayrı yumurtalıklarından gelişen meyveciklerdir. Birlikte böğürtlenin yenilen kümesini oluştururlar."],
    summary: "Bir çiçek, çok yumurtalık, çok küçük meyvecikten oluşan bir küme.",
  },
  {
    title: pineappleFruitTitle, figureTitle: pineappleFruitTitle, appendSection: true as const,
    paragraphs: ["Gelişen ananasın yüzeyindeki ayrı bölgelere dikkat et. Ananasın ana yapısı çok sayıda çiçeğin gelişip birleşmesiyle oluşur. Üstteki yapraklı taç, çiçek sayısını bulmak için kullanılmaz."],
    summary: "Çok sayıda çiçek bir araya geldiği için ananas bileşik meyvedir.",
  },
  {
    title: appleFruitTitle, figureTitle: appleFruitTitle, appendSection: true as const,
    paragraphs: ["Elma kesitinde merkezi çekirdek evinin çevresindeki geniş, açık renkli etli alanı gör. Etli kısmın oluşumuna yumurtalık dışındaki çiçek dokuları da katkı verdiği için elma ek dokulu meyve örneğidir."],
    summary: "Elmada çekirdek evini ve etli bölgeyi ayrı göster. Ek doku, kaç çiçeğin katıldığını açıklamaz.",
  },
];
