import type { WorkedExample } from "./guides/types";

export const opposedMagnetTitle = "Ok olmadan N ve S kutupları ayırt edilir mi?";
export const opposedMagnetExampleTitle = "Orta noktada B sıfırsa kuvvet de sıfır mı?";
export const opposedMagnetCases = [
  { label: "Yön oku yok", left: null, right: null },
  { label: "N ve N", left: 1, right: 1 },
  { label: "S ve S", left: -1, right: -1 },
  { label: "N ve S", left: 1, right: -1 },
] as const;

export const magnetTipDistance = .88;
export const magnetOuterDistance = 2.8;

function contribution(x: number, y: number, strength: number) {
  const squared = x * x + y * y;
  const scale = strength / squared ** 1.5;
  return [x * scale, y * scale] as const;
}

export function opposedPoleField(left: number, right: number, y: number) {
  const parts = [
    contribution(magnetTipDistance, y, left),
    contribution(magnetOuterDistance, y, -left),
    contribution(-magnetTipDistance, y, right),
    contribution(-magnetOuterDistance, y, -right),
  ];
  return parts.reduce<readonly [number, number]>(([sumX, sumY], [x, y]) => [sumX + x, sumY + y], [0, 0]);
}

const example: WorkedExample = {
  title: opposedMagnetExampleTitle,
  prompt: "Özdeş iki çubuk mıknatısın N uçları karşılıklı ve P tam orta noktada. P’de toplam alan sıfır. İki mıknatısın birbirine uyguladığı kuvvet de sıfır mıdır?",
  strategy: "P noktasındaki alan toplamıyla her mıknatısa etkiyen kuvveti ayrı düşün.",
  steps: [
    { label: "Orta noktadaki alan", explanation: "Eşit büyüklükte zıt alan katkıları aynı P noktasında toplanır. P’de toplam B sıfırdır." },
    { label: "Mıknatısların kuvveti", explanation: "Her mıknatıs farklı konumdadır. N–N etkileşimi itmedir ve iki kuvvet farklı cisimlere uygulanır.", figureTitle: opposedMagnetExampleTitle },
  ],
  answer: "P’de alan sıfır. İki mıknatıs birbirini iter.",
  check: "P’ye test pusulası konulursa toplam B sıfırken ideal model tek yön seçmez. Mıknatıslar yine itişir.",
  pitfall: "Bir noktanın toplam alanını birbirinden ayrı iki mıknatısın kuvvetiyle karıştırma.",
};

export const opposedMagnetSupplement = {
  title: opposedMagnetTitle,
  figureTitle: opposedMagnetTitle,
  paragraphs: [
    "Demir tozları alanın çizgi doğrultusuna dizilir. Bu iki çubuk düzeninde çizgiler aralıkta birbirine bağlanmayıp iki yana açılıyorsa karşılıklı kutuplar aynı cinstir. Çizgilerde ok yokken bu şekilden ikisinin de N mi, ikisinin de S mi olduğu çıkmaz.",
    "Aynı desende oklar kutup uçlarından dışarı çıkıyorsa iki uç N, ikisine doğru giriyorsa iki uç S’dir. Karşılıklı zıt uçlarda aralıktaki dış alan N’den S’ye yönelir.",
    "P’yi simetri ekseni üzerinde kaydır. Alan oku iki eş çubuk için dört ideal kutup katkısından toplanır. Özdeş aynı iki kutbun arasında P tam orta noktadayken ok yoktur. Bu, mıknatıslar arasında kuvvet olmadığı anlamına gelmez.",
  ],
  summary: "Yalnız çizgi biçimi aynı kutupların türünü ayırmaz. Oklar dışarıysa N–N, içeriye ise S–S. Zıt uçlarda dış ok N’den S’ye.",
  examples: [example],
  appendSection: true as const,
};
