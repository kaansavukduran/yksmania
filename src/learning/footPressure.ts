import type { WorkedExample } from "./guides/types";

export const footPressureTitle = "Tek ayak ve iki ayak üzerinde basınç";
export const footPressureExampleTitle = "Aynı kişi bir ayağını kaldırırsa ne değişir?";
export const mallardFeetTitle = "Ördeğin perdeli ayağı";
export const chickenFeetTitle = "Tavuğun ayrı parmakları";

export const pressureFeetPhotos = {
  mallard: {
    title: mallardFeetTitle,
    url: "https://commons.wikimedia.org/w/index.php?title=File:Anas_platyrhynchos_male_female_quadrat.jpg&oldid=1163590537",
    credit: "Richard Bartz · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: { label: "CC BY-SA 2.5", url: "https://creativecommons.org/licenses/by-sa/2.5/" },
  },
  chicken: {
    title: chickenFeetTitle,
    url: "https://commons.wikimedia.org/w/index.php?title=File:Chicken_foot.jpg&oldid=855994465",
    credit: "AnnaLebedeva1998 · Wikimedia Commons · 800 px, yeniden boyutlandırıldı",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  },
} as const;

export const footWeight = 600;
export const oneSoleArea = .012;
export const footCases = [{ feet: 2, label: "İki ayak" }, { feet: 1, label: "Tek ayak" }] as const;

export function supportedBodyPressure(feet: number, soleArea: number, weight = footWeight) {
  const contactArea = feet * soleArea;
  return { contactArea, weight, pressure: weight / contactArea };
}

const example: WorkedExample = {
  title: footPressureExampleTitle,
  prompt: "Ağırlığı 600 N olan kişi yatay zeminde duruyor. Her ayakkabının etkin temas alanı 120 cm². Önce yükünü iki ayağına eşit dağıtıyor, sonra tek ayağı zemine değiyor. Ortalama basınçlar kaç pascal?",
  strategy: "Durgun olduğu için zemine aktarılan toplam dik kuvvet iki durumda da 600 N. Yalnız zemine değen alanları topla.",
  steps: [
    { label: "Alanı dönüştür", expression: "120 cm² = 0,012 m²", explanation: "Alan için 1 cm² = 0,0001 m² dönüşümü kullanılır." },
    { label: "İki ayak zemindeyken", expression: "600 / (2 · 0,012) = 25.000 Pa", explanation: "Toplam temas alanı 0,024 m². Bu örnekte simetrik duruşta her ayakkabı 300 N taşır.", figureTitle: footPressureExampleTitle },
    { label: "Bir ayak zemindeyken", expression: "600 / 0,012 = 50.000 Pa", explanation: "Aynı ağırlığı artık tek temas yüzeyi taşır. Ortalama basınç iki katına çıkar." },
  ],
  answer: "İki ayakta 25.000 Pa, tek ayakta 50.000 Pa.",
  check: "Alan yarıya indi, dik kuvvet değişmedi. P = F / A iki katına çıkar.",
  pitfall: "Ayağı kaldırınca ağırlığın yarıya düştüğünü varsayma. Zemin teması ve cisme etki eden yerçekimi kuvveti farklı bilgilerdir.",
};

export const footPressureSupplements = [
  {
    title: footPressureTitle,
    figureTitle: footPressureTitle,
    paragraphs: [
      "Basınç, birim alana dik kuvvettir. Durgun, yatay zeminde simetrik duran kişinin desteğe aktardığı toplam yük kişinin ağırlığı kadar, yani 600 N’dur.",
      "Bir ayak yerden kalkınca o ayağın temas alanı hesaptan çıkar. Aynı dik kuvvet daha küçük yüzeye yayıldığı için ortalama basınç artar. Yürürken veya zıplarken kuvvet sabit kalmayabilir.",
    ],
    summary: "Durgun kişide toplam yük aynı. Tek ayağa inince 2A yerine A temas alanı kalır ve ortalama basınç iki katına çıkar.",
    examples: [example],
    appendSection: true as const,
  },
  {
    title: mallardFeetTitle,
    figureTitle: mallardFeetTitle,
    paragraphs: [
      "Fotoğrafta yeşilbaş ördeklerin geniş parmak araları görülebilir. Perde, yumuşak yüzeyle temas edebilen alanı artırabilir.",
      "Eşit dik kuvvet uygulayan iki hayvandan geniş temaslı olan, basit modelde zeminde daha küçük ortalama basınç yapar. Fotoğraftan iki gerçek hayvanın eşit ağırlıkta olduğu veya zemine ne kadar battığı çıkarılamaz.",
    ],
    summary: "Perdeli ayak yumuşak zeminde daha geniş bir temas oluşturabilir. Eşit dik kuvvette daha geniş alan, daha küçük ortalama basınç demektir.",
    appendSection: true as const,
  },
  {
    title: chickenFeetTitle,
    figureTitle: chickenFeetTitle,
    paragraphs: [
      "Tavuğun parmakları arasındaki boşluk fotoğrafta görülür. Temas alanı, ayağı çevreleyen hayalî dikdörtgenin alanı yerine zemine gerçekten değen bölümlerden hesaplanır.",
      "İzin derinliği, alan ve kuvvetin yanında zeminin yapısına, neme ve basış biçimine de bağlıdır.",
    ],
    summary: "Yalnız zemine değen yüzeyleri say. Gerçek izin derinliği zemin ve basış koşullarından da etkilenir.",
    appendSection: true as const,
  },
];
