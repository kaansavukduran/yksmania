import type { WorkedExample } from "./guides/types";

export const rootLiftTitle = "İki kök hangi anda birleşir?";
export const shiftLiftTitle = "Tepeyi yana taşı, kökler de taşınır mı?";
export const signed = (n: number) => String(n).replace("-", "−");

export function rootLift(h: number, k: number) {
  if (!Number.isInteger(h) || Math.abs(h) > 1 || !Number.isInteger(k) || k < -4 || k > 2) {
    throw new RangeError("Tepe noktası çizim alanının dışında.");
  }
  const square = h === 0 ? "x²" : h === 1 ? "(x − 1)²" : "(x + 1)²";
  const formula = square + (k ? (k < 0 ? " − " : " + ") + Math.abs(k) : "");
  const roots = k > 0 ? [] : k === 0 ? [h] : [h - Math.sqrt(-k), h + Math.sqrt(-k)];
  const exact = (h ? signed(h) + " " : "") + "± √" + signed(-k);
  const solution = k > 0 ? "Bir gerçek sayının karesi negatif olamaz. Gerçek kök yok."
    : k === 0 ? "Kare yalnız tabanı sıfırken sıfır olur. Çift katlı tek kök var, x = " + signed(h) + "."
      : "İki farklı gerçek kök var. " + (Number.isInteger(Math.sqrt(-k))
        ? "x = " + signed(roots[0]) + " veya x = " + signed(roots[1]) : "x = " + exact) + ".";
  return { h, k, formula, roots, solution, delta: k === 0 ? 0 : -4 * k, isolation: square + " = " + signed(-k) };
}

const example: WorkedExample = {
  title: "İki kesişimden teğetliğe",
  prompt: "y = (x − 1)² − 4 eğrisi x eksenini nerelerde keser? Eğri 4 birim yukarı taşınınca ne olur?",
  strategy: "Yatay eksendeki her noktanın yüksekliği sıfırdır. Bu yüzden y yerine 0 yaz.",
  steps: [
    { label: "Kareyi yalnız bırak", expression: "(x − 1)² = 4", explanation: "Her iki tarafa 4 ekle." },
    { label: "İki yönü de dene", expression: "x − 1 = −2 veya x − 1 = 2", explanation: "−2 ve 2 sayılarının kareleri eşittir. İki denklemde de 1 ekle." },
    { label: "Tepeyi kaldır", expression: "y = (x − 1)²", explanation: "Yüksekliklere 4 eklenince en alttaki nokta tam x eksenine gelir." },
  ],
  answer: "Önce (−1, 0) ve (3, 0) noktalarında keser. Sonra yalnız (1, 0) noktasında eksene değer.",
  check: "−1 ve 3 sayıları, simetri doğrusu x = 1’e ikişer birim uzaklıktadır.",
  pitfall: "Karekök sembolü negatif değer vermez. Ancak karesi 4 olan sayıları ararken −2 de çözümdür.",
};

export const rootLiftNote = {
  title: rootLiftTitle, figureTitle: rootLiftTitle, appendSection: true as const,
  paragraphs: [
    "Parabol, ikinci dereceden bir fonksiyonun grafiğidir. Grafikte yatay eksen boyunca y sıfırdır. Eğri bu eksene nerede değerse o noktanın x değeri denklemin bir köküdür.",
    "Bu parabol yukarı açıldığı için tepe noktası en alttadır. Önce tepeyi sıfıra kadar yükselt, ardından bir adım daha çık. İki işaretin ne zaman birleştiğine bak.",
  ],
  examples: [example],
  summary: "y = (x − h)² + k için kök bulmanın yolu (x − h)² = −k eşitliğidir. k negatifse iki, sıfırsa bir, pozitifse sıfır farklı gerçek kök bulunur.",
};
const shift: WorkedExample = {
  title: "Yükseklik sabitken köklerin aralığı",
  prompt: "k = −4 iken tepeyi (1, −4) noktasından (−1, −4) noktasına taşı. İki kök arasındaki uzaklık değişir mi?",
  strategy: "Her iki konumda da y yerine sıfır yaz. Köklerin konumu ile aralarındaki uzaklığı ayrı ayrı incele.",
  steps: [
    { label: "Önce", expression: "(x − 1)² = 4", explanation: "1’in iki birim solunda −1, iki birim sağında 3 var." },
    { label: "Sonra", expression: "(x + 1)² = 4", explanation: "Bu kez merkez −1 olur. İki birim solunda −3, iki birim sağında 1 var." },
    { label: "Karşılaştır", expression: "3 − (−1) = 1 − (−3) = 4", explanation: "Her iki kök de iki birim sola taşınır." },
  ],
  answer: "Her iki konumda da uzaklık 4 birimdir.",
  check: "Köklerin aritmetik ortalaması önce 1, sonra −1 olur. Bu, tepenin yatay konumudur.",
  pitfall: "x + 1 ifadesini sıfır yapan değer −1’dir. Artı işareti tepenin sağa gittiğini göstermez.",
};

export const shiftLiftNote = {
  title: shiftLiftTitle, figureTitle: shiftLiftTitle, appendSection: true as const,
  paragraphs: [
    "Tepe noktasını (h, k) ile göster. h yatay konumu, k yüksekliği verir. x = h yazdığında (x − h)² sıfır olur, bu yüzden en küçük y değeri k olur.",
    "Yüksekliği −4’te tut. Tepeyi soldan sağa taşırken iki kökün arasındaki uzaklık değişiyor mu? Sonra yüksekliği −1 yapıp tekrar dene.",
  ],
  examples: [shift],
  summary: "k = −4 iken kökler h − 2 ve h + 2’dir. h bir artınca ikisi de bir artar. Aralarındaki uzaklık 4 kalır. k = −1 olunca uzaklık 2’ye iner.",
};
