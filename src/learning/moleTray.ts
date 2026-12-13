import type { WorkedExample } from "./guides/types";

export const moleTrayTitle = "Mol cetvelinde neyi sayıyoruz?";
export const entitiesPerMole = 602_214_076_000_000_000_000_000n;
const quarterCount = entitiesPerMole / 4n;
export const slots = Array.from({ length: 9 }, (_, i) => i);

type Component = { symbol: string; counted: string; factor: number };
type Substance = {
  formula: string;
  label: string;
  entity: string;
  description: string;
  components: readonly Component[];
};
export const trayMaterials = {
  water: {
    formula: "H₂O",
    label: "Su (H₂O)",
    entity: "molekül",
    description: "Her su molekülünde iki H atomu ve bir O atomu bulunur.",
    components: [
      { symbol: "H", counted: "H atomu", factor: 2 },
      { symbol: "O", counted: "O atomu", factor: 1 },
    ],
  },
  oxygen: {
    formula: "O₂",
    label: "Oksijen (O₂)",
    entity: "molekül",
    description: "Bir oksijen molekülünde iki O atomu bulunur.",
    components: [{ symbol: "O", counted: "O atomu", factor: 2 }],
  },
  salt: {
    formula: "CaCl₂",
    label: "Kalsiyum klorür (CaCl₂)",
    entity: "formül birimi",
    description:
      "Katı kalsiyum klorür kristalinde bir Ca²⁺ iyonuna iki Cl⁻ iyonu düşer. Bir formül birimi bu sayım oranını belirtir.",
    components: [
      { symbol: "Ca²⁺", counted: "Ca²⁺ iyonu", factor: 1 },
      { symbol: "Cl⁻", counted: "Cl⁻ iyonu", factor: 2 },
    ],
  },
} as const satisfies Record<string, Substance>;
export type TrayMaterial = keyof typeof trayMaterials;

export const molAmount = (quarters: number) =>
  (quarters / 4).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
export function exactCount(quarters: number) {
  if (!Number.isSafeInteger(quarters) || quarters < 0)
    throw new RangeError("Tam sayıda cetvel bölmesi gerekir.");
  return BigInt(quarters) * quarterCount;
}
export function quartersFor(count: bigint) {
  if (count < 0n || count > exactCount(8) || count % quarterCount !== 0n)
    throw new RangeError("Bu sayı cetvelde bir bölmeye karşılık gelmiyor.");
  return Number(count / quarterCount);
}
const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export function scientificCount(n: bigint) {
  if (n === 0n) return "0";
  const digits = n.toString();
  const fractional = digits.slice(1).replace(/0+$/, "");
  const exponent = Array.from(
    String(digits.length - 1),
    (c) => superscripts[Number(c)],
  ).join("");
  return digits[0] + (fractional ? "," + fractional : "") + " × 10" + exponent;
}
export function trayRows(material: TrayMaterial, quarters: number) {
  const specimen = trayMaterials[material];
  return [
    {
      symbol: specimen.formula,
      counted:
        specimen.formula +
        " " +
        (material === "salt" ? "formül birimi" : "molekülü"),
      quarters,
      entities: exactCount(quarters),
    },
    ...specimen.components.map((c) => ({
      symbol: c.symbol,
      counted: c.counted,
      quarters: quarters * c.factor,
      entities: exactCount(quarters * c.factor),
    })),
  ];
}
const worked: WorkedExample = {
  title: "Formül biriminden klorür iyonuna",
  prompt:
    "Katı CaCl₂ örneğinde 4,51660557 × 10²³ formül birimi sayılıyor. Bu kaç mol CaCl₂ ve kaç mol Cl⁻ iyonu demektir?",
  strategy:
    "Önce verilen sayının hangi varlığa ait olduğunu oku. Formül birimi sayısını mole çevir, ardından Cl’nin alt indisini kullan.",
  steps: [
    {
      label: "Verilen sayıyı dönüştür",
      expression: "4,51660557 × 10²³ ÷ (6,02214076 × 10²³ mol⁻¹) = 0,75 mol",
      explanation: "Bölme sonucu CaCl₂ formül birimlerinin madde miktarıdır.",
    },
    {
      label: "Formüldeki oranı oku",
      expression: "Bir Ca²⁺ iyonuna iki Cl⁻ iyonu",
      explanation:
        "Cl’nin altındaki 2, formül birimi başına klorür iyonu sayısını verir. İyonun yükü sayım katsayısı değildir.",
    },
    {
      label: "Klorür iyonunu say",
      expression: "2 × 0,75 mol = 1,5 mol Cl⁻",
      explanation:
        "Bu örnekte 0,75 mol Ca²⁺ iyonu da vardır. Kristalin tamamında yükler dengededir.",
    },
  ],
  answer: "0,75 mol CaCl₂ formül birimi ve 1,5 mol Cl⁻ iyonu vardır.",
  check:
    "Cetvelde CaCl₂ ve Ca²⁺ satırlarında üçer bölme, Cl⁻ satırında altı bölme dolmalıdır.",
  pitfall:
    "CaCl₂ kristalini ayrık moleküller topluluğu olarak saymak veya Ca²⁺ yükündeki 2’yi iyon adedi sanmak.",
};
export const moleTraySupplement = {
  title: moleTrayTitle,
  figureTitle: moleTrayTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir mol, seçtiğin türden tam 6,02214076 × 10²³ varlık içerir. Önce hangi varlığı saydığını söyle. O₂ için oksijen moleküllerini de bu moleküllerdeki oksijen atomlarını da sayabilirsin ve bu sayılar farklıdır.",
    "N = n × Nₐ bağıntısında N varlık adedi, n madde miktarı, Nₐ ise mol başına varlık sayısını veren Avogadro sabitidir. Geri yönde n = N / Nₐ kullanılır. Cetvelde her bölme kendi satırında 0,25 mol temsil eder.",
  ],
  summary:
    "Madde miktarından tanecik sayısına geçmek için Avogadro sabitiyle çarp. Atom veya iyon sayısı istendiğinde önce formülün neyi ve hangi oranda gösterdiğini belirle.",
  examples: [worked],
};
