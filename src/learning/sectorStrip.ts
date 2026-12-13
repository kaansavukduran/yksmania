import type { WorkedExample } from "./guides/types";

export const sectorStripTitle = "Dilimler dizilince alan değişir mi?";
export const sectorCounts = [4, 8, 16, 32, 64];

// The straight edge joining arc endpoints is the chord. Adjacent tips
// differ by half a chord horizontally and one apothem vertically.
export function sectorMetrics(r: number, n: number) {
  const halfChord = r * Math.sin(Math.PI / n);
  const height = r * Math.cos(Math.PI / n);
  return { halfChord, height, sagitta: r - height };
}

export function sectorStrip(r: number, n: number) {
  if (!Number.isInteger(r) || r < 2 || r > 6 || !sectorCounts.includes(n)) throw new RangeError("Dilim ölçüleri");
  const { halfChord, height, sagitta } = sectorMetrics(r, n);
  return {
    r, n, halfChord, height, sagitta,
    angle: 360 / n, areaPi: r * r, arcPi: 2 * r / n, piecePi: r * r / n,
    pieces: Array.from({ length: n }, (_, i) => ({
      x: (i - (n - 1) / 2) * halfChord, y: i % 2 ? -height / 2 : height / 2,
      rotation: i % 2 ? 180 : 0,
    })),
  };
}

const example: WorkedExample = {
  title: "Sekiz parçalı bir bardak altlığı",
  prompt: "Yarıçapı 4 cm olan yuvarlak bir keçe 8 eş dilime ayrılıyor. Bir dilimin yay uzunluğu ve alanı kaçtır? Dilimler yan yana dizilince ne kadar yer kaplar?",
  strategy: "Çevre, kenarın uzunluğunu verir. Alan, keçenin kapladığı yeri ölçer. İkisini de sekize böl.",
  steps: [
    { label: "Açıyı bul", expression: "360° ÷ 8 = 45°", explanation: "Her dilim tam turun sekizde biri." },
    { label: "Yayı ölç", expression: "2π · 4 ÷ 8 = π cm", explanation: "Dıştaki eğriyi ölçüyoruz. İki düz kesik kenar yayın parçası değil." },
    { label: "Alanı paylaş", expression: "π · 4² ÷ 8 = 2π cm²", explanation: "Eş dilimler aynı miktarda keçe içerir." },
    { label: "Yeniden diz", expression: "8 · 2π = 16π cm²", explanation: "Bir dilimin ucunu yukarı, diğerininkini aşağı çevir. Komşu düz kenarlar çakışır. Keçe kaybı yok." },
  ],
  answer: "Bir yay π cm, bir dilim 2π cm². Şeridin alanı 16π cm².",
  check: "Üst sırada dört yay var. Uzunlukları toplamı 4π cm, yani çevrenin yarısı.",
  pitfall: "Şeridin üstü hâlâ dalgalı. Dört yayın toplamıyla uçları arasındaki düz mesafeyi karıştırma.",
};

export const sectorStripSupplement = {
  title: sectorStripTitle, figureTitle: sectorStripTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Merkezden çembere uzanan doğru parçasına yarıçap denir. Uzunluğu r olsun. İki yarıçap ve aralarındaki yay bir dilimi sınırlar. Merkez açısı α derece ise dilim, dairenin α/360 kadarını kaplar.",
    "Eş dilimleri bir ters bir düz diz. Üstteki yaylar çevrenin yarısı olan πr uzunluğunu paylaşır. Dilimler inceldikçe üst ve alt kenarlar düzleşir, eğik yanlar dikleşir. Şerit, tabanı πr ve yüksekliği r olan bir dikdörtgene yaklaşır.",
    "Kesip dizmek alanı korur. Dikdörtgenin alanı taban ile yüksekliğin çarpımı olduğundan dairenin alanı πr · r = πr² olur.",
  ],
  summary: "Çevre 2πr, alan πr². Bir dilim için her birini α/360 ile çarp. Yarıçap iki katına çıkarsa yay iki, aynı açılı dilimin alanı dört katına çıkar.",
};
