import { ionText220, ironIon220, monoIon220, POLYATOMIC220, roman220, salt220, type Ion220 } from "./depth220";
import type { GuideSection, WorkedExample } from "./guides/types";

export const ionChargeTableTitle = "İyon yükü ve adını birlikte oku";
export const variableIonTableTitle = "Değişken metalin adındaki Roma rakamı";
export const sourceSaltTableTitle = "Formül ve adı yük toplamından denetle";

const mono = (formula: string, charge: number, name: string): Ion220 => ({ formula, charge, name, atoms: [[formula, 1]], polyatomic: false });
const fixedIons: Ion220[] = [
  mono("H", 1, "hidrojen"), monoIon220("Li"), monoIon220("Na"), monoIon220("K"), mono("Ag", 1, "gümüş"), POLYATOMIC220.NH4,
  monoIon220("Be"), monoIon220("Mg"), monoIon220("Ca"), mono("Ba", 2, "baryum"), mono("Zn", 2, "çinko"), monoIon220("Al"),
  monoIon220("F"), monoIon220("Cl"), mono("Br", -1, "bromür"), mono("I", -1, "iyodür"), POLYATOMIC220.OH,
  { formula: "CN", charge: -1, name: "siyanür", atoms: [["C", 1], ["N", 1]], polyatomic: true }, POLYATOMIC220.NO3,
  { formula: "CH₃COO", charge: -1, name: "asetat", atoms: [["C", 2], ["H", 3], ["O", 2]], polyatomic: true },
  monoIon220("O"), monoIon220("S"), POLYATOMIC220.CO3, POLYATOMIC220.SO4, monoIon220("N"), monoIon220("P"), POLYATOMIC220.PO4,
];

const variableMetals = [
  { symbol: "Cu", name: "bakır", charges: [1, 2] },
  { symbol: "Hg", name: "cıva", charges: [1, 2] },
  { symbol: "Fe", name: "demir", charges: [2, 3] },
  { symbol: "Sn", name: "kalay", charges: [2, 4] },
  { symbol: "Pb", name: "kurşun", charges: [2, 4] },
];

const copper = (charge: number) => mono("Cu", charge, `bakır(${roman220(charge)})`);
export const mebiIonicSalts = [
  salt220(monoIon220("Al"), monoIon220("S")), salt220(monoIon220("Mg"), monoIon220("O")),
  salt220(monoIon220("Ca"), monoIon220("Cl")), salt220(monoIon220("K"), monoIon220("N")),
  salt220(monoIon220("Mg"), POLYATOMIC220.PO4), salt220(ironIon220(2), monoIon220("O")),
  salt220(ironIon220(3), monoIon220("O")), salt220(copper(1), monoIon220("Cl")), salt220(copper(2), monoIon220("Cl")),
  salt220(monoIon220("Ca"), monoIon220("O")), salt220(monoIon220("Al"), POLYATOMIC220.OH), salt220(monoIon220("Al"), monoIon220("O")),
];

const signed = (charge: number) => charge > 0 ? `+${charge}` : String(charge).replace("-", "−");
const ionTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Yük", "İyon ve adı"],
  rows: [1, 2, 3, -1, -2, -3].map((charge) => [signed(charge), fixedIons.filter((ion) => ion.charge === charge)
    .map((ion) => `${ionText220(ion)} ${ion.name}`).join(" · ")]),
};

const variableTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Metal", "İyon gösterimi ve adı"],
  rows: variableMetals.map(({ symbol, name, charges }) => [symbol, charges.map((charge) => {
    const notation = symbol === "Hg" && charge === 1 ? "Hg₂²⁺" : ionText220(mono(symbol, charge, name));
    return `${notation} ${name}(${roman220(charge)})`;
  }).join(" · ")]),
};

const saltTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İyonlar", "Toplam yük", "Formül ve ad"],
  rows: mebiIonicSalts.map(({ cation, anion, nc, na, formula, name }) => [
    `${ionText220(cation)} ve ${ionText220(anion)}`, `${nc}×(${signed(cation.charge)}) + ${na}×(${signed(anion.charge)}) = 0`, `${formula} · ${name}`,
  ]),
};

const checkAluminum: WorkedExample = {
  title: "Alüminyum oksidin indislerini yükle sınayalım",
  prompt: "Al³⁺ ile O²⁻ için işaretleri ve en küçük adetleri denetle. Neden Al₂O₃ yazılır?",
  strategy: "Önce iki iyonun toplam yükünü sıfır yapan en küçük tam sayı oranını bul. Sonra indisleri formüle koy.",
  steps: [
    { label: "Önerilen oranı sınayalım", explanation: "Üç Al³⁺ toplam +9, iki O²⁻ toplam −4 verir. Bu seçimde yük +5 kalır.", expression: "3×(+3) + 2×(−2) = +5" },
    { label: "En küçük nötr oranı bul", explanation: "İki Al³⁺ toplam +6, üç O²⁻ toplam −6 verir. İki Al ve üç O yazılır.", expression: "2×(+3) + 3×(−2) = 0" },
  ],
  answer: "Al₂O₃, alüminyum oksit.",
  check: "Al ve O adetlerinin ortak böleni 1’dir, oran daha fazla sadeleşmez.",
  pitfall: "Çaprazlama yaparken alt indislerin hangi iyonda kaldığına bakmadan formülü kopyalamak.",
};

export const mebiIonicNameSupplements = [{
  title: ionChargeTableTitle,
  paragraphs: ["Sembolle birlikte yük ve adı oku. Tek atomlu Cl⁻ ile bütün bir grubu ifade eden OH⁻ aynı yükü taşır, adları ve iç yapıları ayrıdır."],
  summary: "İyonun sembolü, yükü ve adı birbiriyle eşleşir. Çok atomlu iyonun içindeki formülü koru.",
  table: ionTable,
  appendSection: true as const,
}, {
  title: variableIonTableTitle,
  paragraphs: ["Değişken yüklü metalin adında Roma rakamı tek metalin yükseltgenme basamağını belirtir. Cıva(I) yaygın örneğinde iki Hg birlikte Hg₂²⁺ iyonunu oluşturur. Her Hg için I, grubun toplam yükü 2+’dır."],
  summary: "Cıva(I) iyonu Hg₂²⁺ biçiminde gösterilir. I, bir Hg’nin yükseltgenme basamağıdır.",
  table: variableTable,
  appendSection: true as const,
}, {
  title: sourceSaltTableTitle,
  paragraphs: ["Her satırda yük sıfır yapan en küçük iyon adetleri kullanılır. OH ve PO₄ gibi bir grubun birden fazla kopyasında parantez grubun bütününe uygulanır."],
  summary: "Ca²⁺ ve O²⁻ sadeleşip CaO olur. Al ve hidroksit için Al(OH)₃ yazılır. Alüminyum oksitte Al₂O₃ formülü toplam yükü sıfırlar.",
  table: saltTable,
  appendSection: true as const,
  examples: [checkAluminum],
}];
