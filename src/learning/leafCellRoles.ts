import type { WorkedExample } from "./guides/types";

export const cellWaterTitle = "Bir yaprak hücresinde suyun iki görevi";
export const cellMineralTitle = "Klorofil ve DNA’da mineralin yerini bul";
export const regions = {
  cytosol: {
    name: "Sitozol",
    x: 122,
    y: 48,
    rx: 28,
    ry: 12,
    seen: "Organellerin arasındaki sıvıda bir iyonun çevresinde su molekülleri görülüyor. Bu çevre, birçok maddenin sıvıda dağılmasını sağlar.",
    prompt: "Bu görselde suyun hangi görevi öne çıkıyor?",
    answer: "Çözücü ortam sağlama",
    explanation:
      "Su polar bir moleküldür. Kısmen negatif oksijen ucu, çizimdeki pozitif iyona yönelir. Çizilen su moleküllerinin sayısı temsilîdir. Sitozol birçok iyon ve polar molekül için sulu bir ortam sağlar.",
  },
  vacuole: {
    name: "Merkezî koful",
    x: 176,
    y: 109,
    rx: 34,
    ry: 24,
    seen: "Büyük kofulun bulunduğu hücrenin içeriği, dayanıklı hücre çeperine doğru basınç uyguluyor. Oklar bu basıncın yönünü gösteriyor.",
    prompt: "Bu kesitte hangi işlev gösteriliyor?",
    answer: "Turgor basıncına katkı",
    explanation:
      "Kofulda su birikmesi hücre içi hacmi ve çepere karşı turgor basıncını artırabilir. Çeperin direnci hücrenin diri kalmasını destekler.",
  },
  chloroplast: {
    name: "Kloroplast",
    x: 76,
    y: 139,
    rx: 30,
    ry: 19,
    seen: "Kloroplastın içindeki yassı keselerin zarlarında ışığı soğuran klorofil bulunur. Bu yassı keselerin adı tilakoittir. Büyütmede pigmentin halkasına bağlı merkez işaretlidir.",
    prompt: "Bu merkezde hangi mineral bulunur?",
    answer: "Magnezyum",
    explanation:
      "Klorofil halkasının merkezinde magnezyum bulunur. Pigment molekülünün ışığı soğurabilmesi bütün yapısına bağlıdır.",
  },
  nucleus: {
    name: "Çekirdek",
    x: 265,
    y: 76,
    rx: 26,
    ry: 22,
    seen: "Çekirdekteki bir DNA zincirinin dış omurgası büyütüldü. İşaretli grup, aynı zincirde yan yana gelen iki şeker arasında bağ kuruyor.",
    prompt: "İki şekeri birbirine bağlayan bu grubun adı nedir?",
    answer: "Fosfat grubu",
    explanation:
      "Fosfor DNA’da fosfat grubunun yapısına katılır. Fosfat, bir DNA zincirindeki komşu nükleotitlerin şekerlerini bağlar. Bazlar zincirin iç tarafına uzanır.",
  },
} as const;
export type CellRegion = keyof typeof regions;
export type CellRoute = "water" | "mineral";
export const stationList = {
  water: ["cytosol", "vacuole"],
  mineral: ["chloroplast", "nucleus"],
} as const;
export const roleChoices = {
  water: ["Çözücü ortam sağlama", "Turgor basıncına katkı", "Işığı soğurma"],
  mineral: ["Magnezyum", "Fosfat grubu", "Demir"],
} as const;
export function evaluateRole(region: CellRegion, choice: string) {
  const r = regions[region];
  if (r.answer === choice)
    return { correct: true, text: "Doğru. " + r.explanation };
  const clues = {
    cytosol:
      "İyonun çevresindeki suyu incele. Hücre çeperi bu yakın planda görünmüyor.",
    vacuole:
      "Çeper yönündeki okları izle. Burada bir maddenin çözünmesi gösterilmiyor.",
    chloroplast:
      "Işığı soğuran yeşil pigmentin merkezindeki metali arıyorsun. Hemoglobinin her hem grubunun merkezinde demir bulunur. Burada klorofilin merkezini arıyorsun.",
    nucleus:
      "Aranan yapı, her şekerden sonra tekrarlanan ve fosfor içeren bir gruptur.",
  };
  return { correct: false, text: clues[region] };
}
const waterExample: WorkedExample = {
  title: "Aynı suyun iki farklı gözlemi",
  prompt:
    "Bir yaprak hücresinde ilk çizim çözünmüş bir iyonu, ikincisi suyla dolu büyük bir kofulu ve çeper yönündeki basıncı gösteriyor. Bu iki gözlem suyun hangi görevlerine karşılık gelir?",
  strategy:
    "Her kesitte neyin değiştiğine bak. İyonun sıvıda dağılmasıyla çepere uygulanan basıncı ayrı incele.",
  steps: [
    {
      label: "İyonun çevresini oku",
      expression: "İyon + çevresindeki su molekülleri",
      explanation:
        "Polar su molekülleri birçok iyonun sulu ortamda dağılmasına yardım eder.",
    },
    {
      label: "Koful kesitini oku",
      expression: "Su içeriği ve turgor",
      explanation:
        "Çeperli bitki hücresinde suyla dolan koful, hücre içeriğinin çepere basınç uygulamasına katkı verir.",
    },
    {
      label: "İki işlevi eşleştir",
      expression: "Çözücü ortam · mekanik destek",
      explanation:
        "İlk kesitte çözünme, ikinci kesitte basınç ilişkisi vurgulanır.",
    },
  ],
  answer:
    "Sitozolde çözücü ortam sağlama, kofulda ise turgor yoluyla diri kalmaya katkı.",
  check:
    "Turgor oklarını su moleküllerinin sürekli yer değiştirdiği yön olarak yorumlama.",
  pitfall:
    "Hücrede su nerede görülürse görülsün çizimin aynı görevi anlattığını sanmak.",
};
const mineralExample: WorkedExample = {
  title: "İki işaret, iki farklı yapı",
  prompt:
    "Bir yaprak hücresinin iki yakın planında, klorofilin merkezindeki iyon ve çekirdek DNA’sında iki şeker arasındaki grup işaretlenmiş. Magnezyum ve fosforu nasıl eşleştirirsin?",
  strategy:
    "Önce işaretin bir pigment halkasında mı, nükleik asit omurgasında mı olduğunu belirle.",
  steps: [
    {
      label: "Halkayı oku",
      expression: "Klorofil → merkezde Mg",
      explanation:
        "Bu yeşil pigment kloroplastın tilakoit zarlarında yer alır. Merkezdeki metal magnezyumdur.",
    },
    {
      label: "Omurgayı oku",
      expression: "Şeker → fosfat → şeker",
      explanation:
        "Fosfor içeren fosfat grubu, aynı DNA zincirinde komşu iki şeker arasında köprüdür.",
    },
    {
      label: "Yer ve görevi birleştir",
      expression: "Pigmentin yapısı · DNA zincirinin bağlantısı",
      explanation:
        "Mineraller canlıların yapısında farklı kimyasal biçimlerde bulunabilir.",
    },
  ],
  answer:
    "Klorofilin merkezinde magnezyum, DNA’nın şeker-fosfat omurgasında fosfor bulunur.",
  check:
    "DNA zincirinin iki yanını birbirine bağlayan baz eşleşmesiyle aynı zincirdeki şeker-fosfat bağlarını ayır.",
  pitfall:
    "Her mineralin hücrede yalnız serbest iyon hâlinde bulunduğunu düşünmek.",
};
export const cellWaterSupplement = {
  title: cellWaterTitle,
  figureTitle: cellWaterTitle,
  appendSection: true as const,
  examples: [waterExample],
  paragraphs: [
    "Yeşil bir yapraktan, büyük merkezî kofulu bulunan bir hücrenin kesitine bak. Sitozol, sitoplazmanın organeller arasını dolduran sıvı kısmıdır. Koful ise kendi zarıyla çevrili bir bölmedir.",
    "İki bölgeden birini seç. Yakın plandaki molekülleri veya okları incele ve çizimde öne çıkan işlevi eşleştir.",
  ],
  summary:
    "Su, sitozolde birçok maddenin çözünmesine ortam sağlar. Çeperli bitki hücresinde kofulun su içeriği turgora ve diri kalmaya katkıda bulunur.",
};
export const cellMineralSupplement = {
  title: cellMineralTitle,
  figureTitle: cellMineralTitle,
  appendSection: true as const,
  examples: [mineralExample],
  paragraphs: [
    "Mineraller canlılarda hem iyon hâlinde hem de daha büyük yapıların bileşeni olarak bulunabilir. Yeşil bir yaprak hücresindeki pigment ve DNA bunun iki örneğidir.",
    "Kloroplastta ışığı soğuran pigmenti ve çekirdekte DNA zincirini seçerek yakın planlarını incele. Kesitler birer örnektir. Bitki hücresinde mitokondri ve kloroplastta da DNA bulunur.",
  ],
  summary:
    "Magnezyum klorofilin merkezinde yer alır. Fosfor, DNA’nın şeker-fosfat omurgasındaki fosfat gruplarının yapısına katılır.",
};
