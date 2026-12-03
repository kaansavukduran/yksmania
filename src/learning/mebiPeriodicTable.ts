import type { GuideSection } from "./guides/types";

export const periodicMapTitle = "118 elementi grup ve periyotta bul";
export const groupNamesTitle = "Sütunlarda grup adlarını karşılaştır";

const periodSymbols = [
  "H He",
  "Li Be B C N O F Ne",
  "Na Mg Al Si P S Cl Ar",
  "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr",
  "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe",
  "Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn",
  "Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og",
].map(period => period.split(" "));

const shortPeriodGroups = [1, 2, 13, 14, 15, 16, 17, 18];

export interface PeriodicCell {
  symbol: string;
  atomicNumber: number;
  group: number | null;
  period: number;
}

export const periodicPeriods = periodSymbols.map((symbols, p) => {
  const before = periodSymbols.slice(0, p).reduce((count, row) => count + row.length, 0);
  return symbols.map((symbol, index): PeriodicCell => {
    const detached = p >= 5 && index >= 2 && index <= 15;
    const group = p === 0 ? [1, 18][index]
      : p <= 2 ? shortPeriodGroups[index]
      : detached ? null
      : p >= 5 && index >= 16 ? index - 13
      : index + 1;
    return { symbol, atomicNumber: before + index + 1, group, period: p + 1 };
  });
});

export const periodicPeriodTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Periyot", "Atom numarası aralığı", "Element sayısı"],
  rows: periodicPeriods.map((cells, p) => [String(p + 1), `${cells[0].atomicNumber}–${cells[cells.length - 1].atomicNumber}`, String(cells.length)]),
};

export const periodicFamilyData = [
  { group: 1, older: "1A", name: "Alkali metaller", detail: "H, 1. gruptadır ve bir ametaldir. Li ve Na alkali metal örnekleridir." },
  { group: 2, older: "2A", name: "Toprak alkali metaller", detail: "Be, Mg ve Ca bu gruptadır. BeO ve Be(OH)₂ amfoter davranabilir." },
  { group: 13, older: "3A", name: "Bor grubu", detail: "B yarı metaldir. Al bir metaldir. Aynı sütun bütün üyeleri tek sınıfa koymaz." },
  { group: 14, older: "4A", name: "Karbon grubu", detail: "C ametal, Si yarı metal, Sn metaldir." },
  { group: 15, older: "5A", name: "Azot grubu", detail: "N ve P ametal örnekleridir." },
  { group: 16, older: "6A", name: "Oksijen grubu", detail: "O ve S aynı gruptadır. Örneğin O₂ ve S₈ farklı tanecik yapılarıdır." },
  { group: 17, older: "7A", name: "Halojenler", detail: "F, Cl, Br ve I grubun yaygın örnekleridir. Saf Cl₂ gaz, Br₂ sıvı ve I₂ katıdır (oda koşulları)." },
  { group: 18, older: "8A", name: "Soy gazlar", detail: "He, Ne, Ar, Kr, Xe ve Rn bilinen örneklerdir. Og da 18. gruptadır. Sütun konumu tek başına oda koşullarındaki hâlini kanıtlamaz." },
];

export const periodicFamilyTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Bugünkü grup", "Eski gösterim", "Aile adı", "Örnek ve ayrım"],
  rows: periodicFamilyData.map(({ group, older, name, detail }) => [String(group), older, name, detail]),
};

export const periodicOrderTitle = "Tellür ve iyodun sırasını iki kuralla dene";

const tellurium = { name: "Tellür", symbol: "Te", z: 52, weight: 127.6, group: 16 };
const iodine = { name: "İyot", symbol: "I", z: 53, weight: 126.90447, group: 17 };
const historicalPair = [tellurium, iodine];
const number = (value: number) => value.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const periodicOrderCases = [
  {
    label: "Atom ağırlığına göre",
    order: [...historicalPair].sort((a, b) => a.weight - b.weight),
    values: (element: typeof tellurium) => `Bağıl ağırlık: ${number(element.weight)}`,
    explanation: "Yaklaşık 126,90 < 127,60. Salt ağırlık sırası iyodu öne alır.",
  },
  {
    label: "Atom numarasına göre",
    order: historicalPair,
    values: (element: typeof tellurium) => `Z = ${element.z} · grup ${element.group}`,
    explanation: "52 < 53. Modern tabloda tellür önce gelir. İyot, kimyasal olarak benzediği halojenlerin sütunundadır.",
  },
];
