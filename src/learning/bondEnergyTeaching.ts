import type { GuideSection } from "./guides/types";

export const hydrogenChlorideBondTitle = "Bağı koparmak alır, oluşturmak verir";
export const hydrogenChlorideExampleTitle = "İki gaz bağı, iki ürün bağı";
export const hydrogenBond = 436;
export const chlorineBond = 242;
export const hydrogenChlorideBond = 431;
export const hydrogenChlorideBondCost = hydrogenBond + chlorineBond;
export const hydrogenChlorideBondRelease = 2 * hydrogenChlorideBond;
export const hydrogenChlorideEnergy = hydrogenChlorideBondCost - hydrogenChlorideBondRelease;

export const hydrogenChlorideBondTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İşlem", "Bağ sayısı", "Enerji katkısı (kJ)"],
  rows: [
    ["H–H kopar", "1", `+${hydrogenBond}`],
    ["Cl–Cl kopar", "1", `+${chlorineBond}`],
    ["H–Cl oluşur", "2", `−${hydrogenChlorideBondRelease}`],
    ["Net fark", "Uygulanmaz", `−${Math.abs(hydrogenChlorideEnergy)}`],
  ],
};
