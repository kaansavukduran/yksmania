import type { GuideSection, WorkedExample } from "./guides/types";

export const particleStatesTitle = "Dört hâlde taneciklerin yerini ve yükünü izle";
export const phaseNames = ["Katı", "Sıvı", "Gaz", "Plazma"] as const;
export const argonNuclei = 12;
export const ionizedArgon = 4;

const stateRows = [
  ["Katı", "Tanecikler birbirine yakın, yerlerinin çevresinde titreşir.", "Belirli şekil ve hacim. Hacmi zor değişir."],
  ["Sıvı", "Tanecikler yakın kalırken komşuları değişebilir.", "Kendi hacmi vardır, kabın biçimini alır. Hacmi zor değişir."],
  ["Gaz", "Tanecikler aralıklı, kabın içinde yer değiştirir.", "Kabın hacmine yayılır. Sıkıştırılabilir."],
  ["Plazma", "İyon ve serbest elektronların hareketi önemlidir.", "Yük taşır ve elektrik alanına tepki verir."],
];
const table: NonNullable<GuideSection["table"]> = { layout: "table", headers: ["Hâl", "Tanecik davranışı", "Gözlenen özellik"], rows: stateRows };

const example: WorkedExample = {
  title: "Aynı çekirdekler, farklı yük taşıyıcıları",
  prompt: "Görselde 12 nötr Ar atomunun dördü birer elektron kaybediyor. Kaç nötr Ar, Ar⁺ ve serbest e⁻ görülür? Toplam yük nedir?",
  strategy: "Önce her kaybın bir Ar⁺ ve bir serbest elektron verdiğini yaz. Çekirdek sayısıyla yükü ayrı topla.",
  steps: [
    { label: "Çekirdekleri say", expression: "12 − 4 = 8 nötr Ar; 4 Ar⁺", explanation: "İyonlaşma çekirdeğin kimliğini veya sayısını değiştirmez." },
    { label: "Yükü topla", expression: "4×(+1) + 4×(−1) = 0", explanation: "İyon ve elektronlar hareket edebilir. Bütün örneğin toplam yükü sıfır kalır.", figureTitle: particleStatesTitle },
  ],
  answer: "8 nötr Ar, 4 Ar⁺ ve 4 serbest e⁻. Toplam yük 0.",
  check: "8+4 ile 12 argon çekirdeği korunur.",
  pitfall: "Elektronları çekirdek sayısına eklemek veya her plazmanın bütün atomlarını iyonlaşmış saymak.",
};

export const phaseParticleSupplement = {
  title: particleStatesTitle,
  figureTitle: particleStatesTitle,
  paragraphs: [
    "Dört görünümde de aynı sayıda argon çekirdeği kullanılır. İlk üçünde fark hareket ve yerleşimdir. Çizim tanecik aralığını anlatır, büyüklükleri ölçmek için kullanılmaz. Benzer koşullarda katı ve sıvı genelde gazdan daha yoğundur. Su donduğunda hacim artışı, katının her zaman sıvıdan daha yoğun olmadığını gösterir.",
    "Plazma görünümünde bazı atomlar serbest elektron verir. Örnekte dört Ar⁺ ve dört e⁻ görünür. Sıcak lav ve magma sırf sıcak oldukları için plazma sayılmaz. Yıldızlarda ve bazı elektrik boşalmalarında iyonlaşmış gaz görülür.",
  ],
  summary: "Katı, sıvı ve gazda tanecik yerleşimini karşılaştır. Plazmada serbest elektronları ve pozitif iyonları ayrı say. Lav genellikle kayaç eriyiğidir.",
  appendSection: true as const,
  table,
  examples: [example],
};
