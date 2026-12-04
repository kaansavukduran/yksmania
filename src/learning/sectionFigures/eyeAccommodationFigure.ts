import { C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const eyeAccommodationFigure = mk({
  caption: "Sağlıklı gözde iki nitel odak örneği. Yakına ve uzağa bakışta gelen ışınlar farklı açılarda olsa da göz uyum yaptığında odak retinadadır.",
  alt: "Ortada mercek, sağda retina. Uzak cisim adımında gelen iki ışın paralel ve mercek ince. Yakın adımında ışınlar soldaki bir noktadan ayrılır, mercek daha bombeli, bağlar daha gevşektir. İki adımda ışınlar retinada birleşir.",
  h: 324,
  steps: ["Uzağa bakış", "Yakına bakış"],
  draw: (_value, step) => {
    const near = step === 1;
    const center = 180;
    const x = 250;
    const thickness = near ? 24 : 10;
    const height = near ? 54 : 67;
    const lens = Array.from({ length: 29 }, (_, index): [number, number] => {
      const angle = index * 2 * Math.PI / 29;
      return [x + thickness * Math.cos(angle), center + height * Math.sin(angle)];
    });
    const els: El[] = [
      S(lens, { tone: "b", fill: "b", bold: true }),
      S([[400, 80], [412, 126], [416, 180], [412, 235], [400, 282]], { tone: "c", open: true, bold: true }),
      T(424, 181, "Retina", "e", { tone: "c", bold: true }),
      C(416, 180, 5, { tone: "warn", fill: "warn" }),
    ];
    for (const dir of [-1, 1]) {
      const base = center + dir * 94;
      const edge = center + dir * height;
      els.push(S([[x - 27, base + dir * 8], [x - 12, base], [x + 13, base], [x + 28, base + dir * 8]], { tone: "a", open: true, bold: near }));
      if (near) {
        els.push(S([[x, base], [x - 10, (base + edge) / 2], [x, edge]], { tone: "muted", open: true, dash: true }));
      } else {
        els.push(L(x, base, x, edge, { tone: "ink", thin: true }));
      }
      const ray = center + dir * 38;
      els.push(L(63, near ? center : ray, x, ray, { tone: "warn", thin: true }), L(x, ray, 416, center, { tone: "warn", thin: true }));
    }
    if (near) els.push(C(63, center, 5, { tone: "warn", fill: "warn" }));
    els.push(...lead(266, 87, 310, 67, "Kirpiksi kas", "a"));
    els.push(...lead(248, 109, 310, 113, "Asıcı bağ", "ink"));
    els.push(...lead(x + thickness, 194, 309, 242, "Mercek", "b"));
    return { els, readout: [near
      ? "Yakın: kirpiksi kas kasılır, asıcı bağ gevşer. Daha bombeli mercek yakın cisimden gelen ışınların retinada birleşmesini sağlar."
      : "Uzak: kirpiksi kas gevşer, asıcı bağ gerilir. Daha yassı mercek uzaktan gelen yaklaşık paralel ışınları retinada toplar."] };
  },
});
