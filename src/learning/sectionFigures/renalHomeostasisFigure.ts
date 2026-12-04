import { A, B, mk } from "./biologyFigures060Kit";

const box = { w: 430, h: 80, bold: true } as const;

export const renalWaterFeedbackFigure = mk({
  caption: "Su kaybı örneğinde plazma derişimi, ADH salınımı ve böbrek yanıtı birlikte değişir. Nitel modelde iki durumu karşılaştır.",
  alt: "Dört kutu sırayla plazmayı, arka hipofizden ADH salınmasını, toplama kanalındaki su geçişini ve plazmanın yeniden dengelenmesini gösteriyor.",
  h: 472,
  steps: ["Su dengesi", "Su kaybından sonra"],
  draw: (_value, step) => {
    const concentrated = step === 1;
    return {
      els: [
        ...B(266, 56, concentrated ? "Su kaybı\nPlazma derişimi artar" : "Su dengesi\nPlazma derişimi olağan", { ...box, tone: "a", fill: "a" }),
        A(266, 100, 266, 143, "a"),
        ...B(266, 189, concentrated ? "Arka hipofiz\nADH salınımı artar" : "Arka hipofiz\nOlağan ADH salınımı", { ...box, tone: "b", fill: "b" }),
        A(266, 233, 266, 272, "b"),
        ...B(266, 318, concentrated ? "Toplama kanalı\nSu geçirgenliği artar" : "Toplama kanalı\nOlağan su geçirgenliği", { ...box, tone: "c", fill: "c" }),
        A(266, 362, 266, 395, "c"),
        ...B(266, 432, concentrated ? "Su geri alınır\nPlazma seyrelmeye yönelir" : "Giren ve çıkan su\nDengeye katkı verir", { ...box, h: 72, tone: "a", fill: "a" }),
      ],
      readout: [concentrated
        ? "Artan su geri emilimi ilk plazma derişimi artışına karşı etki eder. Bu yüzden bu bir negatif geri bildirimdir."
        : "ADH hipotalamusta üretilir ve arka hipofizden kana salınır. Toplama kanalında su geçişi, çevre dokunun derişimine de bağlıdır."],
    };
  },
});

export const renalBufferFigure = mk({
  caption: "Tersinir tampon denkleminde karbonik asit ve bikarbonatı kendi formülünde gör. İkinci adımda akciğer ve böbrek katkılarını karşılaştır.",
  alt: "İlk adım CO₂ ve su, karbonik asit, ardından hidrojen ve bikarbonat arasında tersinir okları gösteriyor. İkinci adım karbondioksitin solunumla ve hidrojen iyonunun böbrekle atılmasını karşılaştırıyor.",
  h: 406,
  steps: ["Tampon denklemi", "Akciğer ve böbrek"],
  draw: (_value, step) => ({
    els: step === 0 ? [
      ...B(266, 60, "CO₂ + H₂O", { ...box, h: 62, tone: "b", fill: "b" }),
      A(252, 98, 252, 144, "b"), A(280, 144, 280, 98, "b"),
      ...B(266, 196, "H₂CO₃\nKarbonik asit", { ...box, tone: "a", fill: "a" }),
      A(252, 242, 252, 294, "a"), A(280, 294, 280, 242, "a"),
      ...B(266, 346, "H⁺ + HCO₃⁻\nHidrojen iyonu ve bikarbonat", { ...box, tone: "c", fill: "c" }),
    ] : [
      ...B(266, 65, "Akciğer\nCO₂ solukla uzaklaşır", { ...box, tone: "b", fill: "b" }),
      A(266, 110, 266, 153, "b"),
      ...B(266, 195, "Kanın pH dengesi", { ...box, h: 62, tone: "a", fill: "a" }),
      A(266, 284, 266, 234, "c"),
      ...B(266, 333, "Böbrek\nH⁺ atılır, HCO₃⁻ korunur", { ...box, tone: "c", fill: "c" }),
    ],
    readout: [step === 0
      ? "Diğer koşullar aynıyken CO₂ artışı hidrojen iyonu oluşumuna ve pH’nın düşmesine katkıda bulunabilir. H₂CO₃ karbonik asit, HCO₃⁻ bikarbonattır."
      : "Akciğer karbondioksiti uzaklaştırır. Böbrek asidin atılmasına ve bikarbonatın geri kazanılmasına katkı verir."],
  }),
});
