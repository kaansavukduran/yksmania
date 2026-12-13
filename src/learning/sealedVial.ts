import type { WorkedExample } from "./guides/types";

export const sealedVialTitle = "Kapalı kapta dört molekül nasıl altı olur?";
export type VialElement = "H" | "O";
export type CountTarget = VialElement | "molecule";
export type Stage = 0 | 1 | 2;
type Atom = { element: VialElement; x: number; y: number };
type Bond = [number, number, 1 | 2];
type Structure = { formula: string; atoms: Atom[]; bonds: Bond[] };
type Species = "peroxide" | "water" | "oxygen";

export const vialStructures: Record<Species, Structure> = {
  peroxide: {
    formula: "H₂O₂",
    atoms: [{ element: "H", x: -23, y: -24 }, { element: "O", x: -17, y: 0 },
      { element: "O", x: 17, y: 0 }, { element: "H", x: 23, y: 24 }],
    bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1]],
  },
  water: {
    formula: "H₂O",
    atoms: [{ element: "H", x: -21, y: 12 }, { element: "O", x: 0, y: -4 }, { element: "H", x: 21, y: 12 }],
    bonds: [[0, 1, 1], [1, 2, 1]],
  },
  oxygen: {
    formula: "O₂",
    atoms: [{ element: "O", x: -15, y: 0 }, { element: "O", x: 15, y: 0 }],
    bonds: [[0, 1, 2]],
  },
};
export const vialStages = ["Başlangıç", "İki H₂O₂ ayrıştı", "Dört H₂O₂ ayrıştı"] as const;
export const targetNames = { molecule: "Molekül", H: "H atomu", O: "O atomu" } as const;
type Molecule = { species: Species; x: number; y: number };

export function vialSnapshot(stage: Stage) {
  const molecules: Molecule[] = [];
  for (const [group, x] of [98, 248].entries()) {
    if (group < stage) {
      molecules.push({ species: "oxygen", x, y: 65 }, { species: "water", x: x - 27, y: 122 },
        { species: "water", x: x + 27, y: 164 });
    } else {
      molecules.push({ species: "peroxide", x, y: 80 }, { species: "peroxide", x, y: 159 });
    }
  }
  const speciesCount = { peroxide: 0, water: 0, oxygen: 0 };
  const counts = { molecule: molecules.length, H: 0, O: 0 };
  for (const { species } of molecules) {
    speciesCount[species]++;
    for (const atom of vialStructures[species].atoms) counts[atom.element]++;
  }
  return { molecules, speciesCount, counts, mass: counts.H + counts.O * 16 };
}

export function vialItems(stage: Stage, target: CountTarget) {
  return vialSnapshot(stage).molecules.flatMap(({ species }, index) => target === "molecule" ? [String(index)] :
    vialStructures[species].atoms.flatMap((atom, local) => atom.element === target ? [`${index}-${local}`] : []));
}

export const sealedVialExample: WorkedExample = {
  title: "Gazı da sayınca terazinin iki yanı",
  prompt: "Kapta dört H₂O₂ molekülü gösteriliyor. Bunların ikisi ayrışınca bir öğrenci beş molekül sayıyor. Tanecik sayısı artarken kaptaki maddelerin toplam kütlesi nasıl aynı kalabilir? H için 1 u, O için 16 u al.",
  strategy: "Önce her molekül türünü, sonra içindeki H ve O atomlarını say. Oksijen gazını da kap sınırının içine al.",
  steps: [
    { label: "Başlangıcı tart", explanation: "Bir H₂O₂ molekülünde iki H ve iki O bulunur. Kütlesi yaklaşık 34 u, dört molekülün kütlesi 136 u olur." },
    { label: "Kalanı ve ürünleri say", explanation: "İki H₂O₂ kalır. Ayrışan iki molekülden iki H₂O ve bir O₂ oluşur. Toplam 2 + 2 + 1 = 5 molekül vardır." },
    { label: "Gazı toplama kat", explanation: "Kalan peroksit 68 u, su 36 u, kapta oluşan oksijen 32 u eder. Toplam 68 + 36 + 32 = 136 u olur. Her iki durumda sekiz H ve sekiz O vardır." },
  ],
  answer: "Molekül sayısı dörtten beşe çıkar. Atomlar başka biçimde bağlandığı için sekiz H ve sekiz O’dan gelen 136 u toplam korunur.",
  check: "Kalan iki H₂O₂ de ayrışınca dört H₂O ile iki O₂ oluşur. 72 u + 64 u yine 136 u eder.",
  pitfall: "Yalnızca su moleküllerini sayarsan kapta kalan peroksidi ve gaz hâlindeki oksijeni atlamış olursun.",
};

export const sealedVialSupplement = {
  title: sealedVialTitle, figureTitle: sealedVialTitle, appendSection: true as const,
  paragraphs: [
    "Sızdırmaz bir kapta hidrojen peroksit suya ve oksijene ayrışıyor. Tanecik çiziminde başlangıçta dört H₂O₂ molekülü var. İki molekül ayrıştığında kapta kalan maddelerle oluşan ürünleri tek tek say.",
    "Birbirine bağlı küreler bir molekülü, her küre bir atomu gösterir. Önce molekülleri, sonra yalnız oksijen atomlarını işaretle. Madde kap sınırını geçmediği hâlde hangi sayının değiştiğini karşılaştır.",
  ],
  summary: "2 H₂O₂ → 2 H₂O + O₂. Kapalı kaptaki hidrojen ve oksijen atomlarının sayıları, dolayısıyla toplam kütle korunur. Molekül sayısı değişebilir.",
  examples: [sealedVialExample],
};
