import type { GuideSection, WorkedExample } from "./guides/types";

export const derivativeZeroTitle = "Tek sıfırlı türevden artma sırasını oku";
export const derivativeZeroExampleTitle = "Türev grafiğinde iki aralığı karşılaştır";
export const derivativeZeroPivot = 2;

export function shiftedDerivative(x: number, shift: number) {
  return shift + (x <= derivativeZeroPivot ? 1.5 * (derivativeZeroPivot - x) : x - derivativeZeroPivot);
}

export function shiftedFunction(x: number, shift: number) {
  if (x <= derivativeZeroPivot) return (3 + shift) * x - 0.75 * x ** 2;
  const rightDistance = x - derivativeZeroPivot;
  return 3 + 2 * shift + shift * rightDistance + rightDistance ** 2 / 2;
}

export const derivativeZeroTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["x", "f′(x)", "Örnek f(x)"],
  rows: [0, 2, 4].map((x) => [String(x), String(shiftedDerivative(x, 0)), String(shiftedFunction(x, 0))]),
};

export const derivativeZeroExample: WorkedExample = {
  title: derivativeZeroExampleTitle,
  prompt: "Şekilde f′(x), [0; 2] aralığında 3’ten 0’a iniyor ve [2; 4] aralığında 0’dan 2’ye çıkıyor. Her iki parça da doğru parçası. f(0), f(2), f(4) nasıl sıralanır?",
  strategy: "Türev grafiğinin yüksekliği f′’yi verir. Artma için çizginin x ekseninin hangi tarafında kaldığına bak.",
  steps: [
    { label: "Soldaki aralığı oku", explanation: "0 < x < 2 için f′(x) pozitiftir. Dolayısıyla f(0) < f(2).", figureTitle: derivativeZeroTitle },
    { label: "Köşeyi ve sağ aralığı oku", explanation: "x = 2’de türev sıfırdır. 2 < x < 4 için yine pozitiftir. Bu yüzden f(2) < f(4)." },
    { label: "İki sıralamayı birleştir", explanation: "Tek noktadaki sıfır, aralık içinde bir azalma veya sabit bölüm oluşturmaz.", expression: "f(0) < f(2) < f(4)" },
  ],
  answer: "f(0) < f(2) < f(4).",
  check: "Şeklin ikinci adımında f(0) = 0 seçilmiş bir örnek görürsün. Diğer iki değer 3 ve 5. Başlangıç değeri değişse de sıralama değişmez.",
  pitfall: "Sol parçanın kendisi aşağı eğimli diye f azalıyor deme. Sol parça f′ grafiğidir ve eksenin üstündedir.",
};
