import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const overflowComparisonGiven = [
  { block: "K", displacedMillilitres: 250, increase: 6 },
  { block: "L", displacedMillilitres: 250, increase: 0 },
] as const;

export function overflowComparisonForces(displacedMillilitres: number, increase: number) {
  const buoyancy = displacedMillilitres / 1000 * 10;
  return { buoyancy, weight: buoyancy + increase, support: increase };
}

export const overflowComparisonQuestion = {
  id: "sivilarin-kaldirma-tasan-su-terazi-farki",
  prompt: txt("Taşma ağzına kadar su dolu iki özdeş kap ayrı terazilerde. Suda çözünmeyen K ve L blokları sırayla kendi kabına bırakılıp dengeleniyor. Taşan su terazinin dışına gidiyor. Bloklar dışarıdan tutulmuyor. Suyun özkütlesi 1 kg/L ve g = 10 m/s². Tablodaki ölçümlere göre hangisi kesin doğrudur?"),
  options: [
    "K ve L’nin ağırlıkları eşittir.",
    "Kaldırma kuvveti L’de daha büyüktür.",
    "K’nin ağırlığı kaldırma kuvvetinden 6 N büyüktür.",
    "L’nin özkütlesi kesinlikle suyunkinden küçüktür.",
    "K’nin toplam hacmi L’ninkinden büyük olmalıdır.",
  ].map(txt),
  answer: 2,
  hint: txt("Terazinin üstünde kalanlara bak. Blok eklenirken taşan su teraziden eksilir. İki kap için bu farkı ayrı yaz."),
  explanation: txt("Her blok 250 mL su taşırdığından iki kaldırma kuvveti de 2,5 N. Terazi artışı, bloğun ağırlığından taşan suyun ağırlığı çıkarılarak bulunur. Bu yüzden K’nin ağırlığı 8,5 N, L’ninki 2,5 N. K’nin ağırlığı kaldırmasından 6 N büyüktür. Doğru C."),
  skill: "Kaldırma kuvveti ve taşırma kabında terazi farkı",
  guidance: {
    knowledge: ["Taşan suyun ağırlığı, bloğa etki eden kaldırmanın büyüklüğüne eşittir. Terazinin dışına çıkan su, son tartıya dahil değildir."],
    strategy: "Önce ortak kaldırmayı bul. Sonra terazi artışıyla bloğun ağırlığını ayrı hesapla.",
    steps: [
      "250 mL = 0,25 L. Her blok 0,25 kg su taşır. Taşan suyun ağırlığı 0,25 × 10 = 2,5 N ve iki kaldırma da 2,5 N.",
      "K kabında terazi 6 N artıyor: Gₖ − 2,5 = 6 N ve Gₖ = 8,5 N. L’de artış sıfır: Gₗ = 2,5 N.",
      "K’de ağırlık ile kaldırma arasında 6 N fark var. Dengedeki bloğa kabın tabanı bu fark kadar yukarı destek uygular. C doğru. L’de ağırlık ve kaldırma eşit, ancak toplam hacim bilinmiyor.",
    ],
    optionReasons: [
      "K kabının tartısı 6 N artıyor, L’ninki değişmiyor. Ortak su kaybıyla blokların ağırlıkları 8,5 ve 2,5 N çıkar.",
      "Taşan su hacmi ve sıvı özkütlesi eşit olduğundan iki kaldırma da 2,5 N.",
      "Eklenen ağırlıktan 2,5 N su kaybı çıkarılınca 6 N kalır. K’nin ağırlığı kaldırmasından 6 N büyüktür.",
      "L’nin ağırlığı kaldırmaya eşit. Kısmen yüzüyor olabileceği gibi suyla eşit yoğunlukta, tamamen batık ve askıda da kalabilir.",
      "Ölçülen hacim yalnız batan hacimdir. L’nin sıvı dışında kalan hacmi bulunmadan iki toplam hacim sıralanamaz.",
    ],
    commonError: "Terazi artışını doğrudan kaldırma kuvveti sanma. Artış, eklenen ile taşan ağırlıkların farkıdır.",
    check: "K’de 2,5 N kaldırma ve 6 N taban tepkisi toplamı 8,5 N ağırlığı dengeler. L’de kaldırma tek başına ağırlığa eşittir.",
  },
} satisfies Question;

export const overflowComparisonFigures = {
  figure: {
    kind: "table", title: "İki kabın ölçümleri", alt: "K ve L için taşan su hacmi ile kap terazisindeki artış. Taşan su terazinin dışında.",
    headers: ["Blok", "Taşan su", "Tartı artışı"], rows: overflowComparisonGiven.map((row) => [row.block, `${row.displacedMillilitres} mL`, `${row.increase} N`]),
  },
  hintFigure: {
    kind: "math", title: "Teraziye giren ve teraziden çıkan", alt: "Tartı artışı bloğun ağırlığı eksi taşan suyun ağırlığıdır.",
    expression: { kind: "text", text: "Δtartı = G(blok) − G(taşan su)" },
  },
  stepFigures: [
    { kind: "math", title: "İki kapta aynı kaldırma", alt: "250 mililitre suyun ağırlığı 2,5 newton; iki kaldırma kuvveti eşit.", expression: { kind: "text", text: "Fk(K) = Fk(L) = 0,25 × 10 = 2,5 N" } },
    { kind: "table", title: "Terazi farkını ağırlığa ekle", alt: "K 8,5 newton, L 2,5 newton ağırlıkta. Her ikisinin kaldırması 2,5 newton.", headers: ["Blok", "Kaldırma", "Ağırlık"], rows: [["K", "2,5 N", "8,5 N"], ["L", "2,5 N", "2,5 N"]] },
    { kind: "math", title: "K’nin eksik kalan yukarı kuvveti", alt: "K’nin ağırlığı eksi kaldırması 6 newton. Dengede taban yukarı 6 newton uygular.", expression: { kind: "text", text: "N = 8,5 − 2,5 = 6 N" } },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
