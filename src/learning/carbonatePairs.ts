import type { WorkedExample } from "./guides/types";

export const carbonatePairsTitle = "Karbondioksit miktarını hangi madde sınırlar?";
export const carbonateEquation = "CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O";
export const molText = (value: number) => value.toLocaleString("tr-TR")+" mol";

export function carbonatePairs(chalk: number, acid: number) {
  if (!Number.isInteger(2*chalk) || chalk < 0 || chalk > 4 || !Number.isInteger(acid) || acid < 0 || acid > 8) {
    throw new RangeError("Başlangıç miktarları");
  }
  // Every symbol represents half a mole. One full column needs one carbonate and two acid symbols.
  const slots = Array.from({length:8}, (_,i) => ({
    carbonate: i < 2*chalk, acid: i < acid, paired: i < 2*chalk && i < acid,
  }));
  const matches = slots.filter(slot => slot.paired).length;
  const product = matches/2;
  const chalkLeft = chalk-product, acidLeft = acid-2*product;
  const result = !chalk && !acid ? "İki giren de yok. Tepkime olmaz."
    : !chalk ? "CaCO₃ yok. HCl tek başına CO₂ oluşturamaz."
    : !acid ? "HCl yok. Bu tepkimede CO₂ oluşmaz."
    : chalkLeft ? "HCl sınırlayıcı. CaCO₃ artar."
    : acidLeft ? "CaCO₃ sınırlayıcı. HCl artar."
    : "Tam oran. İki giren birlikte tükenir.";
  return { chalk, acid, slots, matches, product, gasGrams: 44*product, chalkLeft, acidLeft, result };
}

const example: WorkedExample = {
  title: "Üç mol karbonata beş mol asit yeter mi?",
  prompt: carbonateEquation+". Başlangıçta 3 mol CaCO₃ ve 5 mol HCl var. Yalnız bu tepkime tam verimle gerçekleşiyor. Hangi maddeden kaç mol artar? Oluşan CO₂ kaç gramdır? CO₂’nin mol kütlesi 44 g/mol.",
  strategy: "Önce her bir girenin tek başına ne kadar CO₂ oluşmasına yeteceğini bul. Diğer girenin yeterli olduğunu varsay.",
  steps: [
    { label: "Karbonatı incele", expression: "3 ÷ 1 = 3 mol", explanation: "Katsayısı yazılmayan CaCO₃ ve CO₂’nin katsayıları 1. Asit yeterli olsaydı 3 mol gaz oluşurdu." },
    { label: "Asidi incele", expression: "5 ÷ 2 = 2,5 mol", explanation: "Her 1 mol CO₂ için 2 mol HCl gerekir. Asit yalnız 2,5 mol CO₂ oluşmasına yeter." },
    { label: "Artanı ayır", expression: "3 − 2,5 = 0,5 mol CaCO₃", explanation: "Asit biter. Karbonatın 2,5 molü harcanır. Eşleşmeyen altıgen, artan yarım moldür." },
    { label: "Gazın kütlesini bul", expression: "2,5 mol × 44 g/mol = 110 g", explanation: "Gazın molünü gazın kendi mol kütlesiyle çarp." },
  ],
  answer: "HCl sınırlayıcıdır. 0,5 mol CaCO₃ artar ve 110 g CO₂ oluşur.",
  check: "Beş dolu sütunda 5 × 0,5 = 2,5 mol CO₂ oluşur. Harcanan HCl miktarı 2 × 2,5 = 5 moldür.",
  pitfall: "3 mol, 5 molden küçük olsa da karbonat artar. İki maddenin harcanma oranı farklıdır.",
};

export const carbonatePairsSupplement = {
  title: carbonatePairsTitle, figureTitle: carbonatePairsTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Mol, madde miktarı birimidir. Denklemdeki katsayılar maddelerin hangi mol oranında tepkimeye girdiğini söyler. Kalsiyum karbonatın (CaCO₃) her bir molü için 2 mol hidroklorik asit (HCl) gerekir.",
    "Bir giren tükenince bu tepkime durur. Oluşabilecek ürün miktarını belirleyen girene sınırlayıcı bileşen denir. Girenler tam orandaysa ikisi birlikte biter.",
    "Bu hesapta yalnız verilen tepkimeyi ve tam verimi kabul ediyoruz. Her sütunda yarım mol karbonat bir mol asitle eşleşebilir. Eşleşen sütunları say ve yarım molle çarp.",
  ],
  summary: "1 mol CaCO₃ ve 2 mol HCl ile 1 mol CO₂ oluşur. CaCO₃ molünü HCl molünün yarısıyla karşılaştır. Küçük değer oluşan CO₂ molüdür.",
};
