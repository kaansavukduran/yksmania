import type { WorkedExample } from "./guides/types";

export const atomRowsTitle = "İki tarafta da 18 atom varsa denk mi?";
export const firstCount = [3, 1, 2, 2] as const;
const symbols = ["Na", "H", "C", "O"] as const;
export const substances = [
  { formula: "NaHCO₃", name: "sodyum hidrojen karbonat", counts: [1,1,1,3] },
  { formula: "Na₂CO₃", name: "sodyum karbonat", counts: [2,0,1,3] },
  { formula: "CO₂", name: "karbondioksit", counts: [0,0,1,2] },
  { formula: "H₂O", name: "su", counts: [0,2,0,1] },
] as const;

export function atomRows(factors: readonly number[]) {
  if (factors.length !== 4 || !Array.from(factors).every(n => Number.isInteger(n) && n >= 1 && n <= 4))
    throw new RangeError("Dört katsayının her biri 1 ile 4 arasında bir tam sayı olmalı.");
  const rows = symbols.map((symbol, i) => {
    const [left, ...products] = substances.map(({ counts }, j) => counts[i]*factors[j]);
    const right = products.reduce((n, k) => n + k, 0);
    const both = Math.min(left, right);
    const note = left === right ? "" : symbol + " " + (left > right ? "solda" : "sağda") + " " + Math.abs(left-right) + " fazla.";
    return { symbol, left, right, both, note };
  });
  const lhs = rows.reduce((sum, r) => sum + r.left, 0);
  const rhs = rows.reduce((sum, r) => sum + r.right, 0);
  const mismatch = rows.filter(r => r.note);
  const balanced = !mismatch.length;
  const [input, ...outputs] = substances.map(({ formula }, j) => (factors[j] === 1 ? "" : factors[j] + " ") + formula);
  const equation = input + " → " + outputs.join(" + ");
  // Each product has the same coefficient when balanced. It is the common divisor.
  const divisor = balanced ? factors[1] : 1;
  const verdict = balanced
    ? divisor === 1 ? "Denk. Katsayılar en küçük tam sayılar." : "Denk. Tüm katsayıları " + divisor + "’ye bölerek sadeleştirebilirsin."
    : (lhs === rhs ? "Toplamlar eşit ama element sayımları farklı. " : "Sayılar henüz eşleşmedi. ") +
      mismatch.map(r => r.note).join(" ");
  const oxygen = "Ürünlerde O sayısı " + factors[1] + " × 3 + " + factors[2] + " × 2 + " + factors[3] + " × 1 = " + rows[3].right + ".";
  return { rows, lhs, rhs, equation, balanced, verdict, oxygen };
}

const example: WorkedExample = {
  title: "Yemek sodası ısınınca atomları nereye gider?",
  prompt: "Sodyum hidrojen karbonat ısıtıldığında sodyum karbonat, karbondioksit ve su buharına ayrışır. 3 NaHCO₃ → Na₂CO₃ + 2 CO₂ + 2 H₂O taslağında iki yanda da 18 atom var. En küçük tam sayılarla nasıl denkleştirirsin?",
  strategy: "Her elemente ayrı satır aç. Na ve H için bir fazlanın öteki satırdaki bir eksiği kapatıp kapatmadığını kontrol et.",
  steps: [
    { label: "Taslağı denetle", expression: "Na 3 ≠ 2, H 3 ≠ 4", explanation: "Solda bir Na, sağda bir H fazla. Karbon ve oksijen sayıları tutsa bile sodyum yerine hidrojen sayamazsın." },
    { label: "Sodyumdan başla", expression: "2 NaHCO₃ → Na₂CO₃ + …", explanation: "Bir Na₂CO₃ için iki Na gerekir. Solda iki NaHCO₃ alırsan iki H ve iki C de gelir." },
    { label: "H ve C’yi eşitle", expression: "2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O", explanation: "İki H bir suya yeter. İki C’nin biri karbonatta, öteki bir CO₂ içinde." },
    { label: "Oksijeni say", expression: "2 × 3 = 3 + 2 + 1", explanation: "O atomlarının sayısı da her iki tarafta altı oldu." },
  ],
  answer: "Sırayla 2, 1, 1, 1. Her iki tarafta 2 Na, 2 H, 2 C ve 6 O bulunur.",
  check: "4, 2, 2, 2 ile de atom sayıları eşleşir. Tüm katsayıları ikiye bölünce aynı en küçük orana dönersin.",
  pitfall: "Toplam atom sayısı tutunca her elementin sayısının da tuttuğunu sanmak.",
};

export const atomRowsSupplement = {
  title: atomRowsTitle, figureTitle: atomRowsTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Yemek sodası (NaHCO₃) ısıtılınca sodyum karbonat (Na₂CO₃), karbondioksit (CO₂) ve su buharı (H₂O) oluşur. Solda giren madde, sağda ürünler var. İlk denemede iki tarafta da 18 atom sayacaksın. Sodyum ve hidrojen satırlarındaki boş daireleri karşılaştır.",
    "Formülün önündeki sayı katsayıdır. Katsayıyı değiştirince bütün formülü çoğaltırsın. Örneğin 2 NaHCO₃ içinde 2 Na, 2 H, 2 C ve 6 O sayarsın. O’nun sağ altındaki 3’ü değiştirmek ise başka bir formül yazmak olur.",
    "Önce sağdaki Na₂CO₃ katsayısını 1 tutup Na satırını eşitle. Sonra H ve C satırlarını düzelt. Oksijen üç üründe de bulunduğu için en son hepsinden gelen O atomlarını topla.",
  ],
  summary: "Her elementi kendi satırında say. Bir formülün önündeki katsayı bütün atom sayılarını çarpar. Yemek sodasının ayrışmasında ürünlere geçen O atomlarını sayarken sodyum karbonattan 3, karbondioksitten 2, sudan 1 gelir.",
};
