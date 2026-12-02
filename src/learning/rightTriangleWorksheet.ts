import { ang, dim, poly, right, seg, v, type FigureDef } from "./sectionFigures/figureKit";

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
