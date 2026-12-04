import type { GuideSection } from "./guides/types";

export const earlyDevelopmentTitle = "Döllenmeden fetüse konum ve evre";
export const fetalUltrasoundTitle = "Yaklaşık 12. gebelik haftasında fetüs";

export const earlyDevelopmentStages = [
  {
    name: "Zigot",
    location: "Yumurta kanalı",
    detail: "Döllenme çoğunlukla yumurta kanalının geniş bölümünde başlar. Oosit ve spermin kalıtsal takımları zigotta bir araya gelir.",
  },
  {
    name: "Segmentasyon",
    location: "Yumurta kanalı",
    detail: "İlk mitozlar tüpte ilerlerken başlar. Hücre sayısı artarken bütünün dış hacmi başlangıçta yaklaşık aynı kalır.",
  },
  {
    name: "Morula",
    location: "Rahme geçiş",
    detail: "Blastomerler sıkı bir hücre kitlesi oluşturur. Morula rahim boşluğuna ulaşan erken evreleri temsil eder.",
  },
  {
    name: "Blastosist",
    location: "Rahim boşluğu",
    detail: "Sıvı boşluğu oluşur. Dış hücre tabakası ile bir kenarda iç hücre kitlesi ayırt edilir.",
  },
  {
    name: "İmplantasyon",
    location: "Endometriyum",
    detail: "Blastosist dış örtüden çıkar ve rahmin iç tabakasıyla temas edip yerleşmeye başlar.",
  },
  {
    name: "Embriyo",
    location: "Rahim",
    detail: "Hücreler düzenlenir ve farklılaşır. Embriyonik tabakalar ve organların ilk taslakları oluşur.",
  },
  {
    name: "Fetüs",
    location: "Rahim",
    detail: "Döllenmeden sonraki sekiz haftalık embriyonik dönem tamamlanınca fetal dönem başlar. Organlar büyümeye ve olgunlaşmaya devam eder.",
  },
] as const;

const developmentTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Evre", "Konum", "Ayırt edici değişim"],
  rows: earlyDevelopmentStages.map(stage => [stage.name, stage.location, stage.detail]),
};

export const earlyDevelopmentSupplements = [
  {
    title: earlyDevelopmentTitle,
    figureTitle: earlyDevelopmentTitle,
    table: developmentTable,
    appendSection: true as const,
    paragraphs: [
      "Tüpte döllenme ve ilk bölünmeler başlar. Rahim boşluğuna gelen blastosistin endometriyumla yerleşme ilişkisi daha sonra kurulur.",
      "Büyüme, hücre sayısı ve doku boyutlarındaki artışı kapsar. Gelişmede hücreler farklı görevler kazanır ve organlar düzenlenir. Erken segmentasyonda hücre sayısının artması, bütünün dış hacminin aynı oranda arttığını göstermez.",
    ],
    summary: "Tüpte ilk bölünmeler, rahimde yerleşme. Erken bölünme, tabakalaşma ve organların olgunlaşması ayrı basamaklardır.",
  },
  {
    title: fetalUltrasoundTitle,
    figureTitle: fetalUltrasoundTitle,
    appendSection: true as const,
    paragraphs: [
      "Gerçek ultrason görüntüsünde baş ve kıvrılmış uzuvlar seçilebilir. Gebelik haftası son âdet başlangıcından sayılır. Döllenmeden itibaren sayılan yaş genellikle yaklaşık iki hafta daha küçüktür.",
      "Okul örneğinde doğuma kadar döllenme sonrası yaklaşık 38 hafta, klinik gebelik yaşıyla yaklaşık 40 hafta kullanılır. Bu iki sayı farklı başlangıç noktalarına dayanır.",
    ],
    summary: "Ultrason görüntüsünde baş ve uzuvları incele. Gebelik yaşı ve döllenme sonrası yaşın başlangıç noktaları farklıdır.",
  },
  { title: "Segmentasyon: daha çok hücre, başlangıçta daha büyük olmayan bütün", figureTitle: "Segmentasyon: daha çok hücre, başlangıçta daha büyük olmayan bütün", paragraphs: [] },
  { title: "Moruladan iç boşluğu olan blastosiste", figureTitle: "Moruladan iç boşluğu olan blastosiste", paragraphs: [] },
];
