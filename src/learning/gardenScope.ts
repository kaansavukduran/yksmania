export const gardenTitle = "Sadece Ece mi, sadece güller mi?";
export const readings = {
  flowers: { label: "Sadece gülleri", sentence: "Ece sadece gülleri suladı." },
  people: { label: "Sadece Ece", sentence: "Gülleri sadece Ece suladı." },
  plain: { label: "Sınırlama yok", sentence: "Ece gülleri suladı." },
} as const;
export type Focus = keyof typeof readings;
export const focusKeys: Focus[] = ["flowers", "people", "plain"];
export type Diary = { eceTulips: boolean; canRoses: boolean };
export const originalDiary: Diary = { eceTulips: true, canRoses: false };

export function inspectGarden(diary: Diary, focus: Focus) {
  const entries = [
    { who: "Ece", bed: "gülleri", watered: true },
    { who: "Ece", bed: "laleleri", watered: diary.eceTulips },
    { who: "Can", bed: "gülleri", watered: diary.canRoses },
    { who: "Can", bed: "laleleri", watered: true },
  ];
  const cells = entries.map(entry => ({
    ...entry, relevant: focus === "people" ? entry.bed === "gülleri" :
      focus === "flowers" ? entry.who === "Ece" : entry.who === "Ece" && entry.bed === "gülleri",
  }));
  const count = cells.filter(c => c.relevant && c.watered).length;
  const matches = count === 1;
  const check = focus === "people" ? "Gülleri sulayan kişi sayısı" :
    focus === "flowers" ? "Ece’nin suladığı çiçek türü sayısı" : "Doğrulanan sulama kaydı";
  const reason = focus === "people"
    ? matches ? "Gülleri Ece suladı, Can sulamadı. Bu cümle Ece’nin laleleri sulayıp sulamadığını söylemez."
      : "Can da gülleri suladı. Gülleri sulayan tek kişi Ece olamaz."
    : focus === "flowers"
      ? matches ? "Ece gülleri suladı, laleleri sulamadı. Can’ın gülleri sulayıp sulamadığı bu cümleden anlaşılmaz."
        : "Ece laleleri de suladı. “Sadece gülleri” sözü lale kaydıyla çelişiyor."
      : "Ece’nin gülleri suladığı doğru. Cümle başka kişileri ya da çiçekleri dışarıda bırakmıyor.";
  const note = diary.eceTulips && diary.canRoses ? "İki sınırlama da kayda ters. “Sadece”yi çıkarınca doğrulanabilen ortak bilgi kalır."
    : !diary.eceTulips && !diary.canRoses ? "İki sınırlama da kayda uyuyor. Biri “Kim?”, diğeri “Hangi çiçekler?” sorusunu yanıtlıyor." : "";
  const description = cells.map(c => c.who + " " + c.bed + (c.watered ? " suladı." : " sulamadı.")).join(" ") +
    (focus === "people" ? " Gül sütunu çerçevede." : focus === "flowers" ? " Ece satırı çerçevede." : " Ece ile güllerin kesişimi çerçevede.");
  return { ...readings[focus], focus, cells, count, check, matches, reason, note, description };
}

export const stationery = [
  { text: "Kerem sadece kalem aldı.", correct: false, reason: "Kerem defter de aldı. Bu cümle onun alışverişini kalemle sınırlandırıyor." },
  { text: "Sadece Kerem kalem aldı.", correct: true, reason: "Kalem alan tek kişi Kerem. Cümledeki sınırlama kişiye ait. Kerem’in defter de alması bunu değiştirmiyor." },
  { text: "Sadece Kerem defter aldı.", correct: false, reason: "Elif de defter aldı. Defter alanlar tek kişiyle sınırlanamaz." },
];

export const gardenSupplement = {
  title: gardenTitle, appendSection: true as const, figureTitle: gardenTitle,
  paragraphs: [
    "Bir gözlem notunu düzeltirken ilk iş, yazarın neyi anlatmak istediğini bulmak. “Gülleri kim suladı?” ile “Ece hangi çiçekleri suladı?” sorularının yanıtı aynı bilgiyi vermez.",
    "Burada “sadece” sözcüğünden hemen sonra gelen sözü vurgulayarak oku. “Sadece Ece” kişiyi, “sadece gülleri” çiçekleri sınırlar. İki cümle de dil bilgisine uygun olabilir. Hangisinin anlatılmak istenene uyduğunu kayıtla denetle.",
  ],
  summary: "Kişi sınırlandırılırsa gülleri başka kimin suladığına, çiçek sınırlandırılırsa Ece’nin başka neyi suladığına bak. Yanlış yere konan “sadece” cümleyi akıcı bırakıp anlamı bozabilir.",
  recall: [{
    prompt: "“Fotoğrafları sadece Melis bastı.” cümlesinden Melis’in afiş basmadığı çıkar mı?",
    answer: "Hayır. Fotoğrafları basan kişi sınırlandırılmıştır. Melis’in başka ne bastığı söylenmiyor.",
  }],
};
