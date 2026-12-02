import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const liquidSlopeTitle = "Aynı hacimde iki sıvının kütlesini oku";
export const liquidLayersTitle = "İki sıvı katmanının kaldırmasını birleştir";

const bottomKgPerL = 1;
const upperKgPerL = 0.8;
const blockKg = 0.6;
const blockHeight = 2;
const tankWidth = 6.2;
const blockWidth = 1.4;
const initialInterface = 3.4;
const gravity = 10;

export function liquidLayersState(fractionPercent: number) {
  const thickness = fractionPercent / 100;
  const upperDisplacement = Math.min(thickness, blockKg / upperKgPerL);
  const bottomDisplacement = (blockKg - upperKgPerL * upperDisplacement) / bottomKgPerL;
  const bottomForce = bottomKgPerL * bottomDisplacement * gravity;
  const upperForce = upperKgPerL * upperDisplacement * gravity;
  const interfaceHeight = initialInterface + blockWidth / tankWidth * blockHeight * (bottomDisplacement - blockKg / bottomKgPerL);
  const topHeight = interfaceHeight + blockHeight * thickness;
  const blockBottom = topHeight - blockHeight * (bottomDisplacement + upperDisplacement);
  return { bottomDisplacement, upperDisplacement, bottomForce, upperForce, interfaceHeight, topHeight, blockBottom };
}

export const liquidSlopeFigure: FigureDef = {
  caption: "Aynı 1 L hacimde hangi sıvının kütlesi büyük? Bu sıvı daha yoğundur.",
  alt: "Yatay eksen litre cinsinden hacim, düşey eksen kilogram cinsinden kütle. K ve L doğruları orijinden başlar. Bir litrede K 1 kilogram, L 0,8 kilogramdır.",
  draw: () => ({
    els: [
      vec(v(0, 0), v(6.15, 0), { tone: "ink" }), vec(v(0, 0), v(0, 5.8), { tone: "ink" }),
      seg(v(0, 0), v(4, 4 * bottomKgPerL), { tone: "a", bold: true }),
      seg(v(0, 0), v(4, 4 * upperKgPerL), { tone: "c", bold: true }),
      seg(v(4, 0), v(4, 4), { tone: "muted", dash: true }),
      txt(v(4, 0), "1 L", "s"), txt(v(6.15, 0), "Hacim", "e"), txt(v(0, 5.8), "Kütle", "n"),
      txt(v(4, 4), "K · 1 kg", "ne", { tone: "a" }),
      txt(v(4, 3.2), "L · 0,8 kg", "e", { tone: "c" }),
    ],
    readout: ["K doğrusu daha dik. K’nın özkütlesi 1 kg/L, L’ninki 0,8 kg/L. Karışmayan sıvılar dengedeyken L üstte kalır."],
  }),
};

const box = (x: number, y: number, w: number, h: number) => [v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)];
export const liquidLayersFigure: FigureDef = {
  caption: "L katmanını kalınlaştır. K ve L’nin kapladığı blok parçalarından iki kaldırma katkısını ayrı hesapla.",
  alt: "Açık kapta daha yoğun K altta, daha hafif L üstte. Blok serbest yüzmektedir. Kaydırıcı eklenen üst katmanın kalınlığını blok boyunun yüzdesi olarak ayarlar.",
  param: { label: "Üst katman kalınlığı", min: 0, max: 100, step: 25, init: 0, unit: " %" },
  draw: (percent) => {
    const { bottomDisplacement, upperDisplacement, interfaceHeight, topHeight, blockBottom, bottomForce, upperForce } = liquidLayersState(percent);
    const x = (tankWidth - blockWidth) / 2;
    return {
      els: [
        poly(box(0, 0, tankWidth, interfaceHeight), { tone: "b", fill: "b", thin: true }),
        ...(percent ? [poly(box(0, interfaceHeight, tankWidth, topHeight - interfaceHeight), { tone: "c", fill: "c", thin: true })] : []),
        poly([v(0, 5.9), v(0, 0), v(tankWidth, 0), v(tankWidth, 5.9)], { open: true, bold: true }),
        poly(box(x, blockBottom, blockWidth, blockHeight), { tone: "ink", fill: "muted" }),
        ...(bottomDisplacement ? [poly(box(x, blockBottom, blockWidth, blockHeight * bottomDisplacement), { tone: "b", fill: "b", thin: true })] : []),
        ...(upperDisplacement ? [poly(box(x, blockBottom + blockHeight * bottomDisplacement, blockWidth, blockHeight * upperDisplacement), { tone: "c", fill: "c", thin: true })] : []),
        txt(v(tankWidth / 2, blockBottom + blockHeight), "Blok", "n"),
        txt(v(0.78, 1.65), "K", "c", { bold: true }),
        ...(percent ? [txt(v(0.78, interfaceHeight + (topHeight - interfaceHeight) / 2), "L", "c", { bold: true })] : []),
      ],
      readout: [
        `K’da kalan hacim ${fmt(bottomDisplacement, 2)} L, L’de kalan hacim ${fmt(upperDisplacement, 2)} L.`,
        `Kaldırma katkıları ${fmt(bottomForce)} N ve ${fmt(upperForce)} N. Toplam 6 N, ağırlığa eşit.`,
        percent === 0 ? "Başlangıçta bloğu yalnız K taşır." : bottomDisplacement > 0 ? "L’nin taşıdığı pay büyürken K’nın payı küçülür." : "Blok artık yalnız L’de yüzüyor.",
      ],
    };
  },
};

export const liquidLayersSupplements = [
  {
    title: liquidSlopeTitle,
    figureTitle: liquidSlopeTitle,
    appendSection: true as const,
    paragraphs: ["Kütle-hacim grafiğinde doğru eğimi özkütledir. Bir hacim seç ve iki doğrudan karşılık gelen kütleleri oku. Karışmayan sıvılarda daha yoğun olan alt katmana yerleşir."],
    summary: "Eğim m/V = ρ. Aynı hacimde kütlesi daha büyük K, L’nin altında kalır.",
  },
  {
    title: liquidLayersTitle,
    figureTitle: liquidLayersTitle,
    appendSection: true as const,
    paragraphs: ["Üst katman eklenince cisim iki sıvıyı birden yerinden edebilir. Her katkı kendi sıvısının özkütlesi ve o sıvıda kalan hacimle bulunur. Dış destek almadan yüzmeye devam ederse toplam kaldırma yine ağırlığa eşittir.", "Öğretim modelinde 1 L sıvıda K 1 kg, L 0,8 kg. Blok 0,6 kg ve toplam dış hacmi 1 L. Okunan yüzde, L katmanının kalınlığını blok yüksekliğine oranlar."],
    summary: "K ve L için Fk ayrı hesaplanır ve toplanır. Üst katmanın taşıdığı pay artınca K’da kalan hacim küçülür. Serbest yüzmede toplam kaldırma ağırlığa eşit kalır.",
    examples: [{
      title: "Bir bloğu iki sıvı birlikte taşıyabilir",
      scopeNote: "Ek pratik",
      prompt: "1 L’lik 0,6 kg blok önce K’da yüzüyor. Üstüne daha az yoğun ve karışmayan L ekleniyor. K için 1 kg/L, L için 0,8 kg/L ve g = 10 m/s². L’de kalan hacim 0,25 L olunca K’da kalan hacim ve toplam kaldırma ne olur?",
      strategy: "Denge nedeniyle toplam kaldırmayı sabit al. Üst sıvının katkısını toplamdan çıkar.",
      steps: [
        { label: "Katman sırası", explanation: "Eşit hacimde K daha ağır. Dolayısıyla L üst katman.", figureTitle: liquidSlopeTitle },
        { label: "Üst sıvının payı", expression: "0,8 · 0,25 · 10 = 2 N", explanation: "L sıvısı 2 N yukarı uygular. Blok 0,6 kg olduğundan ağırlık 6 N." },
        { label: "Kalan ağırlığı K taşır", expression: "6 − 2 = 4 N, Vₖ = 4/(1 · 10) = 0,4 L", explanation: "Sürgüyü %25’e getir. 0,4 L K’da ve 0,25 L L’de kalır. İki kaldırma kuvveti 4 + 2 = 6 N.", figureTitle: liquidLayersTitle },
      ],
      answer: "K’da 0,4 L. Toplam kaldırma 6 N.",
      check: "Başlangıçta K’da 0,6 L vardı. Şimdi K daha azını taşır. Batık toplam 0,65 L ve cismin hacmini geçmez.",
      pitfall: "K ve L’de kalan hacimleri toplayıp tümüne K’nın özkütlesini uygulama. İki katkıyı önce ayrı hesapla.",
    }],
  },
];
