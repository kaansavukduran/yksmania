import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, fmt, pol, poly, rad, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const pendulumSpeedTitle = "Sarkaçta yükseklik ve sürati birlikte oku";
export const pendulumSpeedExampleTitle = "Dört konumda sarkacın sürati";

const length = 1;
const gravity = 10;
const radius = length * 4;
const pivot = v(0, 0);
const positions = ["P · Sol uç", "Q · Ara nokta", "R · Denge", "S · Sağ uç"];

export function pendulumSpeedPositions(amplitude: number) {
  const startHeight = length * (1 - Math.cos(rad(amplitude)));
  return [-amplitude, -amplitude / 2, 0, amplitude].map((angle) => {
    const height = length * (1 - Math.cos(rad(angle)));
    return { angle, height, speed: Math.sqrt(2 * gravity * (startHeight - height)) };
  });
}

export const pendulumSpeedFigure: FigureDef = {
  caption: "Sürgü başlangıç açısını değiştirir. İleri düğmesi aynı salınımın dört konumunu gösterir. Hava direnci yok, ip 1 m ve yer çekimi ivmesi 10 m/s².",
  alt: "Sarkaç üstte sabit bir noktaya bağlı. Sol uçtan sağ uca yay çiziyor. Kesikli düşey çizgi en alttaki denge noktasını gösteriyor. Seçili konumda ipin açısı, dengeye göre yükseklik ve sürat yazılı.",
  param: { label: "Açısal genlik", min: 12, max: 36, step: 1, init: 24, unit: "°" },
  steps: positions,
  draw: (amplitude, step) => {
    const states = pendulumSpeedPositions(amplitude);
    const { angle, height, speed } = states[step];
    const bob = pol(radius, angle - 90);
    const arc = Array.from({ length: 41 }, (_, index) => pol(radius, -90 - amplitude + 2 * amplitude * index / 40));
    return {
      els: [
        poly(arc, { tone: "muted", open: true, smooth: true }),
        seg(pivot, v(0, -radius), { tone: "muted", dash: true }),
        seg(pivot, bob, { tone: "ink", bold: true }),
        ball(pivot, 0.07, "ink"),
        ...states.map(({ angle: at }, index) => ball(pol(radius, at - 90), index === step ? 0.12 : 0.045, index === step ? "a" : "muted")),
        txt(v(0, 0.05), "Askı noktası", "n", { tone: "ink" }),
        txt(v(0, -radius - 0.14), positions[step], "s", { tone: "ink", bold: true }),
      ],
      readout: [
        `Açı ${fmt(angle, 1).replace("-", "−")}°. Dengeye göre yükseklik ${fmt(height, 3)} m.`,
        `Sürat ${fmt(speed, 2)} m/s.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: pendulumSpeedExampleTitle,
  prompt: "Sürtünmesiz 1 m sarkaç 24°’lik P konumundan durgun bırakılıyor. Q dengeyle P arasındaki 12° konumu, R denge, S karşı uç. Yer çekimi ivmesi 10 m/s². Süratleri sırala ve denge süratini bul.",
  strategy: "Yüksekliği denge noktasından ölç. Başlangıç yüksekliğinden ne kadar düşüldüğünü bul.",
  steps: [
    { label: "Uçları belirle", explanation: "P ve S aynı yüksekliktedir ve iki dönüş noktasında da sürat sıfırdır.", figureTitle: pendulumSpeedTitle },
    { label: "Q ve R’nin yüksekliklerini karşılaştır", explanation: "Q’da ip düşeyle 12° yapar. R’de düşeydir ve kütle en alttadır. R’deki düşüş daha büyük olduğundan sürat daha büyüktür.", figureTitle: pendulumSpeedTitle },
    { label: "Enerjiden denge süratini hesapla", explanation: "Başlangıç yüksekliği 1 × (1 − cos 24°) ≈ 0,0865 m. R’de v = √(2 × 10 × 0,0865) ≈ 1,31 m/s.", figureTitle: pendulumSpeedTitle },
  ],
  answer: "R > Q > P = S. R’de sürat yaklaşık 1,31 m/s.",
  check: "Denge yüksekliği sıfırdır. Uçlarda başlangıç yüksekliği aynen geri gelir ve hız tekrar sıfır olur.",
  pitfall: "Denge konumunda teğetsel geri çağırıcı bileşenin sıfır olması cismin durduğunu göstermez.",
};

export const pendulumSpeedSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: pendulumSpeedTitle,
  figureTitle: pendulumSpeedTitle,
  paragraphs: [
    "İpin uzunluğu L, düşeyle yaptığı işaretli açı θ olsun. Açı θ iken askı noktasından düşey uzaklık L cos θ, denge noktasına göre yükseklik h = L(1 − cos θ) olur.",
    "Sarkaç uçta durgun bırakılırsa başlangıç enerjisi mghₘₐₓ olur. Sürtünme yokken v² = 2g(hₘₐₓ − h). Eşit yükseklikte sürat eşittir. Hareket yönünü belirlemek için hangi geçişte olduğuna bak.",
    "Enerji hesabı küçük açı kabulüne dayanmaz. T ≈ 2π√(L/g) periyot bağıntısı ise küçük açılı salınım için yaklaşık sonuç verir.",
  ],
  table: {
    headers: ["Konum", "Yükseklik", "Sürat"],
    rows: [["İki uç", "En büyük", "Sıfır"], ["Aradaki konum", "Uç ile denge arasında", "Ara değer"], ["Denge", "En küçük", "En büyük"]],
    layout: "table",
  },
  summary: "İdeal sarkaç eşit yükseklikten eşit süratle geçer. Dönüşlerde sürat sıfırdır ve dengede en büyüktür.",
  appendSection: true,
  examples: [example],
};
