import { division026 } from "./forge026Math";
import { prime032Factors } from "./primeSource032Model";

export const factorTilesTitle = "Karolarla çarpan çiftlerini bul";

export const factorTilesSupplement = {
  title: factorTilesTitle,
  figureTitle: factorTilesTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir duvarı kare karolarla kaplayacaksın. Karoları kesmeden dikdörtgen yapmak için her sütuna aynı sayıda karo koy. Artan karo varsa seçtiğin yükseklikle son sütunu dolduramazsın.",
    "12 karoyu 3 sıra yüksekliğinde dizince 4 sütun dolar. Bir karo daha koyarsan beşinci sütunun iki yeri boş kalır. Peki 13 karoyla başka bir yükseklikte eksiksiz bir dikdörtgen kurabilir misin?",
  ],
  summary: "Kalan sıfırsa satır ve sütun sayıları bir çarpan çiftidir. Kısa kenarın karesi karo sayısını aşamaz. Eşitlikte kareyi de say. Çiftlerdeki farklı kenar uzunlukları pozitif bölenleri verir.",
  recall: [{
    prompt: "36 karoyu 6 × 6 dizince iki yeni bölen mi bulursun?",
    answer: "Bu tek çiftte iki kenar da 6 birim. Farklı bölenler listesine 6 yalnız bir kez girer.",
  }],
};

// A turn exchanges the two dimensions. Only try the shorter side, including equality.
export function tileWall(value: number, height: number, tried: readonly number[]) {
  const factors = prime032Factors(value);
  const { n, pairs } = factors;
  const sides = Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1);
  if (!sides.includes(height)) throw new RangeError("Geçersiz kısa kenar");
  const { quotient: columns, remainder } = division026(n, height);
  const missing = remainder ? height - remainder : 0;
  const seen = sides.filter(side => tried.includes(side) || side === height);
  const found = pairs.filter(([a]) => seen.includes(a));
  const full = seen.length === sides.length;
  const witness = found.find(([a]) => a > 1);
  const verdict = n === 1
    ? "1 ne asal ne bileşik. 1 × 1 karesinin iki kenarı da aynı uzunlukta. Tek pozitif bölen var."
    : witness
      ? n + " bileşiktir. " + witness.join(" × ") + " düzeninde iki kenar da 1’den büyük."
      : full && factors.prime
        ? n + " asaldır. Yalnızca 1 × " + n + " kurulabildi. Çevirince aynı düzeni elde edersin."
        : "Henüz karar verme. Karesi " + n + " sayısını aşmayan diğer kısa kenarları da dene.";
  const equation = n + " = " + height + " × " + columns + (remainder ? " + " + remainder : "");
  const label = n + " karo, " + height + " sıra ve " + columns + " tam sütun. " +
    (remainder ? "Sonraki sütunda " + remainder + " karo ve " + missing + " boş yer var." : "Hiç karo artmadı.");
  return {
    n, sides, height, columns, remainder, missing, seen, found, verdict, equation, label,
    divisors: full ? factors.divisors : null,
  };
}

export const tileChoices = [
  { height: 2, reason: "Bir karo artar. İki sıra kuramaman, başka bir yüksekliğin de işe yaramayacağını göstermez." },
  { height: 4, reason: "Altı tam sütundan sonra bir karo artar. Son sütunu doldurmak için üç karo daha gerekirdi." },
  { height: 5, reason: "5 × 5 tam 25 eder. İki kenar da 1’den büyük olduğu için 25 bileşiktir. 5, bölenler listesine bir kez girer." },
] as const;
