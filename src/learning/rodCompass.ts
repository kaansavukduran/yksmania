import { geometry031FromSides } from "./geometryFoundation031Model";

export const rodCompassTitle = "Çubuk uçlarının izini iki çemberle bul";
export const rodCompassNote = {
  title: rodCompassTitle, figureTitle: rodCompassTitle, appendSection: true as const,
  paragraphs: [
    "Taban çubuğunu A ve B noktalarından masaya tuttur. A’ya bağladığın çubuğu döndürünce serbest ucu bir çember çizer. B’deki çubuğun ucu da kendi çemberi üzerinde gezer. İki ucun buluşacağı C noktası her iki izde de olmalı.",
    "AB’yi değiştir. Çemberler birbirine değerken uçlar buluşsa bile üç çubuk aynı doğru üzerinde kalır. Bir iç bölge oluşması için izlerin iki ayrı noktada kesişmesi gerekir.",
  ],
  summary: "AC = 6 cm, BC = 4 cm olsun. En küçük temas uzaklığı 6 − 4 = 2 cm, en büyük temas uzaklığı 6 + 4 = 10 cm. İki temasta da alan sıfır. Gerçek üçgen için 2 < AB < 10. Tam santimetreyle 3’ten 9’a kadar 7 seçim var.",
};

export type Rods = { ac: number; bc: number; ab: number };
export const initialRods = { ac: 6, bc: 4, ab: 8 };

export function rodCompass({ ac, bc, ab }: Rods) {
  if (![ac, bc, ab].every(v => Number.isInteger(v) && v >= 1) || ac > 9 || bc > 9 || ab > 19)
    throw new RangeError("Çubuk uzunluğu ölçüm aralığında olmalı.");
  const lower = Math.abs(ac - bc), upper = ac + bc;
  const result = geometry031FromSides(bc, ac, ab);
  const corner = result.triangle?.C ?? null;
  // Outside the interval, the nearest points are on the line of centres.
  const outer = ab >= upper;
  const tipA = corner?.x ?? (outer || ac > bc ? ac : -ac);
  const tipB = corner?.x ?? (outer || bc > ac ? ab - bc : ab + bc);
  const gap = Math.abs(tipB - tipA);
  const tangent = outer ? "dıştan" : "içten";
  const reason = corner ? "İki kesişim var. Dolu nokta ile boş nokta, AB’ye göre birbirinin yansıması olan iki olası köşedir."
    : !gap ? "Çemberler " + tangent + " teğet. A, B ve C aynı doğru üzerinde. Alan sıfır."
    : (outer ? "Taban iki kolun toplamından uzun." : "Küçük çember bütünüyle büyük çemberin içinde.") +
      " Uçlar en yakın konumda bile " + gap + " cm ayrı kalır.";
  const angles = result.triangle?.angles;
  const max = Math.max(ac, bc, ab);
  const largest = [bc === max ? "A" : "", ac === max ? "B" : "", ab === max ? "C" : ""].filter(Boolean).join(" ve ");
  const angleText = !angles ? "" : ac === bc && bc === ab ? "Eşkenar üçgenin her açısı 60°." :
    "C açısı " + (Math.abs(angles.C - Math.round(angles.C)) < 1e-8 ? "" : "yaklaşık ") +
    angles.C.toLocaleString("tr-TR", { maximumFractionDigits: 1 }) + "°. " + (largest.length === 1
      ? "En uzun kenar " + max + " cm. Karşısındaki " + largest + " açısı en büyük."
      : "En uzun iki kenar eşit. Karşılarındaki " + largest + " açıları da eşit ve en büyük.");
  return { lower, upper, corner, tipA, tipB, gap, reason, angleText, angles };
}
