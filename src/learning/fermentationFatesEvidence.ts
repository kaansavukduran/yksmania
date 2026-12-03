import type { GuideSection, WorkedExample } from "./guides/types";

export const lactateFatesTitle = "Laktat son durak olmak zorunda değil";

const lactateFatesExample: WorkedExample = {
  title: "Kasın laktat karbonu nereye gidebilir?",
  prompt: "Kas hücresinden kana geçen iki laktat molekülünün karbonu bir karaciğer hücresinde glikoz yapımında kullanılıyor. Bu iki laktat bir glikozun karbonunu karşılayabilir mi?",
  strategy: "Glikozdaki karbon sayısıyla iki laktatın toplam karbonunu karşılaştır.",
  steps: [
    { label: "Laktatın karbonu", expression: "2 laktat × 3 C = 6 C", explanation: "İki laktatın toplam karbonu altıdır.", figureTitle: lactateFatesTitle },
    { label: "Karaciğerdeki yol", expression: "Laktat → Piruvat → Glikoz", explanation: "Karaciğerde laktat piruvata dönüşebilir ve glikoz sentezine karbon sağlayabilir. Glikoz sentezi enerji harcar.", figureTitle: lactateFatesTitle },
  ],
  answer: "Evet. İki laktat, bir glikozun altı karbonunu karşılayabilir.",
  check: "Karbon hesabı korunur. Buna rağmen dönüşümün kendisi enerji gerektirir.",
  pitfall: "Kanda dolaşan bütün laktatın karaciğerde glikoza dönüşmek zorunda olduğunu sanmak.",
};

const fermentationComparison: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["1 mol serbest glikoz için", "Etanol yolu", "Homolaktik yol"],
  rows: [
    ["Görüldüğü örnekler", "Ekmek mayası, bazı bakteriler ve tohumlar", "Yoğurt bakterileri, çizgili kas ve olgun memeli alyuvarı"],
    ["Organik ürün", "2 mol etanol (2 C)", "2 mol laktat (3 C)"],
    ["CO₂", "2 mol", "0 mol"],
    ["Asetaldehit ara ürünü", "Oluşur", "Oluşmaz"],
    ["NADH’den elektron alan madde", "Asetaldehit", "Piruvat"],
    ["Yenilenen NAD⁺", "2 mol", "2 mol"],
    ["Glikolizde net ATP", "2 mol", "2 mol"],
  ],
};

export const fermentationFatesSupplements = [
  { title: "NAD⁺ neden yeniden kazanılır?", figureTitle: "NAD⁺ neden yeniden kazanılır?", paragraphs: [] },
  { title: "Etanol yolunda karbonun ayrılması", figureTitle: "Etanol yolunda karbonun ayrılması", paragraphs: [] },
  { title: "Laktat yolunda karbon içeride kalır", figureTitle: "Laktat yolunda karbon içeride kalır", paragraphs: [] },
  {
    title: "İki yolu aynı ölçütle karşılaştır",
    table: fermentationComparison,
    paragraphs: [
      "İki yolun da tepkimeleri enzimlerle sitozolde gerçekleşir. Glikolizde NAD⁺ indirgenir, organik son ürün oluşurken NADH yükseltgenerek NAD⁺’a döner. Bu iki yolda ATP glikolizde substrat düzeyinde üretilir. Son basamak ayrıca ATP kazandırmaz.",
      "Dönüşümler sırasında çevreye ısı verilebilir. Ortamdaki pH değişimi oluşan ürünlere ve tampon kapasitesine bağlıdır.",
    ],
    summary: "Her iki yol glikolizde ATP sağlar ve son ürün basamağında NAD⁺ yeniler. Etanol yolunda asetaldehit elektron alır ve CO₂ oluşur. Homolaktik yolda piruvat elektron alır ve CO₂ çıkmaz.",
  },
  {
    title: lactateFatesTitle,
    figureTitle: lactateFatesTitle,
    paragraphs: [],
    summary: "Laktat kanla taşınabilir. Uygun dokularda piruvata dönüşerek oksitlenebilir. Karaciğerde karbonu enerji kullanılarak glikoz sentezine katılabilir.",
    examples: [lactateFatesExample],
  },
];
