import type { WorkedExample } from "./guides/types";

export const pairedConeVolumeTitle = "Koni yüksekliğini eş hacim ve benzerlikle bul";
export const sharpenedRodTitle = "Silindir parçası koniye dönüşürken hacim azalır";
export const lowerConeHeight = 16;
export const lowerConeRadius = 4;
export function pairedConeVolume(baseElevation: number) {
  const radiusRatio = baseElevation/lowerConeHeight;
  const upperRadius = lowerConeRadius * radiusRatio;
  const upperHeight = lowerConeHeight / radiusRatio ** 2;
  return { upperRadius, upperHeight, apexElevation: baseElevation + upperHeight };
}

export const tipSizes = [1,2,3];
export function rodVolumes(length: number, tip: number) {
  const lost = 2 * tip / 3;
  const initial = length - lost;
  const final = initial - lost;
  return { initial, final, lost, lossPercentage: 100 * lost / initial };
}

export const pairedConeVolumeExample: WorkedExample = {
  title: "Eş hacimli iki konide yere göre tepe yüksekliği",
  prompt: "Aşağı bakan koninin tepesi zeminde, tabanı 16 cm yukarıda ve yarıçapı 4 cm. Yukarı bakan koninin tabanı öteki koniye 8 cm yüksekliğinde tam oturuyor. Hacimleri eşit. Üst koninin tepesi yerden kaç cm yukarıda?",
  strategy: "Alt koninin kesitlerinde benzerliği, iki koninin hacimlerinde taban alanı ile yüksekliği kullan.",
  steps: [
    { label: "Üst koninin tabanını benzerlikle bul", explanation: "8 cm, alt koni yüksekliğinin yarısı. Aynı yükseklikteki yatay kesitin yarıçapı da alt koninin taban yarıçapının yarısıdır.", expression: "r = 4 · 8/16 = 2 cm", figureTitle: pairedConeVolumeTitle },
    { label: "Hacimleri eşitle", explanation: "Her iki koninin π/3 çarpanı ortak. Yarıçap yarıya düşerse taban alanı dörtte bir olur ve yükseklik dört katına çıkar.", expression: "4² · 16 = 2² · h ⇒ h = 64 cm" },
    { label: "Yer seviyesinden ölç", explanation: "64 cm, üst koninin kendi boyu. Tabanı zeminden 8 cm yukarıda.", expression: "8 + 64 = 72 cm" },
  ],
  answer: "72 cm",
  check: "Alt ve üst koninin r²h çarpımı aynı 256 değerini verir.",
  pitfall: "Eş hacimde yarıçapı yalnız bir kat olarak kullanma. Yarıçapın karesi taban alanını belirler.",
};

export const sharpenedRodExample: WorkedExample = {
  title: "İkinci uç açıldığında kaybı başlangıç hacmine böl",
  prompt: "Toplam boyu 18 cm olan, sabit yarıçaplı bir çubuğun bir ucu 2 cm boyunda koni. Öteki ucu da aynı boyda koni biçiminde açılıyor, toplam boy değişmiyor. Hacim yüzde kaç azalır?",
  strategy: "Koni, aynı taban ve yükseklikteki silindirin üçte biri hacmindedir. İkinci uçta yalnız bu farkı çıkar.",
  steps: [
    { label: "Başlangıç hacmini ortak taban alanıyla yaz", explanation: "Başlangıçta 16 cm silindir ve 2 cm koni var. Taban alanına A de.", expression: "V₁ = 16A + 2A/3 = 50A/3", figureTitle: sharpenedRodTitle },
    { label: "İkinci uçtaki kaybı hesapla", explanation: "2 cm’lik silindir, aynı boyda koniye dönüşür. Kaybolan hacim silindir ile koni arasındaki farktır.", expression: "ΔV = 2A − 2A/3 = 4A/3" },
    { label: "Kaybı başlangıca göre karşılaştır", explanation: "Oran başlangıç hacmine göre alınır. A ve 1/3 ortak çarpanları sadeleşir.", expression: "(4A/3) / (50A/3) = 4/50 = %8" },
  ],
  answer: "%8",
  check: "Yeni hacim 14A + 4A/3 = 46A/3. Başlangıçtan farkı 4A/3.",
  pitfall: "Kesilen uç hacmi, koninin kendi hacmi değildir. Eski silindir ile kalan koni arasındaki farkı kullan.",
};
