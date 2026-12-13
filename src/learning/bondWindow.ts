import type { WorkedExample } from "./guides/types";

export const bondWindowTitle = "Üç yapıyı hangi bağ ele verir?";
export type Specimen = "amylose" | "triglyceride" | "polypeptide";
export type BuildingBlock = "glucose" | "glycerolAcids" | "aminoAcids";
export type Lens = "units" | "bonds";
export const specimens: readonly Specimen[] = ["amylose", "triglyceride", "polypeptide"];
export const buildingBlocks: Record<BuildingBlock, string> = {
  glucose: "Glikoz birimleri", glycerolAcids: "Bir gliserol ve üç yağ asidi", aminoAcids: "Amino asitler",
};
type Window = {
  letter: string; name: string; family: string; block: BuildingBlock; bond: string;
  units: string; bonds: string; conclusion: string;
};
export const bondWindows: Record<Specimen, Window> = {
  amylose: {
    letter: "A", name: "Amiloz parçası", family: "Karbonhidrat", block: "glucose", bond: "Glikozit bağı",
    units: "Her halkanın içinde bir O, dışında bir CH₂OH grubu görülür. Aynı halka zincir boyunca tekrarlanır.",
    bonds: "Komşu halkalar birer oksijen köprüsüyle birbirine bağlıdır. Zincir boyunca halka–O–halka düzenini izle.",
    conclusion: "Amiloz glikoz birimlerinden oluşan bir polisakkarittir. Birimleri α(1→4) glikozit bağları birleştirir.",
  },
  triglyceride: {
    letter: "B", name: "Trigliserit", family: "Lipit", block: "glycerolAcids", bond: "Ester bağı",
    units: "Solda CH₂, CH ve CH₂ yan yana bağlı üç karbonlu tek bir iskelet kurar. Bu iskeletten üç ayrı zikzak kuyruk çıkar.",
    bonds: "Her kolda soldaki iskeletten gelen O, bir karbonil karbonuna bağlanır. Bu karbonun ikinci bir O ile yaptığı çift bağı bul.",
    conclusion: "Trigliserit bir gliserol ve üç yağ asidinden oluşur. Üç ester bağı vardır. Bu lipit, tekrarlayan monomerlerden oluşan bir polimer değildir.",
  },
  polypeptide: {
    letter: "C", name: "Bir proteinin zincir parçası", family: "Protein", block: "aminoAcids", bond: "Peptit bağı",
    units: "Her birimde ortadaki CH bir yan grup taşır. R₁, R₂ ve R₃ bu yan grupları gösterir. Zincirin omurgası tekrarlanırken yan gruplar değişebilir.",
    bonds: "Omurgadaki karbonil karbonu, bitişik birimin NH grubundaki azota bağlıdır. İki C(=O)–NH bağlantısında karbon ile azot arasındaki çizgiyi izle.",
    conclusion: "Proteinin polipeptit zincirini amino asitler kurar. Komşu amino asitleri karbonil karbonuyla azot arasındaki peptit bağı birleştirir.",
  },
};
export function windowFeedback(specimen: Specimen, block: BuildingBlock) {
  const w = bondWindows[specimen];
  if (block === w.block) return `${w.family} · ${w.name}. ${w.conclusion}`;
  return `Seçtiğin yapı taşlarının bu çizime uyup uymadığını omurgadan denetle. ${w.units}`;
}
export const bondWindowExample: WorkedExample = {
  title: "Üç kuyruk ile üç yan grup aynı şeyi mi gösterir?",
  prompt: "B çiziminde bir iskeletten üç uzun kuyruk çıkıyor. C çiziminde omurga boyunca üç yan grup görünüyor. İki yapıda da üç çıkıntı bulunması onları aynı sınıfa sokar mı?",
  strategy: "Çıkıntının sayısından önce bağlandığı iskeleti izleyip komşu birimler arasındaki bağlantıyı oku.",
  steps: [
    { label: "B çiziminde bir kolu izle", explanation: "Bir gliserol iskeleti üç yağ asidi kökenli kuyruk taşır. Her kolda gliserol tarafındaki O ile karbonil karbonu arasında ester bağı vardır." },
    { label: "C çiziminde omurgayı izle", explanation: "Yan gruplar art arda gelen amino asit birimlerine bağlıdır. Komşu birimler C(=O)–NH içindeki C–N bağıyla birleşir. Bu bir proteinin polipeptit zincirinden alınan parçadır." },
    { label: "A çizimiyle karşılaştır", explanation: "Amiloz parçasında tekrarlanan glikozlar oksijen köprüleriyle bağlanır. Üç örneği ayıran ipucu, yapı taşı ile bağın birlikte okunmasıdır." },
  ],
  answer: "B bir lipit, C protein zincirinin bir parçasıdır. B’de ester, C’de peptit bağı görülür.",
  check: "A’daki glikoz birimlerini göster, iki komşu birim arasında bir glikozit bağının yerini bul.",
  pitfall: "Yalnız karbon, hidrojen ve oksijenin bulunması veya çizimde üç dal görülmesi molekül sınıfını belirlemeye yetmez.",
};
export const bondWindowSupplement = {
  title: bondWindowTitle, figureTitle: bondWindowTitle, appendSection: true as const,
  paragraphs: [
    "Üç molekül çiziminin adı kapatılmış. Önce A’daki zincir boyunca tekrarlanan şekli bul. B’de aynı iskeletten çıkan kolları, C’de ise omurga üzerindeki R gruplarını incele.",
    "Bir kart seç. Çizimde önce yapı taşı izlerini, sonra komşu parçaları birleştiren bağları vurgula. Uygun yapı taşını seçtiğinde molekülün adı ve sınıfı açılır.",
  ],
  summary: "Amilozda glikozlar glikozit bağlarıyla, trigliseritte bir gliserol ile üç yağ asidi ester bağlarıyla, proteinin polipeptit zincirinde amino asitler peptit bağlarıyla birleşir.",
  examples: [bondWindowExample],
};
