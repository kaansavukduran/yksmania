import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import { timePlot } from "./sourceTimePlot";

const times = [0, 2, 4, 6];
const distances = [0, 8, 16, 24];
const duration = times[times.length - 1];
const options = ["Grafik I", "Grafik II", "Grafik III", "Grafik IV", "Grafik V"];
const speeds = [[0, 8], [4, 4], [8, 8], [0, 4], [2, 2]] as const;

export const speedTableQuestion = {
  id: "dogrusal-hareket-yol-tablosu-surat",
  prompt: txt("Tabloda bir aracın toplam aldığı yol veriliyor. 0–6 saniye arasında hangi sürat–zaman grafiği tabloyla uyumlu olabilir?"),
  options: options.map(txt),
  answer: 1,
  hint: txt("Ardışık zaman değerleri arasında geçen süreyi ve o aralıkta alınan ek yolu ayrı bul."),
  explanation: txt("Her 2 saniyede 8 m daha yol alınır. Bu, her aralıkta 4 m/s ortalama sürat verir. Seçeneklerde her iki saniyede 8 m veren tek grafik II’dir."),
  skill: "Birikimli yol tablosundan sürat grafiğini seçme",
  guidance: {
    knowledge: ["Sürat–zaman grafiğinin altında kalan alan, o aralıkta alınan yoldur."],
    strategy: "Önce iki ardışık ölçüm arasındaki yol farkını bul. Grafiklerde aynı aralığın alanıyla karşılaştır.",
    steps: [
      "Ardışık yol farkları 8 − 0 = 8, 16 − 8 = 8 ve 24 − 16 = 8 metredir. Her aralık 2 saniye sürüyor.",
      "4 m/s’deki yatay çizgi her aralıkta 4 × 2 = 8 m verir. Tabloyla uyumlu olan Grafik II.",
    ],
    optionReasons: [
      "Grafik I’in toplam alanı 24 m çıkar ama ilk 2 saniyenin alanı 8/3 m’dir. İlk ölçüm 8 m.",
      "Grafik II’de her 2 saniyenin alanı 8 m, üç aralık toplamı 24 m. Bütün ölçümlerle uyumlu.",
      "Grafik III’te her 2 saniyede 16 m alınır. Verilen artış bunun yarısıdır.",
      "Grafik IV’ün toplam alanı 12 m’dir. Son ölçüm 24 m.",
      "Grafik V’te her 2 saniyede 4 m alınır. Tablo her aralıkta 8 m artar.",
    ],
    commonError: "Tablodaki birikimli yol arttığı için süratin de arttığını varsaymak.",
    check: "4 m/s ile 2, 4 ve 6 saniyede biriken yollar 8, 16 ve 24 metredir. Tablodaki üç değerle aynı.",
  },
} satisfies Question;

function chart(index: number) {
  return timePlot(options[index], "Sürat", "sürat", "m/s", speeds[index], duration);
}

export const speedTableFigureData = {
  speeds,
  distances,
  times,
  figure: {
    kind: "table",
    title: "Yol ölçümleri",
    alt: "İlk sütun zaman, ikinci sütun birikimli yol. Dört ölçüm satırı var.",
    headers: ["Zaman (s)", "Toplam yol (m)"],
    rows: times.map((time, index) => [String(time), String(distances[index])]),
  } satisfies SourceQuestionFigureSpec,
  optionFigures: options.map((_, index) => chart(index)),
  hintFigure: {
    kind: "table",
    title: "İlk aralığın iki ucu",
    alt: "İlk iki ölçümü ayrı sütunlarda karşılaştır. Zaman farkını ve yol farkını bul.",
    headers: ["Ölçüm", "İlk", "İkinci"],
    rows: [["Zaman (s)", String(times[0]), String(times[1])], ["Yol (m)", String(distances[0]), String(distances[1])]],
  } satisfies SourceQuestionFigureSpec,
  stepFigures: [
    {
      kind: "table",
      title: "Her aralıkta alınan ek yol",
      alt: "Üç aralığın her biri iki saniye ve her birinde alınan yol sekiz metredir.",
      headers: ["Zaman aralığı (s)", "Ek yol (m)"],
      rows: times.slice(1).map((time, index) => [`${times[index]}–${time}`, String(distances[index + 1] - distances[index])]),
    } satisfies SourceQuestionFigureSpec,
    { ...chart(speedTableQuestion.answer), title: "Her aralıkta aynı alan" },
  ],
};
