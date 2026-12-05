export const internalSourceTitle = "İç direnç varken voltmetre ne okur?";
export const internalSourceExampleTitle = "İç direnç kaynak gerilimini azaltır";
export const sourceEmf = 9;
export const externalLoad = 8;
export const formatInternalMeasurement = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 }).format;

export function internalSourceResistance(inside: number, closed: boolean) {
  const current = closed ? sourceEmf / (inside + externalLoad) : 0;
  const internalDrop = current * inside;
  return { current, internalDrop, terminalVoltage: sourceEmf - internalDrop };
}

export const internalSourceSupplement = {
  title: internalSourceTitle,
  figureTitle: internalSourceTitle,
  paragraphs: [
    "Açık anahtarda ana devre yolundan akım geçmez. İdeal voltmetre üreteç uçlarını bağlar ama üzerinden akım çekmez. İç dirençte gerilim düşümü sıfır olduğu için voltmetre 9 V okur.",
    "Anahtar kapanınca iç direnç ile yük aynı I akımını taşır. İç direnç üzerindeki gerilim düşümü I × r kadardır. Uçlarda V = ε − I × r kalır. Pil içindeki direnç, bu enerji payını ısıl enerjiye dönüştürür.",
    "Dış yük 8 Ω. İç direnci 0 Ω yap ve anahtarı yeniden açıp kapat. İdeal üretecin uç gerilimi yük altında da EMK değerinde kalır.",
  ],
  summary: "Deşarjda V = ε − I × r. Açık devre için I = 0 ve V = ε. İdeal üreteç için r = 0.",
  table: {
    headers: ["Anahtar", "İç direnç", "Akım", "Uç gerilimi"],
    rows: ([[1, false], [1, true], [0, true]] as const).map(([r, closed]) => {
      const state = internalSourceResistance(r, closed);
      return [closed ? "Kapalı" : "Açık", `${r} Ω`, `${formatInternalMeasurement(state.current)} A`, `${formatInternalMeasurement(state.terminalVoltage)} V`];
    }),
  },
  workedStep: { title: internalSourceExampleTitle, index: 2 },
  appendSection: true as const,
};
