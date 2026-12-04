import type { GuideSection } from "./guides/types";

export const aboGroupObservationTitle = "A, B, AB ve 0 grubunu iki bölmede oku";
export const immuneBindingTitle =
  "Antikorun hangi yüzey işaretine bağlandığını gör";
export const rhMarkerTitle = "RhD işaretini ABO grubundan ayrı oku";

export type Antigen = "A" | "B";
export const aboGroups: readonly {
  name: string;
  antigens: readonly Antigen[];
}[] = [
  { name: "A", antigens: ["A"] },
  { name: "B", antigens: ["B"] },
  { name: "AB", antigens: ["A", "B"] },
  { name: "0", antigens: [] },
];

const allAntigens: readonly Antigen[] = ["A", "B"];
export const antibodies = (antigens: readonly Antigen[]) =>
  allAntigens.filter((value) => !antigens.includes(value));
export const antigenNames = (values: readonly Antigen[]) =>
  values.join(" ve ") || "Yok";
export const antibodyNames = (values: readonly Antigen[]) =>
  values.map((value) => `Anti-${value}`).join(" ve ") || "Yok";

export const aboGroupTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Grup", "Alyuvar antijeni", "Plazma antikoru"],
  rows: aboGroups.map(({ name, antigens }) => [
    name,
    antigenNames(antigens),
    antibodyNames(antibodies(antigens)),
  ]),
};
