import type { WorkedExample } from "./guides/types";

export const solidMeasuresTitle = "Dört cisimde uzunluk, kesit ve hacim";
export const cylinderSolutionTitle = "Silindirin tabanından hacmine";

type Dimensions = readonly [number, number, number];

function prismMeasures([a, b, c]: Dimensions) {
  return [a * b, a * b * c] as const;
}

export const solidMeasures = [
  {
    name: "Küp", lengths: "Kenar a", section: "a²", volume: "a³", sectionOverVolume: "1/a",
    dimensions: (a: number) => [a, a, a] as const,
    calculate: prismMeasures,
  },
  {
    name: "Dikdörtgenler prizması", lengths: "Taban a × b, yükseklik c", section: "a · b", volume: "a · b · c", sectionOverVolume: "1/c",
    dimensions: (a: number) => [a, 1.5 * a, 2 * a] as const,
    calculate: prismMeasures,
  },
  {
    name: "Küre", lengths: "Yarıçap r", section: "πr²", volume: "4πr³/3", sectionOverVolume: "3/(4r)",
    dimensions: (r: number) => [r, r, r] as const,
    calculate: ([r]: Dimensions) => [Math.PI * r ** 2, 4 * Math.PI * r ** 3 / 3] as const,
  },
  {
    name: "Silindir", lengths: "Taban yarıçapı r, yükseklik h", section: "πr²", volume: "πr²h", sectionOverVolume: "1/h",
    dimensions: (r: number) => [r, r, 2 * r] as const,
    calculate: ([r, , h]: Dimensions) => [Math.PI * r ** 2, Math.PI * r ** 2 * h] as const,
  },
];

const cylinderExample: WorkedExample = {
  title: "Bir silindirin hacmini mililitreyle yaz",
  prompt: "Silindir biçimli katı modelin yarıçapı 2 cm, yüksekliği 4 cm. Hacmi kaç cm³’tür? Bu hacim kaç mL’ye eşittir?",
  strategy: "Önce bir yüzeyin alanını, sonra cismin yüksekliğini kullan. Birim dönüşümüne hacim hesabından sonra geç.",
  steps: [
    { label: "Taban alanı", expression: "A = π × 2² = 4π cm²", explanation: "Çemberin çapı 4 cm, alan hesabında kullanılan yarıçap 2 cm’dir." },
    { label: "Yükseklik ve hacim", expression: "V = 4π × 4 = 16π cm³", explanation: "Silindirin tabanına paralel her kesit aynı büyüklüktedir.", figureTitle: cylinderSolutionTitle },
    { label: "Hacim birimi", expression: "16π cm³ = 16π mL", explanation: "1 L = 1 dm³ ve 1 mL = 1 cm³." },
  ],
  answer: "16π cm³, yani yaklaşık 50,27 mL.",
  check: "Alan × yükseklik cm² × cm = cm³ verir. mL’ye geçince sayı değişmez.",
  pitfall: "Alanı hacim diye yazmak veya yarıçap yerine çapı kullanmak.",
};

export const solidMeasuresSupplement = {
  title: solidMeasuresTitle,
  figureTitle: solidMeasuresTitle,
  paragraphs: [
    "Hacim cismin kapladığı uzayı, kesit alanı belirli bir düzlemin cisimle ortak yüzeyini ölçer. Küp, prizma ve dik silindirde tabana paralel kesitler eşittir. Kürenin kesit alanı düzlemin konumuna göre değişir. Burada merkezden geçen en büyük dairesel kesit kullanılır.",
    "Bir cismi benzer biçimde büyütürken her uzunluk iki katına çıkarsa kesit dört, hacim sekiz katına çıkar. Kesit/hacim oranı yarıya iner. Bu bir geometri oranıdır. Aynı malzemenin kendi ağırlığını taşıma modeline uygulanırken yük ve kesit yönü de önemlidir.",
    "Düzensiz katının hacmi uygun sıvıda seviye farkıyla bulunabilir. Sıvı, kabın içinde kendi hacmine kadar yer kaplar. Gaz erişebildiği kabın tamamına yayılır. Hacim birimi m³’tür. 1 dm³ = 1 L ve 1 cm³ = 1 mL.",
  ],
  summary: "Kesit cm², hacim cm³, kesit/hacim 1/cm. Küp a³, prizma a·b·c, küre 4πr³/3, silindir πr²h.",
  appendSection: true as const,
  table: {
    layout: "table" as const,
    rowHeaders: true as const,
    headers: ["Cisim", "Boyutlar", "Kesit", "Hacim", "Kesit / hacim"],
    rows: solidMeasures.map(({ name, lengths, section, volume, sectionOverVolume }) => [name, lengths, section, volume, sectionOverVolume]),
  },
  examples: [cylinderExample],
};

export const volumeUnitSupplement = {
  title: "Hacim tablosunu iki birim ailesiyle oku",
  paragraphs: [
    "Bir uzunluk dönüşümünü hacme aktarırken çarpanı üç kez uygula. 1 cm = 0,01 m olduğundan 1 cm³ = 0,000001 m³. Litre birimlerinde önek doğrudan hacmi değiştirir. 1 mL = 0,001 L.",
  ],
  summary: "1 dm³ = 1 L ve 1 cm³ = 1 mL. Uzunluk dönüşümünün küpünü yalnız küplü birimlerde al.",
  appendSection: true as const,
  table: {
    layout: "table" as const,
    headers: ["Küplü birim", "m³ karşılığı", "Litre ailesi", "L karşılığı"],
    rows: [
      ["m³", "1", "L", "1"],
      ["dm³", "0,001", "dL", "0,1"],
      ["cm³", "0,000001", "cL", "0,01"],
      ["mm³", "0,000000001", "mL", "0,001"],
    ],
  },
};
