import type { GuideSection, WorkedExample } from "./guides/types";

export const implicationFigureTitle = "İse yalnız doğru öncül ve yanlış sonuçta yanlıştır";
export const implicationSignsTitle = "Yanlış koşullu önermeden işaretleri bul";
export const divisorCounterexampleTitle = "İki bölenin toplamını karşı örnekle sına";

export const implicationSignsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Önerme", "Doğruluk", "Sayıya etkisi"],
  rows: [
    ["p · 2x + y = 0", "Doğru", "y = −2x"],
    ["q · x < z", "Doğru", "x, z’den küçük"],
    ["r · z > 0", "Yanlış", "z sıfırdan farklıysa z < 0"],
  ],
};

export const implicationSignsExample: WorkedExample = {
  title: implicationSignsTitle,
  prompt: "x, y ve z sıfırdan farklı gerçel sayılar. p: 2x + y = 0, q: x < z ve r: z > 0. (p ∧ q) ⇒ r yanlışsa üç sayının işaretleri nedir?",
  strategy: "Koşulun yanlış olduğu tek satırı seç. Önce sayılara değil, p ∧ q ile r’nin doğruluğuna bak.",
  steps: [
    { label: "Öncül ile sonucu ayır", explanation: "Yanlış koşulda öncül p ∧ q doğru, sonuç r yanlış. Ve bağlacı iki önermenin de doğru olmasını ister.", figureTitle: implicationFigureTitle },
    { label: "z ve x’in işaretini bul", explanation: "r yanlış ve z sıfırdan farklı olduğu için z negatiftir. q doğru olduğundan x, negatif z’den de küçüktür." },
    { label: "Eşitlikten y’yi bul", explanation: "p doğru. y = −2x ve x negatif olduğundan y pozitiftir." },
  ],
  answer: "x negatif, y pozitif, z negatif.",
  check: "x = −3, y = 6, z = −2 seç. Eşitlik ve x < z doğru, z > 0 yanlış.",
  pitfall: "Koşullu önerme yanlışken bütün parçaları yanlış sayma. Öncülün doğru olması gerekir.",
};

export const counterexampleTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İşlem", "Sonuç", "Önermedeki yeri"],
  rows: [
    ["24 ÷ 3", "Tam bölünür", "Birinci öncül"],
    ["24 ÷ 4", "Tam bölünür", "İkinci öncül"],
    ["24 ÷ (3 + 4)", "Kalan 3", "Sonuç yanlış"],
  ],
};

export const divisorCounterexample: WorkedExample = {
  title: divisorCounterexampleTitle,
  prompt: "Bir öğrenci ‘Bir pozitif tam sayı iki sayıya ayrı ayrı tam bölünüyorsa bu iki sayının toplamına da tam bölünür’ diyor. 24, 3 ve 4 ile iddiayı sına.",
  strategy: "Bir karşı örnekte öncülü sağlayıp sonucu bozman gerekir.",
  steps: [
    { label: "İki bölmeyi kontrol et", explanation: "24, 3’e ve 4’e tam bölünür. Bu yüzden öncül doğru.", figureTitle: implicationFigureTitle },
    { label: "Bölenleri topla", explanation: "3 + 4 = 7. 24, 7’ye bölünürken 3 kalır. Sonuç yanlış." },
    { label: "Karşı örneği yaz", explanation: "Doğru öncül ve yanlış sonuç bulunduğundan genel iddia çürütülür." },
  ],
  answer: "24, 3 ve 4 birlikte bir karşı örnek oluşturur.",
  check: "24 = 3 × 8 = 4 × 6 ve 24 = 7 × 3 + 3.",
  pitfall: "Öncülü sağlamayan bir üçlü iddiayı çürütmeye yetmez.",
};
