import type { WorkedExample } from "./guides/types";

export const magneticAnimalEvidenceTitle = "Hayvanlarda yön bulma kanıtları";
export const magneticAnimalExampleTitle = "Rota görmek yön bulma nedenini gösterir mi?";

export const magneticAnimals = [
  {
    key: "robin",
    title: "Kızılgerdan",
    species: "Erithacus rubecula",
    width: 640,
    height: 512,
    alt: "Dala konmuş, yüzü ve göğsü turuncu, başı hafif yana dönük kızılgerdan.",
    author: "Francis C. Franklin",
    file: "Erithacus_rubecula_with_cocked_head.jpg",
    revision: "1302148406",
    licence: ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
    sha256: "2b8b9d109e50a5adc8442c53caf8ff554dc60b2325319d0ed128d961ae3a8045",
    evidence: "Kontrollü yönelme çalışmaları, kızılgerdanların bazı göç koşullarında manyetik pusuladan yararlanabildiğini gösterir. Fotoğraftaki göğüs rengi türü tanımaya yarar.",
  },
  {
    key: "turtle",
    title: "İribaş deniz kaplumbağası",
    species: "Caretta caretta",
    width: 640,
    height: 426,
    alt: "Suyun içinde ön yüzgeçleri iki yana açık, iri başlı bir deniz kaplumbağası.",
    author: "ukanda",
    file: "Loggerhead_sea_turtle.jpg",
    revision: "1116800768",
    licence: ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"],
    sha256: "4086f406e09ee7a4c3de38a475199b632280a04d57b510b0dfb2c90d2b715915",
    evidence: "Genç Caretta caretta bireyleri, belirli okyanus bölgelerine ait manyetik koşulları laboratuvarda ayırt edebildi. Bir konumu tanımaya yarayan bu tür bilgiye manyetik harita ipucu denir.",
  },
  {
    key: "bee",
    title: "Bal arısı",
    species: "Apis mellifera",
    width: 640,
    height: 532,
    alt: "Sarı çiçekte duran ve arka bacağında turuncu polen görülen bir bal arısı.",
    author: "Andreas Trepte, www.avi-fauna.info",
    file: "Apis_mellifera_Western_honey_bee.jpg",
    revision: "1146195722",
    licence: ["CC BY-SA 2.5", "https://creativecommons.org/licenses/by-sa/2.5/"],
    sha256: "3186c64d48f10ac9d6c003130c6c868626fee9008680f9145a6f7f93736ac141",
    evidence: "Bir davranış deneyinde bal arıları küçük manyetik değişimleri ayırt edebildi. Besine ulaşmak için koku, ışık ve çevredeki işaretler de kullanılabilir.",
  },
  {
    key: "monarch",
    title: "Kral kelebeği",
    species: "Danaus plexippus",
    width: 640,
    height: 426,
    alt: "Yapraklar üstünde turuncu siyah kanatları açık bir kral kelebeği. Kanat kenarları beyaz benekli.",
    author: "Kenneth Dwain Harrelson",
    file: "Monarch_In_May.jpg",
    revision: "1173022872",
    licence: ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
    sha256: "7c4de1173bfca58e67e03ad8befe1e55b4f7a115e5129bf45925c69cb98ad64c",
    evidence: "Uçuş deneylerinde göçmen kral kelebeklerinde ışığa bağlı bir manyetik pusula tepkisi gözlendi. Güneşin konumu da yön bilgisi sağlayabilir.",
  },
  {
    key: "pigeon",
    title: "Kaya güvercini",
    species: "Columba livia",
    width: 640,
    height: 480,
    alt: "Kaya önünde duran, gri gövdeli, kanadı koyu çizgili bir kaya güvercini.",
    author: "william_stephens",
    file: "Columba_livia_(Rock_Dove,_wild),_Duncansby_Head,_Caithness,_Scotland_1.jpg",
    revision: "1277660679",
    licence: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
    sha256: "7623b06a8252bb81ac4b9beec70e1e55fc4307f993940a486a114db48456f031",
    evidence: "Evine dönen güvercinlerle yapılan deneylerde kuşlar manyetik alan şiddetinin hangi yönde değiştiğini ayırt etti. Fotoğrafta aynı türe ait yabani bir kaya güvercini var.",
  },
  {
    key: "stork",
    title: "Ak leylek",
    species: "Ciconia ciconia",
    width: 640,
    height: 640,
    alt: "Çayırda yürüyen, beyaz gövdeli, siyah kanatlı, kırmızı gagalı ve kırmızı bacaklı bir ak leylek.",
    author: "Charles J. Sharp / Sharp Photography",
    file: "White_stork_(Ciconia_ciconia)_Białowieza.jpg",
    revision: "1252615527",
    licence: ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
    sha256: "66a2192d89542e5669a0c1cf8406fe0dcbc21e8bf8309230d06e32d35d000020",
    evidence: "GPS ve ivmeölçer kayıtları, ak leyleğin göç rotasını ve rüzgârla ilişkisini incelemek için kullanıldı. Böyle bir kayıt hangi yön işaretinin kullanıldığını tek başına göstermez.",
  },
] as const;

export function animalPhotoSource(file: string, revision: string) {
  return `https://commons.wikimedia.org/w/index.php?title=${encodeURIComponent(`File:${file}`)}&oldid=${revision}`;
}

export const magnetStudyStages = [
  { label: "Tür fotoğrafı", detail: "Fotoğraf, türü tanımaya yardım eder. Hayvanın yön kararında hangi ipucunu kullandığı görünmez." },
  { label: "GPS rotası", detail: "GPS nereden nereye gidildiğini kaydeder. Bir rota, tek başına manyetik alanın kullanıldığını göstermez." },
  { label: "Kontrollü karşılaştırma", detail: "Manyetik koşulu değiştirip diğer koşulları eş tutmak, yön seçimindeki değişimin manyetik ipucuyla ilişkisini daha doğrudan sınar." },
] as const;

const example: WorkedExample = {
  title: magneticAnimalExampleTitle,
  prompt: "İki ekip göçmen kuşları inceliyor. İlki konum kayıtlarını haritaya çiziyor. İkincisi ışığı ve çevreyi sabit tutup yalnız manyetik alanın doğrultusunu değiştiriyor. Hangi çalışma manyetik ipucunu daha doğrudan sınar?",
  strategy: "Bir ölçümün neyi kaydettiğine ve araştırmada hangi koşulun değiştirilip hangilerinin sabit tutulduğuna bak.",
  steps: [
    { label: "Gözlemi belirle", explanation: "Haritaya çizilen kayıtlar kuşların nerelerden geçtiğini gösterir. Rüzgâr veya güneş gibi başka ipuçlarını tek başına dışlamaz." },
    { label: "Kontrol edilen değişkeni bul", explanation: "İkinci ekip yalnız alanın yönünü değiştirirse iki koşuldaki yön tercihleri karşılaştırılabilir.", figureTitle: magneticAnimalEvidenceTitle },
    { label: "Sonucun sınırını belirt", explanation: "Farkın güvenilirliği tekrarlar ve karşılaştırma koşullarıyla değerlendirilir. Sonuç, başka türlere veya her ortamda aynı davranışa kendiliğinden taşınmaz." },
  ],
  answer: "İkinci çalışma, manyetik koşulu ayrı değiştirdiği için yön seçimine etkisini daha doğrudan sınar.",
  check: "Diğer koşullarda birlikte bir değişim varsa yön farkının nedeni ayrıca araştırılmalıdır.",
  pitfall: "Bir hayvanın fotoğrafını ya da yönelmiş bir GPS çizgisini algı mekanizmasının kanıtı sayma.",
};

export const magneticAnimalSupplements = [
  ...magneticAnimals.map(animal => ({
    title: animal.title,
    figureTitle: animal.title,
    paragraphs: [`Tür: ${animal.species}.`, animal.evidence],
    summary: animal.evidence,
    appendSection: true as const,
  })),
  {
    title: magneticAnimalEvidenceTitle,
    figureTitle: magneticAnimalEvidenceTitle,
    paragraphs: [
      "Yönünü seçmek için kullanılan manyetik pusula ile konumu ayırt etmeye yardım eden manyetik harita farklı işler görür. İnsanlar pusula aracıyla yerel alanın yatay bileşeninden yararlanır. Hayvan deneyleri, yön seçimi veya konum ayrımını davranış üzerinden sınar.",
      "Dikenli ıstakozlar ve Alp semenderlerinde manyetik harita hakkında deneysel çalışmalar vardır. Kaynak sayfada kar kazı da örnekler arasında geçer. Bu örnek için sayfadaki ad, tek başına deneyin sonucunu veya duyu mekanizmasını göstermez.",
    ],
    summary: "Fotoğraf bir türü, GPS bir rotayı gösterir. Manyetik alanın yön seçimine katkısı için diğer koşulların korunduğu davranış karşılaştırmalarına bak.",
    table: {
      layout: "table" as const,
      headers: ["Kanıt", "Neyi sınar?"],
      rows: [
        ["Tür fotoğrafı", "Hayvanın tanınabilen özellikleri"],
        ["GPS rota kaydı", "Gidilen yer ve zaman"],
        ["Kontrollü karşılaştırma", "Alan koşulu değiştiğinde davranışın değişip değişmediği"],
      ],
    },
    examples: [example],
    appendSection: true as const,
  },
];
