export const nounPhraseTitle = "Tamlayanı değiştir, kapağı taşı";
export const adjectivePhraseTitle = "Sıfatı taşı, nitelenen adı bul";
export type Topic = "noun" | "adjective";
export type Container = "box" | "basket";
export type Target = "container" | "lid";

export const containers = {
  box: { name: "kutu", suffix: "nun", object: "kutuyu", initial: "Kutunun" },
  basket: { name: "sepet", suffix: "in", object: "sepeti", initial: "Sepetin" },
} as const;

export function describePhrase(container: Container, target: Target) {
  const c = containers[container];
  const owner = c.name + c.suffix;
  const words = target === "lid" ? [owner, "mavi", "kapağı"] : ["mavi", owner, "kapağı"];
  const phrase = words.join(" ");
  const object = target === "lid" ? "kapağı" : c.object;
  return {
    container, target, words, phrase,
    ownerIndex: words.indexOf(owner),
    adjectiveIndex: words.indexOf("mavi"),
    qualifiedIndex: target === "lid" ? 2 : words.indexOf(owner),
    ownerLink: c.name + "-" + c.suffix + " → kapağ-ı",
    ownerReason: `Sıfatı çıkarınca “${owner} kapağı” kalır. “${c.initial}” tamlayan, “kapağı” tamlanandır. ${c.name === "kutu" ? "Kutu" : "Sepet"} adı -${c.suffix} ilgi ekini alır. Kapak sözcüğüne -ı iyelik eki gelince k sesi ğ olur.`,
    adjectiveReason: `“Mavi” ${object} niteler. ${target === "lid" ? c.initial : "Kapağın"} rengi bu söz grubundan anlaşılamaz.`,
  };
}

export type PhraseView = ReturnType<typeof describePhrase>;

export const exercises = {
  noun: {
    prompt: "Provadan önce Kerem, kendi küçük kemanını İpek’e ödünç verdi. Kemanı sahibine ve büyüklüğüne göre anlatan söz grubunu seç.",
    options: [
      { text: "İpek’in küçük kemanı", reason: "İpek kemanı ödünç aldı. Kemanın kime ait olduğunu “kendi” sözüyle birlikte oku." },
      { text: "Kerem’in küçük kemanı", reason: "“Kerem’in” sözü kemanın sahibini bildirir. “Küçük” sözü kemanı niteler." },
      { text: "küçük Kerem’in kemanı", reason: "“Küçük” sözü burada Kerem’i niteler. Metinde büyüklüğü belirtilen varlığı yeniden düşün." },
    ],
    correct: 1,
  },
  adjective: {
    prompt: "Dolabın yaşı bilinmiyor. Eski olan çekmeceyi anlatmak için hangi söz grubunu seçersin?",
    options: [
      { text: "eski dolabın çekmecesi", reason: "Bu dizilişte “eski” sözü dolabı niteler. Çekmecenin niteliği söylenmez." },
      { text: "dolabın çekmecesi", reason: "İki ad arasındaki bağ kuruluyor. Çekmecenin niteliğini de bildiren bir söz ara." },
      { text: "dolabın eski çekmecesi", reason: "“Eski” sözü çekmeceyi niteler. Dolap ile çekmece arasındaki parça ve bütün ilişkisi korunur." },
    ],
    correct: 2,
  },
} as const;

export function inspectPhrase(topic: Topic, index: number) {
  const task = exercises[topic];
  return { correct: task.correct === index, note: task.options[index]?.reason ?? "Bir söz grubu seç." };
}

export const nounPhraseSupplement = {
  title: nounPhraseTitle, figureTitle: nounPhraseTitle, appendSection: true as const,
  paragraphs: [
    "Bir kutu ve bir sepet için aynı boyda tek bir kapak yaptık. Usta, kapağı hangi parçaya takacağını söz grubundan anlayacak. “Neyin kapağı?” sorusunun karşılığını değiştir ve kapağın nereye gittiğini izle.",
    "Belirtili isim tamlamasında tamlayan ilgi eki, tamlanan iyelik eki alır. Araya bir niteleme sıfatı girse de bu iki ad arasındaki ilişki sürer.",
  ],
  recall: [{
    prompt: "“Bisikletin ön tekerleği” sözünde neyin tekerleğinden söz ediliyor?",
    answer: "Bisikletin. Ön sözü tekerleği belirtir. Bisiklet ile tekerlek arasındaki parça ve bütün bağı sürer.",
  }],
  summary: "Kutunun kapağı ile sepetin kapağında tamlanan aynıdır. Tamlayan değişince kapağın hangi bütüne bağlı olduğu değişir.",
};

export const adjectivePhraseSupplement = {
  title: adjectivePhraseTitle, figureTitle: adjectivePhraseTitle, appendSection: true as const,
  paragraphs: [
    "Bir kutu ve kapağını boyayacaksın. “Mavi” sözünü iki adın önünde sırayla dene. Hangi parça için boya istendiğini, hangi parçanın renginin açık bırakıldığını karşılaştır.",
    "Bu örneklerde sıfatın yeri değişince nitelediği ad değişir. Tamlayan ile tamlanan arasındaki ilişki ise aynı kalır. Rengi metinde belirtilmeyen parçayı çizimde doğal renginde göreceksin.",
  ],
  recall: [{
    prompt: "“Kırmızı çantanın sapı” sözünden sapın kırmızı olduğunu çıkarabilir misin?",
    answer: "Hayır. Kırmızı sözü çantayı niteler. Sapın rengini belirtmek için “çantanın kırmızı sapı” denebilir.",
  }],
  summary: "Mavi kutunun kapağı sözünde kutunun rengi, kutunun mavi kapağı sözünde kapağın rengi belirtilir.",
};
