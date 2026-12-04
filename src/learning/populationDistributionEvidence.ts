import type { GuideSection } from "./guides/types";

export const shorePopulationTitle = "Kayalık kıyıdaki denizyıldızlarını ayırt et";
export const wolfPackTitle = "Bir kurt sürüsünü nerede sayarsın?";
export const distributionSampleTitle = "Aynı yoğunlukta üç yerleşim";

export const distributionCases = [
  {
    name: "Kümeli",
    points: [[0.9, 1.1], [1.5, 1.0], [1.3, 1.8], [2.0, 1.6], [2.6, 1.1], [2.1, 2.3], [1.0, 2.5], [2.9, 2.5], [3.1, 3.1], [5.2, 4.9], [5.9, 5.4], [6.8, 5.1], [5.2, 6.2], [6.0, 6.5], [6.9, 6.4], [7.0, 7.1]],
    detail: "Bireyler iki bölgede toplanır. Örnekleme karesi bir kümenin üzerindeyse bütün alana göre daha yüksek bir yoğunluk verebilir.",
  },
  {
    name: "Düzenli",
    points: [1, 3, 5, 7].flatMap(x => [1, 3, 5, 7].map(y => [x, y])),
    detail: "Bireyler yaklaşık eşit aralıkla yerleşir. Modelde dört karenin her birinde aynı sayıda birey vardır.",
  },
  {
    name: "Rastgele örnek",
    // Tekrarlanabilir örnek, tohum 145. Her eksen bağımsız seçildi.
    points: [[6.8, 6.31], [7.11, 0.23], [0.41, 2.65], [6.22, 5.41], [7.2, 7.03], [3.77, 4.08], [1.07, 6.5], [0.67, 2.62], [3.58, 4.81], [2.32, 3.24], [1.63, 2.66], [4.1, 0.51], [6.98, 6.72], [7.74, 4.54], [1.77, 3.54], [4.81, 3.69]],
    detail: "Bağımsız konumların bir örneğinde bazı noktalar yakın olabilir. Tek bir yakınlık, bireylerin birbirini çektiğini kanıtlamaz.",
  },
] as const;

export const habitatArea = 64;
export const sampleArea = 16;

export function inSample(x: number, y: number, sample: number) {
  return (x >= 4 ? 1 : 0) + (y >= 4 ? 2 : 0) + 1 === sample;
}

export function populationSample(caseIndex: number, sample: number) {
  const { points } = distributionCases[caseIndex];
  const count = points.filter(([x, y]) => inSample(x, y, sample)).length;
  return { count, localDensity: count / sampleArea, totalDensity: points.length / habitatArea };
}

const distributionTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yerleşim", "1. kare", "2. kare", "3. kare", "4. kare", "Toplam"],
  rows: distributionCases.map((example, index) => [
    example.name,
    ...[1, 2, 3, 4].map(sample => String(populationSample(index, sample).count)),
    String(example.points.length),
  ]),
};

export const populationDistributionSupplements = [
  {
    title: shorePopulationTitle,
    figureTitle: shorePopulationTitle,
    appendSection: true as const,
    paragraphs: ["Kayalık kıyı fotoğrafında denizyıldızlarının bir araya geldiği bölgeleri ara. Bir popülasyon çalışmasında yalnız seçtiğin türün bireylerini say. Aynı karede başka türler bulunabilir. Fotoğraftaki küme, kıyının tamamı için tek başına yeterli örnek değildir."],
    summary: "Bir popülasyonu sayarken önce türü, alanı ve gözlem zamanını belirle.",
  },
  {
    title: wolfPackTitle,
    figureTitle: wolfPackTitle,
    appendSection: true as const,
    paragraphs: ["Birlikte görülen kurtlar bir sürünün üyeleridir. Avlanma ve savunma sırasında bir araya gelebilirler. Sürü içindeki yakınlık bir fotoğrafta görülebilir. Bütün parkın popülasyonunu hesaplamak için farklı bölgeleri ve gözlem zamanlarını karşılaştırmak gerekir."],
    summary: "Bir sürü gözlemi kümelenmeye ipucu verir. Sürü sayısı, bölgenin tamamındaki birey sayısı değildir.",
  },
  {
    title: distributionSampleTitle,
    figureTitle: distributionSampleTitle,
    appendSection: true as const,
    table: distributionTable,
    paragraphs: ["Popülasyon büyüklüğü, belirli zaman ve alandaki toplam birey sayısıdır. Yoğunluk, bu sayının alana ya da su ortamında hacme bölünmesiyle bulunur. Dağılım, bireylerin nerelere yerleştiğini anlatır. Üç örnek 64 m² alanda 16 birey içerir. Karenin yerini değiştirip yerel yoğunluğun nasıl değiştiğini kontrol et.", "Kümeli dağılımda uygun alanlar ya da sürü davranışı bireyleri bir araya getirebilir. Düzenli dağılımda alan savunması veya bitkiler arası rekabet aralık oluşturabilir. Rastgele dağılım modelinde konumlar birbirinden bağımsızdır. Bir kareyi bütün alana genellemek yerine yayılmış örnekleme alanlarını karşılaştır."],
    summary: "Aynı büyüklük ve yoğunlukla farklı yerleşimler mümkündür. Örnekleme karesinin yeri tahmini etkiler.",
  },
];
