import { rainbowIndices, rainbowPeak, rainbowRayAt, rainbowRaySolutionTitle, rainbowRayTitle } from "../mebiRainbowRay";
import { A, C, L, T, mk } from "./biologyFigures060Kit";
import { fmt } from "./figureKit";

const radiusPx = 93;
const cx = 291;
const cy = 177;
const px = ({ x, y }: { x: number; y: number }) => [cx + x * radiusPx, cy - y * radiusPx] as const;
const tones = ["warn", "b"] as const;

function rainbowDiagram(height: number, step: number) {
  const { color, index } = rainbowIndices[step] ?? rainbowIndices[0];
  const tone = tones[step] ?? tones[0];
  const path = rainbowRayAt(height / 100, index);
  const { entry, reflectedAt, exit, emergent, angularRadius } = path;
  const [ex, ey] = px(entry);
  const [mx, my] = px(reflectedAt);
  const [ox, oy] = px(exit);
  const [fx, fy] = px({ x: exit.x + 1.22 * emergent.x, y: exit.y + 1.22 * emergent.y });
  return {
    els: [
      C(cx, cy, radiusPx, { tone: "muted", fill: "b" }),
      T(cx, 39, "Su damlası", "c", { tone: "b", bold: true }),
      T(77, ey - 22, "Güneş ışığı", "c", { tone: "ink", bold: true }),
      L(cx, cy, ex, ey, { dash: true, tone: "muted", thin: true }),
      L(cx, cy, mx, my, { dash: true, tone: "muted", thin: true }),
      L(cx, cy, ox, oy, { dash: true, tone: "muted", thin: true }),
      A(30, ey, ex, ey, tone),
      A(ex, ey, mx, my, tone, { bold: true }),
      A(mx, my, ox, oy, tone, { bold: true }),
      A(ox, oy, fx, fy, tone),
      T(94, 247, "Çıkan ışık", "c", { tone, bold: true }),
      T(329, 312, `${color}: ${fmt(angularRadius, 2)}°`, "c", { tone, bold: true }),
    ],
    readout: [
      `${color} için örnek su indisi ${index.toLocaleString("tr-TR")}. İki kırılma ve bir iç yansıma çizildi.`,
      `Gözden ölçülen yay açısı ${fmt(angularRadius, 2)}°. Başlangıç doğrultusu Güneş’in karşısı.`,
      `Kırmızı açı sınırı ${fmt(rainbowPeak(rainbowIndices[0].index).angularRadius, 2)}°, mor açı sınırı ${fmt(rainbowPeak(rainbowIndices[1].index).angularRadius, 2)}°.`,
    ],
  };
}

export const rainbowRayFigures = {
  [rainbowRayTitle]: mk({
    caption: "Damlanın giriş yerini değiştir. İleri düğmesiyle aynı yere gelen kırmızı ve mor ışının yollarını karşılaştır.",
    alt: "Soldan gelen ışın su damlasına girer, arka iç yüzeyde bir kez yansır ve ikinci kez kırılarak soldan çıkar.",
    steps: ["Kırmızı ışık", "Mor ışık"],
    param: { label: "Giriş yüksekliği, damla yarıçapının yüzdesi", min: 65, max: 94, init: 85, step: 1, unit: "%" },
    h: 334,
    draw: rainbowDiagram,
  }),
  [rainbowRaySolutionTitle]: mk({
    caption: "Kırmızı için hesaplanan en büyük açı ışıklı yayın dış kenarına karşılık gelir.",
    alt: "Su damlasında iki kırılma ve bir yansıma. Kırmızı yayın gözlemci için açı yarıçapı yaklaşık 42 derece. Açı Güneş’in karşı yönünden ölçülüyor.",
    h: 334,
    draw: () => rainbowDiagram(100 * rainbowPeak(rainbowIndices[0].index).height, 0),
  }),
};
