import type { WorkedExample } from "./guides/types";

export const equalMassDensityTitle = "Aynı kütlede bakır ve tahta";
export const densityGraphsTitle = "Özkütle üç grafikte nasıl görünür?";
export const densityGraphSolutionTitle = "Kütle-hacim doğrusunda eğim";

export const comparisonMassGrams = 89.6;
export const densityMaterials = [
  { name: "Bakır", density: 8.96, tone: "warn" },
  { name: "Tahta", density: 0.8, tone: "b" },
] as const;

export const densityGraphModes = [
  { name: "Kütle / hacim", x: "Hacim (cm³)", y: "Kütle (g)" },
  { name: "Özkütle / hacim", x: "Hacim (cm³)", y: "Özkütle (g/cm³)" },
  { name: "Özkütle / kütle", x: "Kütle (g)", y: "Özkütle (g/cm³)" },
] as const;

export const densitySampleVolumes = [10, 20, 30] as const;

export function densityMeasurements(density: number) {
  return densitySampleVolumes.map((volume) => ({ volume, mass: density * volume, density }));
}

const graphExample: WorkedExample = {
  title: "Bir grafikten ρ değerini bul",
  prompt: "Aynı homojen maddeden 10 cm³ örnek 20 g, 30 cm³ örnek 60 g geliyor. Kütle düşey, hacim yatay eksende. Eğim ve 40 cm³’teki kütle nedir?",
  strategy: "Düşey eksendeki değişimi yatay eksendeki değişime böl. Daha sonra elde ettiğin birimle 40 cm³’ün kütlesini bul.",
  steps: [
    { label: "Eksenler ve iki fark", expression: "Δm = 60 − 20 = 40 g; ΔV = 30 − 10 = 20 cm³", explanation: "Eğim hesabında kütle düşeyde, hacim yataydadır." },
    { label: "Eğim", expression: "ρ = Δm/ΔV = 40/20 = 2 g/cm³", explanation: "Örnekler aynı sıcaklık ve basınçta, kabın darası çıkarılmış.", figureTitle: densityGraphSolutionTitle },
    { label: "Yeni örneği hesapla", expression: "m = 2 × 40 = 80 g", explanation: "Hacim iki kat olursa bu koşullarda kütle de iki kat olur." },
  ],
  answer: "Eğim 2 g/cm³, 40 cm³’lük örnek 80 g.",
  check: "Aynı eğim iki ilk noktayı da verir. 2 × 10 = 20 g ve 2 × 30 = 60 g.",
  pitfall: "Eksenleri ters okuyup 20/40 sonucuna özkütle demek.",
};

export const equalMassDensitySupplement = {
  title: equalMassDensityTitle,
  figureTitle: equalMassDensityTitle,
  paragraphs: [
    "İki katının kütlesi aynı olsa bile hacimleri farklı olabilir. Örnek modelde her iki cisim 89,6 g. Bakırın özkütlesi yaklaşık 8,96 g/cm³, örnek tahtanın 0,80 g/cm³. V = m/ρ ile bakır 10 cm³, tahta 112 cm³ yer kaplar.",
    "Bunlar oda koşulunda öğretim için seçilmiş değerlerdir. Tahtanın özkütlesi türüne ve nemine göre değişir. Yüzen ve batan cisim kıyaslamasında toplam kütlenin dış hacme oranını sıvının özkütlesiyle karşılaştır.",
  ],
  summary: "Kütle eşitse özkütlesi daha küçük olan cisim daha büyük hacim kaplar.",
  appendSection: true as const,
  table: {
    layout: "table" as const,
    rowHeaders: true as const,
    headers: ["Örnek", "Kütle (g)", "Özkütle (g/cm³)", "Hacim (cm³)"],
    rows: densityMaterials.map(({ name, density }) => [
      name, "89,6", density.toLocaleString("tr-TR"), (comparisonMassGrams / density).toLocaleString("tr-TR", { maximumFractionDigits: 2 }),
    ]),
  },
};

export const densityGraphsSupplement = {
  title: densityGraphsTitle,
  figureTitle: densityGraphsTitle,
  paragraphs: [
    "Bir homojen maddeden farklı miktarda örnek al. Sıcaklık ve basınç aynı kaldığında kütle hacimle doğru orantılıdır. Hacim yatay ve kütle düşey eksense eğim ρ’dur. Birimi g/cm³.",
    "Özkütleyi düşey eksene alırsan, yatayda kütle veya hacim seçsen de doğru yatay kalır. Bu grafiklerde özkütleyi çizginin düşey konumundan okursun. Yatay çizginin eğiminin sıfır olması özkütlenin sıfır olduğu anlamına gelmez.",
  ],
  summary: "m–V grafiğinde özkütle eğimdir. ρ–V ve ρ–m grafiklerinde özkütle sabit yüksekliktir.",
  appendSection: true as const,
  examples: [graphExample],
};
