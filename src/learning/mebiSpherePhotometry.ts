import type { WorkedExample } from "./guides/types";

export const spherePhotometryTitle = "Candela, lümen ve lüksü yerlerine koy";
export const spherePatchExampleTitle = "Tam küre ile 1 m² parçanın akısını ayır";
export const sphereLuminousIntensityCd = 15;
export const spherePatchAreaM2 = 1;

export function spherePhotometry(radiusM: number) {
  const solidAngleSr = spherePatchAreaM2 / radiusM ** 2;
  return {
    solidAngleSr,
    halfAngleRad: Math.acos(1 - solidAngleSr / (2 * Math.PI)),
    totalLumens: 4 * Math.PI * sphereLuminousIntensityCd,
    patchLumens: sphereLuminousIntensityCd * solidAngleSr,
    illuminanceLux: sphereLuminousIntensityCd / radiusM ** 2,
  };
}

export const spherePatchExample: WorkedExample = {
  title: spherePatchExampleTitle,
  prompt: "İdeal bir noktasal kaynak her yönde 15 cd ile ışık yayıyor. Soğurma yok. Merkezinde bu kaynak bulunan 1 m ve 2 m yarıçaplı iki küre düşün. Her küre üzerindeki 1 m² parça kaç lümen alır? Bütün kürenin aldığı akı değişir mi?",
  strategy: "Sabit alanın kaynaktan görünen payını A/r² ile, bütün küreyi 4π steradyanla hesapla.",
  steps: [
    { label: "1 m yarıçapta", expression: "Ω = 1/1² = 1 sr; Φ = 15 × 1 = 15 lm", explanation: "1 m² parça, bu uzaklıkta 1 steradyan yer kaplar.", figureTitle: spherePhotometryTitle },
    { label: "2 m yarıçapta", expression: "Ω = 1/2² = 0,25 sr; Φ = 15 × 0,25 = 3,75 lm", explanation: "Aynı fiziksel alan daha küçük katı açı kaplar. Çizimde 2 m seç." },
    { label: "Bütün küre", expression: "Φtoplam = 4π × 15 = 60π lm", explanation: "Tam küre her yarıçapta kaynaktan çıkan bütün yönleri kapsar." },
  ],
  answer: "Parça 15 lm’den 3,75 lm’ye iner. Bütün kürenin akısı her iki durumda 60π lm.",
  check: "Alan 1 m² olduğundan iki parçada da lüks değeri, lümendeki sayıya eşit. Birimleri ayrı yaz.",
  pitfall: "15 cd kaynak şiddetidir. Değişen parçaya ulaşan lümen ve yüzeyin lüks değeridir.",
};

export const spherePhotometrySupplement = {
  title: spherePhotometryTitle,
  figureTitle: spherePhotometryTitle,
  paragraphs: [
    "Katı açı, bir yüzeyin merkezden bakıldığında kapsadığı yön payıdır. Birimi steradyan (sr). Küreye çizilmiş parçanın alanını yarıçapın karesine böl. 1 m yarıçapta 1 m² parça 1 sr kaplar. Aynı parça 2 m yarıçapta 0,25 sr kaplar.",
    "Her yönde sabit I veren kaynağın parçaya gönderdiği akı I·Ω. Bu yüzden 1 cd, 1 sr alanda 1 lm verir. Tam küre alanı 4πr² olduğundan tam katı açı her yarıçapta 4π sr’dir.",
  ],
  summary: "Küre üzerindeki parça için Ω = A/r² ve Φ = I·Ω. Tam küre 4π sr, kaynak her yönde eşitse toplam akı 4πI. Yüzeyin E değeri I/r².",
  examples: [spherePatchExample],
};
