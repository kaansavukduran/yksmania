import { r035, r035Compare, r035DecimalInfo, r035Text } from "./rationalSource035Model";

export const foldedStripTitle = "Şeridi katla, ondalık gösterimi eşleştir";
export const lastFold = 3;
export const scaleStep = 25;

export function layers(folds: number) {
  if (!Number.isInteger(folds) || folds < 0 || folds > lastFold) throw new RangeError("FOLD_COUNT");
  return 2 ** folds;
}

export function readStrip(folds: number, painted: number, marker: number) {
  const parts = layers(folds);
  if (parts === 1 || !Number.isInteger(painted) || painted < 1 || painted > parts) throw new RangeError("STRIP_PARTS");
  if (marker < 0 || marker > 1000 || marker % scaleStep !== 0) throw new RangeError("STRIP_MARKER");
  const value = r035(painted, parts);
  const candidate = r035(marker, 1000);
  const comparison = r035Compare(candidate, value);
  const fraction = painted + "/" + parts;
  const reduced = r035Text(value);
  const decimal = r035DecimalInfo(value).display;
  const guess = r035DecimalInfo(candidate).display;
  const equality = [...new Set([fraction, reduced, decimal])].join(" = ");
  const proof = painted === 1 ? `Bir parçanın değeri ${equality}.`
    : `Bir parça 1/${parts} = ${r035DecimalInfo(r035(1, parts)).display}. ${painted} parça için ${equality}.`;
  const note = comparison === 0 ? proof
    : comparison < 0 ? "İşaret boyalı ucun solunda kaldı. Bir parçanın değerini bulmak için 1’i eş parça sayısına böl."
      : "İşaret boyalı ucu geçti. Bir parçanın değerini boyalı parça sayısıyla çarpıp daha küçük bir değer dene.";
  return { parts, painted, marker, fraction, guess, comparison, equality, note };
}

export const ribbon = {
  question: "Bir metrelik kurdeleden 0,375 metre kesildi. Kalan uzunluğu, üç kez ikiye katlayıp açtığın bir metrelik şeritte kaç parçayla gösterirsin?",
  options: [
    { label: "3 parça", why: "Kesilen uzunluğu buldun. Kalanı bulmak için bu parçaları bütünün parçalarından çıkar." },
    { label: "5 parça", why: "Üç katlamada 8 eş parça oluşur. 0,375 metre 3/8 metredir. Kalan 5/8 metreye, yani 0,625 metreye eşittir." },
    { label: "6 parça", why: "Her katlamada parça sayısı iki katına çıkar. Bir parçanın kaç metre olduğunu bulup 0,375 ile karşılaştır." },
  ],
  correct: 1,
} as const;

export const foldedStripSupplement = {
  title: foldedStripTitle, figureTitle: foldedStripTitle, appendSection: true as const,
  paragraphs: [
    "Şeridin tamamı 1 birim olsun. Sağ kenarını sol kenarına getirerek ikiye katla. Her katlamada üst üste gelen katman sayısı iki katına çıkar. Açtığında izlerin ayırdığı eş parçaları say.",
    "Soldan başlayarak birkaç parçayı boya. Boyalı ucun hizasında sayı doğrusuna bir işaret koy. Bütünün uzunluğu aynı kaldığı için bu nokta hem kesri hem de ondalık gösterimini verir.",
  ],
  summary: "Her katlamada katman sayısı iki katına çıkar. Şerit açıldığında eş parçaların sayısı payda, boyalı parçaların sayısı pay olur. Payı paydaya bölerek boyalı ucun sayı doğrusundaki değerini bul.",
  examples: [],
};
