export const wordContextTitle = "Kök sözcüğünü üç bağlamda oku";

export type WordReading = "plant" | "cause" | "solution";
export interface WordContext {
  setting: string;
  start: string;
  word: string;
  end: string;
  clues: { text: string; reason: string; supports: boolean }[];
  reading: WordReading;
  why: string;
}

export const readings: Record<WordReading, string> = {
  plant: "Bitkinin toprak altındaki bölümü",
  cause: "Bir sorunu ortaya çıkaran temel neden",
  solution: "Denklemi doğru yapan değer",
};

export const wordContexts: WordContext[] = [
  {
    setting: "Bahçede", start: "Ece fidanı saksıdan çıkarınca ", word: "kökünü", end: " gördü.",
    clues: [
      { text: "İnce dallanmalar toprağı sarmıştı.", supports: true, reason: "Toprağa yayılan somut bir bitki bölümü tarif ediliyor." },
      { text: "Defterini yanına koydu.", supports: false, reason: "Defterin yeri hangi anlamın kullanıldığını açıklamıyor." },
      { text: "Fidan buradan su alıyordu.", supports: true, reason: "Fidanın su aldığı bölümden söz ediliyor." },
    ],
    reading: "plant", why: "Burada bir bitki parçası görülebilir ve gösterilebilir. Sözcük gerçek anlamıyla kullanılmıştır. Bir botanik metninde aynı bölüm bir terim olarak da adlandırılabilir.",
  },
  {
    setting: "Sınıf toplantısında", start: "İki grup arasındaki anlaşmazlığın ", word: "kökünü", end: " aradık.",
    clues: [
      { text: "Hepimiz masanın çevresindeydik.", supports: false, reason: "Masa, toplantının yerini anlatır. Anlaşmazlığın nasıl başladığını söylemez." },
      { text: "Sorun, görevler iki gruba farklı anlatılınca başlamıştı.", supports: true, reason: "Sonraki anlaşmazlığı başlatan neden belirtiliyor." },
      { text: "İlk yanlış anlamayı bulunca tartışmayı çözebildik.", supports: true, reason: "Aranan şey anlaşmazlığın başlangıç nedenidir." },
    ],
    reading: "cause", why: "Bitkinin başlangıç ve dayanak noktası düşüncesi, sorunun temel nedenine aktarılmıştır. Burada fiziksel bir bitki parçası aranmaz.",
  },
  {
    setting: "Tahta başında", start: "Selin x + 3 = 8 denkleminin ", word: "kökünü", end: " buldu.",
    clues: [
      { text: "Tahtayı sabah temizlemişlerdi.", supports: false, reason: "Tahtanın temiz oluşu sözcüğün hangi kavramı adlandırdığını belirlemez." },
      { text: "x yerine 5 yazınca iki taraf da 8 oldu.", supports: true, reason: "Eşitliği doğru yapan değer doğrudan sınanıyor." },
      { text: "Çözüm kümesini {5} diye yazdı.", supports: true, reason: "Çözüm kümesindeki sayı denklemi sağlar." },
    ],
    reading: "solution", why: "Matematikte denklem kökü, yerine yazıldığında eşitliği sağlayan değerdir. Sözcüğün burada terim oluşunu sağlayan şey, denklemde tanımlı bir değer adlandırmasıdır.",
  },
];

export function inspectWord(context: WordContext, clue: number, reading: WordReading) {
  const evidence = context.clues[clue];
  if (!evidence?.supports) return { correct: false, note: evidence?.reason ?? "Metinden bir kanıt seç." };
  if (context.reading !== reading) return { correct: false, note: evidence.reason + " Seçtiğin anlamı cümlede kök sözcüğünün yerine koyup bir kez daha oku." };
  return { correct: true, note: evidence.reason + " " + context.why };
}

export const wordContextSupplement = {
  title: wordContextTitle, figureTitle: wordContextTitle, appendSection: true as const,
  paragraphs: [
    "Önce yalnız “kökünü gördü” sözünü oku. Kimin veya neyin kökünden söz edildiğini henüz bilmiyorsun. Olayın geçtiği bağlamı aç ve bir sonraki cümleden anlamı daraltan bir kanıt seç.",
    "Bir sözcük temel anlamıyla kullanılabilir, başka bir ilişkiyi anlatmak için aktarılabilir ya da bir alanda tanımlı bir kavramı adlandırabilir. Terim olup olmadığına karar verirken hangi alanda, neyi adlandırdığına bak.",
  ],
  recall: [{
    prompt: "“Açı daralınca iki ışın birbirine yaklaştı.” ve “Bu olaya başka bir açıdan bakalım.” cümlelerinde hangi sözler anlamı değiştiriyor?",
    answer: "İki ışının birbirine yaklaşması geometrideki açıyı gösterir. Olaya başka bir açıdan bakmak ise onu farklı bir bakış açısıyla değerlendirmektir.",
  }],
  summary: "Fidanın kökü bir bitki bölümüdür. Anlaşmazlığın kökü sorunun temel nedenidir. Denklemin kökü eşitliği sağlayan değerdir. Seçtiğin anlamın kanıtını sözcüğün çevresindeki ifadeden göster.",
};
