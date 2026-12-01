import { strongPH016 } from "./forge016Chemistry";

export const buretTitrationTitle = "Büret verisini 20 mL eşdeğerlik eğrisiyle oku";
export const buretTitrationSample = {
  acidML: 25,
  baseM: 0.1,
  initialBuretML: 1.2,
  finalBuretML: 21.2,
} as const;
export const buretEquivalenceML = buretTitrationSample.finalBuretML - buretTitrationSample.initialBuretML;
const acidMillimoles = buretEquivalenceML * buretTitrationSample.baseM;

export function buretTitration(addedML: number) {
  const { acidML, baseM } = buretTitrationSample;
  const baseMillimoles = baseM * addedML;
  const excessMillimoles = acidMillimoles - baseMillimoles;
  const resultingVolumeML = acidML + addedML;
  return {
    addedML,
    baseMillimoles,
    acidMillimoles,
    excessMillimoles,
    resultingVolumeML,
    acidM: acidMillimoles / acidML,
    ...strongPH016(excessMillimoles / resultingVolumeML),
  };
}
