export const apexRailTitle = "Tepeyi hangi yönde taşımak alanı değiştirir?";
export const railBase = 8;
export const minX = -2;
export const maxX = 10;
export const minHeight = 2;
export const maxHeight = 6;

export function railMeasurement(x: number, height: number) {
  if (!Number.isInteger(x) || x < minX || x > maxX ||
      !Number.isInteger(height) || height < minHeight || height > maxHeight) {
    throw new RangeError("Ray üzerindeki bir konum ve geçerli bir yükseklik seç.");
  }
  let foot = "H, AB’nin üzerinde.";
  if (x < 0) foot = `H, A’nın ${-x} cm solunda.`;
  else if (x > railBase) foot = `H, B’nin ${x-railBase} cm sağında.`;
  else if (x === 0) foot = "H ile A çakışıyor.";
  else if (x === railBase) foot = "H ile B çakışıyor.";
  return {x, height, area: railBase * height / 2, foot};
}
export type RailMeasurement = ReturnType<typeof railMeasurement>;

export function compareRails(first: RailMeasurement, second: RailMeasurement) {
  if (first.x === second.x && first.height === second.height) return "İki ölçümde C aynı noktada.";
  if (first.height === second.height) {
    return `C aynı ray üzerinde yer değiştirdi. Dik yükseklik ${first.height} cm, alan ${first.area} cm² kaldı.`;
  }
  const delta = second.height-first.height;
  const verb = delta > 0 ? "arttı" : "azaldı";
  return `Dik yükseklik ${Math.abs(delta)} cm ${verb}. Alan ${Math.abs(second.area-first.area)} cm² ${verb}.`;
}

export const apexRailSupplement = {
  title: apexRailTitle,
  figureTitle: apexRailTitle,
  appendSection: true as const,
  paragraphs: [
    "Üçgen bir yelkenin kalıbını çiziyorsun. Alt kenar AB, kâğıt üzerinde 8 cm. Üçüncü köşeyi işaretlemek için AB’ye paralel bir cetvel kullandığında C’yi aynı cetvel üzerinde istediğin yere taşıyabilirsin.",
    "Önce C’yi sağa kaydır, hatta B’yi geç. Sonra C’nin yatay konumunu koruyarak cetveli yukarı al. İki hareketten hangisi ne kadar kumaş gerektiğini değiştirir? CH, C’den AB doğrusuna indirilen dikmedir.",
  ],
  summary: "AB = 8 cm olduğundan alan 4 × CH olur. C aynı paralel üzerinde kayarken CH sabittir. Ray tabandan 1 cm uzaklaştırılırsa alan 4 cm² artar.",
  recall: [{
    prompt: "Tepe B’yi geçince dikme ayağı tabanın uzantısına düştü. Alanı hesaplarken hangi uzunluğu taban olarak kullanırsın?",
    answer: "Üçgenin AB kenarını, yani 8 cm’yi kullanırım. CH, AB’nin bulunduğu doğruya olan dik uzaklıktır.",
  }],
};
