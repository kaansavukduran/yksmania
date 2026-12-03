import type { WorkedExample } from "./guides/types";

export const projectionLengthTitle = "Dik izdüşümleri tek vektörde birleştir";
export const polygonDotTitle = "Düzgün çokgenin kenar yönlerini karşılaştır";
export const unitU = [4 / 5, 3 / 5] as const;
export const unitV = [-3 / 5, 4 / 5] as const;

export function projectionLength(alongU: number, alongV: number) {
  return {
    x: alongU * unitU[0] + alongV * unitV[0],
    y: alongU * unitU[1] + alongV * unitV[1],
    length: Math.hypot(alongU, alongV),
  };
}

export function polygonDotPairs(sides: number, separation: number) {
  const angle = 360 * Math.min(separation, sides - separation) / sides;
  let positive = 0;
  for (let first = 0; first < sides; first++) {
    for (let second = first + 1; second < sides; second++) {
      if (4 * Math.min(second - first, sides - second + first) < sides) positive++;
    }
  }
  return { angle, positive, total: sides * (sides - 1) / 2, sign: angle < 90 ? "pozitif" : angle === 90 ? "sıfır" : "negatif" };
}

export const projectionLengthExample: WorkedExample = {
  title: "Dik izdüşüm uzunluklarıyla vektörün boyunu bul",
  scopeNote: "2018 AYT’de kullanılan tarihsel izdüşüm yöntemi. Dik eksenlerde bileşen okuma becerisi Fizikte de kullanılır.",
  prompt: "Bir vektörün birbirine dik iki doğrultu üzerindeki izdüşüm uzunlukları 4 ve 2 birim. Vektörün uzunluğu kaç birim?",
  strategy: "Dik bileşenleri bir dik üçgenin iki kısa kenarı olarak kullan.",
  steps: [
    { label: "İki doğrultunun dikliğini doğrula", explanation: "Çizimde iki doğrultunun açısı 90°. Bir doğrultu üzerindeki izdüşüm öteki doğrultunun bileşenini taşımaz.", figureTitle: projectionLengthTitle },
    { label: "Büyüklükleri Pisagor’da birleştir", explanation: "İki izdüşümün yönleri bilinmese de kareleri pozitiftir.", expression: "|v|² = 4² + 2² = 20" },
    { label: "Pozitif karekökü al", explanation: "Vektör uzunluğu negatif olamaz.", expression: "|v| = 2√5" },
  ],
  answer: "2√5 birim",
  check: "Bileşenlerden biri yön değiştirince kareler ve vektörün boyu aynı kalır.",
  pitfall: "İzdüşüm uzunluklarını toplama. Pisagor eşitliği için doğrultuların dikliğini kontrol et.",
};

export const polygonDotExample: WorkedExample = {
  title: "Altıgenin iki kenar yönü hangi çiftlerde dar açı yapar?",
  scopeNote: "2018 AYT’deki tarihsel iç çarpım sorusundan hareketle dönüş açısı ve sırasız çift sayma birlikte çalışılır.",
  prompt: "Düzgün altıgenin kenarlarını çember çevresinde aynı yönde dolaşan altı vektör olarak al. Rastgele seçilen iki ayrı kenar vektörünün iç çarpımının pozitif olma olasılığı nedir?",
  strategy: "Vektörleri ortak başlangıca taşı. Aralarındaki küçük açının dar olduğu çiftleri say.",
  steps: [
    { label: "Ardışık kenar yönlerindeki dönüşü bul", explanation: "Düzgün altıgenin bir kenarından sonrakine 360°/6 = 60° dönülür. Bu açıda iç çarpım pozitiftir.", figureTitle: polygonDotTitle },
    { label: "Daha uzak kenarları ele", explanation: "İki veya üç adım arayla gelen kenarlar 120° ya da 180° açı yapar. Çizimde yalnız komşu altı çift dar açı verir." },
    { label: "Sırasız çiftleri say", explanation: "Altı vektörden iki farklı vektör 6 · 5 / 2 = 15 biçimde seçilir.", expression: "6/15 = 2/5" },
  ],
  answer: "2/5",
  check: "İlk ve son kenar da çokgen üzerinde komşudur.",
  pitfall: "Aynı çifti seçilme sırası değiştiğinde ikinci kez sayma.",
};
