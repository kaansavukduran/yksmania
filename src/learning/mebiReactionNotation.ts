import type { GuideSection, WorkedExample } from "./guides/types";

export const reactionNotationTitle = "Denklem bir olayın dilidir";
export const protonTransferTitle = "Asit-bazda proton aktarımını ara";

export const reactionNotationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İşaret veya konum", "Nasıl okunur?", "Neyi sayacaksın?"],
  rows: [
    ["Sol ve sağ", "Girenler solda, ürünler sağda", "Her iki tarafta her elementi say."],
    ["→ ve ⇌", "Gösterilen yön veya iki yönlü denge", "Dinamik dengede ileri ve geri hızlar eşittir."],
    ["(k), (s), (g), (suda)", "Katı, sıvı, gaz, sulu ortam", "Gaz hesabına gaz türlerini al."],
    ["Okun üstündeki Δ", "Isıtma koşulu", "Δ bir reaktif veya katsayı değildir."],
    ["Formülün başındaki katsayı", "Göreli tanecik ya da mol miktarı", "Katsayı bütün formülü çarpar."],
    ["Formüldeki alt indis", "Bir birimin atom bileşimi", "Denkleştirme için madde formülünü değiştirme."],
  ],
};

export const phaseReadings = [
  { label: "Su buharı", water: "2 H₂O(g)", phases: "Tek gaz fazı", note: "Girenler ve gösterilen ürünlerin tamamı gaz hâlindedir." },
  { label: "Sıvı su", water: "2 H₂O(s)", phases: "Gaz ve sıvı", note: "CO₂ gazı ile sıvı su ayrı fazlardır. Burada suyun son hâli değişti. Atomlar aynı sayıda kalır." },
] as const;

export const phaseReadingExample: WorkedExample = {
  title: "Aynı formül, farklı gaz hacmi hesabı",
  prompt: "1 mol CH₄(g) ile 2 mol O₂(g) bütünüyle tepkimeye giriyor. Çıkışta CO₂(g) ve H₂O(s) var. Ürünün kaç molü gaz fazındadır?",
  strategy: "Her ürünün katsayısını ve hâl etiketini birlikte oku.",
  steps: [
    { label: "Ürün miktarları", explanation: "1 mol CO₂ ve 2 mol H₂O oluşur." },
    { label: "Fazı uygula", explanation: "CO₂’nin (g) etiketi var. H₂O (s) sıvıdır. Bu durumda gaz miktarı yalnız 1 mol CO₂’dir.", figureTitle: reactionNotationTitle },
  ],
  answer: "Üründe 1 mol gaz vardır.",
  check: "Sıvı su da ürünün toplam madde miktarına katılır. Gaz hacmi hesabına sıvı su katılmaz.",
  pitfall: "Her ürün katsayısını, hâl etiketlerini okumadan gaz molüne eklemek.",
};

export const protonTransfers = [
  { label: "Sulu ortam", acid: "H₃O⁺", base: "OH⁻", products: "2 H₂O", note: "H₃O⁺ bir proton verince H₂O olur. OH⁻ o protonu alınca ikinci H₂O oluşur. Net yük iki tarafta da sıfırdır." },
  { label: "Su oluşmayan örnek", acid: "HCl(g)", base: "NH₃(g)", products: "NH₄Cl(k)", note: "NH₃ proton alarak NH₄⁺ verir. Cl⁻ ile iyonik tuz oluşur. Denklem su ürünü içermez." },
] as const;

export const protonTransferTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Örnek", "Proton veren", "Proton alan", "Net ürün"],
  rows: protonTransfers.map(({ label, acid, base, products }) => [label, acid, base, products]),
};
