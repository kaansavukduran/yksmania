import type { WorkedExample } from "./guides/types";

type Atom = "H" | "N" | "O" | "F" | "Cl";
const valence: Record<Atom, number> = { H: 1, N: 5, O: 6, F: 7, Cl: 7 };

export interface DiatomicStructure {
  label: string;
  left: Atom;
  right: Atom;
  charge: -2 | -1 | 0;
  order: 1 | 2 | 3;
}

export const lewisDiatomicTitle = "Azot, oksijen ve oksijenli iyonların Lewis çizimi";
export const peroxideLewisStep = "Peroksitin O–O bağı ve altı yalnız çifti";

export const diatomicStructures = [
  { label: "N₂", left: "N", right: "N", charge: 0, order: 3 },
  { label: "O₂", left: "O", right: "O", charge: 0, order: 2 },
  { label: "OH⁻", left: "H", right: "O", charge: -1, order: 1 },
  { label: "O₂²⁻", left: "O", right: "O", charge: -2, order: 1 },
] as const;

export function diatomicElectronBudget({ left, right, charge, order }: DiatomicStructure) {
  return {
    budget: valence[left] + valence[right] - charge,
    shared: 2 * order,
    leftPairs: (left === "H" ? 1 : 4) - order,
    rightPairs: (right === "H" ? 1 : 4) - order,
  };
}

export const peroxideLewisExample: WorkedExample = {
  title: "O₂’den peroksite geçince hangi çiftler değişir?",
  prompt: "Oksijenin altı değerlik elektronu var. Nötr O₂ ile O₂²⁻ iyonunun bağ mertebesini ve her O üzerindeki yalnız çift sayısını karşılaştır.",
  strategy: "İki ayrı bütçe kur. Her O çevresinde sekiz elektron bulunacak. Ortak elektronları bütün yapının bütçesine bir kez yaz.",
  steps: [
    { label: "Nötr O₂’yi say", explanation: "İki O toplam 12 elektron getirir. Çift bağda dört, her O’da iki yalnız çiftle toplam sekiz elektron kullanılır.", expression: "4 + 2×4 = 12" },
    { label: "İyonun bütçesini bul", explanation: "2− yük, nötr türe göre iki elektron fazlasıdır. Bağ mertebesi ve yalnız çift sayısı bu yeni bütçeye uymalı.", expression: "2×6 + 2 = 14" },
    { label: "Çiz ve her oksijenin çevresini say", explanation: "Tek bağın iki elektronuna, her O’daki üç yalnız çiftin altı elektronu eklenir. Her O çevresinde sekiz, tüm yapıda on dört elektron bulunur. Ayraç tüm iyonu kapsar.", expression: "2 + 2×6 = 14", figureTitle: peroxideLewisStep },
  ],
  answer: "O₂’de çift bağ ve O başına iki yalnız çift. O₂²⁻’te tek bağ ve O başına üç yalnız çift.",
  check: "Yerel 8 + 8 sayımı, bağ elektronlarını iki O için tekrar sayar. Bütçeye o elektronları yalnız bir kez yaz.",
  pitfall: "Nötr O₂’nin çift bağını iyonun değişen elektron bütçesini hesaplamadan kopyalamak.",
};

export const lewisDiatomicSupplement = {
  title: lewisDiatomicTitle,
  figureTitle: lewisDiatomicTitle,
  paragraphs: [
    "N₂, O₂, OH⁻ ve O₂²⁻’yi sırayla seç. Bağ çizgilerindeki her çifti bütçede bir kez say. Aynı ortak elektronlar iki atomun ayrı ayrı yerel denetiminde kullanılır.",
    "Nötr O₂ 12, peroksit iyonu 14 değerlik elektronu kullanır. Bağ mertebesi ikiden bire iner. O başına yalnız çift sayısı ikiden üçe çıkar. Basit Lewis çizimi O₂’nin manyetik davranışını açıklamaz.",
  ],
  summary: "O₂: 12 elektron, çift bağ, O başına iki yalnız çift. O₂²⁻: 14 elektron, tek bağ, O başına üç yalnız çift. Köşeli ayraç bütün iyonun 2− yükünü taşır.",
  appendSection: true as const,
  examples: [peroxideLewisExample],
};
