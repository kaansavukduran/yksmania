export const suffixPressTitle = "Ek gelince hangi ünsüz değişiyor?";

export const caseLabels = {
  object: "Belirtme",
  place: "Bulunma",
} as const;
export const changeLabels = {
  stem: "Sözcüğün sonu",
  suffix: "Ekin başı",
  none: "İkisi de aynı",
} as const;
export type CaseKey = keyof typeof caseLabels;
export type Change = keyof typeof changeLabels;

// Reviewed forms, not a rule that every final p, ç, t or k must soften.
export const words = [
  {
    stem: "kitap", beforeVowel: "kitab", object: "ı", place: "da",
    examples: { object: "Kitabı kütüphaneye verdim.", place: "Kitapta eski bir bilet buldum." },
  },
  {
    stem: "kanat", beforeVowel: "kanad", object: "ı", place: "da",
    examples: { object: "Kırık kanadı onardım.", place: "Sağ kanatta bir çatlak var." },
  },
  {
    stem: "anıt", beforeVowel: "anıt", object: "ı", place: "da",
    examples: { object: "Meydandaki anıtı fotoğrafladım.", place: "Anıtta üç isim yazılıydı." },
  },
  {
    stem: "süt", beforeVowel: "süt", object: "ü", place: "de",
    examples: { object: "Sütü dolaba kaldırdım.", place: "Sütte kalsiyum bulunur." },
  },
  {
    stem: "yol", beforeVowel: "yol", object: "u", place: "da",
    examples: { object: "Eve dönerken kısa yolu seçtim.", place: "Yolda eski bir arkadaşıma rastladım." },
  },
] as const;

export type Entry = (typeof words)[number];

export function pressForm(entry: Entry, key: CaseKey) {
  const input = entry[key];
  const oldLast = entry.stem.slice(-1);
  const stem = key === "object" ? entry.beforeVowel : entry.stem;
  const suffix = key === "place" && "çfhkpsşt".includes(oldLast) ? "t" + input.slice(1) : input;
  const change: Change = entry.stem !== stem ? "stem" : suffix !== input ? "suffix" : "none";
  const altered = change === "stem" ? stem.length - 1 : change === "suffix" ? stem.length : -1;
  const word = stem + suffix;
  const reason = change === "stem"
    ? "Ünsüz yumuşaması. Ünlüyle başlayan ek gelince sözcüğün sonundaki “" + oldLast + "” sesi “" + stem.slice(-1) + "” oldu. Ek aynı kaldı."
    : change === "suffix"
      ? "Ünsüz benzeşmesi. Sert “" + oldLast + "” korundu. Ek başındaki d yerine t geldi. “-" + suffix + "” biçimini kullandık."
      : key === "place"
        ? "“l” yumuşak bir ünsüz. Bulunma ekinin başındaki d korundu. Sözcüğün sonu da aynı kaldı."
        : entry.stem === "yol"
          ? "“l” sesi olduğu gibi kaldı. Sondaki u, belirtme ekinin kendisi."
          : "Ünlüyle başlayan ek geldi ama sondaki t korundu. Her t yumuşamaz.";
  return { input, stem, suffix, word, change, altered, reason, example: entry.examples[key] };
}

export const suffixPressSupplement = {
  title: suffixPressTitle, figureTitle: suffixPressTitle, appendSection: true as const,
  paragraphs: [
    "“Kalemi aldım.” cümlesinde “Neyi aldım?” sorusunu belirtme ekiyle yanıtlarsın. “Kalemde bir çatlak var.” cümlesinde ise bulunma eki çatlağın nerede olduğunu gösterir.",
    "Ekten önceki son harfle ekin ilk harfini ayrı ayrı izle. Bir de “kanat” ve “anıt” sözcüklerine aynı belirtme ekini tak. İkisi de iki heceli, ikisi de t ile bitiyor. Sence aynı değişimi görecek misin?",
  ],
  summary: "“Kitap” sözcüğüne -ı eklenince p yumuşar ve “kitabı” olur. “Kitapta” sözcüğünde ise p korunur, ekin başı sertleşir. Artı işareti yalnızca parçaları ayırır. Sözcüğü birleşmiş biçimiyle yaz.",
  recall: [{
    prompt: "“Kanadı boyadım.” ve “Anıtı gördüm.” cümlelerinde iki sözcüğün de sonuna -ı geldi. Yumuşama hangisinde var?",
    answer: "Kanat sözcüğündeki t, d olur. Anıt sözcüğündeki t korunur. Heceleri saymak yerine sözcüğün ekten önceki ve sonraki biçimini karşılaştır.",
  }],
};
