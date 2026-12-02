import { ang, dim, poly, right, seg, ticks, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const perimeterTriangleTitle = "30°’lik dik üçgende çevreden kenara";

const ratioRoot = Math.sqrt(3);
const A = v(0, 0), B = v(ratioRoot, 0), C = v(0, 1);

export const perimeterTriangleFigure: FigureDef = {
  caption: "30° açısının karşısındaki kısa kenardan başla. Çevre, üç kenarın toplamı olduğu için ortak çarpanı bulabilirsin.",
  alt: "Dik açı A köşesinde, 30 derece B köşesinde. Karşıdaki AC en kısa kenar, BC hipotenüs. Kenar etiketleri çözüm ilerledikçe açılır.",
  steps: ["Kısa kenarı seç", "Oranları yerleştir", "Çevreden ortak çarpanı bul"],
  draw: (_value, step) => ({
    els: [
      poly([A, B, C], { fill: "a" }),
      right(A, B, C),
      ang(B, C, A, "30°", { tone: "a" }),
      dim(A, C, step === 2 ? "6" : "a", B),
      ...(step > 0 ? [dim(A, B, step === 2 ? "6√3" : "a√3", C), dim(B, C, step === 2 ? "12" : "2a", A)] : []),
    ],
    readout: [
      ["30°’nin karşısındaki kısa kenarı a ile göster.", "Çevre a + a√3 + 2a = a(3 + √3).", "18 + 6√3 = 6(3 + √3). a = 6, hipotenüs 12, alan 18√3."][step],
    ],
  }),
};

export const perimeterTriangleSupplement = {
  title: perimeterTriangleTitle,
  figureTitle: perimeterTriangleTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir dar açısı 30° olan dik üçgende öteki dar açı 60°’dir. Kısa dik kenarı a diye adlandır. Bunun karşısında 30° bulunur. Uzun dik kenar a√3 ve hipotenüs 2a olur.",
    "Çevreyi a + a√3 + 2a diye yaz. Ortak a’yı ayırınca a(3 + √3) kalır. Bu parantez üç kenarın oranlarını toplar. Verilen çevrenin aynı parantezin kaç katı olduğuna bakınca a’yı bulursun.",
  ],
  summary: "30° karşısı a ise çevre a(3 + √3). Çevre 18 + 6√3 için a = 6, hipotenüs 12 ve alan 18√3.",
  examples: [{
    title: "Çevresi verilen dik üçgenin alanı",
    prompt: "Bir açısı 30° olan dik üçgenin çevresi 18 + 6√3 birim. Hipotenüs ve alan nedir?",
    strategy: "Çevreyi kenar oranlarının toplamıyla karşılaştır.",
    steps: [
      { label: "Kenarları eşleştir", expression: "a, a√3, 2a", explanation: "30°’nin karşısı kısa dik kenar, 60°’nin karşısı uzun dik kenar, 90°’nin karşısı hipotenüstür." },
      { label: "Çevreyi ortak çarpana ayır", expression: "a(3 + √3) = 6(3 + √3)", explanation: "İki tarafı pozitif 3 + √3 sayısına bölünce a = 6 olur.", figureTitle: perimeterTriangleTitle },
      { label: "Hipotenüs ve alanı ayır", expression: "2 · 6 = 12, 6 · 6√3 / 2 = 18√3", explanation: "Alan için birbirine dik iki kenarı çarp, sonucu ikiye böl." },
    ],
    answer: "Hipotenüs 12 birim, alan 18√3 birim².",
    check: "6 + 6√3 + 12 = 18 + 6√3. 6² + (6√3)² = 144 = 12².",
    pitfall: "Alanı hesaplarken hipotenüsü dik kenar yerine yazma.",
  }],
};

export const fixedReachTitle = "İp aynı uzunlukta kalırken direk uzar";

const rope = 46;
const firstHeight = 60;
const firstRise = firstHeight - rope;
const reach = Math.sqrt(50 ** 2 - firstRise ** 2);

export const fixedReachFigure: FigureDef = {
  caption: "İki konumda yatay açıklık aynıdır. Eğik uzaklık ve düşey fark değişir.",
  alt: "Dik direğin üstünde yatay tutamak var. Bir ucundan düşey ip sarkıyor. İpin alt ucu ile direğin tabanı arasında dik üçgenin eğik kenarı çizilmiş.",
  steps: ["İlk konumdan yatay açıklığı bul", "İkinci konumda açıklığı kullan"],
  draw: (_value, step) => {
    const diagonal = step === 0 ? 50 : 80;
    const rise = Math.sqrt(diagonal ** 2 - reach ** 2);
    const height = rope + rise;
    const base = v(0, 0), top = v(0, height);
    const foot = v(-reach, 0), end = v(-reach, rise), handle = v(-reach, height);
    return {
      els: [
        poly([base, foot, end], { tone: "c", fill: "c" }),
        seg(base, top, { tone: "a", bold: true }),
        seg(top, handle, { tone: "a" }),
        seg(handle, end, { tone: "b", bold: true }),
        right(foot, end, base),
        dim(handle, end, `${rope} cm`, top),
        dim(end, base, `${diagonal} cm`, foot),
      ],
      readout: step === 0
        ? [`İpin ucu yerden ${firstHeight} − ${rope} = ${rise} cm yukarıda.`, `Yatay açıklık √(50² − 14²) = ${reach} cm.`]
        : [`Düşey fark √(80² − 48²) = ${rise} cm.`, `Yeni direk ${rise} + ${rope} = ${height} cm. Artış ${height} − ${firstHeight} = ${height - firstHeight} cm.`],
    };
  },
};

export const fixedReachSupplement = {
  title: fixedReachTitle,
  figureTitle: fixedReachTitle,
  appendSection: true as const,
  paragraphs: [
    "2024 TYT Temel Matematik 33’ün çiziminde 46 cm, düşey sarkan ipin boyudur. 50 ve 80 cm ise ipin alt ucu ile direğin tabanı arasındaki eğik uzaklıklardır. İpin boyunu eğik uzaklıkla karıştırma.",
    "İlk konumda direk 60 cm olduğu için ipin alt ucunun yerden yüksekliği 14 cm’dir. Pisagor ile yatay açıklık 48 cm çıkar. İkinci konumda aynı 48 cm’yi kullanarak yeni düşey farkı 64 cm bul. Buna 46 cm ekleyince direğin boyu 110 cm, artış 50 cm olur.",
  ],
  summary: "2024 TYT Matematik 33. İp 46 cm. Eğik uzaklıklar 50 ve 80 cm. İlk düşey fark 14 cm’den yatay açıklık 48 cm çıkar. Yeni fark 64 cm, direk 110 cm, artış 50 cm. Resmî anahtar C.",
};

export const triangleAreaCasesTitle = "Alan ve uzunluk arasında iki yol";

const givenHypotenuse = 10;
const givenLeg = 6;
const inferredLeg = Math.sqrt(givenHypotenuse ** 2 - givenLeg ** 2);
const givenArea = 32;
const equalLeg = Math.sqrt(2 * givenArea);

const areaCaseReadout = [
  ["Hipotenüs 10 ve bir dik kenar 6 birim. Diğer dik kenarı x ile göster.",
    "x² = 10² − 6² = 64 olduğundan diğer dik kenar 8 birim.",
    "Alan = 6 · 8 / 2 = 24 birim². Kontrol: 36 + 64 = 100."],
  ["Alan 32 birim² ve dik kenarlar eşit. İki dik kenarı da x ile göster.",
    "x²/2 = 32 ⇒ x² = 64. Dik kenarların her biri 8 birim.",
    "Hipotenüs = √(8² + 8²) = 8√2 birim. Kontrol: 8 · 8 / 2 = 32."],
];

export const triangleAreaCasesFigure: FigureDef = {
  caption: "Önce hangi ölçünün verildiğini seç. Eksik kenarı bulduktan sonra alanı veya hipotenüsü denetle.",
  alt: "Dik kenarları yatay ve düşey olan üçgen. İkinci seçimde dik kenarlar eş işaretli ve alan 32 birimkare.",
  picks: [
    { label: "Hipotenüs ve bir dik kenar", title: "Verilen uzunluklar", detail: ["Hipotenüs 10 ve bir dik kenar 6 birim."] },
    { label: "Alan ve eş dik kenarlar", title: "Verilen alan", detail: ["İkizkenar dik üçgenin alanı 32 birim²."] },
  ],
  steps: ["Verilenleri yerleştir", "Eksik dik kenarı bul", "Sonucu denetle"],
  draw: (_value, step, pick) => {
    const isEqual = pick === 1;
    const horizontal = isEqual ? equalLeg : inferredLeg;
    const vertical = isEqual ? equalLeg : givenLeg;
    const a = v(0, 0), b = v(horizontal, 0), c = v(0, vertical);
    const labelHeight = vertical * 1.23;
    return {
      els: [
        txt(v(horizontal * 0.16, labelHeight), "Uzunluk", "c", { pick: 0 }),
        txt(v(horizontal * 0.84, labelHeight), "Alan", "c", { pick: 1 }),
        poly([a, b, c], { fill: "a" }),
        right(a, b, c),
        ...(isEqual ? [ticks(a, b), ticks(a, c)] : []),
        dim(a, b, step === 0 ? "x" : `${horizontal}`, c),
        dim(a, c, isEqual && step === 0 ? "x" : `${vertical}`, b),
        dim(b, c, isEqual ? (step === 2 ? "8√2" : "c") : `${givenHypotenuse}`, a),
      ],
      readout: [areaCaseReadout[isEqual ? 1 : 0][step]],
    };
  },
};

export const triangleAreaCasesSupplement = {
  title: triangleAreaCasesTitle,
  figureTitle: triangleAreaCasesTitle,
  appendSection: true as const,
  paragraphs: [
    "Dik üçgende alan, birbirine dik iki kenarın çarpımının yarısıdır. Hipotenüs ve bir dik kenar verilirse önce karelerin farkından eksik dik kenarı bul, sonra alanı hesapla.",
    "İkizkenar dik üçgende dik kenarlar eşittir. Alanı S, dik kenarı x diye yazarsan 2S = x². Kök alınca x bulunur. Hipotenüs bu uzunluğun √2 katıdır.",
  ],
  summary: "Hipotenüs 10 ve dik kenar 6 ise diğer dik kenar 8, alan 24 birim². İkizkenar dik üçgende alan 32 ise iki dik kenar 8, hipotenüs 8√2 birim.",
  examples: [{
    title: "10 birimlik hipotenüsten alana",
    prompt: "Hipotenüs 10 birim, bir dik kenar 6 birim. Diğer dik kenar ve alan nedir?",
    strategy: "Alan için iki dik kenar gerekir. Önce eksik dik kenarı Pisagor’la bul.",
    steps: [
      { label: "Üç kenarın rolünü ayır", expression: "x² + 6² = 10²", explanation: "10, dik açının karşısındaki hipotenüstür.", figureTitle: triangleAreaCasesTitle },
      { label: "Pozitif kökü al", expression: "x² = 100 − 36 = 64 ⇒ x = 8", explanation: "Uzunluk pozitif olmalıdır." },
      { label: "Alanı hesapla", expression: "6 · 8 / 2 = 24", explanation: "Bir dik kenar taban, diğeri o tabanın yüksekliğidir." },
    ],
    answer: "Diğer dik kenar 8 birim, alan 24 birim².",
    check: "6² + 8² = 10².",
    pitfall: "Alanı 6 · 10 / 2 yazma. 10 hipotenüstür.",
  }, {
    title: "Eş dik kenarları alandan çıkar",
    prompt: "İkizkenar dik üçgenin alanı 32 birim². Hipotenüs kaç birimdir?",
    strategy: "Dik kenarların ikisini de x ile göster. Önce alan eşitliğini kur.",
    steps: [
      { label: "Alanı yaz", expression: "x · x / 2 = 32", explanation: "Eş kenarlar birbirine diktir." },
      { label: "Uzunluğu bul", expression: "x² = 64 ⇒ x = 8", explanation: "Alanla uzunluğun birimleri farklıdır." },
      { label: "Hipotenüsü bul", expression: "√(8² + 8²) = √128 = 8√2", explanation: "İki eş karenin toplamının karekökünü al." },
    ],
    answer: "Hipotenüs 8√2 birim.",
    check: "8 · 8 / 2 = 32 birim².",
    pitfall: "32 sayısını kenar olarak kullanma. Bu değer alandır.",
  }],
};
