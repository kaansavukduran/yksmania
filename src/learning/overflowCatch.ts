import type { WorkedExample } from "./guides/types";

export const overflowCatchTitle = "Bloğu geri çekince su nereye gider?";
export const dipStops = [
  { cm: 0, label: "Yüzeye getir" },
  { cm: 5, label: "Yarıya kadar" },
  { cm: 10, label: "Tam batır" },
  { cm: 14, label: "Daha derine" },
];
const side = 10; // cm, a cube
const tankArea = 400; // cm²
const weight = 16; // N
const waterWeightPerLitre = 10; // N/L

// Depth runs from the current water surface to the lower face of the block.
export function overflowCatch(depth: number, previousMl = 0) {
  if (!Number.isInteger(depth) || depth < 0 || depth > 14 ||
      !Number.isInteger(previousMl) || previousMl < 0 || previousMl > side ** 3) throw new RangeError("DIP_RANGE");
  const wet = Math.min(side, depth);
  const displaced = wet * side ** 2;
  const caught = Math.max(previousMl, displaced);
  const drop = (caught - displaced) / tankArea;
  const lift = displaced * waterWeightPerLitre / 1000;
  const tension = weight - lift;
  const lower = depth * side ** 2 * waterWeightPerLitre / 1000;
  const upper = lower - lift;
  const note = caught > displaced
    ? "Taşan su yan kapta kaldı. Ana kaptaki seviye düştü. Kaldırmayı şu anda su içinde kalan hacim belirler."
    : depth > side ? "Tam batma anına göre iki yüzdeki basınç kuvveti de daha büyük. Farkları aynı olduğu için dinamometre aynı değeri gösterir."
    : depth === side ? "Bütün blok su içinde. Biraz daha indirince iki yüzdeki oklara ve dinamometreye bak."
    : depth ? "Su, bloğun ağırlığının bir bölümünü taşıyor. Suya giren her yeni dilimle ipin gerilmesi azalıyor."
    : "Blok suya henüz girmedi. Ağırlığının tamamını ip taşıyor.";
  return { depth, wet, displaced, caught, drop, weight, lift, tension, lower, upper, note };
}

export const probeQuestion = {
  prompt: "Dinamometreye bağlı bir metal silindir durgun suda tamamen batık. Tabana değdirmeden daha derine indirip bekletiyorsun. Suyun yoğunluğu sabit. Dinamometre ne gösterir?",
  options: [
    { text: "Daha küçük kuvvet", why: "Alt yüzdeki basınç artar ama üst yüzdeki de aynı miktarda artar. Kaldırma büyümez." },
    { text: "Aynı kuvvet", why: "Silindirin batık hacmi değişmedi. Su aynı kaldırma kuvvetini uyguladığı için ipteki gerilme aynı kaldı." },
    { text: "Daha büyük kuvvet", why: "Derine inmek silindirin ağırlığını artırmaz. Hacmi ve sıvının yoğunluğu da sabit." },
  ],
  correct: 1,
} as const;

const returnExample: WorkedExample = {
  title: "Yan kap doluyken blok yarı batık",
  scopeNote: "Ek pratik",
  prompt: "Çıkış ağzına kadar dolu bir kaba, dinamometreye bağlı bir blok tamamen batırılıyor. Sonra blok yarıya kadar geri çekiliyor. Yan kaptaki su değişmeden dinamometre neden daha büyük bir değer gösteriyor?",
  strategy: "Yan kapta biriken suyla bloğun şu anda yerini değiştirdiği suyu ayrı izle.",
  steps: [
    { label: "Tam batır", explanation: "Blok bütünüyle suya girince hacmi kadar su yan kaba taşar." },
    { label: "Yarıya çek", explanation: "Yan kaptaki su geri akmaz. Ana kaptaki su düzeyi çıkış ağzının altına iner." },
    { label: "İpin payını bul", explanation: "Daha küçük bir hacim su içinde kalınca kaldırma azalır. Aynı ağırlığı dengelemek için ip daha çok çeker." },
  ],
  answer: "Yan kaptaki miktar aynı kalır, dinamometrenin gösterdiği kuvvet artar.",
  check: "Blok tümüyle çıkarıldığında dinamometre yeniden ağırlığı gösterir. Yan kapta hâlâ su vardır.",
  pitfall: "İlk taşmadan sonra yan kaptaki toplam suyu her anki batık hacim sanmak.",
};

export const overflowCatchSupplement = {
  title: overflowCatchTitle, figureTitle: overflowCatchTitle, appendSection: true as const,
  paragraphs: [
    "Dinamometreye bağlı, su almayan bir küpü önce yarıya kadar, sonra bütünüyle batır. Kabı yeniden doldurmadan küpü yarıya kadar geri çek. İki yarı batık konumda yan kaptaki su miktarı mı, dinamometrenin gösterdiği kuvvet mi aynı kalır?",
    "Küp dururken ip ve su birlikte ağırlığı dengeler. Suya giren hacim arttıkça kaldırma kuvveti büyür, gerilme azalır. Üst ve alt yüzdeki basınç kuvvetlerinin farkı kaldırma kuvvetini verir.",
  ],
  examples: [returnExample],
  summary: "Dinamometre gerilmeyi ölçer. Küp dengedeyken gerilme ile kaldırma kuvvetinin toplamı ağırlığa eşittir. Yan kap taşan suyu biriktirir. Blok geri çekilince bu su geri dönmez.",
};
