import { choose } from "./countingDepth200";
import { fmt, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const binomialHistoryTitle = "Aynı katsayının üç kullanımı";

const firstParent = 1;
const secondParent = 2;
const superscript = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶"];
const labelRow = (n: number, height: number, highlighted: readonly number[], tone: Tone) =>
  Array.from({ length: n + 1 }, (_, r) =>
    txt(v(r - n / 2, height), String(choose(n, r)), "c", {
      tone: highlighted.includes(r) ? tone : "muted",
      bold: highlighted.includes(r),
    }),
  );

export const binomialHistoryFigure: FigureDef = {
  caption: "Üst satırdaki iki sayı aşağıdaki seçili katsayıyı verir. Satırı değiştir ve aynı sayıyı üç örnekte oku.",
  alt: "Binom katsayılarının art arda iki satırı. Üstte işaretli iki komşudan alttaki katsayıya çizgi iner. Seçili katsayı iki yer seçme sayısıdır.",
  param: { label: "Satır numarası n", min: 3, max: 6, step: 1, init: 4 },
  steps: ["Hecelerin yerlerini say", "Açılımda terimi say", "Kuvvet hesabını denetle"],
  draw: (n, step) => {
    const upper = n - 1;
    const total = choose(n, 2);
    const target = secondParent - n / 2;
    const fromLeft = choose(upper, firstParent);
    const fromRight = choose(upper, secondParent);
    const power = n - 2;
    const aTerm = power === 1 ? "a" : `a${superscript[power]}`;
    const numericalTerm = total * 10 ** power * 2 ** 2;
    const uses = [
      `${n} hece yerinden uzun olacak ikisini seç. ${total} farklı diziliş çıkar.`,
      `(a + b)${superscript[n]} açılımında ${aTerm}b² terimi ${total} kez oluşur.`,
      `(10 + 2)${superscript[n]} içinde 2’yi iki kez seçen terim ${total} · 10${superscript[power]} · 2² = ${fmt(numericalTerm, 0)} olur.`,
    ];
    return {
      els: [
        seg(v(firstParent - upper / 2, 1.5), v(target, 0.3), { tone: "b" }),
        seg(v(secondParent - upper / 2, 1.5), v(target, 0.3), { tone: "b" }),
        ...labelRow(upper, 1.8, [firstParent, secondParent], "b"),
        ...labelRow(n, 0, [secondParent], "a"),
      ],
      readout: [`C(${n}, 2) = ${fromLeft} + ${fromRight} = ${total}.`, uses[step]],
    };
  },
};

export const binomialHistorySupplement = {
  title: binomialHistoryTitle,
  figureTitle: binomialHistoryTitle,
  appendSection: true as const,
  paragraphs: [
    "Hint şiir ölçüsü çalışmalarında kısa ve uzun hecelerin dizilişleri sayıldı. Halāyudha, Piṅgala’nın metnini açıklarken Meru düzeniyle aynı toplama kuralını anlattı. Örneğin dört hece yerinden iki uzun hece seçmenin altı yolu var.",
    "Çin’de Yang Hui, Jia Xian’dan aktardığı üçgen düzenini yayımladı. Üstteki iki komşuyu toplayarak alt sıradaki katsayıya ulaşabilirsin. Aynı sayılar iki terimli kuvvetleri açarken kaç terimin birleştiğini gösterir.",
    "Ömer Hayyam’ın kök bulmaya ilişkin aritmetik eseri günümüze ulaşmadı. Matematik tarihi çalışmaları bu yöntemi binom katsayılarıyla ilişkilendirir. Çizimdeki kuvvet örneği bugünkü gösterimle hazırlanmış bir uygulamadır. Pascal, üçgenin özelliklerini ve kullanımlarını aritmetik üçgen incelemesinde düzenledi. Kitap 1665’te yayımlandı.",
  ],
  table: {
    layout: "table" as const,
    headers: ["Matematik geleneği", "Üçgenin bağlandığı çalışma"],
    rows: [
      ["Hint", "Halāyudha’nın Piṅgala üzerine şerhinde hece dizilişleri ve Meru düzeni"],
      ["Çin", "Yang Hui’nin aktardığı Jia Xian katsayı düzeni ve kuvvet hesapları"],
      ["İslam matematiği", "Ömer Hayyam’ın kök hesabıyla ilişkilendirilen binom katsayıları"],
      ["Fransa", "Pascal’ın aritmetik üçgen üzerine sistemli incelemesi"],
    ],
  },
  summary: "C(4,2) = 3 + 3 = 6. Bu sayı hem iki uzun hecenin yerlerini hem (a + b)⁴’teki a²b² terimlerinin sayısını verir. Katsayı düzeni farklı matematik geleneklerinde kullanıldı.",
  examples: [{
    title: "Dört yerde iki seçim",
    prompt: "Dört hecenin tam ikisi uzun olacak. Kaç diziliş var? Bu sayı (a + b)⁴ açılımında hangi terimin katsayısı?",
    strategy: "Son hecenin kısa veya uzun oluşuna göre iki ayrı durum say.",
    steps: [
      { label: "Son hece kısa", expression: "C(3,2) = 3", explanation: "İki uzun heceyi öteki üç yerden seç." },
      { label: "Son hece uzun", expression: "C(3,1) = 3", explanation: "İkinci uzun heceyi öteki üç yerden seç. Üstteki iki komşu, bu iki ayrı durumu sayar.", figureTitle: binomialHistoryTitle },
      { label: "Açılımla ilişkilendir", expression: "C(4,2) = 3 + 3 = 6", explanation: "Dört parantezin ikisinden b, öteki ikisinden a seçilince a²b² oluşur." },
    ],
    answer: "Altı diziliş vardır. (a + b)⁴’te a²b² teriminin katsayısı 6’dır.",
    check: "Uzun yer çiftleri 12, 13, 14, 23, 24 ve 34’tür.",
    pitfall: "Aynı iki konumu farklı sırada seçmek yeni bir diziliş oluşturmaz.",
  }],
};
