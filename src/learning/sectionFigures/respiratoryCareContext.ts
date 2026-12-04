import { C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";

export const nebulizerContextFigure = mk({
  caption: "Kaynağın astım başlığındaki maske bağlamı için özgün öğretim çizimi. Maskenin yüzün hangi bölümünü kapattığını izle.",
  alt: "Yandan görünen oturan yetişkin başı. Saydam biçimde gösterilen maske ağız ve burun önünde. Maskenin altından cihazı temsil eden kutuya bir hortum iner.",
  h: 373,
  draw: () => ({
    els: [
      S([[138, 297], [162, 242], [192, 220], [225, 234], [251, 287], [257, 335], [134, 335]], { tone: "b", fill: "b" }),
      S([[179, 208], [158, 181], [158, 125], [177, 82], [217, 69], [246, 93], [252, 121], [275, 153], [256, 156], [258, 183], [235, 206], [211, 222]], { tone: "ink", fill: "a", bold: true }),
      C(235, 127, 4, { tone: "ink", fill: "ink" }),
      L(247, 175, 259, 175, { tone: "ink" }),
      S([[231, 144], [274, 137], [300, 153], [297, 188], [274, 208], [245, 193]], { tone: "c", fill: "c", bold: true }),
      S([[285, 199], [285, 249], [308, 287], [346, 306]], { open: true, tone: "c", bold: true }),
      R(340, 291, 466, 342, { tone: "b", fill: "b" }),
      C(440, 316, 5, { tone: "b", fill: "b" }),
      ...lead(281, 160, 337, 117, "Yüz maskesi", "c", true),
      T(403, 268, "Cihaz", "c", { tone: "b", bold: true }),
    ],
    readout: ["Maske ağız ve burun hizasındadır. Çizim solunum desteğinin hangi yoldan verilebildiğini gösterir."],
  }),
});

export const pediatricCareContextFigure = mk({
  caption: "Kaynağın zatürre sayfasındaki bakım ortamını gösteren özgün öğretim çizimi.",
  alt: "Ebeveyn sağlık odasındaki yatağın yanında oturuyor. Çocuk yatakta, üst gövdesi hafif kalkmış durumda. İki ayrı etiket ebeveyni ve çocuğu gösteriyor.",
  h: 369,
  draw: () => ({
    els: [
      R(69, 250, 461, 288, { tone: "b", fill: "b" }),
      L(84, 288, 84, 332, { tone: "b", bold: true }),
      L(447, 288, 447, 332, { tone: "b", bold: true }),
      L(73, 205, 73, 250, { tone: "b", bold: true }),
      R(121, 210, 222, 251, { tone: "c", fill: "c" }),
      C(203, 192, 26, { tone: "ink", fill: "a" }),
      S([[223, 212], [253, 218], [289, 229], [359, 229], [389, 249], [244, 255], [220, 241]], { tone: "c", fill: "c", bold: true }),
      C(136, 128, 28, { tone: "ink", fill: "a" }),
      S([[103, 183], [119, 158], [155, 162], [168, 204], [158, 237], [117, 245], [101, 222]], { tone: "a", fill: "a" }),
      S([[150, 181], [169, 200], [183, 219], [214, 222]], { tone: "ink", open: true, bold: true }),
      L(128, 121, 69, 71, { tone: "a", thin: true }),
      T(28, 56, "Ebeveyn", "e", { tone: "a", bold: true }),
      ...lead(215, 179, 307, 117, "Çocuk", "c", true),
      T(268, 344, "Değerlendirme ortamı", "c", { tone: "b", bold: true }),
    ],
    readout: ["Solunum yakınmaları olan çocuk sağlık ekibi tarafından değerlendirilir. Bakım sırasında ebeveyn yanında olabilir."],
  }),
});
