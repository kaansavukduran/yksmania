export const kiteTitle = "Uçurtmayı kim onardı?";
export const voices = ["Etken", "Edilgen"] as const;
export type Voice = typeof voices[number];

export function readKite(voice: Voice, named: boolean) {
  const passive = voice === "Edilgen";
  const actor = named ? (passive ? "Ece tarafından" : "Ece") : (passive ? "Söylenmedi" : "(O)");
  const actorRole = passive ? (named ? "Örtülü özne" : "Yapan bilgisi") : (named ? "Gerçek özne" : "Gizli özne");
  const kite = passive ? "Uçurtma" : named ? "uçurtmayı" : "Uçurtmayı";
  const kiteRole = passive ? "Sözde özne" : "Nesne";
  const verb = passive ? "onarıldı" : "onardı";
  const maker = named ? [actor] : [];
  const sentence = [...(passive ? [kite, ...maker] : [...maker, kite]), verb].join(" ") + ".";
  const relation = passive
    ? "Ne onarıldı? Uçurtma. Onarma işinden etkileniyor. Edilgen yüklemle birlikte belirtme eki de kalktı. Uçurtma artık sözde özne. Nesne yok."
    : "Neyi onardı? Uçurtmayı. İşten etkilenen bu ad belirtili nesne. Uçurtma sözcüğüne y kaynaştırma sesi ve -ı belirtme eki geldi.";
  const reason = passive
    ? named ? "“Ece tarafından” işi yapanı bildirir. Okul dil bilgisinde buna örtülü özne denir. Bu öbek cümlede zarf tümlecidir. Yapanın adını bilsek de yüklem edilgen."
      : "Yapanın kim olduğu yalnız bu cümleden çıkarılamaz. Edilgen yüklemin yanına gizli bir “o” öznesi eklemeyiz."
    : named ? "Ece onarma işini yapıyor. Adı açıkça yazılan gerçek özne."
      : "“Onardı” üçüncü tekil kişiyle çekilmiş. Gizli özne “o”. Adı bu cümleden tek başına çıkmaz. Yapanın adını silmek yüklemi edilgen yapmaz.";
  const breakdown = passive ? "onar-ıl-dı" : "onar-dı";
  const description = "Yapan → " + actor + " (" + actorRole + "). Etkilenen → " + kite + " (" + kiteRole + "). Yüklem " + breakdown + ".";
  return { voice, named, passive, actor, actorRole, kite, kiteRole, verb, sentence, relation, reason, breakdown, description };
}

export const subjects = ["Gizli özne", "Sözde özne", "Özne yok"] as const;
export type Subject = typeof subjects[number];
export const transferCases = [
  { text: "Afişi astık.", subject: "Gizli özne", reason: "Astık sözündeki -k, yapanın biz olduğunu gösterir. Afişi sözcüğü belirtili nesnedir." },
  { text: "Afiş asıldı.", subject: "Sözde özne", reason: "Afiş işi yapmaz. “Ne asıldı?” sorusunun cevabı olan afiş, etkilenen ögedir." },
  { text: "Bu odada erken uyundu.", subject: "Özne yok", reason: "Uyumak geçişsizdir. Nesne olmadığı için sözde özneye dönüşecek bir öge yoktur. Bu odada sözü yer bildirir." },
] as const;

export const kiteSupplement = {
  title: kiteTitle, appendSection: true as const, figureTitle: kiteTitle,
  paragraphs: [
    "Uçurtmanın kâğıdı yırtıldı. Onarımın ardından haber geldi. “Uçurtma onarıldı.” Bunu okuyunca uçurtmanın başına ne geldiğini öğrenirsin. Peki, bu cümle yamayı yapanın kim olduğunu da söylüyor mu?",
    "Önce etken cümlede yapanın adını kaldır. Bu değişiklik tek başına fiili edilgen yapar mı? Sonra yüklemi edilgene çevir. Uçurtmanın sonundaki -ı ile yükleme eklenen -ıl parçasını izle.",
  ],
  summary: "Onardı etken, onarıldı edilgendir. Uçurtmayı sözcüğü etken cümlede nesnedir. Uçurtma, edilgen cümlede sözde özne olur. “Ece tarafından” yapanı bildirir, çatıyı değiştirmez.",
  recall: [{
    prompt: "“Defterleri topladım.” cümlesinde yapanın adı geçmiyor. Bu cümle neden etken?",
    answer: "Topladım sözü yapanın ben olduğunu gösterir. Defterleri nesnedir. “Defterler toplandı.” dediğimizde defterler sözde özne olur.",
  }],
};
