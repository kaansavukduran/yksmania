import { add, dist, fmt, mid, poly, seg, sub, v, type FigureDef, type V } from "./sectionFigures/figureKit";

export const quadrilateralReassemblyTitle = "İki üçgenle kareden paralelkenara";

const side = 6;
const A = v(0, 0), B = v(side, 0), C = v(side, side), D = v(0, side);
const pivot = mid(B, C);
const translate = (point: V) => add(point, v(9, 0));
const turn = (point: V) => add(pivot, sub(pivot, point));
const E = turn(A);
const area = side * side;
const squarePerimeter = 4 * side;
const parallelogramPerimeter = 2 * (dist(A, B) + dist(A, C));

export const quadrilateralReassemblyFigure: FigureDef = {
  caption: "Solda kareyi köşegeninden ayır. Sağda aynı iki eş üçgeni birer dik kenarları boyunca birleştir.",
  alt: "Solda iki dik üçgene ayrılan kare, sağda aynı boyuttaki iki dik üçgenden kurulan paralelkenar. İki düzen aynı ölçekte çizilmiştir.",
  steps: ["Köşegenden katla ve ayır", "Parçaları dik kenar boyunca birleştir"],
  draw: (_value, step) => ({
    els: [
      poly([A, B, C], { fill: "a" }),
      poly([A, C, D], { fill: "b" }),
      seg(A, C, { tone: step === 0 ? "ink" : "muted", dash: true, bold: step === 0 }),
      poly([A, B, C].map(translate), { fill: "a" }),
      poly([E, C, B].map(translate), { fill: "b" }),
      seg(translate(B), translate(C), { tone: step === 1 ? "ink" : "muted", dash: true, bold: step === 1 }),
    ],
    readout: step === 0
      ? [`Solda kare. Her üçgen ${area / 2} cm². Toplam alan ${area} cm².`, `Karenin çevresi ${squarePerimeter} cm.`]
      : [`Sağda paralelkenar. İki üçgenin toplam alanı ${area} cm².`, `Paralelkenarın çevresi yaklaşık ${fmt(parallelogramPerimeter, 2)} cm.`],
  }),
};

export const quadrilateralReassemblySupplement = {
  title: quadrilateralReassemblyTitle,
  figureTitle: quadrilateralReassemblyTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir kenarı 6 cm olan kareyi köşegeninden katla. İki yarı üst üste gelir. Kâğıdı açıp kat çizgisinden ayırınca eş iki dik üçgen elde edersin. Her parça 18 cm²’dir.",
    "İki parçayı karşı yönlere bakacak biçimde birer dik kenarları boyunca yan yana getir. Dıştaki karşılıklı kenarlar paraleldir. Parçalar üst üste gelmediği ve arada boşluk kalmadığı için yeni paralelkenarın alanı yine 36 cm²’dir. Karenin köşegeni şimdi dış kenardır. Çevreyi hesaplarken yalnız dışarıda kalan kenarları topla.",
  ],
  summary: "Aynı iki üçgen kare ve paralelkenar oluşturur. Alan 36 cm² kalır. Karenin çevresi 24 cm, paralelkenarın çevresi 12 + 12√2 cm’dir.",
  examples: [{
    title: "Aynı parçalarla çevre neden değişir?",
    prompt: "6 cm kenarlı kareyi köşegeninden ikiye ayır. Çizimdeki gibi iki parçayı dik kenarlarından birleştir. Yeni paralelkenarın çevresi nedir?",
    strategy: "Önce hangi kenarların dış sınırda kaldığını belirle.",
    steps: [
      { label: "Yeni sınırı izle", explanation: "Her parçanın bir dik kenarı içeride kalır. Diğer 6 cm’lik kenar ve köşegen, dış sınırın parçasıdır.", figureTitle: quadrilateralReassemblyTitle },
      { label: "Köşegeni bul", explanation: "Karede köşegen, iki dik kenarı 6 cm olan üçgenin hipotenüsüdür.", expression: "√(6² + 6²) = 6√2 cm" },
      { label: "Dört kenarı topla", explanation: "Paralelkenarın sınırında 6 cm’lik iki kenar ve 6√2 cm’lik iki kenar bulunur.", expression: "2 · 6 + 2 · 6√2 = 12 + 12√2 cm" },
    ],
    answer: "12 + 12√2 cm",
    check: "Bu yaklaşık 28,97 cm’dir. Kullanılan parçaların toplam alanı 36 cm² kalır.",
    pitfall: "Parçaların içeride kalan ortak kenarını çevreye ekleme.",
  }],
};
