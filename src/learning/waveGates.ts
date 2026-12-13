import type { WorkedExample } from "./guides/types";

export const waterGatesTitle = "Dalga leğeninde iki algılayıcı";
export const signalGatesTitle = "Ses ve deprem dalgalarının geçiş kaydı";

export type WaveTrack = "water" | "sound" | "p" | "s";
type Settings = {
  media: readonly [string, string];
  speeds: readonly [number, number | null];
  frequencies: readonly [number, number];
  distance: number;
  unit: "m" | "km";
  mark: string;
};

export const tracks: Record<WaveTrack, Settings> = {
  water: {
    media: ["1 cm derinlik", "4 cm derinlik"],
    speeds: [Math.sqrt(9.81 * 0.01), Math.sqrt(9.81 * 0.04)],
    frequencies: [0.25, 0.5],
    distance: 4,
    unit: "m",
    mark: "tepe",
  },
  sound: {
    media: ["0 °C kuru hava", "20 °C kuru hava"],
    speeds: [331, 343],
    frequencies: [220, 440],
    distance: 3.43,
    unit: "m",
    mark: "sıkışma",
  },
  p: {
    media: ["Katı kaya", "Sıvı katman"],
    speeds: [6, 1.5],
    frequencies: [1, 2],
    distance: 12,
    unit: "km",
    mark: "sıkışma",
  },
  s: {
    media: ["Katı kaya", "Sıvı katman"],
    speeds: [3.5, null],
    frequencies: [1, 2],
    distance: 12,
    unit: "km",
    mark: "enine titreşim tepesi",
  },
};

export type SettingIndex = 0 | 1;
export const waveNumber = (n: number) =>
  n.toLocaleString("tr-TR", { maximumFractionDigits: 3 });

export function gateReading(
  track: WaveTrack,
  medium: SettingIndex,
  frequency: SettingIndex,
  percent: number,
) {
  const settings = tracks[track];
  const speed = settings.speeds[medium];
  if (speed === null) return null;
  const hz = settings.frequencies[frequency];
  const fraction = Math.min(100, Math.max(0, percent)) / 100;
  const transit = settings.distance / speed;
  const position = fraction * settings.distance;
  const wavelength = speed / hz;
  // The marked front is number zero in an already established periodic train.
  const fronts = [];
  const first = Math.ceil(-position / wavelength - 1e-10);
  const last = Math.floor((settings.distance - position) / wavelength + 1e-10);
  for (let i = first; i <= last; i += 1) {
    const at = Math.max(
      0,
      Math.min(settings.distance, position + i * wavelength),
    );
    fronts.push({ i, at });
  }
  return {
    speed,
    wavelength,
    transit,
    position,
    elapsed: transit * fraction,
    fronts,
  };
}

const waterExample: WorkedExample = {
  title: "Aynı kaynakla iki derinlik",
  prompt:
    "Bir düzenekte su 1 cm, ötekinde 4 cm derinliğinde. İki kaynak da dört saniyede bir tepe çıkarıyor. Aynı uzunluktaki yolda hangi tepe önce varır?",
  strategy:
    "Önce kaynak ayarını sabit tut. Her düzenekte aynı tepeyi iki algılayıcı arasında takip et.",
  steps: [
    {
      label: "Sığ leğeni oku",
      expression: "4 m yol yaklaşık 12,77 s",
      explanation: "Tepeler birbirinden yaklaşık 1,25 m uzakta.",
    },
    {
      label: "Derinliği artır",
      expression: "4 m yol yaklaşık 6,39 s",
      explanation:
        "İki komşu tepenin arası yaklaşık 2,51 m oldu. Kaynak hâlâ dört saniyede bir tepe üretiyor.",
    },
    {
      label: "Sonucu yorumla",
      expression: "Eşit yol, yarı süre",
      explanation:
        "Bu uzun dalgalı sığ su modelinde dört kat derinlik hızı iki katına çıkarır.",
    },
  ],
  answer:
    "4 cm derinlikte tepe önce varır. Kaynak sıklığı aynı kaldığından tepeler daha geniş aralıklarla ilerler.",
  check:
    "Her iki koşulda komşu tepeler bir algılayıcıdan dört saniye arayla geçer.",
  pitfall:
    "Tepeler arasındaki uzaklık arttığında kaynağın daha seyrek çalıştığını sanmak.",
};
const signalExample: WorkedExample = {
  title: "Aynı yol, farklı sismik kayıt",
  prompt:
    "Modelde iki algılayıcı arasında 12 km var. Aynı kaya içinde 1 Hz frekanslı P ve S dalgalarının işaretli cepheleri A’yı birlikte geçiyor. B istasyonu ne kaydeder?",
  strategy: "İki dalga için yol uzunluğunu eşit tut ve süreleri karşılaştır.",
  steps: [
    {
      label: "P kaydını oku",
      expression: "12 km ÷ 6 km/s = 2 s",
      explanation:
        "Sıkışma önce gelir. Birer saniye arayla oluşan iki sıkışmanın arası 6 km’dir.",
    },
    {
      label: "S kaydını oku",
      expression: "12 km ÷ 3,5 km/s ≈ 3,43 s",
      explanation:
        "Aynı frekansta S dalgası daha yavaştır. Eş fazlı iki tepesinin arası 3,5 km’dir.",
    },
    {
      label: "Sıvı katmanı dene",
      expression: "P için 8 s, doğrudan S için kayıt yok",
      explanation:
        "İdeal sıvı hacminde kayma geri çağırma kuvveti oluşmaz. S dalgasına bir varış süresi atanamaz.",
    },
  ],
  answer:
    "Bu kayada B, önce P’yi sonra S’yi kaydeder. Yol tümüyle ideal sıvı olduğunda doğrudan S kaydı oluşmaz.",
  check: "İlk iki kayıtta algılayıcıların uzaklığı ve kaynak frekansı aynıdır.",
  pitfall: "Sıvıdaki eksik S kaydını yalnızca çok geç gelen bir dalga saymak.",
};
export const waterGatesSupplement = {
  title: waterGatesTitle,
  figureTitle: waterGatesTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir leğende üreteç düzenli aralıklarla tepe çıkarıyor. A ve B algılayıcıları aynı tepe geçince zamanı kaydediyor. Tek bir tepeyi izle ve ardından komşu tepeler arasındaki uzaklığı oku.",
    "Her deneyde leğenin her yerinde aynı derinlik vardır. Uzun dalga boylu, küçük genlikli sığ su dalgalarını karşılaştırıyoruz. Buradaki hızlar bu koşullar için geçerlidir.",
  ],
  summary:
    "Kaynak frekansı sabitken daha derin leğende tepeler daha hızlı ilerler ve birbirinden uzaklaşır. Aynı leğende frekans artınca tepeler sıklaşır.",
  examples: [waterExample],
};
export const signalGatesSupplement = {
  title: signalGatesTitle,
  figureTitle: signalGatesTitle,
  appendSection: true as const,
  paragraphs: [
    "Havadaki ses basıncının en yüksek olduğu bölgeleri iki mikrofonla takip edebilirsin. Seçili sıkışmayı A’dan B’ye götür. Havayı ısıtıp aynı frekanstaki sesin varış süresini karşılaştır.",
    "Yer içindeki P ve S dalgaları için mikrofonların yerini iki sismik algılayıcı alır. Bu örnekte yol tek bir tür malzemeden geçer. Kaya ve sıvı için verilen hızlar örnek değerlerdir. Gerçek bir deprem birden çok frekans içerir.",
  ],
  summary:
    "Frekans kaynak tarafından belirlenir. Aynı ortam ve dalga türünde kaynak hızlanınca dalga boyu kısalır. İdeal sıvı hacminde doğrudan S dalgası yayılmaz.",
  examples: [signalExample],
};
