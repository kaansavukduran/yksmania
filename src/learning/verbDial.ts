export const verbDialTitle = "Kip ve kişi halkalarını çevir";

export const persons = [
  { pronoun: "ben", label: "birinci tekil" }, { pronoun: "sen", label: "ikinci tekil" },
  { pronoun: "o", label: "üçüncü tekil" }, { pronoun: "biz", label: "birinci çoğul" },
  { pronoun: "siz", label: "ikinci çoğul" }, { pronoun: "onlar", label: "üçüncü çoğul" },
] as const;

const back = ["ım", "sın", "", "ız", "sınız", "lar"] as const;
export const moods = [
  {
    label: "Şimdiki zaman", suffix: "ıyor", endings: ["um", "sun", "", "uz", "sunuz", "lar"],
    cue: "Şu an", meaning: "Yazma işi konuşma anında sürüyor.",
  },
  {
    label: "Gelecek zaman", suffix: "acak", endings: back,
    cue: "Yarın", meaning: "Yazma işi konuşma anından sonra gerçekleşecek. Kip ve zaman sözü aynı yönü gösteriyor.",
  },
  {
    label: "Gereklilik", suffix: "malı", endings: back,
    cue: "Yarışma kuralları gereği", meaning: "Yazmak bir koşulu yerine getirmek için gerekli. Bu dilek kipi tek başına bir tarih bildirmez.",
  },
  {
    label: "Görülen geçmiş zaman", suffix: "dı", endings: ["m", "n", "", "k", "nız", "lar"],
    cue: "Dün", meaning: "Yazma işi geçmişte tamamlanmış bir olay olarak anlatılıyor.",
  },
  {
    label: "Öğrenilen geçmiş zaman", suffix: "mış", endings: back,
    cue: "Arşiv kayıtlarına göre geçen yıl", meaning: "Geçmişteki olay arşiv kayıtlarından öğrenilmiş. Bilginin nasıl edinildiğini cümlenin başı gösteriyor.",
  },
  {
    label: "Geniş zaman", suffix: "ar", endings: back,
    cue: "Her ay", meaning: "Yazma işi düzenli aralıklarla tekrarlanan bir alışkanlık.",
  },
] as const;

// A turn may cross zero. Keep the angle continuous so the last sector sits next to the first.
export function slot(turn: number) {
  return ((turn % 6) + 6) % 6;
}

export function nearestTurn(current: number, chosen: number) {
  return current + slot(chosen - current + 3) - 3;
}

export function conjugate(moodTurn: number, personTurn: number, tomorrow = false) {
  const mood = moods[slot(moodTurn)];
  const person = persons[slot(personTurn)];
  const ending = mood.endings[slot(personTurn)];
  const vowel = ending === "ım" || ending === "ız";
  const soften = mood.suffix === "acak" && vowel;
  const link = mood.suffix === "malı" && vowel;
  const suffix = soften ? "acağ" : mood.suffix;
  const pieces = ["yaz", suffix, link ? "y" : "", ending].filter(Boolean);
  const shifted = mood.suffix === "ıyor" && tomorrow;
  const cue = shifted ? "Yarın" : mood.cue;
  const meaning = shifted
    ? "“Yarın” gelecek için yapılmış bir planı bildiriyor. Fiil şimdiki zaman biçimini koruyor. Bu bir zaman kaymasıdır."
    : mood.meaning;
  const spelling = soften ? "Gelecek zaman eki -acak, ünlüyle başlayan kişi ekinden önce -acağ olur."
    : link ? "İki ünlünün arasına kaynaştırma ünsüzü y girer." : "";
  const personNote = ending ? "Kişi eki -" + ending + "." : "Bu çekimde üçüncü tekil kişinin ayrı bir eki görünmez.";
  return {
    mood, person, suffix, ending, link, cue, meaning, spelling, personNote,
    word: pieces.join(""), analysis: pieces.join("-"),
    sentence: cue + " radyo için kısa bir oyun " + pieces.join("") + ".",
  };
}

export const broadcast = {
  sentence: "Yarın sabah ilk programımızı canlı sunuyoruz.",
  questions: [
    { prompt: "Kip biçimi hangisi?", choices: ["Gelecek zaman", "Şimdiki zaman"], answer: 1,
      hint: "Zaman sözünü bir an kapat. Yüklemdeki kip ekini ara." },
    { prompt: "Eylemi kim yapacak?", choices: ["Biz", "Siz"], answer: 0,
      hint: "Yüklemin sonundaki kişi ekini “sunuyorsunuz” sözcüğünün sonuyla karşılaştır." },
    { prompt: "Yayın ne zaman?", choices: ["Şimdi", "Gelecekte"], answer: 1,
      hint: "Cümlenin ilk iki sözcüğünün belirttiği zamanı düşün." },
  ],
  explanation: "Sun-uyor-uz biçiminde -uyor şimdiki zaman, -uz birinci çoğul kişi ekidir. “Yarın sabah” yayının gelecekte yapılacağını gösterir.",
} as const;

export function assessBroadcast(choices: readonly number[]) {
  if (broadcast.questions.some((q, i) => !q.choices[choices[i]])) return null;
  const missed = broadcast.questions.find((q, i) => q.answer !== choices[i]);
  return { correct: !missed, note: missed?.hint ?? broadcast.explanation };
}

export const verbDialSupplement = {
  title: verbDialTitle, figureTitle: verbDialTitle, appendSection: true as const,
  paragraphs: [
    "Bir radyo oyununun yazarı değişirse fiilin hangi parçası değişir? Halkalardan veya düğmelerden önce kişiyi, sonra kipi değiştir. Halkanın tepesindeki ekleri kökten dışarı doğru oku.",
    "Bu örneklerde yaz- köküne yapım eki gelmez. Sözcük yapıca basit kalır. Beş haber kipini ve gereklilik kipini dene. Şimdiki zaman biçiminde yalnızca zaman sözünü değiştirerek cümleyi yeniden oku.",
  ],
  recall: [{
    prompt: "“Akşam sahneye çıkıyorum.” cümlesini öğlen söyleyen kişi hangi zamanı kastediyor?",
    answer: "Akşam henüz gelmediği için gelecek zamanı kastediyor. Çık-ıyor-um şimdiki zaman biçiminde ve birinci tekil kişiyle çekilmiş.",
  }],
  summary: "Kip ekini kökten sonra, kişi ekini en sonda ara. “Yazıyorum” biçimine “şu an” ya da “yarın” eklendiğinde olayın zamanı değişebilir.",
};
