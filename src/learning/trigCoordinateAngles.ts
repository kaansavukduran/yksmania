import type { WorkedExample } from "./guides/types";

export const chordAngleTitle = "İki kiriş uzunluğundan yarım açıyı oku";
export const curveAngleTitle = "Eğri üzerindeki iki noktaya giden ışınların açısı";

export const chordRadius = 2;

export function chordAngle(degrees: number) {
  const theta = degrees * Math.PI / 180;
  const x = chordRadius * Math.cos(theta);
  const y = chordRadius * Math.sin(theta);
  const chordToS = (x - chordRadius) ** 2 + y ** 2;
  const chordToP = x ** 2 + (y - chordRadius) ** 2;
  return { x, y, chordToS, chordToP, ratio: chordToS / (2 * chordRadius ** 2 - chordToP) };
}

export const curveFirstX = 1.5;

export function curveAngle(secondX: number) {
  const firstSlope = 1 / curveFirstX ** 2;
  const secondSlope = 1 / secondX ** 2;
  const tangent = (firstSlope - secondSlope) / (1 + firstSlope * secondSlope);
  return { firstSlope, secondSlope, tangent };
}

export const chordAngleExample: WorkedExample = {
  title: "Kiriş karelerindeki sadeleşme",
  prompt: "Merkezi O olan 2 birim yarıçaplı çemberde S(2;0), P(0;2) ve R(2 cos θ; 2 sin θ). İlk bölgede 0° < θ < 90°. RS² / (8 − RP²) ifadesini sadeleştir.",
  strategy: "Koordinat farklarından kiriş karelerini yaz. Sonuçtaki sinüs ve kosinüsü yarım açıyla ilişkilendir.",
  steps: [
    { label: "Kirişleri koordinatlarla ölç", explanation: "İki kirişin R ucu ortak. S ve P farklı eksenlerde olduğu için uzaklık karesinde farklı çarpımlar kalır.", expression: "RS² = 8 − 8 cos θ, RP² = 8 − 8 sin θ", figureTitle: chordAngleTitle },
    { label: "Pay ve paydayı sadeleştir", explanation: "Payda 8 sin θ olur. İlk bölgede bu değer pozitiftir.", expression: "(1 − cos θ) / sin θ" },
    { label: "Yarım açıya geç", explanation: "1 − cos θ = 2 sin²(θ/2), sin θ = 2 sin(θ/2) cos(θ/2).", expression: "tan(θ/2)" },
  ],
  answer: "tan(θ/2)",
  check: "θ = 60° için sonuç 1/√3.",
  pitfall: "Kiriş uzunluğu ile kirişin karesini aynı ifade gibi kullanma.",
};

export const curveAngleExample: WorkedExample = {
  title: "İki ışının eğiminden aralarındaki açının tanjantı",
  prompt: "y = 1/x eğrisi üzerinde K noktasının apsisi 1,5, L’ninki 3. Orijinden K ve L’ye giden ışınlar arasında kalan açının tanjantı kaçtır?",
  strategy: "Her ışının eğimi, x ekseniyle yaptığı açının tanjantıdır. Aradaki açı için tanjant fark bağıntısını kullan.",
  steps: [
    { label: "İki ışının eğimini bul", explanation: "Eğri üzerinde y = 1/x. Orijinden ışın eğimi y/x = 1/x².", expression: "m₁ = 4/9, m₂ = 1/9", figureTitle: curveAngleTitle },
    { label: "Fark bağıntısını uygula", explanation: "K ışını daha dik. Dar açıklık için m₁ − m₂ kullan.", expression: "(4/9 − 1/9) / (1 + 4/81) = (1/3) / (85/81)" },
    { label: "Oranı sadeleştir", explanation: "Paydaya bölmek için kesri ters çevir ve çarp.", expression: "27/85" },
  ],
  answer: "27/85",
  check: "İki eğim pozitif. Aralarındaki açıklık birinci ışının x ekseniyle yaptığı açıdan küçük.",
  pitfall: "Işınların eğim farkı, açı farkının tanjantına tek başına eşit değildir.",
};
