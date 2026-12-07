/** Özgün dizeler. Bu örneklerde her yazılı ünlü bir hece çekirdeğidir. */
export const poetryLessonId = "ayt-siirde-ahenk";
export const poetryTopicId = "topic-ayt-siirde-ahenk";
export const poetryFigureTitle = "Dizede durak, dize sonunda ses";

export interface PoetryLine {
  words: string[];
  endSyllables: string[];
  pauseAfter: number;
}

export const measuredStanza: PoetryLine[] = [
  { words: ["Gün", "ışıldar", "taşlarda"], endSyllables: ["taş", "lar", "da"], pauseAfter: 2 },
  { words: ["Ter", "birikir", "kaşlarda"], endSyllables: ["kaş", "lar", "da"], pauseAfter: 2 },
  { words: ["Bir", "usta", "var", "avluda"], endSyllables: ["av", "lu", "da"], pauseAfter: 3 },
  { words: ["Türkü", "söyler", "kapıda"], endSyllables: ["ka", "pı", "da"], pauseAfter: 2 },
];

export const freeLines = ["Sandıktan çıktı işlemeli bir yazma", "Bu adresi buraya yazma"];

export function countNuclei(text: string) {
  return text.toLocaleLowerCase("tr").match(/[aeıioöuü]/gu)?.length ?? 0;
}

export function measureLine(line: PoetryLine, after: number) {
  const left = countNuclei(line.words.slice(0, after).join(" "));
  const right = countNuclei(line.words.slice(after).join(" "));
  return { left, right, total: left + right };
}

export function matchesSyllables(line: PoetryLine, attempt: string) {
  const parts = attempt.normalize("NFC").toLocaleLowerCase("tr").trim().split(/\s*[-|]\s*/u);
  return parts.length === line.endSyllables.length && parts.every((part, i) => part === line.endSyllables[i]);
}

export const poetryPairs = [
  {
    words: ["taşlarda", "kaşlarda"], sharedEnding: "larda", rhyme: "aş",
    role: "Çoğul ve bulunma ekleri aynı görevde.",
    reason: "Taş-lar-da ve kaş-lar-da sözcüklerinde -lar birden çok varlığı, -da bulunmayı bildirir. Bu ekler rediftir. Taş ve kaş köklerinin sonundaki a ve ş sesleri tam uyak oluşturur.",
  },
  {
    words: ["avluda", "kapıda"], sharedEnding: "da", rhyme: "",
    role: "Yalnız bulunma eki aynı görevde.",
    reason: "Avlu-da ve kapı-da sözcüklerinde yer bildiren -da rediftir. Avlu ve kapı köklerinin son sesleri u ve ı olduğu için bu çiftte rediften önce ortak ses kalmaz.",
  },
  {
    words: ["yazma", "yazma"], sharedEnding: "", rhyme: "yazma",
    role: "Aynı yazılışın anlam ve görevi farklı.",
    reason: "İlk dizede yazma, desenli başörtüsünün adıdır. İkincide yaz-ma, yazma eylemini yasaklayan bir emirdir. İki sözcük bu bağlamda redif olamaz. Eş sesli, farklı anlamlı sözcüklerin bu kullanımı cinaslı uyaktır.",
  },
] as const;

export function splitPoetryEnding(word: string, endingLength: number) {
  return { base: word.slice(0, word.length - endingLength), ending: word.slice(word.length - endingLength) };
}
