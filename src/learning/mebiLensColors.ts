import { lensPower } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const lensColorsTitle = "Eğrilik, renk ve model koşulları";
export const lensColorsSolutionTitle = "Mor ve kırmızı odağın uzaklıkları";
export const colorLensRadius = 12;
export const lensColorIndices = { red: 1.5, violet: 1.56 } as const;

export const coloredFoci = {
  red: lensPower("convex", lensColorIndices.red, 1, colorLensRadius).focal!,
  violet: lensPower("convex", lensColorIndices.violet, 1, colorLensRadius).focal!,
};

export const lensColorsSection: GuideSection = {
  title: lensColorsTitle,
  figureTitle: lensColorsTitle,
  paragraphs: [
    "Şekilde merceğin eğriliği ve çevresi her adımda aynı. Kırmızı ve mor ışık için değişen tek sayı camın indisidir. Modelin aldığı iki örnek indis, renklerin yol farkı okunabilsin diye birbirinden daha uzak seçilmiştir.",
    "Normal dağılımda bu aralık için mor ışığın indisi büyük, odağı daha yakındır. İki renk birlikte geldiğinde paralel ışınlar aynı eksende ama farklı noktalarda toplanır. Çizimde iki renk adı ve odak uzaklıkları ayrı yazılır.",
  ],
};

export const lensColorsExample: WorkedExample = {
  title: "Mor ışığın odağı kırmızıdan ne kadar yakın?",
  prompt: "İki yüzeyi de 12 cm eğrilik yarıçaplı simetrik yakınsak mercek havada. Camın kırmızı için indisi 1,50 ve mor için 1,56. Odaklar arasında yaklaşık kaç santimetre var?",
  strategy: "İki renk için ayrı f bul. Aynı mercek ve çevrede yalnız indis değişir.",
  steps: [
    { label: "Kırmızı", expression: "f = 12/[2(1,50−1)] = 12 cm", explanation: "n−1 = 0,50." },
    { label: "Mor", expression: "f = 12/[2(1,56−1)] ≈ 10,71 cm", explanation: "Daha büyük indis daha kısa odak verir." },
    { label: "Odak aralığı", expression: "12−10,71 ≈ 1,29 cm", explanation: "İki odak da merceğin çıkış tarafında, mor daha yakında.", figureTitle: lensColorsSolutionTitle },
  ],
  answer: "Odaklar arası yaklaşık 1,29 cm. Mor ışık merceğe daha yakın toplanır.",
  check: "f değeri bir uzunluk. Kaplamalar veya faz farkı bu küçük açı hesabına katılmadı.",
  pitfall: "Morun daha fazla kırılmasını odak uzaklığının daha büyük olması diye yorumlamak.",
};
