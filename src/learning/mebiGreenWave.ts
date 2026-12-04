import type { WorkedExample } from "./guides/types";

export const greenWaveTitle = "Yeşil dalgada varış aralığını oku";
export const greenWaveSolutionTitle = "Üçüncü ışıkta 42. saniye";
export const greenWaveLeg = 350;
export const greenWaveTarget = 70;

const greenWindows = [[18, 24], [36, 42]] as const;

export function greenWaveArrival(speed: number, light: 0 | 1) {
  const distance = (light + 1) * greenWaveLeg;
  const arrival = distance * 36 / (speed * 10);
  const [start, end] = greenWindows[light];
  return { distance, arrival, start, end, withinWindow: arrival >= start && arrival < end };
}

const example: WorkedExample = {
  title: "Aynı sürat iki ışıkta da yeşile denk gelir mi?",
  prompt: "İdeal modelde A–B ve B–C arası 350’şer m. B 18–24 s, C 36–42 s arasında yeşil. Sağ uçta ışık kapanıyor. Araç A’dan 60 km/sa ile durmadan ilerlerse hangi ışıklara yeşil aralığında varır?",
  strategy: "İlk 350 m’nin süresini bul. Aynı süratte ikinci 350 m’nin de aynı süreyi aldığına dikkat et.",
  steps: [
    { label: "İki varış zamanını bul", expression: "350 ÷ (60 ÷ 3,6) = 21 s. 2 × 21 = 42 s.", explanation: "İlk ışığa yolculuk başladıktan 21 s, ikinci ışığa 42 s sonra varılır." },
    { label: "Aralığın sonunu kontrol et", expression: "18 ≤ 21 < 24, 42 < 42 sağlanmaz", explanation: "B’de ışık hâlâ yeşil. C’de 42 s, yeşilin bittiği andır.", figureTitle: greenWaveSolutionTitle },
  ],
  answer: "B’ye yeşil aralıkta varır. C’ye vardığı 42. saniyede yeşil bitmiştir.",
  check: "Sürgü 60 km/sa iken B’nin varış işareti yeşil alanın içinde, C’ninki sağ sınırda görünür.",
  pitfall: "Yeşil aralığının kapanma anını da yeşil saymak.",
};

export const greenWaveSupplement = {
  title: greenWaveTitle,
  figureTitle: greenWaveTitle,
  paragraphs: [
    "Yeşil dalgada arka arkaya duran ışıkların yeşile geçiş zamanları kaydırılır. Levha koordinasyon için kullanılan örnek sürati gösterir. Bu değerle bir kavşaktan ötekine ulaşma süresi yeşil başlangıçları arasındaki kaymaya yakın olur.",
    "Modelde araç A’dan 0. saniyede çıkar. A–B ve B–C arası 350’şer metre. Sonraki iki kavşağın yeşil aralıkları açıkça verilmiştir. Grafik durmadan ilerleme hesabını gösterir. Bir önceki ışığa kırmızıda varılırsa daha sonraki hesap artık gerçekleşen varış zamanı olmaz.",
  ],
  summary: "Mesafeyi sürate böl, varış saniyesini bul ve ilgili ışığın yeşil kaldığı zaman aralığıyla karşılaştır.",
  appendSection: true as const,
  examples: [example],
};
