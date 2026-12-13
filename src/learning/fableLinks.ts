export const fableTitle = "Kapıyı kim boyadı, neyle boyadı?";
export const links = ["ve", "ile", "ya da", "fırça ile"] as const;
export const voices = ["Ünlem yok", "Eyvah!", "Yaşasın!"] as const;
export type Link = typeof links[number];
export type Voice = typeof voices[number];

export function readFable(link: Link, voice: Voice) {
  const tool = link === "fırça ile";
  const choice = link === "ya da";
  const sentence = tool ? "Sincap kapıyı fırça ile boyadı."
    : choice ? "Sincap ya da tavşan kapıyı boyadı."
    : "Sincap " + link + " tavşan kapıyı birlikte boyadılar.";
  const meaning = tool
    ? "Sincap neyle boyadı? Fırça ile. “İle” önceki adla bir öbek kurar ve boyamanın aracını bildirir. “Fırça ile” sözünde “ile” yerine “ve” gelirse bu araç ilişkisi kaybolur."
    : choice ? "“Ya da” iki olasılık sunar. Sincap mı, tavşan mı? Bu cümleden hangisinin kapıyı boyadığını bilemeyiz."
    : "Kimler boyadı? Sincap ve tavşan. İki ad özne görevini paylaşıyor. Burada “ve” ile “ile” birbirinin yerine geçebilir.";
  const outcome = tool ? "Bir özne ve bir araç" : choice ? "İki aday, boyayan belirsiz" : "İkisi de boyadı";
  const feeling = voice === "Eyvah!" ? "kaygı" : voice === "Yaşasın!" ? "sevinç" : null;
  const reaction = feeling ? "“" + voice + "” burada " + feeling + " bildiren bir ünlem. Anlatıcının tepkisi değişse de olay aynı kalır."
    : "Anlatıcı bir tepki sözü kullanmıyor.";
  const description = (tool ? "Sincap kapıya bir fırçayla bağlanıyor. Fırça araç."
    : choice ? "Sincap ve tavşandan kapıya kesik çizgiler uzanıyor. İkisi de aday."
      : "Sincap ve tavşandan boyalı kapıya birer düz çizgi uzanıyor. İkisi de boyadı.")
    + (feeling ? " Anlatıcı " + feeling + " duyuyor." : " Ünlem yok.");
  return { link, voice, tool, choice, sentence, meaning, outcome, feeling, reaction, description,
    role: tool ? "Edat" : "Bağlaç" };
}

export const roles = ["Edat", "Bağlaç", "Ünlem"] as const;
export type Role = typeof roles[number];
export const transfer = [
  { part: "Hey!", role: "Ünlem", reason: "“Hey!” burada bir seslenmedir. Sözün başında dinleyenin dikkatini çekiyor." },
  { part: "“Kunduz ile köstebek” sözündeki ile", role: "Bağlaç", reason: "Kunduz ve köstebek birlikte iş yapıyor. İlk “ile” eş görevli iki adı birleştiriyor." },
  { part: "“ip ile” sözündeki ile", role: "Edat", reason: "Neyle bağladılar? İp ile. İkinci “ile” ip sözcüğüyle birlikte kullanılan aracı gösteriyor." },
] as const;

export function checkRoles(picks: readonly (Role | "")[]) {
  return transfer.map(({ part, role, reason }, i) => ({ part, correct: picks[i] === role, reason }));
}

export const fableSupplement = {
  title: fableTitle, appendSection: true as const, figureTitle: fableTitle,
  paragraphs: [
    "Ormanda bir kulübe var. Bir sabah kulübenin kapısı masmavi olmuş. Olanları anlatan baykuşun sözlerini değiştir. Boyayanları kesin olarak hangi cümlede öğreniyorsun?",
    "Bağlaç eş görevli sözleri veya yargıları bağlar. Edat, önündeki sözle birlikte bir ilişki kurar. Ünlem duygu ya da seslenme bildirir. Önce kimin ne yaptığını bul. Sonra olaya anlatıcının hangi duyguyu kattığını dinler gibi oku.",
  ],
  summary: "“Sincap ile tavşan” özne grubudur. Buradaki “ile” iki adı bağlar. “Fırça ile” boyamanın aracını gösterir. “Eyvah!” olaya anlatıcının kaygısını katar. Ünlem işareti ile ünlem sözcüğünü ayır.",
  recall: [{
    prompt: "“Duru ve Can yola çıktı.” sözünde ve yerine ya da koyarsan ikisinin de çıktığını söyleyebilir misin?",
    answer: "Hayır. Ve iki adı aynı yargıda birleştirir. Ya da seçenek sunar, yola çıkan kişiyi kesinleştirmez.",
  }],
};
