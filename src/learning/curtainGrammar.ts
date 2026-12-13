export const curtainCopulaTitle = "Perde açık mıydı, açıldı mı?";
export const curtainVerbalTitle = "Açmak, açan, açınca neye bağlanıyor?";

export interface Reading {
  tab: string;
  words: string[];
  predicate: string;
  verbalGroup?: string;
  analysis: string;
  kind: number;
  why: string;
  prompt: string;
}

export interface Workshop {
  title: string;
  task: string;
  choices: string[];
  scenes: Reading[];
  transfer: Reading;
}

export const openingFrames = [
  [100, 100, 100, 100],
  [15, 35, 55, 75],
  [0, 30, 65, 100],
] as const;

export const copula: Workshop = {
  title: curtainCopulaTitle,
  task: "Günlükteki üç cümleyi karşılaştır. Kareleri ilerlet, sonra yüklemin son ekinden önce ne kaldığına bak.",
  choices: ["Ad soylu söz", "Kip almış fiil", "Henüz kip almamış fiil"],
  scenes: [
    {
      tab: "açıktı", words: ["Perde", "açıktı"], predicate: "açıktı", kind: 0,
      analysis: "açık + idi → açıktı",
      why: "Perdenin o sıradaki durumunu biliyoruz. “Açık” bir sıfat. Ek fiil bu sözü geçmişteki durumu anlatan yüklem yapar. Sert k sesinden sonra ekin başındaki d, t olur.",
      prompt: "Perde nasıldı? “Açık” sözünün bir özellik mi, bir iş mi bildirdiğine bak.",
    },
    {
      tab: "açılıyordu", words: ["Perde", "açılıyordu"], predicate: "açılıyordu", kind: 1,
      analysis: "açılıyor + idi → açılıyordu",
      why: "“Açılıyor” zaten şimdiki zamanla çekimli. Ek fiil bu çekimi geçmişe taşır. Şimdiki zamanın hikâyesi, o anda süren açılmayı anlatır. Sonucu henüz bilmiyoruz.",
      prompt: "Önce “Perde açılıyor.” de. Sondaki -du olmadan da bir zaman bildiren ek var mı?",
    },
    {
      tab: "açıldı", words: ["Perde", "açıldı"], predicate: "açıldı", kind: 2,
      analysis: "açıl- + -dı → açıldı",
      why: "Açılma bir olay olarak anlatılıyor. -dı, açıl- fiiline doğrudan gelen görülen geçmiş zaman eki. Önünde başka bir kip yok. Bu çekimde ek fiil bulunmuyor.",
      prompt: "“Açılmak” fiilinden -mak bölümünü ayır. Kalan bölümde bir zaman eki var mı?",
    },
  ],
  transfer: {
    tab: "Bahçe", words: ["Koşan", "çocuk", "bahçedeydi"], predicate: "bahçedeydi", kind: 0,
    analysis: "bahçede + idi → bahçedeydi",
    why: "Çocuğun nerede olduğunu bildiren “bahçede” ad soylu. Ek fiil onu yüklem yapar. “Bahçede” ünlüyle bittiği için araya y girer. “Koşan” ise çocuğu niteliyor.",
    prompt: "Çocuğun nerede olduğunu söyleyen söz hangi ada dayanıyor?",
  },
};

export const verbal: Workshop = {
  title: curtainVerbalTitle,
  task: "Açma işi aynı. Cümle değişince hangi bilgi öne çıkıyor? Önce yüklemi seç, sonra fiilimsi grubunun cümleye ne kattığını bul.",
  choices: ["İşi adlandırır", "Bir adı niteler", "Eylemin zamanını bildirir"],
  scenes: [
    {
      tab: "açmak", verbalGroup: "Perdeyi açmak", words: ["Perdeyi", "açmak", "zordu"], predicate: "zordu", kind: 0,
      analysis: "aç- + -mak → açmak",
      why: "Ne zordu? Perdeyi açmak. “Açmak” isim-fiildir. “Perdeyi açmak” bir bütün olarak özne. “Zor” sözü ek fiille yüklem olmuş.",
      prompt: "“Ne zordu?” sorusunun yanıtı tek bir eşyayı mı, yapılan işi mi anlatıyor?",
    },
    {
      tab: "açan", verbalGroup: "Perdeyi açan", words: ["Perdeyi", "açan", "oyuncu", "gülümsedi"], predicate: "gülümsedi", kind: 1,
      analysis: "aç- + -an → açan",
      why: "Hangi oyuncu? Perdeyi açan oyuncu. “Açan” sıfat-fiildir. “Perdeyi açan” grubu oyuncuyu diğer oyunculardan ayırır.",
      prompt: "“Perdeyi açan” sözü hangi oyuncudan bahsedildiğini bulmana yardım ediyor mu?",
    },
    {
      tab: "açınca", verbalGroup: "perdeyi açınca", words: ["Oyuncu", "perdeyi", "açınca", "gülümsedi"], predicate: "gülümsedi", kind: 2,
      analysis: "aç- + -ınca → açınca",
      why: "Oyuncu ne zaman gülümsedi? Perdeyi açınca. “Açınca” zarf-fiildir. “Perdeyi açınca” grubu gülümsemenin zamanını bildirir.",
      prompt: "Oyuncuyu zaten biliyorsun. Peki gülümsediği ânı hangi sözler bildiriyor?",
    },
  ],
  transfer: {
    ...copula.transfer, verbalGroup: "Koşan", kind: 1, analysis: "koş- + -an → koşan",
    why: "Hangi çocuk? Koşan çocuk. “Koşan” sıfat-fiildir. Ana yargı çocuğun bahçede olduğunu bildirir. Burada ek fiil ve fiilimsi aynı cümlede iki ayrı görev üstlenir.",
    prompt: "“Koşan”ı çıkarınca hangi çocuktan söz edildiğini aynı kesinlikle biliyor musun?",
  },
};

export function groupChoices(row: Reading) {
  if (!row.verbalGroup) return [];
  const [before, after] = row.words.join(" ").split(row.verbalGroup);
  return [...before.split(" "), row.verbalGroup, ...after.split(" ")].filter(Boolean);
}

export function checkReading(row: Reading, word: string, kind: number, group?: string) {
  if (word !== row.predicate) return {
    correct: false, feedback: "Önce yükleme dön. “" + word + "” bu cümlede tek başına ana yargıyı bildiriyor mu?",
  };
  if (row.verbalGroup && group !== row.verbalGroup) return {
    correct: false, feedback: "Yüklemi buldun. Şimdi fiilden türeyen sözü, varsa onunla birlikte okunan sözcüklerle seç.",
  };
  if (kind !== row.kind) return { correct: false, feedback: "Yüklemi buldun. " + row.prompt };
  return { correct: true, feedback: row.why };
}

export const curtainCopulaSupplement = {
  title: curtainCopulaTitle, figureTitle: curtainCopulaTitle, appendSection: true as const,
  paragraphs: [
    "Yüklem, cümlenin temel yargısını taşıyan sözdür. Günlüğüne “Sahne sessizdi.” yazdın. “Sessiz” sahnenin özelliği. Bu sıfatı geçmişteki bir durumu bildiren yüklem yapmak için “idi” kullandın. Buna ek fiil denir.",
    "“Işık yanıyordu.” derken “yanıyor” zaten zaman bildirir. “İdi” burada ikinci bir katman ekler. “Işık yandı.” derken ise yan- fiiline yalnızca geçmiş zaman eki gelir. Her -dı sesini ek fiil sayarsan bu farkı kaçırırsın.",
  ],
  summary: "Son eki ayır. “Açıktı” bir özelliği geçmişe taşır. “Açılıyordu” sözünde -yor üzerine idi gelir. “Açıldı” sözündeki -dı ise fiile gelen ilk kip ekidir.",
  recall: [{ prompt: "“Sahne boştu.” ile “Sahne boşaldı.” cümlelerinin yüklemleri nasıl ayrılır?",
    answer: "Boş + idi bir durum bildirir. Boşal- fiiline doğrudan -dı gelir ve değişimi bildirir." }],
};

export const curtainVerbalSupplement = {
  title: curtainVerbalTitle, figureTitle: curtainVerbalTitle, appendSection: true as const,
  paragraphs: [
    "Bir işin adıyla o işi yapanı ayır. “Yüzmek kolaydı.” sözünde yüzmek işin adıdır. “Yüzen çocuk el salladı.” sözünde yüzen, hangi çocuğun el salladığını gösterir. “Çocuk yüzerken el salladı.” sözünde yüzerken, el sallamanın zamanını bildirir.",
    "Üç biçim de yüz- fiilinden türemiş birer fiilimsidir. Önce temel yargıyı bul. Sonra fiilimsinin çevresindeki sözcüklerle kurduğu gruba bak. Grup bir işin adı mı, bir adın niteleyicisi mi, fiilin ne zaman ya da nasıl gerçekleştiğini anlatan bir söz mü?",
  ],
  summary: "“Perdeyi açmak” yapılan işi adlandırır. “Perdeyi açan” hangi oyuncudan söz edildiğini gösterir. “Perdeyi açınca” gülümsemenin zamanını belirtir. Fiilimsiyi belirlerken ekle birlikte grubun işlevine bak.",
  recall: [{ prompt: "“Kapıyı kapatan öğrenci döndü.” cümlesinde hangi söz öğrenciyi niteliyor?",
    answer: "“Kapıyı kapatan” grubu öğrenci adını niteler. Kapatan sıfat-fiildir. Yüklem döndü sözüdür." }],
};
