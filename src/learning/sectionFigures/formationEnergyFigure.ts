import { formationEnergy, formationEnergyCases, reactantEnthalpy, signedEnthalpy } from "../formationEnergy";
import { A, L, T, mk } from "./biologyFigures060Kit";

const y = (enthalpy: number) => 57 - enthalpy * 0.15;

export const formationEnergyFigure = mk({
  h: 301,
  caption: "Bir mol metan için verilen yuvarlanmış oluşum entalpilerini kullan. Su sıvı ya da gaz olduğunda iki uç düzeyi ve ΔH farkını karşılaştır. Bu değerlerden tepkime yolunun biçimi ve aktivasyon enerjisi bulunamaz.",
  alt: "Yatay eksen tepkime koordinatı, dikey eksen entalpi. Girenler solda sabit bir seviyede. Ürünler sağda daha aşağıda. Girenlerden ürünlere inen dikey ok entalpi farkını gösterir. Su buharı seçilince ürün seviyesi yükselir.",
  steps: formationEnergyCases.map(({ phase }) => phase),
  draw: (_value, step) => {
    const { waterEnthalpy } = formationEnergyCases[step] ?? formationEnergyCases[0];
    const { products, difference } = formationEnergy(waterEnthalpy);
    const initialY = y(reactantEnthalpy);
    const finalY = y(products);
    return {
      els: [
        A(40, 249, 485, 249),
        A(40, 249, 40, 36),
        T(18, 16, "Entalpi (kJ)", "e", { bold: true }),
        T(270, 277, "Tepkime koordinatı", "c", { bold: true }),
        L(86, initialY, 199, initialY, { bold: true, tone: "a" }),
        T(141, initialY - 21, "Girenler", "c", { bold: true }),
        T(141, initialY + 24, signedEnthalpy(reactantEnthalpy), "c"),
        L(313, finalY, 450, finalY, { bold: true, tone: "b" }),
        T(381, finalY - 23, "Ürünler", "c", { bold: true }),
        T(381, finalY + 19, signedEnthalpy(products), "c"),
        L(199, initialY, 250, initialY, { tone: "muted", dash: true }),
        L(250, finalY, 313, finalY, { tone: "muted", dash: true }),
        A(250, initialY, 250, finalY, "warn", { bold: true }),
        T(265, (initialY + finalY) / 2, `ΔH = ${signedEnthalpy(difference)} kJ`, "e", { tone: "warn", bold: true }),
      ],
      readout: [
        `Girenler: 1 · (−75) + 2 · 0 = −75 kJ. Ürünler: −394 + 2 · (${signedEnthalpy(waterEnthalpy)}) = ${signedEnthalpy(products)} kJ.`,
        `ΔH = ${signedEnthalpy(products)} − (−75) = ${signedEnthalpy(difference)} kJ. Ürünler daha düşük düzeyde. Tepkime ekzotermiktir.`,
      ],
    };
  },
});
