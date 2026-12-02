import { ang, dim, poly, pt, v, type FigureDef } from "./sectionFigures/figureKit";

export const includedAngleTitle = "Aynı açıyla iki kenar oranını denetle";
export const similarityEvidenceTitle = "Benzerlikte hangi koşulu kullanırsın?";

const firstLeg = 2;
const firstBase = 3;
const secondLeg = 4;
const angle = 60;
const radians = angle * Math.PI / 180;

export const includedAngleFigure: FigureDef = {
  caption: "Aradaki açıyı 60° tut. Sağdaki tabanı 6’dan 5’e indirince iki kenar oranını yeniden karşılaştır.",
  alt: "Solda aralarında 60° bulunan 2 ve 3 birimlik kenarlar. Sağda aralarında aynı açı bulunan 4 birimlik kenar ve seçilen 5 ya da 6 birimlik taban.",
  param: { label: "Sağdaki taban", min: 5, max: 6, step: 1, init: 6, unit: " birim" },
  steps: ["Kenar oranlarını karşılaştır", "Üçüncü kenarları denetle"],
  draw: (secondBase, step) => {
    const A = v(0, 0), B = v(firstBase, 0), C = v(firstLeg * Math.cos(radians), firstLeg * Math.sin(radians));
    const D = v(firstBase + 3.2, 0), E = v(D[0] + secondBase, 0);
    const F = v(D[0] + secondLeg * Math.cos(radians), secondLeg * Math.sin(radians));
    const matching = secondBase === firstBase * secondLeg / firstLeg;
    const thirdSquare = Math.round(secondBase ** 2 + secondLeg ** 2 - 2 * secondBase * secondLeg * Math.cos(radians));
    const third = matching ? "2√7" : `√${thirdSquare}`;
    return {
      els: [poly([A, B, C], { fill: "a" }), poly([D, E, F], { fill: "b", tone: "b" }),
        ang(A, B, C, "60°", { tone: "c" }), ang(D, E, F, "60°", { tone: "c" }),
        dim(A, B, "3", C), dim(A, C, "2", B), dim(D, E, String(secondBase), F, "b"), dim(D, F, "4", E, "b"),
        ...(step ? [dim(B, C, "√7", A), dim(E, F, third, D, "b")] : []),
        pt(A, "A", "sw"), pt(D, "D", "sw")],
      readout: [
        matching ? "4/2 = 6/3 = 2. Aradaki 60° aynı. KAK benzerliği var."
          : "4/2 = 2, 5/3 oranı farklı. Aradaki açı eşit olsa da bu eşleşmede KAK oranı oluşmaz.",
        ...(step ? [`Sol üçüncü kenar √7. Sağ üçüncü kenar ${third}. ${matching ? "O da iki katına çıkar." : "Sağdaki uzunluk 2√7’den farklıdır."}`] : []),
      ],
    };
  },
};

export const similarityConditionsSupplements = [
  {
    title: similarityEvidenceTitle, appendSection: true as const,
    paragraphs: ["İki açı biliyorsan üçüncü açı toplamdan bulunur. Örneğin 40° ve 60° verilirse üçüncü açı 80° olur. Arada eş açıyla iki kenar verildiğinde iki oranı aynı yönde karşılaştır. Ancak aynı tür büyüklükleri birbirine böl."],
    table: {
      layout: "table" as const,
      headers: ["Verilen", "İlk kontrol", "Uygulama"],
      rows: [
        ["İki karşılıklı açı eşit", "40° + 60° + 80° = 180°", "İkinci açı çiftini paralellikten veya başka verilenlerden göster"],
        ["Aradaki açı eşit", "2 → 4 ve 3 → 6 aynı iki katı gösterir", "İki orandan biri farklıysa KAK oluşmaz"],
        ["Boy oranı 3/4", "Alan oranı (3/4)² = 9/16", "Kalan şerit için üst payı 1’den çıkar"],
        ["Üst parçanın uzunluğu AD", "AD ile bütün AB’yi eşleştir", "AD/AB ile AE/AC aynı tür karşılaştırmadır"],
      ],
    },
    summary: "AA için iki açı, KAK için aradaki açı ve iki eş yönlü oran gerekir. Boy için k, alan için k² yaz.",
    examples: [{
      title: "Kesişen doğrularda kenar uzunluğunu bul",
      prompt: "OAB ve OCD’nin tabanları paralel. AB 4, CD 10 ve OA 6 birim. OC kaç birim?",
      strategy: "O’daki ters açıların yanına paralellikten gelen eş açıyı ekle.",
      steps: [
        { label: "Benzerliği kur", explanation: "O’daki ters açılar ve paralel tabanların eş açı çifti AA benzerliğini verir.", figureTitle: "Benzerliği hangi veriler kanıtlar?" },
        { label: "Ölçeği al", expression: "OC/OA = CD/AB = 10/4 = 5/2", explanation: "İki oranı da büyük / küçük yönünde yaz." },
        { label: "Kenar uzunluğunu bul", expression: "OC = 6 · 5/2 = 15", explanation: "Kesişme, karşılıklı kenarların büyütme oranını değiştirmez." },
      ],
      answer: "OC 15 birimdir.", check: "15/6 = 10/4.", pitfall: "Yalnız O’daki açı eşliğine dayanarak bir oran yazma.",
    }],
  },
  {
    title: includedAngleTitle, figureTitle: includedAngleTitle, appendSection: true as const,
    paragraphs: ["Kenarların oranı üçgenin iki kolunu kıyaslar. Bu kollar arasındaki açı da eşit olunca aynı oranda büyütülmüş üçgen elde edilir. Tek kenarın oranını değiştirince açı aynı kalabilir ama kenar eşlemesi bozulur."],
    summary: "Aradaki açı 60° iken 2 ve 3 kenarlarının 4 ve 6 karşılıkları iki kattır. Üçüncü kenarlar √7 ve 2√7. İkinci taban 5 olursa 5/3 ve 4/2 oranları farklılaşır.",
  },
];
