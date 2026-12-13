export const sentenceGroupsTitle = "Yükleme sor, söz grubunu seç";
export const order = ["predicate", "subject", "object", "recipient", "time"] as const;
export type Role = typeof order[number];

export const roles = {
  predicate: { label: "Yüklem", prompt: "Yargıyı hangi söz grubu bildiriyor?" },
  subject: { label: "Özne", prompt: "Kim" },
  object: { label: "Belirtili nesne", prompt: "Neyi" },
  recipient: { label: "Yer tamlayıcısı", prompt: "Kime" },
  time: { label: "Zarf tümleci", prompt: "Ne zaman" },
};

function story(title: string, parts: readonly [Role, string, string][]) {
  const words: string[] = [];
  const groups = parts.map(([role, text, why]) => {
    const start = words.length;
    words.push(...text.split(" "));
    return { role, text, why, start, end: words.length - 1 };
  });
  const find = (role: Role) => groups.find(g => g.role === role)!;
  const predicate = find("predicate").text;
  const question = (role: Role) => role === "predicate" ? roles[role].prompt : roles[role].prompt + " " + predicate + "?";
  return { title, words, sentence: words.join(" ") + ".", groups, find, question };
}

export const stories = [
  story("Simit ikramı", [
    ["subject", "Mahallenin fırıncısı", "İkram eden kişi fırıncıdır. Tamlayan “mahallenin” de özne öbeğinin içindedir."],
    ["time", "dün sabah", "İki sözcük birlikte ikramın zamanını bildirir."],
    ["recipient", "iki çocuğa", "“Çocuğa” yönelme ekiyle yükleme bağlanır. Kişi sayısını bildiren “iki” de yer tamlayıcısına katılır."],
    ["object", "fırından çıkan simitleri", "“Fırından çıkan” sıfat-fiil grubu simitleri niteler. “Fırından” sözü çıkmaya bağlıdır. İkramın yerini bildirmez."],
    ["predicate", "ikram etti", "İkram etmek birleşik fiilinde ad ile yardımcı fiil tek yargı bildirir."],
  ]),
  story("Tepsinin dönüşü", [
    ["time", "Öğleyin", "Bu sözcük iade işinin ne zaman yapıldığını bildirir."],
    ["subject", "iki çocuk", "İade edenler çocuklardır. “İki” onların sayısını bildirir ve özneye katılır."],
    ["object", "boş tepsiyi", "Boş sözü tepsiyi niteler. İade edilen nesneyi sıfatıyla birlikte al."],
    ["recipient", "fırıncıya", "Bu kez fırıncı tepsiyi alan kişidir. Yönelme ekiyle yükleme bağlanır."],
    ["predicate", "iade etti", "İade etmek birleşik fiilinin iki sözcüğü birlikte yüklemdir."],
  ]),
];

export type Story = typeof stories[number];
export type Selection = { first: number; last?: number };

export function pickWord(previous: Selection | null, index: number): Selection {
  return previous && previous.last === undefined ? { first: previous.first, last: index } : { first: index };
}

export function bounds(pick: Selection) {
  const { first, last = first } = pick;
  return { start: Math.min(first, last), end: Math.max(first, last) };
}

export function checkGroup(scene: Story, target: Role, question: Role | null, pick: Selection | null) {
  if (!pick || (target !== "predicate" && !question)) return null;
  const { start, end } = bounds(pick);
  const group = scene.find(target);
  if (target !== "predicate" && question !== target) {
    return { correct: false, note: "Seçtiğin soru başka bir ögeyi arıyor. İstenen ögeyle yüklem arasındaki ilişkiyi yeniden düşün." };
  }
  if (start === group.start && end === group.end) return { correct: true, note: group.why };
  if (start >= group.start && end <= group.end) {
    const hints = {
      predicate: "Yargının yalnızca bir parçasını seçtin. Adla yardımcı fiili birlikte oku.",
      subject: "İşi yapanı belirten adla onu tamamlayan sözü birlikte al.",
      object: "Nesne eksik kaldı. Hangi varlık olduğunu anlatan niteleyicileri de incele.",
      recipient: "İşin yöneldiği kişilerin sayısını bildiren sözcüğü de düşün.",
      time: "Günün hangi bölümünden söz ediliyor? Birlikte zaman bildiren sözcükleri ayırma.",
    };
    return { correct: false, note: hints[target] };
  }
  if (start <= group.end && end >= group.start) {
    return { correct: false, note: "Seçimin başka bir ögeye de uzanıyor. Sorunun yanıtının nerede başlayıp bittiğini kontrol et." };
  }
  return { correct: false, note: target === "predicate"
    ? "Seçtiğin sözleri çekimli fiille karşılaştır. Cümlenin yargısını bul."
    : "Seçtiğin bölüm bu soruyu yanıtlamıyor. Soruyu yüklemle birlikte yeniden oku." };
}

export const sentenceGroupsSupplement = {
  title: sentenceGroupsTitle, figureTitle: sentenceGroupsTitle, appendSection: true as const,
  paragraphs: [
    "Aynı fırıncıyla iki çocuğun yer aldığı iki cümleyi çöz. İlkinde ikram eden, ikincisinde tepsiyi alan kim? Yüklemi bütün olarak bulduktan sonra her soruyu ona sor.",
    "Önce işi yapanı, sonra işten etkilenen varlığı bul. Soruya yanıt veren tamlama ya da sıfat-fiil grubu tek öge olabilir. Öbeğin içindeki bir sözcüğü ayırmadan önce onun hangi söze bağlı olduğunu denetle.",
  ],
  recall: [{
    prompt: "“Usta sabah boyadığı sandalyeyi sattı.” cümlesinde sabah yapılan iş boyama da satış da olabilir. İki okumada nesnenin sınırı nasıl değişir?",
    answer: "Boyama sabah yapıldıysa nesne “sabah boyadığı sandalyeyi” olur. Satış sabah yapıldıysa “sabah” zarf tümleci, “boyadığı sandalyeyi” nesnedir. Bağlam hangi anlamın kastedildiğini belirler.",
  }],
  summary: "Tam yükleme önce özneyi, sonra nesneyi bulduran soruyu sor. Sözcüğün yükleme mi yoksa öbeğin içindeki bir söze mi bağlandığını kontrol et.",
};
