import type { WorkedExample } from "./guides/types";

export const octetBoundsTitle = "Duet ve oktet bir denetimdir; sınırsız kural değildir";
export const berylliumLewisStep = "Gaz fazında BeH₂’nin iki bağı";
export const mebiLewisSymbolsTitle = "H, He, Li ve O noktalarını karşılaştır";

export const octetBoundaryExamples = [
  { species: "BF₃", center: "B", ligand: "F", count: 3, centerValence: 3, ligandValence: 7, ligandPairs: 3 },
  { species: "BeH₂", center: "Be", ligand: "H", count: 2, centerValence: 2, ligandValence: 1, ligandPairs: 0 },
] as const;

export function octetBoundaryCount({ count, centerValence, ligandValence, ligandPairs }: (typeof octetBoundaryExamples)[number]) {
  return { budget: centerValence + count * ligandValence, shared: 2 * count, lone: 2 * count * ligandPairs };
}

export const mebiLewisSymbols = [
  { symbol: "H", dots: 1 }, { symbol: "He", dots: 2 }, { symbol: "Li", dots: 1 }, { symbol: "O", dots: 6 },
] as const;

const octetBoundaryExample: WorkedExample = {
  title: "BF₃ ve BeH₂’de merkezde neden sekiz yok?",
  prompt: "B, F, Be ve H sırasıyla 3, 7, 2 ve 1 değerlik elektronu getirir. BF₃ ve gaz fazındaki tek BeH₂ molekülünde bütçeyi say. Merkez atomların çevresinde kaç elektron kalır?",
  strategy: "Önce hangi çizimi ve hangi fazı ele aldığını yaz. Bağ çiftlerini ve uçlardaki yalnız çiftleri ayrı say.",
  steps: [
    { label: "BF₃’ü kur", explanation: "Üç bağ altı elektron, üç F’deki dokuz yalnız çift on sekiz elektron içerir. B üç bağın altı elektronunu çevresinde sayar.", expression: "3 + 3×7 = 24; 6 + 18 = 24" },
    { label: "BeH₂’yi kur", explanation: "İki H, Be ile birer bağ kurar. İki bağ bütçenin tamamını kullanır. Her H duet yapar ve Be çevresinde dört elektron sayılır.", expression: "2 + 2×1 = 4; 2×2 = 4", figureTitle: berylliumLewisStep },
  ],
  answer: "BF₃’te B çevresi 6, gaz fazındaki tek BeH₂ molekülünde Be çevresi 4 elektron. İki çizimde de türün toplam değerlik bütçesi korunur.",
  check: "Basit BeH₂ çizimi tek gaz molekülü içindir. Katı BeH₂’nin örgü yapısı için ayrı model gerekir.",
  pitfall: "Merkez atom sekize ulaşsın diye nötr türün bütçesine dışarıdan elektron eklemek.",
};

export const lewisOctetSupplements = [{
  title: octetBoundsTitle,
  figureTitle: octetBoundsTitle,
  paragraphs: ["BF₃’te B çevresi altı, tek gaz BeH₂ molekülünde Be çevresi dört elektrondur. Bütçeyi ve her atomun çevresini ayrı say. Köşeli ayraç ve yük, bir tür için verilen toplam yükü gösterir."],
  summary: "BF₃’te B çevresi 6 e⁻. Gaz fazındaki tek BeH₂ molekülünde Be çevresi 4 e⁻. İki çizimde de verilen bütçenin tamamı kullanılır.",
  examples: [octetBoundaryExample],
}, {
  title: mebiLewisSymbolsTitle,
  figureTitle: mebiLewisSymbolsTitle,
  paragraphs: ["MEBİ’deki dört sembolü say. H ve Li birer nokta taşır. İlk katmanı dolu He iki elektronu tek çift olarak, O ise altı elektronu iki çift ve iki tek nokta olarak gösterir."],
  summary: "H ve Li: birer nokta. He: bir çift. O: iki çift ve iki tek nokta.",
  appendSection: true as const,
}, {
  title: "Radikal: yükten farklı bir soru",
  figureTitle: "Radikal: yükten farklı bir soru",
  paragraphs: ["Aynı çizimde OH• ve OH⁻ arasında geç. Tek nokta bir eşleşmemiş elektronu, köşeli ayraç dışındaki eksi işareti toplam yükü gösterir."],
  summary: "OH•: 7 değerlik elektronu, biri eşleşmemiş. OH⁻: 8 değerlik elektronu, toplam yük −1. Bu karşılaştırma kavram desteğidir.",
}];
