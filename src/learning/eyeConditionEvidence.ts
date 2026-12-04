import type { GuideSection } from "./guides/types";

export const refractionComparisonTitle = "Kırma kusurlarında odak ve düzeltme";
export const sightMechanismTitle = "Mercek, sinir ve gözlerin doğrultusu";
export const ibnAlHaythamTitle = "İbnü’l-Heysem’in görme açıklaması";

const refraction: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "Odak", "Çizimdeki örnek düzeltme"],
  rows: [
    ["Normal", "Uzak odak retinada", "Düzeltici mercek yok"],
    ["Miyopi", "Uzak odak retinanın önünde", "Iraksak mercek"],
    ["Hipermetropi", "Uyum yeterli değilse odak retinanın arkasında", "Yakınsak mercek"],
    ["Astigmatizm", "Farklı doğrultularda odak değişir", "Silindirik bileşenli düzeltme"],
  ],
};

const mechanisms: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "İlgili yapı ve işlev"],
  rows: [
    ["Katarakt", "Merceğin saydamlığı azalır"],
    ["Presbiyopi", "Yaşla yakına uyum azalır"],
    ["Glokom", "Optik sinir zarar görebilir"],
    ["Şaşılık", "İki gözün baktığı yönler hizalı değildir"],
  ],
};

export const eyeConditionSupplements = [
  {
    title: refractionComparisonTitle,
    table: refraction,
    paragraphs: ["Çizimlerden sonra aynı ölçütle karşılaştır. İlk sütunda durum, ikinci sütunda odak, üçüncüde çizimdeki düzeltme vardır. Astigmatizmde yön de önemlidir."],
    summary: "Miyopide odak önde, hipermetropide arkada kalabilir. Astigmatizmde farklı doğrultularda odak değişebilir.",
    appendSection: true as const,
  },
  {
    title: sightMechanismTitle,
    table: mechanisms,
    paragraphs: ["Bulanık görmeye yol açabilen süreçleri yapı üzerinden ayır. Mercek saydamlığı ile merceğin şekil değiştirme yeteneği farklıdır. Yüksek göz içi basıncı glokom için bir risk etkenidir. Normal basınçta da glokom görülebilir. Şaşılıkta gözlerin hizası değişebilir ve birden çok neden olabilir."],
    summary: "Mercek saydamlığı, yakın uyum, optik sinir ve gözlerin hizası ayrı işlevlerdir.",
    appendSection: true as const,
  },
  {
    title: ibnAlHaythamTitle,
    paragraphs: ["İbnü’l-Heysem, görmeyi ışığın cisimlerden göze gelmesiyle açıkladı. Bu düşünceyi göz kesitindeki ışık yönüyle bağla. Işık gözden çıkmak yerine gözün önünden girer ve retinada başlayan süreçle ilişkilidir."],
    summary: "Görme, cisimlerden gelen ışığın göze ulaşmasıyla başlar.",
    appendSection: true as const,
  },
];
