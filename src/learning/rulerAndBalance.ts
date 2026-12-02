import type { WorkedExample } from "./guides/types";

export const rulerMarginsTitle = "Cetvelin kenarıyla sıfır çizgisini ayır";
export const rulerMarginsExampleTitle = "İkinci cetveldeki işareti bul";
export const upperRulerScale = 8;
export const lowerRulerScale = 5;
export const lowerRulerMargin = 0.25;
export const lowerRulerLength = lowerRulerScale + 2 * lowerRulerMargin;

export function rulerAlignment(upperMargin: number) {
  const upperLength = upperRulerScale + 2 * upperMargin;
  const secondZero = lowerRulerLength + lowerRulerMargin;
  return { upperLength, secondZero, aligned: upperLength - secondZero };
}

export const transferBalanceTitle = "Bir ağırlığı taşıyınca iki kefeyi hesapla";
export const transferBalanceExampleTitle = "Terazide eklenen ağırlığı bul";
export const balanceStart = 30;
export const transferableWeights = [12, 18] as const;

export function balanceAfterTransfer(added: number, moved: number) {
  const left = balanceStart + moved;
  const right = balanceStart + added - moved;
  return { left, right, difference: left - right, required: 2 * moved };
}

export const rulerMarginsExample: WorkedExample = {
  title: rulerMarginsExampleTitle,
  prompt: "Üst cetvel 0–8 cm arasında işaretli ve iki yanında 1 cm boşluk var. Alttaki iki cetvelin her biri 0–5 cm arası işaretli ve iki yanında 0,25 cm boşluk var. Sol kenarlar hizalı, alt cetveller uç uca. Üst sağ kenar ikinci alt cetvelde hangi işarete denk gelir?",
  strategy: "Bütün ölçüleri sol fiziksel kenardan başlat. Alt ikinci cetveldeki sıfırın yerini bulunca farkı al.",
  steps: [
    { label: "Üst sağ kenarı ölç", explanation: "İki boşluk da gövdeye dahil. Sağ kenar soldan 1 + 8 + 1 = 10 cm uzakta.", figureTitle: rulerMarginsTitle },
    { label: "İkinci sıfıra kadar ilerle", explanation: "İlk alt cetvelin gövdesi 5,5 cm. İkinci alt cetvelin sıfırı için 0,25 cm daha ekle. Sıfırın konumu 5,75 cm." },
    { label: "İşareti oku", explanation: "10 − 5,75 = 4,25 cm." },
  ],
  answer: "İkinci alt cetvelde 4,25 cm.",
  check: "İkinci sıfırın konumuna 4,25 cm ekle. Yeniden 10 cm’ye ulaşırsın.",
  pitfall: "Sonuç ikinci cetvelde okunan değerdir. Ölçmeye gövdenin sol kenarından başlarsan sıfırdan önceki boşluğu da sayarsın.",
};

export const transferBalanceExample: WorkedExample = {
  title: transferBalanceExampleTitle,
  prompt: "Eş kollu terazinin sol kefesinde 30 g, sağında 12 ve 18 g vardır. Sağa bir ağırlık ekleniyor ve sağdan 12 g sola taşınınca denge kuruluyor. Kaç gram eklenmiştir?",
  strategy: "Taşınan ağırlığı sol tarafa ekle ve aynı miktarı sağdan çıkar.",
  steps: [
    { label: "Sol kefeyi yaz", explanation: "30 + 12 = 42 g.", figureTitle: transferBalanceTitle },
    { label: "Sağ kefeyi yaz", explanation: "Yeni ağırlığa x de. Sağda 30 + x − 12 = 18 + x kalır." },
    { label: "Dengeyi kur", explanation: "42 = 18 + x, yani x = 24 g. Sağ yük 24 eklenip 12 çıkınca net 12 artar." },
  ],
  answer: "24 g.",
  check: "Son kefeler 30 + 12 ve 18 + 24. İkisi de 42 g.",
  pitfall: "Taşınan 12 g iki kefeyi etkiler. Yalnız bir tarafta değişiklik yazarsan gereken ek ağırlığı yarıya indirirsin.",
};
