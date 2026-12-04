import { txt, type Question } from "../domain/model";
import type { SourceMathNode, SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const greenWavePracticeSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/fizik/files/basic-html/page47.html";
const recommendedSpeed = 72;
const fullDistance = 800;
const firstDuration = 18;
const speedMetres = recommendedSpeed / 3.6;
const totalDuration = fullDistance / speedMetres;
const remainingTime = totalDuration - firstDuration;

export const greenWaveTimingQuestion = {
  id: "dogrusal-hareket-yesil-dalga-varis-960",
  prompt: txt("İdeal bir yeşil dalga modelinde A ile B ışıkları arasında 800 m var. Aracın ilk 400 m’si 18 s sürdü. Tüm yolun ortalama sürati levhadaki değer olacaksa kalan 400 m kaç saniye sürmelidir?"),
  options: [18, 20, remainingTime, totalDuration, totalDuration + firstDuration].map(value => txt(`${value} s`)),
  answer: 2,
  hint: txt("Önce levhadaki km/sa değerini m/s’ye çevir. Sonra bütün 800 m için gereken toplam süreyi bul."),
  explanation: txt("72 km/sa, 20 m/s eder. 800 m için toplam süre 40 s. İlk 18 s kullanıldığına göre kalan süre 22 s’dir."),
  skill: "Bütün yolun ortalama süratinden ikinci parçanın süresini bulma",
  guidance: {
    knowledge: ["Ortalama sürat, toplam yolun toplam süreye bölümüdür."],
    strategy: "Levhadaki değer bütün güzergâha uygulanır. Sonra geçen süreyi bütünden çıkar.",
    steps: [
      "72 km/sa değerini 3,6’ya bölünce 20 m/s elde edilir.",
      "800 m ÷ 20 m/s = 40 s. Bu A’dan B’ye toplam süredir.",
      "40 s − 18 s = 22 s. Bu yalnız kalan 400 m’nin süresidir.",
    ],
    optionReasons: [
      "18 s ilk parçanın süresi. Aynı süre tekrar kullanılsa toplam 36 s olur.",
      "20 s, toplam süreyi ikiye böler. İlk yarının 18 s olduğu verilmiş.",
      "22 s ile ilk 18 s birleştirildiğinde 40 s olur. 800 m ÷ 40 s = 20 m/s.",
      "40 s, iki parçanın toplam süresidir. Yalnız ikinci parça soruluyor.",
      "58 s, ilk süreyi toplam süreye ekler. İlk süre bütünün içindedir.",
    ],
    commonError: "Bütün yolun ortalama süratini iki yarıda da ayrı ayrı kullanmak.",
    check: "18 s + 22 s = 40 s. 800 m ÷ 40 s × 3,6 = 72 km/sa.",
  },
} satisfies Question;

const text = (value: string): SourceMathNode => ({ kind: "text", text: value });

export const greenWaveTimingFigures = {
  figure: {
    kind: "geometry",
    title: "Yeşil dalga sürat levhası",
    alt: "Dairesel levhada 72 km/sa, altındaki levhada Yeşil dalga yazıyor.",
    caption: null,
    viewBox: [0, 0, 250, 153],
    circles: [{ center: [125, 57], radius: 40, emphasis: true }],
    segments: [
      { from: [37, 111], to: [213, 111] },
      { from: [213, 111], to: [213, 146] },
      { from: [213, 146], to: [37, 146] },
      { from: [37, 146], to: [37, 111] },
    ],
    labels: [
      { at: [125, 49], text: String(recommendedSpeed), size: 26, anchor: "middle" },
      { at: [125, 78], text: "km/sa", size: 16, anchor: "middle" },
      { at: [125, 135], text: "Yeşil dalga", size: 19, anchor: "middle" },
    ],
  },
  hintFigure: {
    kind: "table",
    title: "İlk yarıyı toplam yoldan ayır",
    alt: "İlk 400 m 18 s. İkinci 400 m’nin süresi bilinmiyor. Toplam 800 m.",
    headers: ["Bölüm", "Alınan yol", "Geçen süre"],
    rows: [
      ["İlk yarı", "400 m", `${firstDuration} s`],
      ["İkinci yarı", "400 m", "?"],
      ["Bütün yol", `${fullDistance} m`, "?"],
    ],
  },
  stepFigures: [
    {
      kind: "math",
      title: "Levhadaki sürati dönüştür",
      alt: "72 kilometre bölü saat, saniyede 20 metredir.",
      expression: text(`${recommendedSpeed} km/sa ÷ 3,6 = ${speedMetres} m/s`),
    },
    {
      kind: "math",
      title: "Bütün yolun süresini bul",
      alt: "800 metreyi saniyede 20 metreye bölünce 40 saniye bulunur.",
      expression: { kind: "row", items: [{ kind: "fraction", numerator: text(`${fullDistance} m`), denominator: text(`${speedMetres} m/s`) }, text(` = ${totalDuration} s`)] },
    },
    {
      kind: "table",
      title: "Kalan 400 metrenin süresi",
      alt: "Toplam 40 saniyenin ilk 18 saniyesi geçti. İkinci bölüm 22 saniye sürer.",
      headers: ["Toplam", "İlk bölüm", "Kalan"],
      rows: [[`${totalDuration} s`, `${firstDuration} s`, `${remainingTime} s`]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: SourceQuestionFigureSpec[] };
