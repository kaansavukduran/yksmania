import { solvePH } from "./sectionFigures/chemistryFigures059AcidBase";

export const buretWorkshopTitle = "Menisküsten eşdeğerlik noktasına";
export type BuretAcid = "strong" | "weak";
/** Titrant amount in tenths of a millilitre. The indicated burette starts at zero. */
export function buretReading(tenths: number, acid: BuretAcid) {
  if (!Number.isInteger(tenths) || tenths < 0 || tenths > 500) throw new RangeError("Büret 0–50 mL alır.");
  const ml = tenths / 10;
  const volume = 25 + ml;
  const baseMmol = tenths / 100;
  const difference = (250 - tenths) / 100;
  const pH = solvePH(2.5 / volume, baseMmol / volume, acid === "strong" ? Infinity : 1.8e-5);
  return { ml, volume, baseMmol, difference, pH };
}
