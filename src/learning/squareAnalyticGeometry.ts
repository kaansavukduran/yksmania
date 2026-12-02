import type { WorkedExample } from "./guides/types";
import { rot, v, type V } from "./sectionFigures/figureKit";

export const squareBisectionTitle = "Kareyi merkezinden geçen doğruyla ikiye ayır";
export const squareBisectionExampleTitle = "Eşit alanı kullanarak eksen kesişimini bul";
export const squareReflectionTitle = "Dönme ve yansıma sırasını karede izle";
export const squareReflectionExampleTitle = "Dönme sonrası sabit köşeleri bul";
export const analyticSide = 6;

export function squareBisection(slope: number) {
  const half = analyticSide / 2;
  const intercept = half - slope * half;
  const height = (x: number) => slope * x + intercept;
  return { intercept, height, xIntercept: -intercept / slope, halfArea: analyticSide ** 2 / 2 };
}

export const reflectionSquare = [v(-2, -2), v(2, -2), v(2, 2), v(-2, 2)];
export const squareLabels = ["A", "B", "C", "D"];

export function squareReflection(angle: number) {
  const turned = reflectionSquare.map((point) => rot(point, angle));
  const mirrored = turned.map(([x, y]) => v(-x, y));
  const result = mirrored.map((point) => rot(point, -angle));
  const fixed = squareLabels.filter((_, index) => {
    const [x, y] = result[index];
    const [previousX, previousY] = reflectionSquare[index];
    return Math.hypot(x - previousX, y - previousY) < 1e-9;
  });
  const states: readonly (readonly V[])[] = [reflectionSquare, turned, mirrored, result];
  return { states, fixed, mirrorAngle: 90 - angle };
}

export const squareBisectionExample: WorkedExample = {
  title: squareBisectionExampleTitle,
  prompt: "Kenarları eksenlere paralel, köşeleri (0, 0) ve (6, 6) olan kareyi eğimi −1/2 olan bir doğru iki eş alana ayırıyor. Doğrunun x ekseni kesişimi kaçtır?",
  strategy: "Sabit eğimde kare merkezinden geçen doğru eş alan verir. Önce merkezden denklemi kur.",
  steps: [
    { label: "Kare merkezini bul", explanation: "Köşegenlerin orta noktası (3, 3). Bu nokta çevresindeki yarım dönüş, doğrunun iki tarafındaki bölgeleri eşleştirir.", figureTitle: squareBisectionTitle },
    { label: "Doğruyu yaz", explanation: "y − 3 = −(x − 3)/2, yani y = −x/2 + 9/2." },
    { label: "Yüksekliği sıfırla", explanation: "x ekseninde y = 0. 0 = −x/2 + 9/2 eşitliğinden x = 9." },
  ],
  answer: "Doğru x eksenini (9, 0) noktasında keser.",
  check: "Karenin sol ve sağ kenarlarındaki yükseklikler 4,5 ve 1,5. Alttaki yamuğun alanı 6 × (4,5 + 1,5)/2 = 18, toplam alanın yarısı.",
  pitfall: "Kesişimleri ayrı tut. Karenin sağ kenarında (6; 1,5), x ekseninde (9; 0) vardır.",
};

export const squareReflectionExample: WorkedExample = {
  title: squareReflectionExampleTitle,
  prompt: "A(−2, −2), B(2, −2), C(2, 2), D(−2, 2). Kareyi orijinde +45° döndür, y eksenine yansıt ve −45° döndür. Hangi köşelerin koordinatları aynı kalır?",
  strategy: "Yansımadan sonraki geri dönüşü sabit kalan noktalar üzerinden izle.",
  steps: [
    { label: "Köşegeni eksene taşı", explanation: "A ile C, y = x üzerindedir. +45° dönüş bu doğruyu y eksenine taşır.", figureTitle: squareReflectionTitle },
    { label: "Yansımanın sabitlerini bul", explanation: "y eksenindeki A ve C görüntülerinin x koordinatı 0. Yansıma bu iki görüntüyü yerinde bırakır." },
    { label: "Geri döndür", explanation: "−45° dönüş onları ilk yerlerine getirir. B ile D ise yer değiştirir." },
  ],
  answer: "A ve C.",
  check: "Bileşke tüm noktaları y = x doğrusuna göre yansıtır. (x, y) → (y, x). Bu nedenle x = y olan noktalar sabittir.",
  pitfall: "Yansımayı iki dönmenin arasında uygula. İkinci dönmeye yansımadan çıkan koordinatlarla başla.",
};
