import type { WorkedExample } from "./guides/types";

export const dilutionCylinderTitle = "İki çözeltide aynı 30 mL etanol";
export const ethanolMl = 30;
export const aliquotMl = 25;
export const referenceMl = 100;
export const firstMl = 75;
export const lastMl = 300;
export const volumeStep = 25;
export const volumeText = (v: number) =>
  v.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export function cylinderReading(finalMl: number) {
  if (
    finalMl < firstMl ||
    finalMl > lastMl ||
    !Number.isInteger((finalMl - firstMl) / volumeStep)
  )
    throw new RangeError("Son hacmi 75–300 mL arasında 25 mL adımlarla seç.");
  const fraction = ethanolMl / finalMl;
  return {
    finalMl,
    percent: 100 * fraction,
    equivalentMl: aliquotMl * fraction,
  };
}
export function meniscusY(finalMl: number) {
  // Equal bore for both cylinders; 0 mL at y=173 and 300 mL at y=41.
  return 173 - finalMl * 0.44;
}
const example: WorkedExample = {
  title: "Aynı örnek hacminde hangi çözeltide daha fazla etanol var?",
  prompt:
    "İki kapta da başlangıçta 30 mL saf etanol ölçüldü. Su ile A’nın son hacmi 100 mL’ye, B’ninki 150 mL’ye tamamlandı. Homojen çözeltilerden alınan 25’er mL örnekte etanol miktarlarını karşılaştır.",
  strategy:
    "Her kaptaki etanol miktarını kendi son çözelti hacmine böl. Sonra eşit örnek hacimlerine aynı oranları uygula.",
  steps: [
    {
      label: "A’yı oku",
      expression: "30 / 100 × 100 = %30 (hacimce)",
      explanation:
        "A’nın 25 mL’lik homojen örneğinde 7,5 mL saf etanole eşdeğer miktar bulunur.",
    },
    {
      label: "B’yi oku",
      expression: "30 / 150 × 100 = %20 (hacimce)",
      explanation:
        "Su ile daha büyük bir son hacme tamamlandı. B’nin 25 mL’lik örneğinde 5 mL saf etanole eşdeğer miktar vardır.",
    },
    {
      label: "Sorulan ölçeği ayır",
      expression: "Kapların tamamında 30’ar mL, örneklerde 7,5 ve 5 mL eşdeğer",
      explanation:
        "Etanol miktarı kapların tamamında eşittir. Eşit hacimli örneklerin taşıdığı miktar derişime bağlıdır.",
    },
  ],
  answer:
    "A’dan alınan 25 mL örnek, B’den alınana göre 2,5 mL daha fazla saf etanole eşdeğer etanol içerir.",
  check:
    "A’nın dört adet 25 mL’lik bölümünde 4 × 7,5 = 30; B’nin altı bölümünde 6 × 5 = 30 mL saf etanol eşdeğeri bulunur.",
  pitfall: "Yüzde hesabında paydada yalnız eklenen su miktarını kullanmak.",
};
export const dilutionCylinderSupplement = {
  title: dilutionCylinderTitle,
  figureTitle: dilutionCylinderTitle,
  appendSection: true as const,
  paragraphs: [
    "Hacimce yüzde, çözeltinin 100 mL’sine düşen saf çözünen hacmini verir. Örneğin hacimce %30 etanol ifadesi, 100 mL çözeltide 30 mL saf etanole eşdeğer miktar bulunduğunu söyler.",
    "Sıcaklık sabit. A ve B ayrı ayrı hazırlanır. Her birine önce 30 mL saf etanol alınır ve su eklenerek karışım son hacim çizgisine tamamlanır. İki sıvının hacimlerini toplayarak son hacmi tahmin etmek gerekmez. Kaplar homojendir ve buharlaşma ihmal edilir.",
  ],
  summary:
    "Hacimce yüzde = 100 × saf çözünenin başlangıç hacmi / son çözelti hacmi. Çözünen miktarı sabitken son hacim iki katına çıkarsa derişim ve eşit hacimli örnekteki çözünen miktarı yarıya iner.",
  examples: [example],
};
