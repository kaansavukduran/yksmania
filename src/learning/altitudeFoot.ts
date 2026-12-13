export const altitudeFootTitle = "Yükseklik ayağı kayınca dik kenarlar nasıl değişir?";
export const hypotenuse = 25;
export const firstFoot = 196;
export const lastFoot = hypotenuse * 100 - firstFoot;

const digits = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 4});
const shortDigits = new Intl.NumberFormat("tr-TR", {maximumFractionDigits: 2});
export function decimal(value: number) {
  return digits.format(value);
}

export function altitudeReading(hundredths: number) {
  if (!Number.isInteger(hundredths) || hundredths < firstFoot || hundredths > lastFoot) {
    throw new RangeError("BH uzunluğu 1,96–23,04 cm arasında, yüzde birlik adımlarla değişir.");
  }
  const other = hypotenuse * 100 - hundredths;
  const bh = hundredths / 100;
  const hc = other / 100;
  const ab = Math.sqrt(hundredths) / 2;
  const ac = Math.sqrt(other) / 2;
  const ah = Math.sqrt(hundredths * other) / 100;
  function length(value: number, exact: boolean) {
    return (exact ? "= " : "≈ ") + shortDigits.format(value) + " cm";
  }
  return {
    bh, hc, ab, ac, ah,
    abSquared: hundredths / 4,
    acSquared: other / 4,
    ahSquared: hundredths * other / 10000,
    abText: length(ab, Number.isInteger(Math.sqrt(hundredths))),
    acText: length(ac, Number.isInteger(Math.sqrt(other))),
    ahText: length(ah, Number.isInteger(Math.sqrt(hundredths * other))),
  };
}
export type AltitudeReading = ReturnType<typeof altitudeReading>;

export const altitudeFootSupplement = {
  title: altitudeFootTitle,
  figureTitle: altitudeFootTitle,
  appendSection: true as const,
  paragraphs: [
    "25 cm’lik BC cetveli üzerine, A köşesi dik olan bir üçgen çiz. A’dan cetvele inen dikme BC’yi H’de kessin. AB kenarının cetveldeki izdüşümü BH, AC kenarınınki HC olur.",
    "Küçük ABH üçgeni büyük CBA üçgenine benzerdir. B açısı ortaktır, H ile A dik açıdır. Bu yüzden BH/AB = AB/BC olur. Öteki kenar için de HC/AC = AC/BC yazılır. İki küçük üçgenin benzerliği ise BH/AH = AH/HC verir.",
  ],
  summary: "AB² = BC · BH ve AC² = BC · HC. Bu eşitlikleri toplarsan AB² + AC² = BC · (BH + HC) = BC² elde edersin. Yükseklik için AH² = BH · HC olur.",
  recall: [{
    prompt: "BC uzunluğu sabitken BH ile HC yer değiştirirse dik kenarlar ve yükseklik nasıl değişir?",
    answer: "AB ile AC uzunlukları yer değiştirir. BH · HC çarpımı aynı kaldığından AH değişmez.",
  }],
};
