import type { GuideSection, WorkedExample } from "./guides/types";

export const mixtureSizeTitle = "Tekdüze görünüm çözeltinin tek kanıtı değil";
export const aqueousParticlesTitle = "Suda hareket eden yük taşıyıcıları";
export const purityPhasesTitle = "Saflık ve faz farklı sorulardır";

export const purityPhasesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sınıf", "Bileşim", "Örnek"],
  rows: [
    ["Element", "Tek atom türüne dayanır.", "O₂’de iki atom aynı elementtendir."],
    ["Bileşik", "Farklı elementler belirli bir bileşimde bağlanır.", "Su, H ve O içerir. Saf buz ve saf sıvı su iki fazda aynı bileşiktir."],
    ["Homojen karışım", "Bileşenler incelenen ölçekte tek fazda dağılmıştır.", "Doymamış tuzlu su."],
    ["Heterojen karışım", "İncelenebilen farklı bölgeler veya fazlar vardır.", "Su ile karışmadan duran bir yağ tabakası."],
  ],
};

export const mixtureSizeTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Örnek", "Yaklaşık tanecik boyutu", "Ayırt edici gözlem"],
  rows: [
    ["Tuzlu su · çözelti", "Molekül veya iyon ölçeği, genellikle 1 nm’den küçük", "Yandan bakınca ışığın yolu bu modelde seçilmez."],
    ["Seyreltik süt · kolloid", "Ders modeli 1–1000 nm", "Saçılan ışık demetin yolunu belirginleştirebilir."],
    ["Çamurlu su · kaba süspansiyon", "Ders modeli 1000 nm’den büyük tanecikler", "İri katılar bekledikçe çökelebilir veya süzgeçte kalabilir."],
  ],
};

export const soluteCount = 6;
export const aqueousSamples = [
  { label: "Şeker", molecule: "Şeker", positive: "", negative: "", separated: 0, detail: "Şeker molekülleri su içinde dağılır. Ek hareketli iyon oluşmaz." },
  { label: "Sodyum klorür", molecule: "NaCl", positive: "Na⁺", negative: "Cl⁻", separated: 6, detail: "Çözünmüş NaCl’nin iyonları birbirinden ayrılır. Na⁺ ile Cl⁻ sayıları eşittir." },
  { label: "Zayıf asit örneği", molecule: "HF", positive: "H₃O⁺", negative: "F⁻", separated: 2, detail: "HF moleküllerinin bir bölümü suya proton verir. Başlangıçtaki bazı HF molekülleri hâlâ vardır. Çizimdeki oran öğretim için seçilmiştir." },
] as const;

export const aqueousTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Verilen örnek", "Taşıyıcı", "Modeldeki neden"],
  rows: [
    ["Şeker çözeltisi", "Şekerden ek iyon gelmez", "Şeker molekülleri dağılır."],
    ["Sodyum klorür çözeltisi", "Na⁺ ve Cl⁻", "Çözünmüş katının iyonları ayrılır."],
    ["HF’nin sulu çözeltisi", "H₃O⁺ ve F⁻", "Moleküllerin bir bölümü suyla tepkimeye girer."],
    ["Katı metal", "Hareketli elektronlar", "Metalin yapısında taşınan yük ile sulu ortamdaki iyon taşıyıcıları ayrıdır."],
  ],
};

export const aqueousExample: WorkedExample = {
  title: "İki saydam çözeltiden hangisi ek iyon taşır?",
  prompt: "Eşit hacimli iki su örneğine ayrı ayrı şeker ve az miktarda NaCl çözünüyor. Hangisinde çözünenden kaynaklanan hareketli iyonlar vardır?",
  strategy: "Çözünme sonrası suda hangi varlıkların dolaştığını yaz.",
  steps: [
    { label: "Şeker", explanation: "Çözünmüş şekeri molekül olarak say." },
    { label: "Sodyum klorür", explanation: "Çözünmüş NaCl, suda Na⁺ ve Cl⁻ iyonlarına ayrılmıştır.", figureTitle: aqueousParticlesTitle },
  ],
  answer: "Çözünmüş NaCl’den gelen hareketli Na⁺ ve Cl⁻ iyonları vardır.",
  check: "Her iki çözelti de görünüşte saydam olabilir. İletim için hareketli yüklere bak.",
  pitfall: "Her suda çözünen maddenin otomatik olarak iyon verdiğini düşünmek.",
};
