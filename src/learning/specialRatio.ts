import type { WorkedExample } from "./guides/types";

export const specialRatioTitle = "Özel üçgende boy değişir, oran korunur";
export const specialAngles = [30, 45, 60] as const;
export type SpecialAngle = typeof specialAngles[number];
export const ratioSizes = [2, 3, 4] as const;

export function specialRatio(angle: SpecialAngle, k: number) {
  if (!specialAngles.includes(angle) || !Number.isInteger(k) || k < 2 || k > 4)
    throw new RangeError("Özel açı ya da kenar uzunluğu ölçüm tahtasının dışında.");
  const short = { length: k, label: String(k) };
  const long = { length: k * Math.sqrt(3), label: k + "√3" };
  const adjacent = angle === 30 ? long : short;
  const opposite = angle === 60 ? long : short;
  const hypotenuse = angle === 45
    ? { length: k * Math.sqrt(2), label: k + "√2" }
    : { length: 2 * k, label: String(2 * k) };
  const ratio = angle === 30 ? "1/2" : angle === 45 ? "√2/2" : "√3/2";
  const calculation = angle === 45 ? k + " ÷ (" + hypotenuse.label + ") = 1/√2"
    : opposite.label + " ÷ " + hypotenuse.label;
  const reason = angle === 45
    ? "Dik kenarlar eşit. Pisagor’a göre hipotenüsün karesi iki eş karenin toplamı. Hipotenüs tek dik kenarın √2 katı."
    : angle === 30 ? "30° karşısındaki kenar, hipotenüsün yarısıdır. Yatay kenar daha uzundur."
    : "60° karşısında uzun dik kenar bulunur. Hipotenüs kısa dik kenarın iki katıdır.";
  return { angle, k, adjacent, opposite, hypotenuse, ratio, reason, calculation };
}

export type TriangleReading = ReturnType<typeof specialRatio>;

const ratioExample: WorkedExample = {
  title: "Aynı açı, iki boy cetvel",
  prompt: "30°, 60° ve 90° açılı iki gönye var. İlkinde kısa dik kenar 2 cm, ikincisinde 4 cm. 60° karşısındaki kenarın hipotenüse oranı nasıl değişir?",
  strategy: "Önce 30° karşısındaki kısa kenardan hipotenüsü bul. 60° karşısındaki uzun kenarı Pisagor ile hesapla.",
  steps: [
    { label: "Küçük gönye", expression: "4² − 2² = 12", explanation: "Hipotenüs 4 cm. Uzun dik kenar √12 = 2√3 cm." },
    { label: "Büyük gönye", expression: "8² − 4² = 48", explanation: "Hipotenüs 8 cm. Uzun dik kenar √48 = 4√3 cm." },
    { label: "Oranları karşılaştır", expression: "2√3 / 4 = 4√3 / 8 = √3 / 2", explanation: "Pay ve payda iki katına çıktı. İkisini de ikiye bölersen ilk oranı elde edersin." },
  ],
  answer: "Her iki gönyede de oran √3/2 olur.",
  check: "Büyük gönyede (4√3)² + 4² = 48 + 16 = 64 = 8².",
  pitfall: "60° karşısına kısa kenarı yazıp 1/2 bulmak. Bu, 30° için sinüs değeridir.",
};

export const specialRatioSupplement = {
  title: specialRatioTitle, figureTitle: specialRatioTitle, appendSection: true as const, examples: [ratioExample],
  paragraphs: [
    "Dik açının karşısındaki en uzun kenar hipotenüstür. Sol alttaki dar açıya bak. O köşeye değmeyen dik kenar karşı kenardır. Karşı kenarın uzunluğunu hipotenüse bölersen açının sinüsünü bulursun.",
    "Bir eşkenar üçgeni yüksekliği boyunca ikiye böl. Oluşan dik üçgenlerde 30° karşısı eski tabanın yarısı, hipotenüs eski kenarın tamamıdır. Bir kareyi köşegenden bölersen de iki 45° açısı olan, eş dik kenarlı üçgenler elde edersin.",
    "Gönyenin açısını sabit tutup boyunu büyüt. Benzer üçgenlerde karşılıklı kenarlar aynı katsayıyla çarpılır. Oranın payını ve paydasını bu katsayıya bölünce aynı değer kalır.",
  ],
  summary: "Karşı kenarı hipotenüse böl. 30° için 1/2, 45° için √2/2, 60° için √3/2 bulursun. Aynı açıda gönyeyi büyütmek bu oranı değiştirmez.",
};
