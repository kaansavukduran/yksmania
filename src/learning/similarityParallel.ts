import { dim, lerp, par, poly, pt, v, type FigureDef } from "./sectionFigures/figureKit";

export const parallelConditionTitle = "Paralellik kalkınca oranı yeniden denetle";

const A = v(3, Math.sqrt(15 ** 2 - 3 ** 2)), B = v(0, 0), C = v(21, 0);
const D = lerp(A, B, 1 / 3);

export const parallelConditionFigure: FigureDef = {
  caption: "AD ve DB sabitken E’nin yerini değiştir. DE ile BC paralel olduğunda kurduğun oranın hangi koşula bağlı olduğunu gör.",
  alt: "ABC üçgeninde D, AB üzerinde. İlk iki adımda DE tabana paralel. Son adımda E, AC üzerinde ilerler ve DE eğilir.",
  steps: ["Küçük kenarı bütüne böl", "Paralel kesiti hesapla", "E’yi kaydır"],
  draw: (_, step) => {
    const parallel = step < 2;
    const E = lerp(A, C, parallel ? 1 / 3 : 1 / 2);
    return {
      els: [
        poly([A, B, C], { tone: "a" }), poly([A, D, E], { fill: "b", tone: "b" }),
        dim(A, D, "5", C), dim(D, B, "10", C), dim(B, C, "21", A),
        dim(D, E, step === 1 ? "7" : "?", A, "b"),
        ...(parallel ? [par(D, E, 1, "b"), par(B, C, 1, "a")] : []),
        pt(A, "A", "n"), pt(B, "B", "sw"), pt(C, "C", "se"), pt(D, "D", "w"), pt(E, "E", "ne"),
      ],
      readout: [["AB = 5 + 10 = 15. Küçük / büyük oranı AD/AB = 5/15 = 1/3."],
        ["DE ∥ BC olduğunda DE/BC = 1/3. DE = 21 · 1/3 = 7 birim."],
        ["E, AC’nin ortasına kaydı. AD/AB = 1/3, AE/AC = 1/2.",
          "Paralellik kalktığında eski üçgen oranı kaybolur. Eş açıları veya başka bir benzerlik ölçütünü ayrıca göster."]][step],
    };
  },
};

export const similarityParallelSupplement = {
  title: parallelConditionTitle, figureTitle: parallelConditionTitle, appendSection: true as const,
  paragraphs: ["Paralel çizgi uygun açı çiftini verir. Bu yüzden küçük ve büyük üçgenin karşılıklı kenar oranları eşittir. AD/AB yazarsan öteki oran da AE/AC olmalı. AD/DB ise iki parçayı birbiriyle karşılaştırır."],
  summary: "AD = 5, DB = 10 ve BC = 21 iken DE ∥ BC olursa DE = 7. E, AC’nin ortasına kayınca karşılıklı oranlar 1/3 ve 1/2 çıkar.",
  recall: [
    { prompt: "Bir üçgenin kenarları 6, 8, 10. Diğerinin kenarları 9, 12, 15. Bu iki üçgeni nasıl karşılaştırırsın?", answer: "9/6 = 12/8 = 15/10 = 3/2. KKK ile benzerlik vardır. Eşlikte bu oran 1 olur. Alan oranı (3/2)² = 9/4." },
    { prompt: "Benzer iki üçgende küçük / büyük alan oranı 25/49. Uzunluk oranı nedir?", answer: "√(25/49) = 5/7. Küçük / büyük yönünü koru." },
  ],
};
