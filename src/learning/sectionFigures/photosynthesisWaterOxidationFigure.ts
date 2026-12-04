import { waterOxidationCount } from "../photosynthesisWaterEvidence";
import { A, B, C, L, T, mk } from "./biologyFigures060Kit";

function water(x: number, y: number) {
  return [
    L(x, y, x - 23, y + 16, { tone: "b" }),
    L(x, y, x + 23, y + 16, { tone: "b" }),
    C(x, y, 13, { tone: "b", fill: "b" }),
    C(x - 23, y + 16, 8, { tone: "muted", fill: "muted" }),
    C(x + 23, y + 16, 8, { tone: "muted", fill: "muted" }),
  ];
}

export const photosynthesisWaterOxidationFigure = mk({
  h: 365,
  caption: "Fotolizin nitel modeli. Büyük daire oksijen atomu, küçük daire hidrojen atomu. Her satır iki su molekülünden gelen oksijen çiftini gösterir.",
  alt: "Her satırda solda iki su molekülü ve sağda bir oksijen molekülü var. Alttaki kutular oksijen molekülü, proton ve elektron sayısını gösterir. Sürgü çizilen satır ve kutu sayılarını birlikte değiştirir.",
  param: { label: "Oksijen molekülü", min: 1, max: 3, step: 1, init: 1 },
  draw: (value) => {
    const { water: waterCount, oxygen, protons, electrons } = waterOxidationCount(value);
    const rows = Array.from({ length: oxygen }, (_, index) => {
      const y = 95 + 53 * index;
      return [
        ...water(68, y), ...water(150, y),
        A(202, y, 335, y, "muted"),
        L(387, y, 422, y, { tone: "b", bold: true }),
        C(387, y, 13, { tone: "b", fill: "b" }),
        C(422, y, 13, { tone: "b", fill: "b" }),
      ];
    });
    return {
      els: [
        T(114, 40, "Su molekülleri", "c", { bold: true }),
        T(401, 40, "Oksijen molekülleri", "c", { bold: true }),
        ...rows.flat(),
        ...B(125, 264, `${waterCount} H₂O kullanılır`, { w: 212, bold: true, tone: "b" }),
        ...B(404, 264, `${oxygen} O₂ oluşur`, { w: 182, bold: true, tone: "b" }),
        ...B(266, 325, `${protons} H⁺ ve ${electrons} e⁻`, { w: 300, bold: true, tone: "a" }),
      ],
      readout: [
        `${waterCount} H₂O → ${oxygen} O₂ + ${protons} H⁺ + ${electrons} e⁻`,
        `Her iki tarafta ${2 * oxygen} O ve ${2 * waterCount} H atomu bulunur. Sağ tarafta +${protons} ve −${electrons} net 0 yük verir.`,
      ],
    };
  },
});
