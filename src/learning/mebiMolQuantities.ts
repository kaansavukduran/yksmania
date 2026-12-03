import type { GuideSection, WorkedExample } from "./guides/types";

export const molBridgeTitle = "Kütle, mol ve tanecik arasında birim köprüsü kur";
export const gasConditionsTitle = "Gaz hacminde önce sıcaklık ve basıncı oku";
export const silverMassTitle = "Gerçek izotop kütlesi ve u";

export const molSymbols: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Simge", "Ne ölçülüyor?", "Birim veya kullanım"],
  rows: [
    ["n", "Madde miktarı", "mol"],
    ["m", "Örneğin kütlesi", "g"],
    ["V", "Örneğin hacmi", "Gaz hesabında L"],
    ["N", "Belirtilmiş varlık sayısı", "Tane"],
    ["M", "Mol kütlesi", "g/mol"],
    ["Vₘ", "Aynı sıcaklık ve basınçta gazın molar hacmi", "L/mol"],
    ["Nₐ", "Avogadro sabiti", "Tam olarak 6,02214076 × 10²³ mol⁻¹"],
  ],
};

export const gasConditions: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sıcaklık", "Basınç", "İdeal gaz için yaklaşık Vₘ"],
  rows: [["0 °C", "1 atm", "22,4 L/mol"], ["25 °C", "1 atm", "24,5 L/mol"]],
};

export const silverSamples = [
  { label: "¹⁰⁷Ag", mass: 106.90509, digits: 5, nucleons: "107", fraction: "0,51839", note: "Bir gümüş atomunun çekirdeğinde 47 proton ve 60 nötron vardır." },
  { label: "¹⁰⁹Ag", mass: 108.904756, digits: 6, nucleons: "109", fraction: "0,48161", note: "Bir gümüş atomunun çekirdeğinde 47 proton ve 62 nötron vardır." },
  { label: "Doğal ortalama", mass: 107.8682, digits: 4, nucleons: "—", fraction: "—", note: "Kütleleri farklı iki izotopun atom sayısına göre alınan ortalaması, iki ölçüm arasında yer alır." },
] as const;

export const silverMassText = ({ mass, digits }: (typeof silverSamples)[number]) => mass.toFixed(digits).replace(".", ",") + " u";

export const silverMassTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Varlık veya örnek", "Kütle (u)", "Kütle numarası", "Yaklaşık atom kesri"],
  rows: silverSamples.map((row) => [row.label, silverMassText(row), row.nucleons, row.fraction]),
};

export const silverMassExample: WorkedExample = {
  title: "106,90509 u gümüş atomunda kaç nötron var?",
  prompt: "CIAAW tablosunda ¹⁰⁷Ag izotop atomunun kütlesi yaklaşık 106,90509 u. Atom numarası 47. Nötron sayısını bul.",
  strategy: "Nötron için izotopun tam sayılı kütle numarasını oku.",
  steps: [
    { label: "Sayıları ayır", explanation: "¹⁰⁷Ag’de 107 kütle numarası, 106,90509 u tek atomun ölçülen kütlesidir.", figureTitle: silverMassTitle },
    { label: "Toplamdan çıkar", explanation: "Kütle numarası proton ve nötronların toplamı. Nötron sayısı 107 − 47 = 60." },
  ],
  answer: "60 nötron vardır.",
  check: "47 + 60 = 107. Doğal gümüşün 107,8682 u ortalaması bir atomun kütle numarası olarak kullanılamaz.",
  pitfall: "Ölçülen atom kütlesini veya doğal örnek ortalamasını proton ve nötron sayısı toplamı sanmak.",
};
