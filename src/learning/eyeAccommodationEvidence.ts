export const eyeAnatomyTitle = "Dıştan içe üç örtü ve öndeki saydam pencere";
export const accommodationTitle = "Yakına ve uzağa bakarken merceğin şeklini karşılaştır";
export const retinalLayersTitle = "Retina kesitinde ışık ve sinirsel bilgi";

export const eyeAccommodationSupplements = [
  { title: eyeAnatomyTitle, figureTitle: eyeAnatomyTitle, paragraphs: [] },
  {
    title: accommodationTitle,
    figureTitle: accommodationTitle,
    paragraphs: ["Yakındaki bir nesnenin ışınları göze daha açılı gelir. Kirpiksi kasın kasılması asıcı bağları gevşetir. Mercek bombelenince kırma gücü artar. Uzağa bakarken kas gevşer, bağlar gerilir ve mercek yassılaşır."],
    summary: "Yakın bakışta kas kasılır, bağ gevşer ve mercek bombelenir. Uzak bakışta mercek yassılaşır.",
    appendSection: true as const,
  },
  {
    title: retinalLayersTitle,
    figureTitle: retinalLayersTitle,
    paragraphs: ["Işık, gözün içinden retinaya gelir ve sinir hücreleri bulunan katmanlardan geçerek arkadaki çubuk ve konilere ulaşır. Fotoreseptörlerin elektriksel yanıtı, bipolar ve gangliyon hücrelerinden optik sinire aktarılır."],
    summary: "Işık fotoreseptörlere gider. Sinirsel bilgi çıkışa doğru bipolar ve gangliyon hücreleri üzerinden gider.",
    appendSection: true as const,
  },
];
