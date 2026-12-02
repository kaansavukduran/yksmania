import type { WorkedExample } from "./guides/types";

export const quotientTangentTitle = "Bölümün türevinden teğet denklemini kur";
export const quotientTangentExampleTitle = "Eğimden parametreye, teğetten eksene";

export function quotientTangent(m: number) {
  const f = (x: number) => (2 * m) / (x + m);
  const derivative = (x: number) => (-2 * m) / (x + m) ** 2;
  const height = f(m);
  const slope = derivative(m);
  const intercept = height - slope * m;
  const tangent = (x: number) => height + slope * (x - m);
  return { f, derivative, height, slope, intercept, tangent };
}

export const quotientTangentExample: WorkedExample = {
  title: quotientTangentExampleTitle,
  prompt: "m > 0 için y = 2m/(x + m) eğrisine x = m’de teğet olan doğrunun eğimi −1/6. Temas noktasının yüksekliği, doğrunun y kesişimi ve m kaçtır?",
  strategy: "x’e göre türev alırken m sabit kalır. Eğim m’yi verir. Sonra temas noktasını hem eğride hem teğette kullan.",
  steps: [
    { label: "Eğimi türevle eşitle", explanation: "Sabit payın türevi sıfır, paydanın türevi 1. Bölüm kuralıyla f′(x) = −2m/(x + m)². x = m yazınca f′(m) = −1/(2m).", expression: "−1/(2m) = −1/6 → m = 3", figureTitle: quotientTangentTitle },
    { label: "Ortak noktayı bul", explanation: "Temas noktasında f(3) = 6/(3 + 3) = 1. Hem eğri hem teğet (3, 1) noktasından geçer." },
    { label: "Teğette x = 0 yaz", explanation: "Doğrunun denklemi y − 1 = −(x − 3)/6. x = 0’da y = 1 + 3/6 = 3/2.", expression: "y = −x/6 + 3/2" },
  ],
  answer: "m = 3, temas yüksekliği 1, teğetin y kesişimi 3/2.",
  check: "Teğete x = 3 yazınca y = 1 çıkar. Eğim −1/6 ve ortak nokta birlikte sağlanır.",
  pitfall: "y eksenindeki 3/2 teğetin kesişimidir. Eğrinin kendi y kesişimi f(0) = 2’dir.",
};
