import { ang, dim, fmt, poly, pt, right, seg, v, vec, txt, type FigureDef } from "./sectionFigures/figureKit";

export const distanceTitle = "Yatay ve düşey farktan uzaklığı bul";
export const changedAngleTitle = "Verilen kenarın karşısındaki açıyı değiştir";
export const altitudeConditionTitle = "Dikme ve açıortayın ayırdığı parçalar";

const start = v(1, 2);
const end = v(7, 10);
const corner = v(end[0], start[1]);
const dx = end[0] - start[0];
const dy = end[1] - start[1];

export const distanceFigure: FigureDef = {
  caption: "Izgaranın yatay ve düşey adımları eşittir. A ve B arasındaki doğru parçası iki farkın oluşturduğu dik üçgenin hipotenüsüdür.",
  alt: "Eş ölçekli koordinat düzleminde A(1; 2) ile B(7; 10). Yatay ve düşey parçalar dik köşede birleşir.",
  steps: ["Noktaları çiz", "İki farkı ölç", "Pisagor’u uygula"],
  draw: (_, step) => ({
    els: [
      ...Array.from({ length: 8 }, (_, i) => seg(v(i + 1, 0), v(i + 1, 11), { tone: "muted", thin: true })),
      ...Array.from({ length: 10 }, (_, i) => seg(v(0, i + 1), v(8, i + 1), { tone: "muted", thin: true })),
      vec(v(0, 0), v(8.8, 0)), vec(v(0, 0), v(0, 11.5)),
      txt(v(8.8, 0), "x", "e"), txt(v(0, 11.5), "y", "n"),
      seg(start, end, { tone: "a", bold: true }),
      ...(step > 0 ? [seg(start, corner, { tone: "b", dash: true }), seg(corner, end, { tone: "b", dash: true }),
        right(corner, start, end), dim(start, corner, String(dx), end), dim(corner, end, String(dy), start)] : []),
      pt(start, "A", "w"), pt(end, "B", "ne"),
    ],
    readout: [["A(1; 2) ve B(7; 10) noktalarını aynı düzleme yerleştir."],
      [`Yatay fark 7 − 1 = ${dx}, düşey fark 10 − 2 = ${dy} birim. Eksenler dik olduğu için farklar da dik.`],
      [`AB = √(${dx}² + ${dy}²) = √(${dx ** 2} + ${dy ** 2}) = ${Math.hypot(dx, dy)} birim.`]][step],
  }),
};

const opposite = 5;

export const changedAngleFigure: FigureDef = {
  caption: "Karşıdaki dik kenar 5 birim kalırken açıyı 30° ve 60° arasında değiştir. Hipotenüsü yeniden bul.",
  alt: "Yatay taban, sağda 5 birimlik düşey kenar ve eğik hipotenüs. Sürgü sol köşenin açısını değiştirir.",
  param: { label: "5 birimlik kenarın karşısındaki açı", min: 30, max: 60, step: 30, init: 30, unit: "°" },
  steps: ["Karşı kenarı tanı", "Sinüsle hesapla"],
  draw: (angle, step) => {
    const A = v(0, 0), B = v(opposite / Math.tan(angle * Math.PI / 180), 0), C = v(B[0], opposite);
    const hypotenuse = angle === 30 ? "10" : "10/√3";
    return {
      els: [poly([A, B, C], { fill: "a" }), right(B, A, C), ang(A, B, C, `${angle}°`),
        dim(B, C, "5", A, "b"), dim(A, C, step === 0 ? "c" : hypotenuse, B, "a")],
      readout: [step === 0 ? `5 birim, ${angle}° açısının karşısındaki dik kenardır.`
        : `sin ${angle}° = 5/c = ${angle === 30 ? "1/2" : "√3/2"}. Hipotenüs ${hypotenuse} birim.`],
    };
  },
};

const p = 4;
const q = 9;
const base = p + q;
const height = Math.sqrt(p * q);
const leftLeg = Math.sqrt(base * p);
const rightLeg = Math.sqrt(base * q);
const angleFoot = base * leftLeg / (leftLeg + rightLeg);

export const altitudeConditionFigure: FigureDef = {
  caption: "Aynı dik köşeden hipotenüse bir dikme ve bir açıortay çiz. Ayakları ve parça uzunluklarını karşılaştır.",
  alt: "ABC, A’da dik. Hipotenüste dikmenin ayağı H ve A açısının açıortayının ayağı T farklı konumlardadır.",
  steps: ["Dikme ile iki alan hesabı", "Açıortay ile karşılaştır"],
  draw: (_, step) => {
    const A = v(p, height), B = v(0, 0), C = v(base, 0), H = v(p, 0), T = v(angleFoot, 0);
    return {
      els: [poly([A, B, C], { fill: "a" }), right(A, B, C), seg(A, H, { tone: "b", bold: true }), right(H, A, C),
        dim(B, H, "4", A), dim(H, C, "9", A), ...(step === 0 ? [dim(A, H, "6", C, "b")]
          : [seg(A, T, { tone: "c", bold: true }), pt(T, "T", "ne", "c"), ang(A, B, T, "45°", { r: 1.45, tone: "c" })]),
        pt(A, "A", "n"), pt(B, "B", "w"), pt(C, "C", "e"), pt(H, "H", "sw", "b")],
      readout: step === 0 ? [
        `BC = ${p} + ${q} = ${base}. AH = √(${p} · ${q}) = ${height} birim. Alan = ${base} · ${height} / 2 = ${base * height / 2} birim².`,
        "Parçalar 4 ve 9 hipotenüs üzerindedir. Dik kenarlar AB = √(13 · 4) ve AC = √(13 · 9) birimdir.",
        "Dik kenarlarla alan = √52 · √117 / 2 = 39 birim². Taban değişse de alan aynı kalır.",
      ] : [
        `Açıortay için BT/TC = AB/AC = 2/3. BT = ${fmt(angleFoot, 1)}, TC = ${fmt(base - angleFoot, 1)} birim.`,
        "T ve H farklı noktalardır. AT ile BC arasındaki açı 90°’den farklıdır. AH² = BH · HC bağıntısı dikme için geçerlidir.",
      ],
    };
  },
};

export const rightTriangleTransferSupplements = [
  {
    title: distanceTitle, figureTitle: distanceTitle, appendSection: true as const,
    paragraphs: ["İki nokta arasında düz uzaklık ararken önce x değerlerinin farkını, sonra y değerlerinin farkını al. Bu parçalar dik olduğundan karelerini toplayıp pozitif karekökünü alabilirsin."],
    summary: "A(1; 2) ve B(7; 10) için dik parçalar 6 ve 8, uzaklık √(36 + 64) = 10 birimdir.",
  },
  {
    title: changedAngleTitle, figureTitle: changedAngleTitle, appendSection: true as const,
    paragraphs: ["Bir dik kenarın hipotenüsün yarısı olması, o kenar 30°’nin karşısındaysa geçerlidir. 60°’nin karşısında aynı uzunluk verilirse sinüs oranı değişir."],
    summary: "Karşı kenar 5 birimken 30° için hipotenüs 10, 60° için 10/√3 birimdir.",
    examples: [{
      title: "Eşkenar üçgende yükseklik çiz",
      prompt: "Bir kenarı 10 birim olan eşkenar üçgenin yüksekliği kaç birimdir?",
      strategy: "Bir köşeden karşı kenara dikme indir. Aynı uzunluktaki iki dik üçgeni ayrı düşün.",
      steps: [
        { label: "Yarım tabanı bul", expression: "10 ÷ 2 = 5", explanation: "Simetriden dolayı dikme karşı kenarı ortalar ve tepe açısını iki 30° açıya ayırır." },
        { label: "Yüksekliği bul", expression: "h = √(10² − 5²) = √75 = 5√3", explanation: "Yarım üçgende 10 hipotenüs, 5 kısa dik kenar ve yükseklik öteki dik kenardır.", figureTitle: changedAngleTitle },
      ],
      answer: "Yükseklik 5√3 birimdir.", check: "İki küçük üçgende açılar 30°, 60° ve 90° olur.",
      pitfall: "Yarım tabanı bulduğunda eğik kenarı da ikiye bölme.",
    }],
  },
  {
    title: altitudeConditionTitle, figureTitle: altitudeConditionTitle, appendSection: true as const,
    paragraphs: ["Hipotenüs üzerindeki 4 ve 9 birimlik uzunluklar izdüşüm parçalarıdır. Önce toplamlarıyla hipotenüsü bul. Aynı köşeden bir açıortay çizildiğinde hipotenüsü iki dik kenarın oranında böler."],
    summary: "4 ve 9 izdüşümüyle h = 6, c = 13 ve alan 39 bulunur. Aynı üçgenin açıortayında parçalar 5,2 ve 7,8 birimdir.",
  },
];
