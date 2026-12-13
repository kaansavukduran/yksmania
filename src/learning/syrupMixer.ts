import type { WorkedExample } from "./guides/types";

export const syrupTitle = "İki şurubu hangi oranda karıştırmalı?";
export const sugarPerServing = { a: 5, b: 10 };
export const syrupOrder = { a: 150, b: 50 };
export const syrupStart = { a: 100, b: 100 };

export function weighSyrup({ a, b }: typeof syrupStart) {
  if (![a, b].every(mass => mass >= 0 && mass <= 200 && mass % 25 === 0)) {
    throw new RangeError("Her şuruptan 0 ile 200 g arasında, 25 g katlarında al.");
  }
  const sugarA = a / 25 * sugarPerServing.a;
  const sugarB = b / 25 * sugarPerServing.b;
  const sugar = sugarA + sugarB;
  const total = a + b;
  const percent = total ? 100 * sugar / total : null;
  const sign = total && 10000 * sugar % total ? "≈" : "=";
  const result = percent === null ? "Boş kapta yüzde hesaplanamaz."
    : sugar + "/" + total + " " + sign + " %" + Number(percent.toFixed(2)).toLocaleString("tr-TR");
  const balance = !total ? "Önce bir şurup seç. Toplam kütle sıfırken bölme yapamayız."
    : !a ? "Yalnız B var. Kütlenin %40’ı şeker."
    : !b ? "Yalnız A var. Kütlenin %20’si şeker."
    : a === b ? "İki kütle eşit. Bu yüzden sonuç %20 ile %40’ın tam ortasında."
    : a > b ? "A daha ağır basıyor. Sonuç %20’ye daha yakın."
    : "B daha ağır basıyor. Sonuç %40’a daha yakın.";
  const order = total !== 200 ? "Tarif için " + Math.abs(total - 200) + " g " + (total < 200 ? "eksik." : "fazla.")
    : sugar === 50 ? "Tarif tuttu. A’dan B’nin üç katı kadar aldın."
    : (sugar > 50 ? "B’den 25 g azaltıp yerine 25 g A koy." : "A’dan 25 g azaltıp yerine 25 g B koy.") +
      " Böylece şeker miktarı 5 g " + (sugar > 50 ? "azalır." : "artar.");
  return { a, b, sugarA, sugarB, sugar, water: total - sugar, total, percent, result, balance, order };
}

export const syrupExample: WorkedExample = {
  title: "Pastanede 200 gramlık sipariş",
  prompt: "A şurubunda kütlece %20, B şurubunda %40 şeker var. Kütlece %25 şeker içeren 200 g şurup için her birinden kaç gram almalısın?",
  strategy: "A ve B’nin eşit kütlelerini karşılaştır. Sonra toplamı değiştirmeden A’nın bir kısmını B ile değiştir.",
  steps: [
    { label: "Hedefi grama çevir", expression: "200 × 25/100 = 50 g", explanation: "200 gramın 50 gramı şeker olmalı." },
    { label: "Önce yalnız A kullan", expression: "200 × 20/100 = 40 g", explanation: "Şeker miktarını 10 g artırman gerekiyor. Toplam zaten 200 g olduğu için doğrudan B ekleyemezsin." },
    { label: "Eşit kütleleri değiştir", expression: "25 × 40/100 − 25 × 20/100 = 5 g", explanation: "25 g A’yı çıkarıp 25 g B koyunca 5 g şeker gider, 10 g şeker gelir. İki değişim 10 g artış sağlar." },
  ],
  answer: "150 g A ve 50 g B gerekir.",
  check: "A’dan 30 g, B’den 20 g şeker gelir. Toplam 50 g şeker, 200 g şurubun dörtte biridir.",
  pitfall: "İki yüzdenin ortalamasını alıp her karışımda %30 beklemek. Burada A’nın kütlesi B’nin üç katı.",
};

export const syrupSupplement = {
  title: syrupTitle, figureTitle: syrupTitle, appendSection: true as const, examples: [syrupExample],
  paragraphs: [
    "Şurup, suda çözünmüş şekerden oluşuyor. Kütlece %20 şeker demek, 100 g şurubun 20 gramı şeker, kalan 80 gramı su demek. Bu oranı değiştirmeden 25 g alırsan içinde 5 g şeker olur.",
    "İki şurubu kayıp olmadan karıştır. Şekerleri gram olarak topla. Bulduğun kütleyi toplam şurup kütlesine bölüp 100 ile çarpınca karışımın şeker yüzdesini bulursun.",
  ],
  summary: "200 g şurupta %25 şeker için 50 g şeker gerekir. 150 g %20’lik A ile 50 g %40’lık B bunu sağlar. İki kütleyi de yarıya indirirsen şeker 25 grama düşer, yüzde değişmez.",
};
