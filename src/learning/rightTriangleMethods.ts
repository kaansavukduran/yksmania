import { ang, dim, foot, poly, right, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const rightTriangleMethodsTitle = "Verilene göre ilk işlemi seç";

const cases = [
  {
    label: "İki dik kenar", chartLabel: "Topla", horizontal: 12, vertical: 9,
    detail: "Dik kenarlar 9 ve 12. Hipotenüsü bul.",
    horizontalLabels: ["12", "12", "12"], verticalLabels: ["9", "9", "9"],
    diagonalLabels: ["c", "c", "15"],
    readout: ["9 ve 12 aynı dik köşede birleşiyor. Bu iki kenarın karelerini topla.",
      "c² = 9² + 12² = 81 + 144 = 225.", "c = √225 = 15 birim. 15, 9 ve 12’den büyüktür."],
  },
  {
    label: "Hipotenüs ve dik kenar", chartLabel: "Çıkar", horizontal: Math.sqrt(17 ** 2 - 8 ** 2), vertical: 8,
    detail: "Hipotenüs 17, bir dik kenar 8. Kalan dik kenarı bul.",
    horizontalLabels: ["x", "x", "15"], verticalLabels: ["8", "8", "8"],
    diagonalLabels: ["17", "17", "17"],
    readout: ["17 dik açının karşısında. Hipotenüsün karesinden 8’in karesini çıkar.",
      "x² = 17² − 8² = 289 − 64 = 225.", "x = √225 = 15 birim. Kontrol: 15² + 8² = 17²."],
  },
  {
    label: "30° ve hipotenüs", chartLabel: "Özel açı", horizontal: 9 * Math.sqrt(3), vertical: 18 / 2,
    detail: "Hipotenüs 18, bir dar açı 30°. İki dik kenarı bul.",
    horizontalLabels: ["y", "y", "9√3"], verticalLabels: ["x", "9", "9"],
    diagonalLabels: ["18", "18", "18"],
    readout: ["30° karşısındaki dik kenarı önce işaretle. Bu kenar hipotenüsün yarısıdır.",
      "Kısa dik kenar 18 / 2 = 9 birim.", "Uzun dik kenar 9√3 birim. Kontrol: 81 + 243 = 324 = 18²."],
  },
  {
    label: "Hipotenüse ait yükseklik", chartLabel: "Alan", horizontal: 8, vertical: 6,
    detail: "Dik kenarlar 6 ve 8, hipotenüs 10. Hipotenüse ait yüksekliği bul.",
    horizontalLabels: ["8", "8", "8"], verticalLabels: ["6", "6", "6"],
    diagonalLabels: ["10", "10", "10"],
    readout: ["Önce 6 ve 8 dik kenarlarını kullan. Sonra aynı alanı 10 birimlik tabana göre yaz.",
      "Alan = 6 · 8 / 2 = 24 birim².", "10 · h / 2 = 24 ⇒ h = 4,8 birim. Kontrol: 10 · 4,8 / 2 = 24."],
  },
];

export const rightTriangleMethodsFigure: FigureDef = {
  caption: "Verilenleri seç. Şekilde ilk işlemi gör ve sonucu özgün uzunluklarla denetle.",
  alt: "Yatay ve düşey kenarları dik olan üçgen. Dört düğme hangi uzunlukların ve açının verildiğini değiştirir.",
  picks: cases.map(({ label, detail }) => ({ label, title: label, detail: [detail] })),
  steps: ["Verileni tanı", "İlk işlemi yap", "Sonucu denetle"],
  draw: (_value, step, pick = -1) => {
    const selected = pick < 0 ? 3 : pick;
    const entry = cases[selected];
    const { horizontal, vertical } = entry;
    const A = v(0, 0), B = v(horizontal, 0), C = v(0, vertical);
    const H = foot(A, B, C);
    return {
      els: [
        ...cases.map(({ chartLabel }, index) => txt(
          v(horizontal * (index % 2 === 0 ? 0.22 : 0.78), vertical + horizontal * (index < 2 ? 0.28 : 0.12)),
          chartLabel, "c", { pick: index },
        )),
        poly([A, B, C], { fill: "a" }), right(A, B, C),
        dim(A, B, entry.horizontalLabels[step], C),
        dim(A, C, entry.verticalLabels[step], B),
        dim(B, C, entry.diagonalLabels[step], A),
        ...(selected === 2 ? [ang(B, C, A, "30°")] : []),
        ...(selected === 3 ? [seg(A, H, { dash: step === 0, tone: "b" }), right(H, A, B, "b"), dim(A, H, step === 2 ? "4,8" : "h", B, "b")] : []),
      ],
      readout: [entry.readout[step]],
    };
  },
};

export const rightTriangleMethodsSupplement = {
  title: rightTriangleMethodsTitle,
  figureTitle: rightTriangleMethodsTitle,
  appendSection: true as const,
  paragraphs: [
    "Önce dik açıyı işaretle. Dik açının karşısı hipotenüs olur. İki dik kenarı biliyorsan karelerini topla. Hipotenüs ve bir dik kenar verildiyse karelerinin farkını al.",
    "Özel açı varsa önce açının karşısındaki kenarı bul. Üç kenarla dikliği sınarken en uzun kenarı seç ve karesini öteki ikisinin kareleri toplamıyla karşılaştır. Alanı yazarken seçtiğin tabana dik yüksekliği kullan.",
  ],
  table: {
    layout: "table" as const,
    headers: ["Verilen", "İlk işlem", "Denetim"],
    rows: [
      ["İki dik kenar", "c² = a² + b²", "c, a ve b’den büyük"],
      ["Hipotenüs ve bir dik kenar", "b² = c² − a²", "13 ve 5 verilirse √(169 − 25) = 12"],
      ["30° ve hipotenüs", "30° karşısı c / 2", "Uzun dik kenar, kısa kenarın √3 katı"],
      ["45°–45°–90°", "İki dik kenarı eşleştir", "Hipotenüs bir dik kenarın √2 katı"],
      ["İki dik kenar ve hipotenüse ait yükseklik isteniyor", "a · b / 2 = c · h / 2", "Aynı alan iki tabanla eşit çıkar"],
      ["Üç kenar, diklik bilinmiyor", "En büyük kenarın karesini denetle", "8² + 15² = 17² örneğinde üçgen dik"],
    ],
  },
  summary: "İki dik kenarla kareleri topla. Hipotenüs ve bir dik kenarla kareleri çıkar. Özel açıda karşı kenarı işaretle. Yükseklik için aynı alanı iki tabana göre yaz.",
  examples: [{
    title: "6–8–10 üçgeninde hipotenüse ait dikme",
    prompt: "Dik kenarlar 6 ve 8, hipotenüs 10 birim. Hipotenüse ait yükseklik kaç birimdir?",
    strategy: "Üçgenin alanını iki tabana göre yaz.",
    steps: [
      { label: "Dik kenarlardan alanı bul", expression: "6 · 8 / 2 = 24", explanation: "8 taban seçilirse ona dik yükseklik 6’dır." },
      { label: "Hipotenüsü taban seç", expression: "10h / 2 = 24", explanation: "Üçgen aynı kaldığı için alan 24 birim² kalır.", figureTitle: rightTriangleMethodsTitle },
      { label: "Dikmeyi bul", expression: "h = 48 / 10 = 4,8", explanation: "Tabana dik uzunluğu bulmak için iki kat alanı tabana böl." },
    ],
    answer: "Yükseklik 4,8 birim.",
    check: "10 · 4,8 / 2 = 24 birim².",
    pitfall: "Hipotenüs 10 iken 6 veya 8’i ona ait yükseklik sayma.",
  }],
};
