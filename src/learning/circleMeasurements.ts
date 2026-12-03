import type { WorkedExample } from "./guides/types";

export const archDiagonalTitle = "Yarım çemberde iç dikdörtgenin köşegenini ölç";
export const concentricSlicesTitle = "Eş merkezli dilimlerde yarıçapın karesini kullan";
export const equalWireArcsTitle = "Aynı yay uzunluğunda yükseklik değişir";

export const archMarkerHeight = 1.5;
export function archMeasurements(degrees: number) {
  const angle = degrees * Math.PI / 180;
  const halfWidth = archMarkerHeight / Math.tan(angle);
  const height = 2 * archMarkerHeight;
  return {
    halfWidth, height,
    radius: Math.hypot(halfWidth, height),
    diagonal: 2 * Math.hypot(halfWidth, archMarkerHeight),
  };
}

export const sliceOuterRadius = 12;
export const sliceCount = 10;
export const outerPortions = 6;
export const innerPortions = 4;
export function servedSlices(innerRadius: number) {
  const outerAreaPi = sliceOuterRadius ** 2 * outerPortions / sliceCount;
  const innerAreaPi = innerRadius ** 2 * innerPortions / sliceCount;
  return { outerAreaPi, innerAreaPi, ratio: outerAreaPi / innerAreaPi };
}

export const wireLength = 12 * Math.PI;
export function wireArc(degrees: number) {
  const angle = degrees * Math.PI / 180;
  const radius = wireLength / angle;
  return { radius, halfChord: radius * Math.sin(angle / 2), rise: 2 * radius * Math.sin(angle / 4) ** 2 };
}

export const archDiagonalExample: WorkedExample = {
  title: "Kemerin içindeki çerçeveyi yarı boyuta indir",
  prompt: "Yarım çemberin çapı üzerinde duran dikdörtgenin üst köşeleri yayda. Bir yan kenarın ortası M, çapın ortası O. M’nin tabandan yüksekliği 1,5 m. O’daki dar açı, OM ile yatay arasında 30°. Dikdörtgenin köşegeni kaç metre?",
  strategy: "O’dan yan kenarın ortasına giden dik üçgendeki iki dik kenarı iki katına çıkarınca dikdörtgenin kenarları olur.",
  steps: [
    { label: "İç dik üçgeni bul", explanation: "Karşı dik kenar 1,5 m. Yatay kenar, dikdörtgenin yarı genişliği. OM hipotenüstür.", figureTitle: archDiagonalTitle },
    { label: "Sinüsten OM’yi hesapla", explanation: "30°’nin karşı kenarının hipotenüse oranı 1/2.", expression: "1,5 / |OM| = sin 30° = 1/2 ⇒ |OM| = 3 m" },
    { label: "Yarı boyuttan tam köşegene geç", explanation: "İki kenar da iki katına çıktığından hipotenüs de iki katına çıkar.", expression: "2 · 3 = 6 m" },
  ],
  answer: "6 m",
  check: "Tam yükseklik 3 m. Tam genişlik 3√3 m. Pisagor ile √(9 + 27) = 6 m.",
  pitfall: "OM, yarım çemberin yarıçapı değildir. Yarıçap, O’dan yay üzerindeki üst köşeye gider.",
};

export const concentricSlicesExample: WorkedExample = {
  title: "Merkezden paylaştırılan iki alanı karşılaştır",
  prompt: "Eş merkezli iki dairenin yarıçapları 12 cm ve 9 cm. Aynı merkezden on eş dilim çiziliyor. Bir grup büyük daireden altı tam dilim, öteki küçük daireden dört dilim boyuyor. Birinci alan ikinci alanın kaç katı?",
  strategy: "Her grubun dilim payı ile kendi dairesinin alanını çarp. Yarıçapı alanda karesiyle kullan.",
  steps: [
    { label: "Dilim payını yaz", explanation: "Dış dairenin 6/10’u, iç dairenin 4/10’u boyanıyor. Her dilimin merkez açısı 36°.", figureTitle: concentricSlicesTitle },
    { label: "Alanları hesapla", explanation: "Daire alanı πr² olduğundan yarıçapların kareleri 144 ve 81.", expression: "144π · 6/10 = 86,4π; 81π · 4/10 = 32,4π" },
    { label: "Alan oranını sadeleştir", explanation: "Ortak π ve on eş dilim paydası gider. Geriye kareler ve dilim adetleri kalır.", expression: "(6 · 144)/(4 · 81) = 8/3" },
  ],
  answer: "8/3 kat",
  check: "Yarıçaplar eşit olsaydı oran 6/4 kalırdı. İç daire küçüldüğü için bulduğumuz oran daha büyük.",
  pitfall: "Dilimler aynı açıda olsa da farklı yarıçapta eşit alan taşımaz. Alan oranı için yarıçapların oranını kareye al.",
};

export const equalWireArcsExample: WorkedExample = {
  title: "Bir telin iki yay biçiminde yükselişini bul",
  prompt: "Uzunluğu 12π cm olan bir tel önce 90°’lik çember yayı, sonra yarım çember yapılıyor. Her durumda yayın uçlarından orta noktasına olan dik yükseklik kaç cm?",
  strategy: "Telin uzunluğu yay uzunluğudur. Her biçimin yarıçapını ve merkezden kirişe dik uzaklığını ayrı bul.",
  steps: [
    { label: "Yarıçapları yay uzunluğundan çıkar", explanation: "İlk tel tam çemberin dörtte biri, ikinci tel yarısıdır.", expression: "12π = πR/2 ⇒ R=24; 12π = πr ⇒ r=12", figureTitle: equalWireArcsTitle },
    { label: "İlk kirişin uzaklığını hesapla", explanation: "90°’lik yayın yarısı 45°. Merkezden kirişe dik uzaklık 24·cos45° = 12√2 cm. Orta noktanın kirişten yüksekliği kalan kısımdır.", expression: "24 − 12√2 ≈ 7,03 cm" },
    { label: "Yarım çemberi karşılaştır", explanation: "Yarım çemberin kirişi çaptır. Merkezden kirişe uzaklık sıfır, yükseklik yarıçap kadardır.", expression: "12 − 0 = 12 cm" },
  ],
  answer: "İlk yükseklik 24 − 12√2 cm, ikinci yükseklik 12 cm.",
  check: "Yarıçapları ve açı paylarını yay uzunluğuna geri koyduğunda ikisi de 12π cm verir.",
  pitfall: "Kiriş düz parçadır. Yay uzunluğu, kiriş uzunluğu ve yayın kirişten yüksekliği üç farklı ölçüdür.",
};
