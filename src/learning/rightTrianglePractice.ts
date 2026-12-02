import { dim, poly, right, seg, ticks, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const rightTrianglePracticeTitle = "Dik üçgende karışık prova";

const cases = [
  {
    short: "Hipotenüs", label: "3 ve 4 birim", width: 4, height: 3,
    question: "Dik kenarlar 3 ve 4 birim. Hipotenüs kaç birim?",
    hint: "İki dik kenarın karelerini topla. Sonra pozitif karekök al.",
    answer: "c = √(9 + 16) = 5 birim.",
    given: ["4", "3", "c"], solved: ["4", "3", "5"],
  }, {
    short: "Dik kenar", label: "13 ve 12 birim", width: 5, height: 12,
    question: "Hipotenüs 13, bir dik kenar 12 birim. Diğer dik kenar kaç birim?",
    hint: "En uzun kenarın karesinden verilen dik kenarın karesini çıkar.",
    answer: "x = √(169 − 144) = 5 birim.",
    given: ["x", "12", "13"], solved: ["5", "12", "13"],
  }, {
    short: "Eş kenar", label: "8 ve 8 birim", width: 8, height: 8,
    question: "İki dik kenar da 8 birim. Hipotenüs kaç birim?",
    hint: "Dik kenarlar eşit. İki aynı kareyi topla veya 45°–45°–90° oranını kullan.",
    answer: "c = √(64 + 64) = 8√2 birim.",
    given: ["8", "8", "c"], solved: ["8", "8", "8√2"],
  }, {
    short: "Alan", label: "7 ve 10 birim", width: 10, height: 7,
    question: "Dik kenarlar 7 ve 10 birim. Üçgenin alanı kaç birim²?",
    hint: "Bir dik kenarı taban, ötekini ona ait yükseklik al.",
    answer: "Alan = 7 · 10 / 2 = 35 birim².",
    given: ["10", "7", ""], solved: ["10", "7", ""],
  }, {
    short: "İzdüşüm", label: "4 ve 9 birimlik izdüşümler", width: 13, height: 6,
    question: "Dik köşeden indirilen yükseklik hipotenüsü 4 ve 9 birime ayırıyor. Yükseklik kaç birim?",
    hint: "Hipotenüs parçalarının çarpımı, onlara dik yüksekliğin karesidir.",
    answer: "h = √(4 · 9) = 6 birim.",
    given: ["4", "9", "h"], solved: ["4", "9", "6"],
  }, {
    short: "Hata", label: "6 + 8 çıkarımını onar", width: 8, height: 6,
    question: "Dik kenarlar 6 ve 8 birim. Bir öğrenci hipotenüsü 6 + 8 = 14 buldu. İlk yanlış adım neydi?",
    hint: "Pisagor eşitliğinde hangi büyüklükler toplanıyor? Birimleri karşılaştır.",
    answer: "Kenarları doğrudan topladı. Kareler 36 + 64 = 100 eder. Karekök alınca hipotenüs 10 birim çıkar.",
    given: ["8", "6", "c"], solved: ["8", "6", "10"],
  }, {
    short: "Karekök", label: "5 ve 12 birim", width: 12, height: 5,
    question: "Dik kenarlar 5 ve 12 birim. Kareler toplamı 169 ise hipotenüs kaç birim?",
    hint: "Önce c² = 169 yaz. Bir uzunluğu pozitif karekök verir.",
    answer: "c = √169 = 13 birim. 5² + 12² = 25 + 144 = 169.",
    given: ["12", "5", "c"], solved: ["12", "5", "13"],
  },
];

export const rightTrianglePracticeFigure: FigureDef = {
  caption: "Alıştırmayı seç ve önce kendin dene. İstersen ipucunu, ardından cevabı aç.",
  alt: "Seçilen alıştırmaya ait dik üçgen. Verilen uzunluklar kenarlarda yazılı. İzdüşüm alıştırmasında hipotenüse inen dikme gösterilir.",
  picks: cases.map(({ label, question }) => ({ label, title: label, detail: [question] })),
  steps: ["Önce çöz", "İpucunu oku", "Cevabı denetle"],
  resetStepsOnPick: true,
  draw: (_value, step, pick = -1) => {
    const index = Math.max(0, pick);
    const { width, height, question, hint, answer, given, solved } = cases[index];
    const [aLabel, bLabel, cLabel] = step === 2 ? solved : given;
    const menuSize = Math.max(width, height);
    const labels = cases.map(({ short }, i) => txt(
      i === cases.length - 1 ? v(menuSize / 2, height + menuSize * 0.7)
        : v(menuSize * (0.12 + (i % 3) * 0.38), height + menuSize * (i < 3 ? 0.42 : 0.14)),
      short, "c", { pick: i },
    ));
    let triangle: El[];
    if (index === 4) {
      const B = v(0, 0), C = v(width, 0), H = v(4, 0), A = v(4, height);
      triangle = [poly([B, C, A], { fill: "a" }), right(A, B, C), right(H, A, C),
        seg(H, A, { dash: step < 2, tone: "b" }), dim(B, H, aLabel, A), dim(H, C, bLabel, A), dim(H, A, cLabel, B, "b")];
    } else {
      const A = v(0, 0), B = v(width, 0), C = v(0, height);
      triangle = [poly([A, B, C], { fill: "a" }), right(A, B, C),
        dim(A, B, aLabel, C), dim(A, C, bLabel, B),
        ...(cLabel ? [dim(B, C, cLabel, A)] : []),
        ...(index === 2 ? [ticks(A, B), ticks(A, C)] : [])];
    }
    return { els: [...labels, ...triangle], readout: [question, ...[hint, answer].slice(0, step)] };
  },
};

export const rightTrianglePracticeSupplement = {
  title: rightTrianglePracticeTitle,
  figureTitle: rightTrianglePracticeTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir alıştırma seç. Önce hangi uzunlukların verildiğini ve hangi büyüklüğün sorulduğunu söyle. İşlemi yap ve sonucunu verilen ölçülerle denetle.",
    "Her alıştırma için ipucunu ve cevabı ayrı açabilirsin. Başka alıştırmaya geçtiğinde kendi çözümünü denemen için ilk adım açılır.",
  ],
  summary: "Yedi kısa alıştırmada önce yöntemi seç. İpucunu ve cevabı hazır olduğunda aç.",
};
