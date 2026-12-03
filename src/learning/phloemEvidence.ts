import type { GuideSection } from "./guides/types";

export const sieveDevelopmentTitle = "Floemin canlı iletim elemanı";

const vascularRolesTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Ölçüt", "Ksilem", "Floem"],
  rows: [
    ["Ana taşıyıcı", "Trake ve trakeit", "Kalburlu boru elemanı"],
    ["Olgun taşıyıcı", "Canlı içeriğini yitirmiş", "Çekirdeğini yitirmiş, işlevsel olarak canlı"],
    ["Diğer hücreler", "Canlı parankima ve destek lifleri", "Arkadaş hücreleri, parankima ve destek lifleri"],
    ["Hücreler arası yol", "Trakede uç açıklığı, trakeitte yanal geçitler", "Kalburlu plakanın gözenekleri"],
    ["Tipik madde", "Su, mineraller ve bazı çözünmüş maddeler", "Şekerler ve amino asit gibi organik maddeler"],
    ["Taşıma yönü", "Çoğunlukla kökten sürgüne. Yanal geçişler de görülür", "Kaynak ve havuza bağlı. Ayrı yollar aynı anda farklı yönlerde akabilir"],
    ["Enerji", "Boru içindeki akış su potansiyeli farkıyla sürer. Kökün mineral alımı enerji kullanabilir", "Boru boyunca basınç akışı. Yükleme ve boşaltma enerji gerektirebilir"],
    ["Kambiyum ürünleri", "İkincil ksilem içe eklenir", "İkincil floem dışa eklenir"],
  ],
};

export const phloemSupplements = [
  {
    title: sieveDevelopmentTitle,
    figureTitle: sieveDevelopmentTitle,
    paragraphs: [],
    summary: "Kalburlu boru elemanı çekirdeğini yitirir ve canlı kalır. Uç plakanın gözenekleri uzunlamasına akışa, yandaki plazmodezmalar arkadaş hücresiyle madde alışverişine olanak verir.",
  },
  {
    title: "İletim sistemini oluşturan hücreleri karşılaştır",
    paragraphs: [],
    table: vascularRolesTable,
    summary: "Ana taşıyıcının yapısı, dokudaki diğer hücrelerin canlılığını belirlemez. Hız karşılaştırması, ölçülen büyüklük ve akış koşulları verildiğinde yapılır.",
  },
];
