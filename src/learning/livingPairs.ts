import type { WorkedExample } from "./guides/types";

export const livingPairsTitle = "Aynı özellik iki canlıda nasıl görünür?";

export const livingTraits = [
  {
    id: "response", name: "Uyarıya tepki",
    plant: "Küstüm otu dokunulunca yaprakçıklarını kapattı.",
    snail: "Tehlikeyi sezince kabuğuna çekildi.",
    sign: "İki canlıda da dışarıdan gelen bir uyarı hareketi başlattı. Bitki kök saldığı yerden ayrılmadan tepki verdi.",
    clue: "Hangi olay bir uyarının hemen ardından gerçekleşti?",
    difference: "Salyangoz saklanmak için duruşunu değiştirdi. Dışarıdan daha küçük görünse de aynı boyda.",
  },
  {
    id: "growth", name: "Büyüme",
    plant: "Küstüm otunun gövdesi haftalar içinde uzadı.",
    snail: "Zamanla gövdesi ve kabuğu irileşti.",
    sign: "Her iki örnekte de aynı bireyin boyutları kalıcı olarak arttı. Yeni bir birey ortaya çıkmadı.",
    clue: "Hangi olayda aynı bireyin boyutları kalıcı olarak arttı?",
    difference: "İrileşen salyangoz başlangıçtaki birey. Boyut artışı büyümeyi gösteriyor.",
  },
  {
    id: "offspring", name: "Üreme",
    plant: "Küstüm otunun oluşturduğu bir tohumdan yeni bir bitki gelişti.",
    snail: "Bıraktığı yumurtadan bir yavru çıktı.",
    sign: "Her iki ana canlı da yeni bir birey meydana getirdi. Yavrunun kendi vücudundaki değişimler ise onun gelişiminin parçası.",
    clue: "Hangi olay ana canlının yeni bir birey meydana getirdiğini gösterir?",
    difference: "Yumurtadan çıkan yavru ayrı bir birey. Bu gözlem ana salyangozun ürediğini gösteriyor.",
  },
] as const;
export type LivingTrait = (typeof livingTraits)[number];

export function pairEvidence(plant: LivingTrait, snail: LivingTrait) {
  const correct = plant.id === snail.id;
  return { correct, feedback: correct ? "Eşleşti. " + plant.sign : snail.difference + " " + plant.clue };
}

export const turtleQuestion = {
  prompt: "Genç bir kaplumbağa henüz yavru vermedi. Bu gözlemle hangi yargı bağdaşır?",
  choices: [
    { label: "Her bireyin hayatta kalması üremesine bağlıdır.", correct: false, why: "Bu kaplumbağa henüz ürememiş olsa da yaşıyor. Bireyin yaşamıyla türün devamını ayrı düşün." },
    { label: "Üreme türün devamını sağlar.", correct: true, why: "Bir birey üremeden yaşayabilir. Türün devamı için yeni bireylerin oluşması gerekir." },
    { label: "Üreme canlıların ortak özellikleri arasından çıkarılmalıdır.", correct: false, why: "Tek bir genç bireyin bugüne kadarki yaşamı, türün üreme özelliğini değerlendirmeye yetmez." },
  ],
};

const example: WorkedExample = {
  title: "Yeni dal ile yeni fidan",
  prompt: "Bir elma ağacında yeni bir dal uzuyor. Aynı ağacın meyvesindeki bir çekirdekten de bir fidan gelişiyor. Hangisi ağacın ürediğini gösterir?",
  strategy: "Yeni oluşan yapının hangi bireye ait olduğuna bak.",
  steps: [
    { label: "Dalı izle", explanation: "Dal aynı ağacın bir parçası. Uzaması ağacın büyüdüğünü gösteriyor." },
    { label: "Fidanı izle", explanation: "Çekirdekten gelişen fidanın kendi kökü ve gövdesi var. Yeni bir bireyi izliyorsun." },
    { label: "Bakış açısını seç", explanation: "Fidanın boyunun artması kendi büyümesiyle ilgili. Onun varlığı ise ana ağacın ürediğine kanıt." },
  ],
  answer: "Çekirdekten gelişen fidan ana ağacın ürediğini gösterir.",
  check: "Ağaçta iki dal daha uzarsa ağaç sayısı artar mı? Birey sayısı yine aynı kalır.",
  pitfall: "Her yeni organı yeni bir birey saymak. Bu dal, izlediğimiz ağacın bir parçasıdır.",
};

export const livingPairsSupplement = {
  title: livingPairsTitle, figureTitle: livingPairsTitle, appendSection: true as const,
  paragraphs: [
    "Bir bitki yer değiştirmeden nasıl hareket eder? Küstüm otunun yaprakçıklarına bak. Dokunmanın ardından kapanmaları, bitkinin çevresindeki bir değişime tepki verdiğini gösterir.",
    "Bir canlının boyu değiştiğinde önce aynı bireyi izlediğinden emin ol. Bir an için büzülen vücut, zamanla irileşen vücut ve yeni oluşan yavru farklı ipuçları verir.",
  ],
  summary: "Uyarıya tepkide hareketi başlatan olayı, büyümede aynı bireydeki kalıcı artışı, üremede ana canlıyla yeni birey arasındaki bağı ara.",
  examples: [example],
};
