import type { GuideSection, WorkedExample } from "./guides/types";

export const soundIntensityTitle = "Ses şiddeti ve desibel düzeyi";
export const soundIntensityExampleTitle = "20 dB fark kaç kat şiddet?";

export const soundIntensityRange = { min: 0, max: 140, step: 10, init: 60 };
export const soundLevelExamples = new Map<number, string>([
  [0, "Referans düzeyi"],
  [10, "Nefes"],
  [20, "Yaprak hışırtısı"],
  [30, "Fısıltı"],
  [40, "Buzdolabı"],
  [50, "Sağanak yağış"],
  [60, "Konuşma"],
  [70, "Trafikteki otomobil"],
  [80, "Kamyon"],
  [90, "Saç kurutma makinesi"],
  [100, "Helikopter"],
  [110, "Trombon"],
  [120, "Polis sireni"],
  [130, "Jet motoru"],
  [140, "Havai fişek"],
]);

const exponentDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const superscript = (n: number) => [...String(n)].map((char) => char === "-" ? "⁻" : exponentDigits[Number(char)]).join("");
const precision = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

export function soundIntensityAt(levelDb: number) {
  const relativeExponent = levelDb / 10;
  const intensityExponent = relativeExponent - 12;
  const power = Math.floor(intensityExponent);
  const significand = 10 ** (intensityExponent - power);
  const factor = significand === 1 ? "" : `${precision.format(significand)} × `;
  return {
    levelDb,
    intensityWm2: 10 ** intensityExponent,
    relativeIntensity: 10 ** relativeExponent,
    intensityLabel: power === 0 ? `${precision.format(significand)} W/m²` : `${factor}10${superscript(power)} W/m²`,
  };
}

export const soundIntensityLevelDifference = (beforeDb: number, afterDb: number) => 10 ** ((afterDb - beforeDb) / 10);

export const soundIntensitySection: GuideSection = {
  title: soundIntensityTitle,
  figureTitle: soundIntensityTitle,
  paragraphs: [
    "Akustikte ses şiddeti, birim alandan geçen ortalama güçtür. Dalga yüzeye dik gelip güç o alana eşit yayılıyorsa I = P/A. Güç birimi watt, alan birimi metrekare olduğundan şiddetin birimi W/m²’dir. Güç enerjinin zamana göre aktarımıdır.",
    "Desibel, ses şiddetinin bir referansa göre aldığı düzeyin birimidir. Havadaki örneklerde referans I₀ = 10⁻¹² W/m². Düzey L = 10 log₁₀(I/I₀) dB. 0 dB referans şiddeti gösterir. Sıfır akustik güç anlamına gelmez.",
    "Aynı ölçek üzerinde 10 dB artış, ses şiddetini 10 ile çarpar. Yaklaşık 3 dB artış, şiddeti iki kata çıkarır. Cetveldeki nefes, fısıltı ve benzeri örnekler ders kitabında yaklaşık konumlarıyla veriliyor. Ölçülen düzeyi belirlerken kaynağa uzaklığı, ortamı ve ölçüm koşullarını da dikkate al.",
  ],
  table: {
    layout: "table",
    headers: ["Düzey", "Şiddet", "Referansa oran", "Yaklaşık örnek"],
    rows: Array.from(soundLevelExamples, ([level, example]) => {
      const reading = soundIntensityAt(level);
      return [`${level} dB`, reading.intensityLabel, `${reading.relativeIntensity.toLocaleString("tr-TR")} kat`, example];
    }),
  },
};

export const soundIntensityExample: WorkedExample = {
  title: "Aynı yöntemle 50 ve 70 dB ölçüldü",
  prompt: "Referans aynı. Önce 50 dB, sonra 70 dB ölçülüyor. İkinci ölçümde akustik şiddet kaç katına çıktı?",
  strategy: "Düzeyleri çıkar. Düzey farkını 10’a bölüp 10 tabanında üs olarak kullan.",
  steps: [
    { label: "Düzey farkı", expression: "70 − 50 = 20 dB", explanation: "Her iki ölçüm aynı referansı kullandığı için farkı doğrudan al." },
    { label: "Şiddet oranı", expression: "I₂/I₁ = 10^(20/10) = 100", explanation: "Düzey logaritmik olduğundan her 10 dB adımda şiddet 10 katına çıkar.", figureTitle: soundIntensityExampleTitle },
  ],
  answer: "Akustik şiddet 100 katına çıktı.",
  check: "50 dB için 10⁻⁷ W/m², 70 dB için 10⁻⁵ W/m². İkinci şiddeti ilk şiddete bölünce 100 bulunur.",
  pitfall: "70/50 işlemi dB sayılarının oranıdır. Fiziksel şiddetlerin oranı için logaritmik fark kullanılır.",
};
