import type { GuideSection, WorkedExample } from "./guides/types";

export const bottlePitchTitle = "Aynı şişeye vurmak ve üflemek";
export const bottleBlownStepTitle = "Üflemede kalan hava boşluğu";
export const bottleStruckStepTitle = "Vurmada titreşen etkin kütle";

const emptyBlownHz = 200;
const emptyStruckHz = 700;

export function bottlePitchAt(fillPercent: number) {
  const waterFraction = fillPercent / 100;
  const airFraction = 1 - waterFraction;
  const massRatio = 1 + 4 * waterFraction;
  return {
    waterFraction,
    airFraction,
    massRatio,
    blownHz: emptyBlownHz / Math.sqrt(airFraction),
    struckHz: emptyStruckHz / Math.sqrt(massRatio),
  };
}

export const bottlePitchSection: GuideSection = {
  title: bottlePitchTitle,
  figureTitle: bottlePitchTitle,
  paragraphs: [
    "Şişenin ağzına üflediğinde boyundaki hava ile içerideki hava boşluğu birlikte rezonansa girer. Dolum arttıkça hava hacmi küçülür. Aynı şişe, aynı boyun ve uygun üfleme koşullarında üfleme sesi daha tiz olur.",
    "Şişenin dışına hafifçe vurduğunda cam gövde ve onunla birlikte hareket eden bir miktar su titreşir. Bu öğretim örneğinde su eklendikçe titreşen etkin kütle artar ve ses pesleşir. Gerçek şişede malzeme, biçim ve vurduğun yer de duyulan sesin hangi titreşim kipine ait olduğunu etkiler.",
    "Çizimde su düzeyini değiştir ve her sesin kendi boş şişe değerine göre değişimini oku. Üfleme modelinde frekans kalan hava hacminin kareköküyle ters orantılı. Vurma modelinde gövdenin esnekliği sabit kabul edildi ve frekans etkin kütlenin kareköküyle ters orantılı. Sayısal değerler örneğe ait. Tizlik frekansla, gürlük duyumuyla ilgili değişimler ayrı değerlendirilir.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Başlatma", "Titreşen düzen", "Bu şişede su eklenirse"],
    rows: [
      ["Üfleme", "Boyun ve sıkışabilen hava boşluğu", "Hava hacmi azalır, frekans yükselir"],
      ["Vurma", "Cam gövde ve hareketine katılan su", "Etkin kütle artar, frekans düşer"],
    ],
  },
};

export const bottlePitchExample: WorkedExample = {
  title: "Su eklemek iki seste de tizlik artışı yapar mı?",
  prompt: "Aynı şişe boşken üfleme modeli 200 Hz, vurma modeli 700 Hz veriyor. Şişenin %75’i suyla dolduğunda hava boşluğu öncekinin dörtte biri. Vurma örneğinde etkin kütle öncekinin dört katı, gövdenin esnekliği aynı kabul ediliyor. Her sesi kendi boş değerine göre karşılaştır.",
  strategy: "Önce titreşen düzeni seç. Sonra o düzenin değişen büyüklüğünü kullan.",
  steps: [
    { label: "Üfleme", expression: "200 / √(1/4) = 400 Hz", explanation: "Hava hacmi küçülünce modelde üfleme frekansı artar.", figureTitle: bottleBlownStepTitle },
    { label: "Vurma", expression: "700 / √4 = 350 Hz", explanation: "Etkin kütle artınca modelde vurma frekansı azalır.", figureTitle: bottleStruckStepTitle },
    { label: "Karşılaştırma", explanation: "Her sayıyı kendi boş şişe frekansıyla karşılaştır. Üfleme tizleşti, vurma pesleşti." },
  ],
  answer: "Bu modelde üfleme sesi 200’den 400 Hz’e, vurma sesi 700’den 350 Hz’e değişir.",
  check: "İki sonuç ters yönlü. Aynı doluluk, iki farklı titreşim düzenine farklı etki etti.",
  pitfall: "Suyu iki durumda da aynı titreşen kütle sayma. Üflemede hava boşluğunun hacmine bak.",
};
