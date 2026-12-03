import type { GuideSection } from "./guides/types";

export const radialTransportTitle = "Radyal yolda duvar ve sitoplazmayı ayır";
export const rootResourcesTitle = "Kökten alınan su ve mineralin geçişini karşılaştır";

export const radialTransportSteps = [
  {
    title: "Doku sırası",
    explanation: "Topraktan başlayan yol epidermis, korteks ve endodermisten geçerek merkezî silindire ulaşır.",
    detail: "Emici tüy epidermis hücresinin uzantısıdır. Toprak çözeltisiyle teması artırır.",
  },
  {
    title: "Simplast yolu",
    explanation: "Madde epidermiste bir zar geçer, ardından sitoplazmaları birbirine bağlayan plazmodezmlerden ilerler.",
    detail: "Plazmodezmler komşu canlı hücrelerin sitoplazmalarını bağlayan dar kanallardır.",
  },
  {
    title: "Apoplast yolu",
    explanation: "Çeper ve hücreler arası boşluk boyunca gelen madde, Kaspari şeridinden önce endodermis zarını geçer.",
    detail: "Şerit çeper yolunu keser. Geçebilen maddeleri zarın özellikleri ve taşıyıcıları belirler.",
  },
  {
    title: "Ksileme geçiş",
    explanation: "İki yol merkezî silindire ulaşabilir. Su ve alınabilen iyonlar oradan ksilem boşluğuna geçer.",
    detail: "Ksileme ulaşan su ve çözünmüş iyonlar boru boyunca birlikte taşınabilir.",
  },
];

const resources: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Alınan madde", "Kök yüzeyinde geçiş", "Örnek"],
  rows: [
    ["Su", "Suya geçirgen zarda yüksek su potansiyelinden düşük su potansiyeline osmoz.", "Emici tüyde su girişi."],
    ["Makroelement", "Bitki görece çok miktarda gerektirir. İyonun zar geçişi elektrokimyasal farka ve taşıyıcılara bağlıdır.", "Potasyum iyon dengesi ve enzim işlevlerine katkı verir."],
    ["Mikroelement", "Bitki daha az miktarda gerektirir. Alım iyonun biçimine ve kullanılabilirliğine bağlıdır.", "Çinko bazı enzimlerin çalışması için gereklidir."],
  ],
};

export const radialTransportSupplements = [
  {
    title: radialTransportTitle, figureTitle: radialTransportTitle, paragraphs: [
      "Çizimde bir emici tüyden merkezî silindire giden kesiti izle. Hücre çeperi hücreyi çevreleyen gözenekli katmandır. Hücre zarı çeperin iç tarafında geçişi denetler. Simplast yolu hücre zarından içeri erken girer ve komşu hücrelere plazmodezmlerle bağlanır.",
      "Apoplast, çeper ve hücreler arası boşlukları kullanır. Olgun endodermiste Kaspari şeridi kesintisiz çeper yolunu kapatır. Çeperden gelen su veya iyon devam edecekse bu bölgeye gelmeden ya da endodermiste bir hücre zarını geçer. Model, endodermisteki geçişi gösterir. Merkezde ksilemin iletim boşluğuna ulaşmak için canlı hücreden dışarı geçiş de gerekir.",
    ],
    summary: "Simplast yolu zarı erken geçer. Apoplast yolu çeperde ilerler ve Kaspari şeridinde sınırla karşılaşır. İki yolu çeper, zar ve plazmodezm etiketleri üzerinden izle.",
  },
  {
    title: rootResourcesTitle, appendSection: true as const, table: resources, paragraphs: [
      "Tuzlu toprak suyun girişini azaltabilir. Daha çok çözünmüş iyon dış ortamın su potansiyelini düşürür. Bir iyonun yüksek dış derişimi ise tek başına kökte birikeceğini göstermez. Zar potansiyeli, taşıyıcılar ve iyonun kullanılabilirliği de önemlidir.",
      "Makro ve mikro ayrımı gereken miktarı anlatır. Çok gereken bir element eksikliği gibi az gereken bir element eksikliği de büyümeyi sınırlayabilir.",
    ],
    summary: "Su için su potansiyeli, iyonlar için elektrokimyasal fark ve zar taşıyıcılarını düşün. Makro ve mikro ayrımını gereksinim miktarıyla yap.",
  },
];
