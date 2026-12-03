import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const dividedFloats = [
  { name: "P", total: 4, wet: 3 },
  { name: "R", total: 2, wet: 1 },
  { name: "S", total: 6, wet: 3 },
] as const;

export const dividedFloatsQuestion = {
  id: "sivilarin-kaldirma-bolmeli-yuzen-bloklar",
  prompt: txt("Aynı sıvıda serbest yüzen P, R ve S blokları kendi içinde homojendir. Çizimdeki her küçük bölmenin hacmi aynıdır. Bloklar birbirine ve kaba temas etmiyor. I. R, S’den daha yoğundur. II. P ile S’nin ağırlığı eşittir. III. P, S’den daha yoğundur. Hangi yargılar doğrudur?"),
  options: ["Yalnız I", "II ve III", "Yalnız II", "I ve III", "I, II ve III"].map(txt),
  answer: 1,
  hint: txt("Ağırlığı karşılaştırmak için su altında kalan bölmeleri say. Özkütle için bunu her bloğun kendi toplam bölme sayısına böl."),
  explanation: txt("P ve S, üçer eş hacimli bölmeleriyle sıvının yerini alır. Serbest dengede ağırlıkları eşittir. Batık oranları P’de 3/4, R’de 1/2 ve S’de 3/6 = 1/2. R ile S aynı özkütlede, P ikisinden daha yoğundur. II ve III doğrudur."),
  skill: "Yüzen blokta batık hacim ve özkütle oranı",
  guidance: {
    knowledge: ["Dış destek olmadan yüzen her blokta ağırlık, yer değiştirdiği sıvının ağırlığına eşittir."],
    strategy: "Çizimde su altında kalan bölme sayısı ile toplam bölme sayısını ayrı yaz. İki karşılaştırmanın paydası farklıdır.",
    steps: [
      "P’nin 4 bölmesinden 3’ü, R’nin 2 bölmesinden 1’i, S’nin 6 bölmesinden 3’ü sıvıda.",
      "P ve S üçer eş bölmenin hacmini yerinden eder. Aynı sıvıda kaldırmaları ve dolayısıyla ağırlıkları eşittir. II doğru.",
      "Batan paylar P için 3/4, R için 1/2, S için 3/6 = 1/2. Sıvı aynı olduğundan özkütle bu payla artar. I yanlış, III doğru. B seçeneği.",
    ],
    optionReasons: [
      "R ve S’nin batan hacim payı 1/2. R daha yoğun değildir.",
      "P ve S aynı sıvı hacmini yerinden eder. P’nin toplam hacmine göre batan oranı daha büyük.",
      "Ağırlıkların eşitliği doğru. P, 3/4 ile S’nin 1/2 oranından daha yoğun olduğu için III de doğru.",
      "I yanlış, çünkü R ve S’nin batan hacim payı eşit. Ayrıca II doğru.",
      "II ve III doğru. I, R ve S’nin aynı 1/2 oranına sahip olduğunu gözden kaçırıyor.",
    ],
    commonError: "Aynı ağırlık, aynı özkütle demek değildir. P ve S’nin toplam hacimleri farklıdır.",
    check: "P ve S’nin batan hacimleri eşit. Aynı ağırlığa sahip iki bloktan toplam hacmi daha küçük olan P daha yoğundur.",
  },
} satisfies Question;

const waterY = 115;
const height = 17;
const width = 29;
const floatGeometry: Extract<SourceQuestionFigureSpec, { kind: "geometry" }> = {
  kind: "geometry",
  title: "P, R ve S blokları aynı sıvıda yüzüyor",
  alt: "P’nin toplam dört eş hacimli bölmesinden üçü, R’nin iki bölmesinden biri, S’nin altı bölmesinden üçü kesikli yatay sıvı çizgisinin altında. Her blok sıvının yüzeyinde ve kaba değmiyor.",
  caption: "Kesikli çizgi sıvı yüzeyi. Her küçük bölmenin hacmi aynı.",
  viewBox: [0, -4, 330, 216],
  segments: [
    { from: [23, 93], to: [23, 193] }, { from: [23, 193], to: [309, 193] }, { from: [309, 193], to: [309, 93] },
    ...dividedFloats.flatMap(({ total, wet }, index) => {
      const left = 58 + index * 91;
      const top = waterY - (total - wet) * height;
      const bottom = waterY + wet * height;
      return [
        { from: [left, top] as const, to: [left, bottom] as const },
        { from: [left + width, top] as const, to: [left + width, bottom] as const },
        ...Array.from({ length: total + 1 }, (_, cell) => ({
          from: [left, top + cell * height] as const, to: [left + width, top + cell * height] as const,
        })),
      ];
    }),
    { from: [23, waterY], to: [309, waterY], dashed: true, emphasis: true },
  ],
  labels: dividedFloats.map(({ name, total, wet }, index) => ({ at: [58 + index * 91 + width / 2, waterY - (total - wet) * height - 10] as const, text: name })),
};

export const dividedFloatsFigures = {
  figure: floatGeometry,
  hintFigure: {
    kind: "math", title: "Yer değiştiren hacim ve batan oran", alt: "Ağırlık kaldırmaya eşit. Batan oran, batan hacmin toplam hacme bölümüdür.",
    expression: { kind: "fraction", numerator: { kind: "text", text: "Batan hacim" }, denominator: { kind: "text", text: "Toplam hacim" } },
  },
  stepFigures: [
    { kind: "table", title: "Sıvı çizgisinden hacimleri oku", alt: "Her blok için toplam bölme ve sıvıya giren bölme sayıları.", headers: ["Blok", "Batan", "Toplam"], rows: dividedFloats.map(({ name, wet, total }) => [name, String(wet), String(total)]) },
    { kind: "math", title: "P ve S eşit hacmi yerinden eder", alt: "P ve S üçer bölme sıvının yerini alır. Serbest dengede ağırlıkları eşit.", expression: { kind: "text", text: "Vᵦ(P) = Vᵦ(S) → G(P) = G(S)" } },
    { kind: "table", title: "Batan payı özkütleye bağla", alt: "P üç bölü dört, R bir bölü iki, S üç bölü altı. R ile S’nin oranları eşit.", headers: ["Blok", "Batan pay"], rows: dividedFloats.map(({ name, wet, total }) => [name, `${wet}/${total}`]) },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
