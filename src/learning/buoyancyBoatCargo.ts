import { circle, fmt, poly, seg, span, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const boatCargoTitle = "Metal yük tekneden suya düşünce";
const boatKg = 2;
const cargoKg = 0.8;
const cargoLitres = 0.1;
const tankCrossSection = 700;
const hullCrossSection = 200;
const initialWaterHeight = 16;

export function boatCargoState(onboard: boolean) {
  const boatDisplacement = boatKg + (onboard ? cargoKg : 0);
  const cargoDisplacement = onboard ? 0 : cargoLitres;
  const totalDisplacement = boatDisplacement + cargoDisplacement;
  const waterHeight = initialWaterHeight + (totalDisplacement - boatKg - cargoKg) * 1000 / tankCrossSection;
  const boatDraft = boatDisplacement * 1000 / hullCrossSection;
  const boatLift = 10 * boatDisplacement;
  return { boatDisplacement, cargoDisplacement, totalDisplacement, waterHeight, boatDraft, boatLift };
}

const rectangle = (x: number, y: number, width: number, height: number) =>
  [v(x, y), v(x + width, y), v(x + width, y + height), v(x, y + height)];
const sphereRadius = Math.cbrt(3 * cargoLitres * 1000 / (4 * Math.PI));

export const boatCargoFigure: FigureDef = {
  caption: "Yük teknedeyken tekne yükün ağırlığını taşır. Yük dibe indiğinde kendi hacmiyle yer değiştirir. Teknenin batma derinliğini ve su çizgisini ayrı izle.",
  alt: "Düz tabanlı bir tekne dik kesitli kapta yüzer. İlk adımda metal yük teknededir. İkinci adımda yük dibe batmış, tekne yükselmiş ve kaptaki su çizgisi alçalmıştır.",
  steps: ["Yük teknede", "Yük dipte"],
  draw: (_, step) => {
    const onboard = step === 0;
    const { waterHeight, boatDraft, boatDisplacement, cargoDisplacement, totalDisplacement, boatLift } = boatCargoState(onboard);
    const hullBottom = waterHeight - boatDraft;
    const cargoX = onboard ? 8.8 : 16;
    const cargoY = onboard ? hullBottom + 16 + 0.6 * sphereRadius : sphereRadius;
    return {
      els: [
        poly(rectangle(0, 0, 20, waterHeight), { tone: "b", fill: "b", thin: true }),
        poly([v(0, 21), v(0, 0), v(20, 0), v(20, 21)], { open: true, bold: true }),
        seg(v(0, initialWaterHeight), v(20, initialWaterHeight), { tone: "muted", dash: true }),
        poly(rectangle(4.8, hullBottom, 8, 16), { tone: "a", fill: "a" }),
        poly(rectangle(4.8, hullBottom, 8, boatDraft), { tone: "b", fill: "b", thin: true }),
        circle(v(cargoX, cargoY), sphereRadius, { tone: "ink", fill: "c" }),
        ...span(v(20.9, 0), v(20.9, waterHeight), `${fmt(waterHeight)} cm`, 1, "b"),
        txt(v(4.8, hullBottom + 16), "Tekne", "nw"),
        txt(v(cargoX, cargoY), "M", "c", { tone: "ink", small: true }),
      ],
      readout: [
        `Tekne ${fmt(boatDisplacement)} L, suya geçen metal yük ${fmt(cargoDisplacement)} L yer değiştirir. Toplam ${fmt(totalDisplacement)} L.`,
        `Teknenin kaldırması ${fmt(boatLift)} N. Su yüksekliği ${fmt(waterHeight)} cm.`,
        onboard ? "Metal yükün tekneye eklediği 0,8 kg kütle 0,8 L suya karşılık gelir." : "Tekne 8 N daha hafif. Metalin kendi hacmi 0,1 L. 0,7 L fark 700 cm² tabanda suyu 1 cm düşürür.",
      ],
    };
  },
};

export const boatCargoSupplement = {
  title: boatCargoTitle,
  figureTitle: boatCargoTitle,
  appendSection: true as const,
  paragraphs: [
    "Yüzen tekneye 0,8 kg metal yük konduğunda yükün 8 N ağırlığı teknenin kaldırmasıyla dengelenir. Su içinde kendi başına duran yük, artık tekneye o ağırlığı eklemez. Tam batmışken 0,1 L kendi hacmi kadar suyu yerinden eder.",
    "Tekne ve yükü iki ayrı hesapta izle. Teknenin kaldırması yük boşaldığında düşer. Kapta suyun yüksekliği, tekne ve metalin birlikte yer değiştirdiği hacim azaldığı için düşer. Tankın suyu dışarı taşmıyor. Tekne su almıyor.",
  ],
  summary: "Metal teknedeyken yüzen tekneye ağırlık ekler. Suya düşüp battığında kendi hacmi kadar su yer değiştirir. 0,8 L yerine 0,1 L yer değiştirdiği için su seviyesi düşer.",
  examples: [{
    title: "Yükün ağırlığı ve hacmi iki ayrı ölçü",
    scopeNote: "Ek pratik",
    prompt: "2 kg kütleli teknenin içinde 0,8 kg, 0,1 L metal yük var. Yük suya düşüp dibe batıyor. Suyun özkütlesi 1 kg/L, g = 10 m/s². Teknenin kaldırması ve toplam yer değiştiren su hacmi nasıl değişir?",
    strategy: "İlk durumda yük teknenin kütlesine eklenir. Son durumda yük yalnız kendi hacmi kadar suyu yerinden eder.",
    steps: [
      { label: "Yük teknedeyken", expression: "(2 + 0,8) · 10 = 28 N", explanation: "Tekne 2,8 L su yer değiştirir. Yük suya değmez." },
      { label: "Yük batınca", expression: "2 · 10 = 20 N", explanation: "Tekne 2 L ve metal 0,1 L yer değiştirir. Şeklin ikinci durumunu aç.", figureTitle: boatCargoTitle },
      { label: "İki sonucu ayır", expression: "2,8 − 2,1 = 0,7 L", explanation: "8 N teknenin kaldırmasındaki değişim. 0,7 L, iki cismin birlikte yer değiştirdiği hacimdeki değişim." },
    ],
    answer: "Teknenin kaldırması 28 N’den 20 N’ye iner. Toplam yer değiştirme 2,8 L’den 2,1 L’ye düşer.",
    check: "0,7 L = 700 cm³. Kaptaki yatay kesit 700 cm² ise su çizgisi 1 cm düşer.",
    pitfall: "Teknedeki metalin yer değiştirme katkısını kendi 0,1 L hacmi sanma. Bu hacim, metal yüzerek taşınmadığında ve tamamen suya girdiğinde kullanılır.",
  }],
};
