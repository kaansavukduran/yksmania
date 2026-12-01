import { digitSetMembership, digitSetsTitle } from "./digitSets";
import type { WorkedExample } from "./guides/types";

const example: WorkedExample = {
  title: "Kesişimi ve alt kümeyi iki örnekle sınama",
  prompt: "Evren U, 1’den 49’a kadar doğal sayılar. Ç çiftler, A asallar, D sonu 4 olanlar ve İ iki basamaklılar olsun. Ç∩A, D∩İ ve D⊆Ç ilişkisini bul.",
  strategy: "Önce tanımları ayrı oku. Kesişim için iki koşulu birlikte ara. Alt küme için bir tek örnek yerine bütün elemanları denetle.",
  steps: [
    { label: "Çift ve asal olma", expression: "Ç ∩ A = {2}", explanation: "2 çift ve asaldır. 2’den büyük her çift sayının 2 böleni vardır. Şekilde 2’yi seç ve iki bölgenin kesişimini bul.", figureTitle: digitSetsTitle },
    { label: "Son rakam ve basamak sayısı", expression: "D ∩ İ = {14, 24, 34, 44}", explanation: "D’nin elemanları 4, 14, 24, 34, 44. İki basamaklı gruba geçince yalnız 4 dışarıda kalır." },
    { label: "Alt küme ve ters yön", expression: "D ⊆ Ç", explanation: "Son rakam 4 olduğu için D’deki her sayı çifttir. Ters yön için 2 karşı örnektir: çift olduğu halde sonu 4 değildir." },
  ],
  answer: "Ç∩A = {2}. D∩İ = {14, 24, 34, 44}. D, Ç’nin alt kümesidir.",
  check: "Şekilde 2’yi seçince ortak bölgeye, 14’ü seçince sonu 4 bölgesine yerleşir. İkisini de tanımdan doğrula.",
  pitfall: "Bölgelerin boyundan eleman sayısı çıkarma. İçerme ve kesişmeyi üyelik koşullarıyla denetle.",
};

export const digitSetsSupplement = {
  title: digitSetsTitle,
  figureTitle: digitSetsTitle,
  appendSection: true as const,
  paragraphs: [
    "Küme elemanlarını koşul belirler. 1–49 aralığında sonu 4 olanların hepsi çifttir. Bu yüzden onları gösteren bölge çiftlerin içinde yer alır. Çift ve asal bölgelerinin tek ortak elemanı 2’dir. Çift olmayan 1 ise iki bölgenin de dışındadır.",
    "Basamak sayısı farklı bir koşuldur. 4 ve 14 aynı rakamla biter fakat ayrı basamak gruplarındadır. İkinci görünüm bu grupları ayırır. Sürgüyü değiştirirken aynı sayının dört koşulu da altta yazılır.",
    "Bir elemanın iki bölgede bulunması kesişimdir. Bir bölgedeki bütün elemanların ötekinin içinde bulunması alt kümedir. 14 iki basamaklı ve çift; bu bir kesişim örneğidir. 23 iki basamaklı ve tek olduğu için iki basamaklıların tümü çift değildir.",
  ],
  summary: "Sonu 4 olanlar çiftlerin alt kümesidir. Çift asallar yalnız 2. 4 bir basamaklı, 14 iki basamaklıdır. Bir örnek alt kümeyi kanıtlamaz, bir karşı örnek çürütebilir.",
  table: {
    layout: "table" as const,
    headers: ["Sayı", "Çift", "Asal", "Sonu 4", "Basamak"],
    rows: [1, 2, 4, 14, 23].map((n) => {
      const { even, prime, endsInFour, twoDigits } = digitSetMembership(n);
      return [String(n), even ? "Evet" : "Hayır", prime ? "Evet" : "Hayır", endsInFour ? "Evet" : "Hayır", twoDigits ? "2" : "1"];
    }),
  },
  examples: [example],
};
