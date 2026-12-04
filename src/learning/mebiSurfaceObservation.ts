import type { WorkedExample } from "./guides/types";

export const orbitalWaterTitle = "Mikroçekimde serbest su damlası";
export const paperclipPhotoTitle = "Su yüzeyinde duran ataş";
export const surfaceForceTitle = "Ataşın iki yanında yüzey gerilimi";
export const surfaceForceSolutionTitle = "Yüzey kuvvetinin düşey bileşeni";

export const edgeLengthM = .025;
export const waterTensionNPerM = .072;
export const surfaceAngles = [15, 30, 45] as const;

export function verticalSurfaceForce(angle: number) {
  return 2 * waterTensionNPerM * edgeLengthM * Math.sin(angle * Math.PI / 180);
}

export const surfaceObservationSupplements = [
  {
    title: orbitalWaterTitle,
    figureTitle: orbitalWaterTitle,
    paragraphs: [
      "Uluslararası Uzay İstasyonu’nda Nicole Mann’ın yüzü serbest bir su damlasının içinden görülüyor. Damla yaklaşık küresel. Yüzey gerilimi, aynı hacimde daha küçük yüzey alanına ulaşma eğilimi oluşturur.",
      "İstasyon, damla ve astronot Dünya’nın çekim alanında birlikte serbest düşüştedir. Bu nedenle istasyon içinde ağırlıksızlığa yakın bir durum gözlenir. Dünya’nın çekiminin orada ortadan kalktığı sonucu çıkmaz.",
    ],
    summary: "Serbest düşüş, istasyon içinde ağırlıksızlığa yakın bir ortam oluşturur. Serbest su damlası yaklaşık küreseldir.",
    appendSection: true as const,
  },
  {
    title: paperclipPhotoTitle,
    figureTitle: paperclipPhotoTitle,
    paragraphs: [
      "Ataşın çevresinde su yüzeyi şekil değiştiriyor. Su, ataşın kısmen yer değiştirdiği hacimden dolayı kaldırma kuvveti uygular. Yüzey geriliminin düşey bileşeni de desteğe katkı verebilir.",
      "Ataşın durması, metalin yoğunluğunun sudan düşük olduğunu göstermez. Koşullar değişip temas çizgisi bozulduğunda ataş batabilir.",
    ],
    summary: "Yüzeyin eğildiği yerde gerilimin düşey bileşeni ataşı destekleyebilir.",
    appendSection: true as const,
  },
];

const surfaceExample: WorkedExample = {
  title: "İki temas kenarının yukarı desteğini hesapla",
  prompt: "Modelde suyun yüzey gerilimi 0,072 N/m. İki temas kenarının her biri 2,5 cm ve yüzey yatayla 30° yapıyor. Bu iki kenarın toplam düşey yüzey kuvveti kaç N?",
  strategy: "Her kenarda γL kuvvetini bul. Yataydan ölçülen açıyla düşey bileşen için sinüs kullan.",
  steps: [
    { label: "Uzunluğu dönüştür", expression: "2,5 cm = 0,025 m", explanation: "Yüzey gerilimi N/m olduğu için temas uzunluğu metre olmalı." },
    { label: "Düşey bileşenleri topla", expression: "2 × 0,072 × 0,025 × sin30° = 0,0018 N", explanation: "İki tarafın yatay bileşenleri ters yönlü, düşey bileşenleri yukarı yönlüdür.", figureTitle: surfaceForceSolutionTitle },
  ],
  answer: "İki kenarın toplam düşey gerilim kuvveti 0,0018 N.",
  check: "N/m ile m çarpılınca N kalır. Her iki taraf aynı büyüklükte olduğundan düşey kuvvet bir kenarın iki katıdır.",
  pitfall: "Açı yataydan verildiğinde kosinüsü kullanmak veya 2,5 sayısını doğrudan metre gibi yazmak.",
};

export const surfaceForceSupplement = {
  title: surfaceForceTitle,
  figureTitle: surfaceForceTitle,
  paragraphs: [
    "Su yüzeyindeki moleküller, sıvının içindekilerle aynı komşuluk koşullarına sahip değildir. Yüzey alanını büyütmek için enerji gerekir. Yüzey gerilimi, birim uzunluk başına kuvvet olarak N/m ile de yazılır.",
    "Şekil iki karşı kenarın kesitini gösterir. Yüzey, ataşa temas ettiği iki noktada teğet doğrultuda çeker. Bu ideal modelde yüzey simetrik olduğundan yatay bileşenler birbirini dengeler, düşey bileşenler toplanır. Ataşın ağırlığını dengelemede kaldırma kuvveti ayrıca hesaba katılabilir.",
  ],
  summary: "İki eş temas kenarında F↑ = 2γL sinθ. θ, yüzey teğetinin yatayla açısıdır.",
  appendSection: true as const,
  examples: [surfaceExample],
};
