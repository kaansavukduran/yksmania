import { factorCoefficients, factorValues, linearFactor, polynomialText } from "./factorizationModel";

export const algebraTilesTitle = "Cebir karolarını diz, çarpanları bul";
export const barCount = 8;
export const units = [15, 16] as const;
export const scales = [4, 5] as const;
const product = (a: number, b: number) => linearFactor(a) + linearFactor(b);

export function tileLayout(right: number, stock: number, x: number) {
  if (!Number.isInteger(right) || right < 1 || right >= barCount || (stock !== 15 && stock !== 16) || (x !== 4 && x !== 5))
    throw new RangeError("ALGEBRA_TILE_DOMAIN");
  const below = barCount - right;
  const corner = factorCoefficients(right, below).c;
  const missing = Math.max(0, corner - stock);
  const spare = Math.max(0, stock - corner);
  const fits = missing === 0 && spare === 0;
  const target = polynomialText(barCount, stock);
  const area = x * x + barCount * x + stock;
  const frameArea = factorValues(x, right, below).product;
  const factors = product(right, below);
  const identity = fits ? target + " = " + factors + (right === below ? " = " + linearFactor(right) + "²" : "") : null;

  // Coordinates in unit squares. A bar keeps the same identity when it turns
  // and changes sides. Only the bar at the outer edge needs to move.
  const bars = Array.from({ length: barCount }, (_, id) => id < right
    ? { id, col: x + id, row: 0, w: 1, h: x, angle: 0 }
    : { id, col: 0, row: x + barCount - 1 - id, w: x, h: 1, angle: 90 });
  const squares = Array.from({ length: Math.max(corner, stock) }, (_, id) =>
    id >= corner
      ? { id, kind: "spare" as const, col: id - corner, row: 0 }
      : { id, kind: id >= stock ? "empty" as const : "unit" as const, col: x + id % right, row: x + Math.floor(id / right) });
  const feedback = missing
    ? `Köşede ${missing} birim kare eksik. Dikdörtgenin alanı elindeki karoların alanından büyük.`
    : spare
      ? `${spare} birim kare arttı. Köşeyi doldurdun ama bütün parçaları kullanmadın.`
      : right === below
        ? "Hiç parça artmadı. İki kenar da aynı olduğundan bu ifade tam karedir."
        : "Hiç boşluk ve artan parça yok. Dikdörtgenin kenarları aradığın iki çarpanı verir.";
  return {
    right, below, stock, x, target, area, frameArea, bars, squares, missing, spare, fits, feedback, identity, corner,
    width: x + right, height: x + below, widthLabel: "x+" + right, heightLabel: "x+" + below,
  };
}

export type Layout = ReturnType<typeof tileLayout>;

export const newPuzzle = {
  question: "Bir x² karosu, 7 tane x karosu ve 12 birim kareyle boşluksuz bir dikdörtgen kurmak istiyorsun. Bütün karoları hangi çarpımda kullanırsın?",
  choices: [
    { label: product(2, 6), why: "2 × 6 = 12 ile köşe doluyor. Ancak 2 + 6 = 8 tane x karosu gerekir. Elinde 7 tane var." },
    { label: product(3, 4), why: "3 + 4 = 7 tane x karosu ve 3 × 4 = 12 birim kare kullanırsın. Çarpımı açınca x²+7x+12 elde edilir." },
    { label: product(2, 5), why: "2 + 5 = 7 ile uzun karoların hepsi yerleşiyor. Köşeye 2 × 5 = 10 kare sığdığı için iki birim kare artar." },
  ],
  correct: 1,
} as const;

export const algebraTilesSupplement = {
  title: algebraTilesTitle, figureTitle: algebraTilesTitle, appendSection: true as const,
  paragraphs: [
    "Büyük karonun kenarları x birim, her uzun karonun kenarları x ve 1 birimdir. Küçük karelerin her biri 1 birimkaredir. Bütün parçaları üst üste gelmeden ve boşluk bırakmadan bir dikdörtgene yerleştir.",
    "Sağa p, alta q uzun karo koyduğunda köşede p sütun ve q satır oluşur. Uzun karoları sayarken p ile q’yu topla, köşeyi doldururken çarp. Çizimde x pozitif bir uzunluk. Dağıtma özelliğiyle doğruladığın özdeşlik tüm gerçek x değerlerinde geçerlidir.",
  ],
  summary: "Sağa p, alta q uzun karo koyunca p + q tane x karosu kullanılır. Köşe p × q birim kareyle dolarsa x² + (p + q)x + pq = (x + p)(x + q) olur.",
};
