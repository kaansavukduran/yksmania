import type { WorkedExample } from "./guides/types";

export const forceContactTitle = "Temas kesilirse kuvvet ne olur?";
export const forceContactSolutionTitle = "Boşluk varken hangi kuvvet kalır?";
export const fundamentalForcesTitle = "Doğadaki dört temel etkileşim";

export const forceContactStates = [
  {
    name: "Kutular birbirine basıyor",
    target: "Kutu",
    active: true,
    contact: true,
    force: "İtme",
    observation: "İki kutu birbirine basıyor. Sol kutu sağ kutuya sağa doğru temas kuvveti uygular.",
  },
  {
    name: "Kutular ayrıldı",
    target: "Kutu",
    active: false,
    contact: false,
    force: "İtme",
    observation: "Kutular ayrıldı. Sol kutunun sağ kutuya uyguladığı itme sona erdi.",
  },
  {
    name: "Mıknatıslar ayrı",
    target: "Mıknatıs",
    active: true,
    contact: false,
    force: "Manyetik çekim",
    observation: "Zıt kutuplar aralarında boşluk varken de birbirini çeker. Sağ mıknatısa etki eden ok sola döner.",
  },
] as const;

const example: WorkedExample = {
  title: "Elini çekince ve mıknatısı uzaklaştırınca ne olur?",
  prompt: "Bir kutuya bastıran el kutudan ayrılıyor. Birbirini çeken iki mıknatısın arasına da boşluk bırakılıyor. Hangi etkileşim sürer?",
  strategy: "Önce hangi iki cismi ve onların hangi kuvvetini sorduğumuzu belirle. Temas şartı ile kuvvetin uzaklığa bağlı olması farklıdır.",
  steps: [
    { label: "Temas koşulunu kontrol et", expression: "El ile kutu artık değmiyor", explanation: "Elin kutuya bastırma kuvveti sona erer. Kutuya etki eden ağırlık gibi başka kuvvetler sürebilir." },
    { label: "Boşluktan geçen etkileşimi bul", expression: "N ile S kutupları arasında çekim", explanation: "Sonlu aralıkta zıt uçların manyetik çekimi sürer. Kuvvetin büyüklüğü uzaklıkla değişebilir.", figureTitle: forceContactSolutionTitle },
  ],
  answer: "Mıknatısların manyetik çekimi sürer. Elin kutuya uyguladığı temas kuvveti sona erer.",
  check: "İki cismin temas edip etmediğini, yalnız adı verilen kuvvet için denetle.",
  pitfall: "Temasın kesilmesini kutuya etki eden bütün kuvvetlerin kesilmesi sanmak.",
};

export const forceClassificationSupplements = [
  {
    title: forceContactTitle,
    figureTitle: forceContactTitle,
    paragraphs: [
      "Kuvvet bir etkileşimi ölçer. Birimi newton (N), ölçme aracı dinamometredir. Cismi hızlandırabilir, yavaşlatabilir, döndürebilir, yönünü veya şeklini değiştirebilir.",
      "Yüzeyin itmesi ve sürtünmesi, kasla nesneyi itip çekme, akışkanın kaldırması, rüzgâr, havanın direnci ve yüzeye çarpan buhar temas örnekleridir. Hava ve buhar gözle zor seçilse de gaz tanecikleri yüzeyle etkileşir. Elektriksel ve manyetik kuvvet ile kütle çekimi fiziksel temas olmadan etkili olabilir.",
    ],
    summary: "Önce iki cismi ve kuvveti adlandır. Temas bittiğinde yalnız o temastan gelen kuvveti çıkar.",
    examples: [example],
    appendSection: true as const,
  },
  {
    title: fundamentalForcesTitle,
    paragraphs: [
      "Günlük kuvvetler ile bunları açıklayan temel etkileşimler farklı düzeylerde ele alınır. Masanın kitabı itmesi günlük ölçekte bir temas kuvvetidir. Mikroskobik ölçekte yüzeylerin etkileşiminde elektromanyetizma rol oynar.",
      "Çekirdek örneklerinde etkileşimler kısa menzillidir. Elektromanyetik ve kütle çekim etkileri ise artan uzaklıkta zayıflar, bir temas şartı veya kesin uzaklık sınırı yoktur.",
    ],
    table: {
      headers: ["Temel etkileşim", "Nerede görülür?", "Menzil"],
      rows: [
        ["Güçlü", "Çekirdekte proton ve nötronların bağlanması", "Çekirdek ölçeğinde kısa"],
        ["Zayıf", "Beta bozunması gibi çekirdek olayları", "Çok kısa"],
        ["Elektromanyetik", "Yükler, mıknatıslar ve atom bağları", "Uzun menzilli"],
        ["Kütle çekimi", "Kütlelerin çekimi, uydu ve gezegen yörüngeleri", "Uzun menzilli"],
      ],
      layout: "table" as const,
    },
    summary: "Güçlü, zayıf, elektromanyetik ve kütle çekimi dört temel etkileşimdir.",
    appendSection: true as const,
  },
];
