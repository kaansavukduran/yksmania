export const commaRailTitle = "Virgülü taşı, kimin ne yaptığını oku";

export type CommaSlot = 1 | 2;

export const commaScenes = [
  {
    name: "Bir bardak su",
    words: ["Genç", "hasta", "kadına"],
    predicate: "su verdi",
    question: "Kime?",
    explanations: [
      "Suyu veren genç bir kişidir. Hasta sözcüğü kadını niteler. Suyu alan kadın hastadır.",
      "Suyu veren genç bir hastadır. Kadına sözcüğü tek başına kalır. Kadının hasta olup olmadığı söylenmez.",
    ],
  },
  {
    name: "Bahçe kapısında",
    words: ["Yaşlı", "bekçi", "köpeğini"],
    predicate: "gezdirdi",
    question: "Neyi?",
    explanations: [
      "Gezdiren yaşlı bir kişidir. Bekçi sözcüğü köpeğin görevini bildirir. Gezdirilen hayvan bir bekçi köpeğidir.",
      "Gezdiren yaşlı bir bekçidir. Köpeğini sözcüğü tek başına kalır. Köpeğin bekçilik yapıp yapmadığı söylenmez.",
    ],
  },
] as const;

export type CommaScene = (typeof commaScenes)[number];

export function readComma(scene: CommaScene, slot: CommaSlot) {
  const subject = scene.words.slice(0, slot).join(" ");
  const complement = scene.words.slice(slot).join(" ");
  const explanation = scene.explanations[slot - 1];
  return {
    slot, subject, complement, explanation,
    sentence: `${subject}, ${complement} ${scene.predicate}.`,
    subjectLength: slot,
    complementLength: scene.words.length - slot,
  };
}

export const commaChecks = [
  { before: "Defne", after: "fidanları suladın mı?", comma: true,
    reason: "Konuşan kişi Defne’ye sesleniyor. İkinci tekil kişiyi “suladın” biçiminden de anlayabilirsin. Hitap sözcüğünden sonra virgül gelir." },
  { before: "Defne", after: "ve Ece fidanları suladı.", comma: false,
    reason: "Defne ve Ece aynı işi yapan iki kişidir. Ve bağlacı bu iki adı birleştirir. Burada bağlacın önüne virgül gelmez." },
] as const;

export const commaSupplement = {
  title: commaRailTitle,
  appendSection: true as const,
  figureTitle: commaRailTitle,
  paragraphs: [
    "“Genç hasta kadına su verdi.” Bu haberi iki kişi farklı anlayabilir. Biri hastanın kadın olduğunu, diğeri suyu verenin genç bir hasta olduğunu düşünür. Sözcüklerin sırası aynı kalırken dizgicinin bu iki okumayı nasıl ayıracağını dene.",
    "Önce yüklemi bul. Yükleme “Kim?” sorusunu sor. Sonra virgülü komşu yuvaya geçir ve aynı soruyu yeniden sor. Bahçe kapısındaki ikinci cümlede bir meslek adı hangi öbeğe katılıyor?",
  ],
  summary: "Virgül anlam karışıklığını giderirken bir sözcüğün hangi öbeğe bağlandığını gösterebilir. Önce kim ve kime/neyi sorularını sor. Her kısa özneden sonra virgül koyma. Seslenmede hitap sözünün sonuna virgül gelir. Eş görevli iki adı bağlayan ve sözcüğünden önce virgül gelmez.",
  recall: [{
    prompt: "“Yaşlı bekçi, köpeğini gezdirdi.” sözünde bekçi sözcüğü kime aittir? Virgülü yaşlı sözcüğünden sonraya alırsan anlam nasıl değişir?",
    answer: "İlk okumada gezdiren kişi yaşlı bir bekçidir. “Yaşlı, bekçi köpeğini gezdirdi.” biçiminde ise gezdiren yaşlı bir kişidir. Bekçi sözcüğü köpeğin görevini belirtir.",
  }],
};
