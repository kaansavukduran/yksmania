export const sensePairsTitle = "İki cümlede anlam bağını sına";

export const relations = {
  separate: "Sesteşlik",
  related: "Çok anlamlılık",
  same: "Aynı anlam",
} as const;
export type Relation = keyof typeof relations;
export type Scene = "pot" | "stream" | "glass" | "water" | "greeting" | "foot" | "table";
export interface Usage {
  scene: Scene;
  // Only the two marked phrases compete for evidence. Keep them in reading order.
  before: string;
  word: string;
  after: string;
  clues: [string, string];
  evidence: 0 | 1;
  meaning: string;
  hint: string;
}

export interface SensePair {
  word: string;
  left: Usage;
  right: Usage;
  relation: Relation;
  hint: string;
  why: string;
}

const brewing: Usage = {
  scene: "pot", before: "Bu sabah ", word: "çay", after: " demledim.",
  clues: ["Bu sabah", "demledim"], evidence: 1,
  meaning: "Demlenen bir içecek",
  hint: "Sabah sözü zamanı bildiriyor. Çayla ne yapıldığına bak.",
};

export const sensePairs: SensePair[] = [
  {
    word: "Çay", left: brewing,
    right: {
      scene: "stream", before: "Köprünün altından akan ", word: "çay", after: " dün taştı.",
      clues: ["Köprünün altından akan", "dün"], evidence: 0,
      meaning: "Küçük bir akarsu",
      hint: "Dün sözü yalnızca zamanı gösteriyor. Neyin nereden geçtiğini bul.",
    },
    relation: "separate",
    hint: "İkisinde de sıvı var. Peki akarsuya adını veren, içeceğin bir özelliği mi?",
    why: "Demlediğin içecekle köprünün altından akan suyun adları aynı yazılıp söylenir. Birinin adı ötekinin bir özelliğinden gelmez. Bunlar iki ayrı sözcüktür.",
  },
  {
    word: "Soğuk",
    left: {
      scene: "water", before: "Az önce ", word: "soğuk", after: " su ellerimi uyuşturdu.",
      clues: ["Az önce", "su ellerimi uyuşturdu"], evidence: 1,
      meaning: "Sıcaklığı düşük",
      hint: "Az önce sözü olayın zamanını verir. Suyun ellerde bıraktığı etkiye bak.",
    },
    right: {
      scene: "greeting", before: "Kapıda bizi ", word: "soğuk", after: " bir tavırla karşıladı.",
      clues: ["Kapıda", "bir tavırla karşıladı"], evidence: 1,
      meaning: "Mesafeli, içtenlikten uzak",
      hint: "Kapı, olayın yerini gösteriyor. Soğuk sözü burada neyi niteliyor?",
    },
    relation: "related",
    hint: "Suyun sıcaklığı ölçülebilir. Tavrı anlatırken aynı özellik hangi duyguya aktarılıyor?",
    why: "Suyun sıcaklığı düşüktür. Karşılamada ise içtenlik eksiktir. Fiziksel sıcaklık duygusu insan ilişkilerine aktarılınca sözcük mecaz anlam kazanır.",
  },
  {
    word: "Ayak",
    left: {
      scene: "foot", before: "Sporcunun ", word: "ayağı", after: " dün burkuldu.",
      clues: ["Sporcunun", "dün"], evidence: 0,
      meaning: "Vücudu taşıyan organ",
      hint: "Dün sözü yalnızca zamanı gösteriyor. Ayağın kime ait olduğunu bul.",
    },
    right: {
      scene: "table", before: "Bu sabah masanın ", word: "ayağı", after: " kırıldı.",
      clues: ["Bu sabah", "masanın"], evidence: 1,
      meaning: "Mobilyayı taşıyan parça",
      hint: "Sabah sözü olayın zamanını verir. Ayağın neye ait olduğunu bul.",
    },
    relation: "related",
    hint: "İki ayağın da üstünde bir yük var. Yaptıkları işin ortak yanını düşün.",
    why: "Biri vücudu, öteki masayı alttan destekler. Görev benzerliği sayesinde organ adı, mobilyayı taşıyan parçanın da adı olmuştur.",
  },
];

export const teaAgain: SensePair = {
  word: "Çay", left: brewing,
  right: {
    scene: "glass", before: "Biraz sonra ", word: "çay", after: " yudumladım.",
    clues: ["Biraz sonra", "yudumladım"], evidence: 1,
    meaning: "Yudumlanan bir içecek",
    hint: "Biraz sonra sözü zamanı verir. Çayla hangi işin yapıldığına bak.",
  },
  relation: "same",
  hint: "İki farklı eylem var. Demlediğin şeyi daha sonra yudumlayabilir misin?",
  why: "Önce içeceği hazırladım, sonra içtim. Eylem değiştiği hâlde çay iki cümlede de aynı içeceği anlatıyor.",
};

export function inspectPair(pair: SensePair, left: string, right: string, guess: Relation) {
  if (left !== pair.left.clues[pair.left.evidence]) return { correct: false, note: "İlk cümleye dön. " + pair.left.hint };
  if (right !== pair.right.clues[pair.right.evidence]) return { correct: false, note: "İkinci cümleye dön. " + pair.right.hint };
  if (guess !== pair.relation) return { correct: false, note: pair.hint };
  return { correct: true, note: pair.why };
}

export const sensePairsSupplement = {
  title: sensePairsTitle, figureTitle: sensePairsTitle, appendSection: true as const,
  paragraphs: [
    "İki cümlede de aynı sözü gördün. Her cümlede hangi ifade o sözün anlamını belirliyor? İki karşılık bulduysan birinin ötekinden nasıl doğmuş olabileceğini düşün.",
    "Sesteşlikte yazılış ve söyleyiş ortak olsa da sözcüklerin anlamları arasında bağ yoktur. Çok anlamlılıkta bir sözcük benzerlik ya da aktarım yoluyla yeni bir anlam kazanır.",
  ],
  recall: [{
    prompt: "“Kuyunun derin olduğunu ölçtük.” ve “Derin bir üzüntü duydu.” cümlelerinde iki ayrı sözcük mü var?",
    answer: "Kuyuda ölçülen derinlik, ikinci cümlede üzüntünün yoğunluğunu anlatıyor. Bu anlam aktarımı çok anlamlılığa örnektir.",
  }],
  summary: "Önce iki cümledeki anlamları karşılaştır. Farklılarsa bir özelliğin ya da görevin birinden ötekine aktarılıp aktarılmadığını ara.",
};
