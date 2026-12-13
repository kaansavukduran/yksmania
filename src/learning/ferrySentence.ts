import { classifyCumle226 } from "./depth226";

export const ferrySentenceTitle = "Yüklem yer değiştirince ne değişir?";
export const positions = ["Başa", "Ortaya", "Sona"] as const;
export const predicates = ["Hareket", "Konum"] as const;
export interface FerryState {
  position: 0 | 1 | 2;
  predicate: (typeof predicates)[number];
  negative: boolean;
}
export const firstFerry: FerryState = { position: 2, predicate: "Hareket", negative: false };

export function ferrySentence({ position, predicate, negative }: FerryState) {
  const departing = predicate === "Hareket";
  const verb = negative ? "hareket etmedi" : "hareket etti";
  const location = negative ? "iskelede değildi" : "iskeledeydi";
  const phrase = departing ? verb : location;
  const chunks = [
    { picture: "time", text: "o sabah" },
    { picture: "subject", text: "vapur" },
  ];
  chunks.splice(position, 0, { picture: "predicate", text: phrase });
  chunks[0].text = chunks[0].text[0].toLocaleUpperCase("tr-TR") + chunks[0].text.slice(1);
  const groups = chunks.map(chunk => chunk.text);
  const sentence = groups.join(" ") + ".";
  const classification = classifyCumle226({
    sentence,
    clauses: [{
      obek: groups, y: position, kind: departing ? "fiil" : "isim",
      morphs: departing ? (negative ? ["et", "me", "di"] : ["et", "ti"])
        : (negative ? ["değil", "di"] : ["iskele", "de", "y", "di"]),
    }],
  });
  const following = groups.slice(position + 1).join(" ");
  const evidence = [
    { label: "Yüklemin yeri", type: classification.yer,
      reason: following ? "Yüklemden sonra “" + following + "” geliyor. Yüklem sonda değil."
        : "“" + groups[position] + "” ile cümle bitiyor." },
    { label: "Yüklemin türü", type: classification.tur,
      reason: departing ? "“Hareket etmek” birleşik fiildir. İki sözcük birlikte tek yüklem kurar."
        : "“İskelede” bir yer bildiriyor. “İskele” adına dayanan bu söz ek fiille yüklem oluyor." },
    { label: "Anlam", type: classification.anlam,
      reason: departing ? (negative ? "Et-me-di biçimindeki -me, hareketin gerçekleşmediğini bildirir." : "Vapurun hareket ettiği bildiriliyor.")
        : (negative ? "“Değil” o sabah vapurun iskelede bulunmadığını bildirir. Nerede olduğunu bilmiyoruz."
          : "Vapurun o sabah iskelede bulunduğu bildiriliyor.") },
    { label: "Yapı", type: classification.yapi,
      reason: "Tek temel yargı var. İkinci bir yargı ya da yan cümle yok." },
  ];
  return { chunks, sentence, phrase, evidence, position, departing, negative };
}

export const transferLine = "Henüz hazır değildi müzisyenler.";
export const transferChecks = [
  { question: "Tam yüklemi seç", choices: ["hazır", "değildi", "hazır değildi"], answer: "hazır değildi",
    hint: "Olumsuzluk sözüyle hangi özelliği reddediyoruz? İkisini birlikte oku." },
  { question: "Yerine göre", choices: ["Devrik", "Kurallı"], answer: "Devrik",
    hint: "“Müzisyenler” yüklemden önce mi, sonra mı geliyor?" },
  { question: "Türüne göre", choices: ["Fiil cümlesi", "İsim cümlesi"], answer: "İsim cümlesi",
    hint: "“Hazır” bir özellik bildirir. Çekimli bir fiil aramadan önce bu sözü incele." },
  { question: "Anlamına göre", choices: ["Olumlu", "Olumsuz"], answer: "Olumsuz",
    hint: "“Değil” sözü hazır olma durumuna ne katıyor?" },
  { question: "Yapısına göre", choices: ["Basit", "Sıralı"], answer: "Basit",
    hint: "Kaç bağımsız yargı bulabiliyorsun? Sözcükleri tek tek saymak bu soruyu çözmez." },
];
export const transferSolution = "“Hazır değildi” tek yüklemdir. Ardından “müzisyenler” geldiği için cümle devrik. “Hazır” bir özellik bildiriyor. “Değil” bu özelliği olumsuz yapıyor. Tek yargı taşıyan basit, olumsuz bir isim cümlesi.";

export function checkTransfer(answers: string[]) {
  const error = transferChecks.find((field, i) => answers[i] !== field.answer);
  return error ? error.question + ". " + error.hint : transferSolution;
}

export const ferrySentenceSupplement = {
  title: ferrySentenceTitle, figureTitle: ferrySentenceTitle, appendSection: true as const,
  paragraphs: [
    "Bir vapur yolculuğunu anlatırken önce “O sabah vapur hareket etti.” yazdım. Sonra anıdaki sesi daha iyi duymak için “O sabah hareket etti vapur.” diye okudum. Anlattığım olay aynı kaldı. İkincisinde vapurun adını en son duyuyorsun.",
    "Yüklem, cümlenin ana yargısını taşıyan sözcük veya söz grubudur. “Hareket etti” iki sözcükten oluşan tek bir yüklemdir. Onu sona alırsan cümle kurallı olur. Ortaya veya başa alırsan devrik olur. Devrik cümle de anlamlı ve doğru olabilir.",
  ],
  summary: "Yüklemi bir bütün olarak taşı. Yeri kurallı ya da devrik oluşu belirler. Çekimli fiille kurulan yargıyı ad soylu yüklemden ayır. Olumsuzluğu ve yargı sayısını ayrıca incele.",
  recall: [{
    prompt: "“O sabah iskelede değildi vapur.” cümlesinde yüklemi sona alırsan hangi ölçüt değişir?",
    answer: "“O sabah vapur iskelede değildi.” Yalnızca yüklemin yeri değişir. Cümle artık kurallıdır. Olumsuz, basit bir isim cümlesi olmayı sürdürür.",
  }],
};
