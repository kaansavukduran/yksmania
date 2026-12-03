import { diatomicElectronBudget, diatomicStructures, type DiatomicStructure } from "./lewisDiatomic";
import type { GuideSection, WorkedExample } from "./guides/types";

export const covalentSourcePairsTitle = "HCl, F₂, O₂ ve N₂’de bağ çiftlerini say";

export const mebiCovalentStructures = [
  { label: "HCl", left: "H", right: "Cl", charge: 0, order: 1 },
  { label: "F₂", left: "F", right: "F", charge: 0, order: 1 },
  diatomicStructures[1],
  diatomicStructures[0],
] as const satisfies readonly DiatomicStructure[];

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Tür", "Bağ çifti", "Her iki atomdaki yalnız çiftler", "Ortak elektronların çekilmesi"],
  rows: mebiCovalentStructures.map((structure) => {
    const { leftPairs, rightPairs } = diatomicElectronBudget(structure);
    return [structure.label, String(structure.order), `${structure.left}: ${leftPairs} · ${structure.right}: ${rightPairs}`, structure.left === structure.right ? "İki uca eşit" : "Cl ucuna daha güçlü"];
  }),
};

const worked: WorkedExample = {
  title: "İki flor bir çift paylaştığında kaç nokta kalır?",
  prompt: "İki nötr F atomunun her biri yedi değerlik elektronu getiriyor. F₂’de bağ çifti, yalnız çiftler ve her F’nin çevresindeki toplam kaçtır?",
  strategy: "İki F’nin bütçesini topla. Her F’nin oktetini yalnız çiftlerle ve ortak çiftle ayrı denetle.",
  steps: [
    { label: "Bütçeyi kur", expression: "2 × 7 = 14", explanation: "Her flor bir elektronla ortak çifte katkı verir. 12 elektron yalnız kalır." },
    { label: "Noktaları çiz", expression: "2 ortak + 2 × 6 yalnız = 14", explanation: "Her F üzerinde üç yalnız çift, aralarında bir ortak çift bulunur. Bir F’nin çevresinde 6 + 2 = 8 elektron vardır.", figureTitle: covalentSourcePairsTitle },
  ],
  answer: "Bir bağ çifti ve her F’de üç yalnız çift. Her F çevresinde sekiz elektron.",
  check: "Toplam bütçede ortak çifti bir kez say. Yerel oktet denetiminde iki F de aynı ortak çiftin iki elektronunu kullanır.",
  pitfall: "İki F aynı element diye aralarında bağ çifti bulunmadığını düşünmek.",
};

export const covalentSourcePairsSupplement = {
  title: covalentSourcePairsTitle,
  figureTitle: covalentSourcePairsTitle,
  paragraphs: [
    "H bir, Cl yedi değerlik elektronu getirir. Ortak konuma H’nin bir elektronu ile Cl’nin tek elektronu gelir. Bir çizgi bu çifti temsil eder. H çevresinde iki, Cl çevresinde sekiz elektron sayılır.",
    "F₂, O₂ ve N₂’de iki uç aynı elementtir. Sırasıyla bir, iki ve üç ortak çift çizilir. İki uca eşit çekildiği için bu bağlar apolardır. HCl’nin paylaşılan çifti Cl tarafına daha güçlü çekilir ve bağ polar olur.",
  ],
  summary: "HCl’de H ve Cl bir çift ortak kullanır. F₂, O₂ ve N₂’nin 1, 2 ve 3 ortak çifti eşit çekilir. Bağ sayısı ile bağ kutupluluğu ayrı sayılır.",
  appendSection: true as const,
  table,
  examples: [worked],
};
