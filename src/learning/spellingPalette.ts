export const spellingPaletteTitle = "Daldan kumaşa, boşluk nereye gitti?";

export const paletteScenes = [
  {
    id: "branch", label: "Dal", first: "nar", last: "çiçeği", separate: true,
    before: "Daldaki", after: "sabah açtı.",
    picture: "Nar ağacının dalında, yaprakların arasında yeni açmış bir çiçek.",
    clue: "Sabah açan şey bir bitki parçası mı, bir renk mi?",
    why: "Dalda açan gerçek bir çiçek. Çiçek sözcüğü kendi anlamını korur. Nar, hangi ağacın çiçeği olduğunu söyler.",
    mistake: "Bitişik yazarsan bir rengin dalda açtığını söylemiş olursun.",
  },
  {
    id: "lining", label: "Astar", first: "nar", last: "çiçeği", separate: false,
    before: "Terzi astar için", after: "bir kumaş seçti.",
    picture: "Üzerinde desen bulunmayan, turuncuya çalan kırmızı bir kumaş topu.",
    clue: "Terzinin seçtiği kumaşın üzerinde çiçek deseni var mı? Kumaşın hangi özelliği anlatılıyor?",
    why: "Burada sözün bütünü bir rengin adı. Çiçek sözcüğü gerçek anlamından uzaklaştığı için bu renk adı bitişik yazılır.",
    mistake: "Ayrı biçim gerçek çiçeği anlatır. Terzi kumaşın rengini söylüyor.",
  },
  {
    id: "collar", label: "Yaka", first: "gece", last: "mavisi", separate: true,
    before: "Terzi ceket yakası için", after: "bir kumaş aldı.",
    picture: "Ceketin yakası için seçilen koyu mavi bir kumaş topu.",
    clue: "İkinci sözcüğün içinde bir renk adı var mı?",
    why: "Mavi zaten bir renk adı. Bir renk adıyla kurulan bu isim tamlaması ayrı yazılır. Gece, mavinin tonunu anlatır.",
    mistake: "Bir rengin adı olması sözün mutlaka bitişik yazılacağı anlamına gelmez.",
  },
] as const;

export type PaletteScene = typeof paletteScenes[number];

export function readSpelling(scene: PaletteScene, separate: boolean | null, checked: boolean) {
  const gap = checked && separate !== null ? scene.separate : separate;
  const expression = gap === null ? "…" : scene.first + (gap ? " " : "") + scene.last;
  const sentence = [scene.before, expression, scene.after].join(" ");
  const measure = gap === null ? "Yazımı seç" : gap ? "2 sözcük · 1 boşluk" : "1 sözcük · 0 boşluk";
  const verdict = checked && separate !== null ? (separate === scene.separate ? "Doğru" : "Düzeltme") : null;
  return { gap, expression, sentence, measure, verdict };
}

export const spellingPaletteSupplement = {
  title: spellingPaletteTitle, figureTitle: spellingPaletteTitle, appendSection: true as const,
  paragraphs: [
    "Bir terzi bahçede gördüğü çiçeğin renginde astar arıyor. Dalı anlatırken kullandığı sözü kumaşın rengini söylerken de aynı biçimde mi yazar?",
    "Önce çizime bak. Boşluğa gelecek sözün neyi adlandırdığını bul. İki yazımı da dene, sonra seçimini kontrol et. Yaka için yeni bir renk seçince aynı kuralın geçerli olup olmadığını araştır.",
  ],
  summary: "Daldaki nar çiçeği ayrı, kumaşın rengi olan narçiçeği bitişik yazılır. Renk adlarının hepsini birleştirme. Gece mavisi, renk adıyla kurulan bir isim tamlamasıdır ve ayrı yazılır.",
  recall: [{
    prompt: "“Bakla çiçeği” ile “baklaçiçeği” aynı şeyi mi anlatır?",
    answer: "Bahçede açan bakla çiçeği ayrı yazılır. Bir kumaşın rengini bildirirken baklaçiçeği bitişik yazılır.",
  }],
};
