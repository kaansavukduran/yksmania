import type { WorkedExample } from "./guides/types";

export const atomTrailTitle = "Karbondioksitin atomları nereye gitti?";
export const atomNames = {
  C: "Karbon", O1: "CO₂’de soldaki O", O2: "CO₂’de sağdaki O", O3: "Sudaki O", H1: "Soldaki H", H2: "Sağdaki H",
};
export type AtomId = keyof typeof atomNames;
export const atomIds = Object.keys(atomNames) as AtomId[];
export const processes = ["Gaz fazına geçiş", "Karbonik asit oluşumu"] as const;
type Bond = readonly [AtomId, AtomId, 1 | 2];

const free: Bond[] = [["O1","C",2], ["C","O2",2], ["O3","H1",1], ["O3","H2",1]];
const acid: Bond[] = [["O1","C",2], ["C","O2",1], ["C","O3",1], ["O3","H1",1], ["O2","H2",1]];

export function atomTrail(stage: "before" | "gas" | "acid", atom: AtomId) {
  const bonds = stage === "acid" ? acid : free;
  const y = stage === "gas" ? 27 : 108;
  const points: Record<AtomId, [number, number]> = stage === "acid"
    ? { C:[150,134], O1:[150,80], O2:[197,161], O3:[103,161], H1:[65,131], H2:[235,131] }
    : { C:[91,y], O1:[33,y], O2:[149,y], O3:[235,128], H1:[197,158], H2:[273,158] };
  // Connectivity determines the selected molecule as well as the highlighted strokes.
  const connected = new Set<AtomId>([atom]);
  for (const id of connected) for (const [a,b] of bonds) {
    if (a === id) connected.add(b);
    if (b === id) connected.add(a);
  }
  const species = ["H","C","O"].map(symbol => {
    const n = [...connected].filter(id => id[0] === symbol).length;
    return n ? symbol+(n > 1 ? "₀₁₂₃"[n] : "") : "";
  }).join("");
  const neighbors = bonds.filter(([a,b]) => a === atom || b === atom).map(([a,b,n]) =>
    (a === atom ? b : a)[0]+(n === 2 ? " (çift bağ)" : " (tek bağ)"));
  return { stage, atom, bonds, points, species, neighbors };
}

const example: WorkedExample = {
  title: "Suyun oksijenini bul",
  prompt: "Başlangıçta suda bir CO₂ ve bir H₂O molekülünü izliyoruz. Sonunda bir H₂CO₃ molekülü görüyoruz. Suyun oksijeni bu örnekte hangi atomlara bağlandı?",
  strategy: "Halkalı oksijenden çıkan çizgileri iki durumda da izle. Yeni bir atom oluşmadan farklı bir molekül oluşabilir.",
  steps: [
    { label: "Önce", expression: "H–O–H", explanation: "Halkalı oksijen iki hidrojen atomuna tek bağla bağlı." },
    { label: "Sonra", expression: "HO–C(=O)–OH", explanation: "Halkalı oksijenin yanında bir hidrojen ve bir karbon var. Diğer hidrojen başka bir oksijene bağlı." },
    { label: "Atomları say", expression: "Her iki tarafta 2 H, 1 C ve 3 O", explanation: "Atomlar korundu. Molekül içindeki bağ düzeni değişti ve karbonik asit oluştu." },
  ],
  answer: "İşaretli oksijen artık bir C ve bir H atomuna bağlı. Bu adım kimyasal değişimdir.",
  check: "Ters yönde aynı atomları kullanarak bir su ve bir karbondioksit molekülü kurabilirsin.",
  pitfall: "Altı atom saymak iki durumu ayırmaya yetmez. Hangi atomların birbirine bağlı olduğunu da izle.",
};

export const atomTrailSupplement = {
  title: atomTrailTitle, figureTitle: atomTrailTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Gazlı suda çözünmüş karbondioksit (CO₂) bulunur. Bir CO₂ molekülü gaz fazına geçerken çevresindeki suyla kurduğu zayıf etkileşimler değişir. Molekül içindeki daha güçlü karbon–oksijen bağları korunur.",
    "Suda başka bir olay da mümkündür. Çözünmüş CO₂’nin küçük bir bölümü suyla tepkimeye girip karbonik asit (H₂CO₃) oluşturur. Bu tersinir olayda molekül içi bağlar yeniden düzenlenir. Bağ kopması enerji gerektirir, bağ oluşması enerji açığa çıkarır.",
    "Çizim aynı başlangıçtan iki olası sonucu karşılaştırıyor. Halkalar, atomları eşleştirmenin bir yolunu gösterir. Gerçekte tepkimenin hangi ara adımlardan geçtiğini bu iki görüntüden çıkaramayız.",
  ],
  summary: "CO₂ sudan gaz fazına geçerse kimliği korunur. CO₂ ile H₂O’dan H₂CO₃ oluşursa kimyasal tür değişir. Her iki olayda da atomlar korunur.",
};
