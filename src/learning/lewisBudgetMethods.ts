import type { GuideSection } from "./guides/types";

export const lewisStructureComparisonTitle = "Dört yapıda ortak ve yalnız çiftleri say";
export const waterLewisStep = "Suyun iki bağı ve iki yalnız çifti";
export const ammoniumLewisStep = "Amonyumun dört bağı ve toplam yükü";
export const carbonDioxideLewisStep = "Karbondioksitin iki çift bağı";

export const lewisQuickMethod: GuideSection = {
  title: "Lewis çizimini yedi adımda denetle",
  paragraphs: [
    "Önce türü ayır. Tek atomlu bir iyonda nokta ve yükü, molekül veya çok atomlu iyonda bağları ve bütün bütçeyi denetle. İyonik bir katıda en sade iyon oranı yazılır.",
  ],
  table: {
    layout: "table",
    headers: ["Adım", "Yapacağın işlem", "Denetim"],
    rows: [
      ["1 · Bütçe", "Atomların değerlik elektronlarını topla. Eksi yük için ekle, artı yük için çıkar.", "Çizimde kullanılacak toplamı yaz."],
      ["2 · İskelet", "H’yi uçta tut. Basit örneklerde tek bulunan, genellikle daha az elektronegatif atomla merkezi belirle.", "Bağlanacak atom çiftlerini belirle."],
      ["3 · İlk bağlar", "Bağlanan her atom çifti arasına bir çizgi çiz.", "Her çizgi için bütçeden iki elektron düş."],
      ["4 · Uç atomlar", "H için bir bağ kalsın. Diğer uç atomların oktetini yalnız çiftlerle tamamla.", "H çevresinde iki elektron say."],
      ["5 · Merkez", "Kalan elektronları merkeze koy.", "Kullanılan ve kalan elektronların toplamı bütçeye eşit olsun."],
      ["6 · Çoklu bağ", "Uygunsa bir uçtaki yalnız çifti bağa taşı. Verilen türün oktet istisnasını düşün.", "Çizime yeni elektron ekleme."],
      ["7 · Son kontrol", "Bir kez bütün elektronları, sonra her atomun çevresini say. İyonun toplam yükünü yaz.", "Elektron bütçesi, yerel çevre ve yük ayrı ayrı tutmalı."],
    ],
  },
};

const ionCounts = [
  { label: "Na⁺", protons: 11, valence: 1, charge: 1 },
  { label: "Mg²⁺", protons: 12, valence: 2, charge: 2 },
  { label: "Cl⁻", protons: 17, valence: 7, charge: -1 },
  { label: "S²⁻", protons: 16, valence: 6, charge: -2 },
];

export const lewisIonCounts: GuideSection = {
  title: "İyondaki toplam elektron ile Lewis noktasını karşılaştır",
  paragraphs: [
    "Okul Lewis sembolünde bu ana grup örnekleri için nötr değerlik sayısına yük düzeltmesi yap. Toplam elektron hesabına ise proton sayısından başla. Aynı yükü iki ayrı başlangıç sayısına uygula.",
    "Na⁺ ve Mg²⁺ noktasız çizilir. Her iyonda on elektron bulunur. İçte kalan elektronları bu sembolün nokta hesabına katma.",
  ],
  table: {
    layout: "table",
    headers: ["İyon", "Nötr değerlik e⁻", "Lewis noktası", "Toplam e⁻"],
    rows: ionCounts.map(({ label, protons, valence, charge }) => [label, String(valence), String(valence - charge), String(protons - charge)]),
  },
};

export const lewisStructureComparison: GuideSection = {
  title: lewisStructureComparisonTitle,
  figureTitle: lewisStructureComparisonTitle,
  paragraphs: [
    "HCl, H₂O, NH₃ ve CO₂ arasında geç. Her çizgi bir ortak çifti, her yan yana nokta grubu yalnız elektron çiftini temsil eder. Çizgileri ve noktaları ayrı sayıp toplamı denetle.",
    "HCl, su ve amonyak sekizer değerlik elektronu kullanır. Yine de bağ ve yalnız çiftleri farklıdır. CO₂’de iki çift bağın her biri dört ortak elektron kullanır.",
  ],
};
