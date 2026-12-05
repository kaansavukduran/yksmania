import { iceMeltingChange } from "../icePressureObservations";
import { fmt, pt, seg, txt, v, vec, type FigureDef } from "./figureKit";

const formatChange = (change: number) => change < 0 ? `−${fmt(-change, 4)}` : fmt(change, 4);

export const icePressureScaleFigure = {
  caption: "0 °C yakınında sıradan buz için ek basıncı değiştir ve erime sıcaklığı farkını oku.",
  alt: "Yatay eksende ek basınç, düşey eksende erime sıcaklığı değişimi var. Küçük basınç artışlarına karşılık çizgi azalan yönde ilerliyor.",
  param: { label: "Ek basınç", unit: " kPa", min: 0, max: 100, step: 25, init: 50 },
  draw: (pressure) => {
    const horizontal = 5;
    const relative = iceMeltingChange(pressure);
    const endY = iceMeltingChange(100) * 390;
    const dot = v(horizontal * pressure / 100, relative * 390);
    return {
      els: [
        vec(v(0, 0), v(5.6, 0), { tone: "ink" }),
        vec(v(0, -3.36), v(0, .42), { tone: "ink" }),
        seg(v(0, 0), v(horizontal, endY), { tone: "a", bold: true }),
        seg(v(horizontal, 0), v(horizontal, endY), { tone: "muted", dash: true }),
        seg(v(0, endY), v(horizontal, endY), { tone: "muted", dash: true }),
        ...(pressure > 0 ? [seg(v(dot[0], 0), dot, { tone: "c", dash: true })] : []),
        pt(dot, undefined, "c", "a"),
        txt(v(2.82, .64), "Ek basınç (kPa)", "c", { small: true }),
        txt(v(-.37, .39), "ΔT (°C)", "w", { small: true }),
        txt(v(-.3, -.1), "0", "w", { small: true }),
        txt(v(5, .26), "100", "c", { small: true }),
        txt(v(-.15, endY), formatChange(iceMeltingChange(100)), "w", { small: true }),
      ],
      readout: [
        `Ek basınç ${fmt(pressure)} kPa. Yaklaşık erime sıcaklığı farkı ${formatChange(relative)} °C.`,
        "Sıradan buz için 0 °C çevresindeki doğrusal yaklaşım.",
      ],
    };
  },
} satisfies FigureDef;
