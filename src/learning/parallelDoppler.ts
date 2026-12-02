import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, seg, txt, v, vec, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const parallelDopplerTitle = "Aynı yönde giderken araçların aralığı";
export const parallelDopplerExampleTitle = "Hangi sürücü daha tiz duyar?";

const sourceSpeed = 72;
const cases = [
  { name: "Arkadaki hızlı sürücü", side: -1, speed: 90 },
  { name: "Öndeki yavaş sürücü", side: 1, speed: 60 },
  { name: "Öndeki eşit hızlı sürücü", side: 1, speed: 72 },
  { name: "Öndeki hızlı sürücü", side: 1, speed: 84 },
  { name: "Arkadaki yavaş sürücü", side: -1, speed: 54 },
] as const;

export function parallelDoppler(side: -1 | 1, speed: number) {
  const distanceChange = side * (speed - sourceSpeed);
  if (distanceChange < 0) return { distance: "Daralır", pitch: "Tizleşir" } as const;
  if (distanceChange > 0) return { distance: "Açılır", pitch: "Kalınlaşır" } as const;
  return { distance: "Sabit kalır", pitch: "Değişmez" } as const;
}

function vehicle(position: number, lane: number, speed: number, name: string, tone: Tone) {
  const halfWidth = 1.5;
  return [
    poly([v(position - halfWidth, lane - 0.4), v(position + halfWidth, lane - 0.4), v(position + halfWidth, lane + 0.4), v(position - halfWidth, lane + 0.4)], { tone, thin: true }),
    txt(v(position, lane), name, "c", { tone: "ink", bold: true }),
    vec(v(position + halfWidth + 0.12, lane), v(position + halfWidth + 0.12 + speed / 45, lane), { tone, thin: true }),
    txt(v(position, lane - 0.48), `${speed} km/sa`, "s", { small: true, tone: "ink" }),
  ];
}

export const parallelDopplerFigure: FigureDef = {
  caption: "İleri ile sürücüyü değiştir. Oklar hareket yönünü ve hız farkını gösterir. Araçlar yan yana gelmeden önce aralığın daralıp daralmadığını izle.",
  alt: "İki paralel şeritte sağa giden bir ses kaynağı ve bir dinleyici. Dinleyici kaynağın önünde veya arkasında gösteriliyor. Hızlar iki aracın altında yazılı.",
  steps: cases.map(({ name }) => name),
  draw: (_, step) => {
    const { side, speed } = cases[step];
    const { distance, pitch } = parallelDoppler(side, speed);
    return {
      els: [
        seg(v(-6, 0), v(7, 0), { tone: "muted", thin: true, dash: true }),
        ...vehicle(0, 1.55, sourceSpeed, "Servis", "b"),
        ...vehicle(3.2 * side, -1, speed, "Sürücü", "c"),
      ],
      readout: [`Araçların aralığı ${distance.toLocaleLowerCase("tr")}.`, `Duyulan ses ${pitch.toLocaleLowerCase("tr")}.`],
    };
  },
};

const example: WorkedExample = {
  title: parallelDopplerExampleTitle,
  prompt: "Sesli uyarı veren servis sağa 72 km/sa gidiyor. Arkasında aynı yönde 90 km/sa giden bir araç, önünde 60 km/sa giden başka bir araç var. Araçlar yan yana gelmeden önce hangi sürücüler daha tiz duyar?",
  strategy: "Her sürücünün yerini işaretle. Hızları kıyaslayıp iki araç arasındaki aralığın daralıp daralmadığını söyle.",
  steps: [
    { label: "Arkadan gelen aracı incele", explanation: "Arkadaki araç daha hızlı olduğundan servise yetişir. Aralık daralır, duyduğu ses tizleşir.", figureTitle: parallelDopplerTitle },
    { label: "Öndeki aracı incele", explanation: "Servis öndeki yavaş araca yetişir. Bu aralık da daralır ve öndeki sürücü daha tiz duyar.", figureTitle: parallelDopplerTitle },
    { label: "Karşı durumları dene", explanation: "Aynı hızla giden araçlar aralığı değiştirmez. Öndeki araç daha hızlıysa aralık açılır, duyulan ses kalınlaşır.", figureTitle: parallelDopplerTitle },
  ],
  answer: "İki sürücü de daha tiz duyar. İki aralık da daralır.",
  check: "Arkadaki aracı 54 km/sa durumunda aç. Servis ondan uzaklaşır ve ses kalınlaşır.",
  pitfall: "Yalnız ‘önde’ ya da ‘arkada’ bilgisiyle karar vermek. Hızların karşılaştırması da gerekir.",
};

export const parallelDopplerSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: parallelDopplerTitle,
  figureTitle: parallelDopplerTitle,
  paragraphs: [
    "İki araç da aynı yönde giderken aralarındaki açıklık yine değişebilir. Hangisinin önde olduğunu belirle. Arkadaki araç daha hızlıysa açıklık daralır, öndeki daha hızlıysa açılır.",
    "Durgun havada ve karşılaşmadan önce aralık daralınca gözlemci ses cepheleriyle daha sık karşılaşır. Aralık açılınca daha seyrek karşılaşır. Aynı doğrultuda aynı hızla giderlerse gözlemcinin duyduğu frekans değişmez.",
  ],
  table: {
    headers: ["Durum", "Aralık", "Duyulan ses"],
    rows: cases.map(({ name, side, speed }) => {
      const observation = parallelDoppler(side, speed);
      return [name, observation.distance, observation.pitch];
    }),
    layout: "table",
  },
  summary: "Aynı yönde giden iki araçta önce hangisinin önde olduğuna bak. Kapanan aralık tiz, açılan aralık kalın sesle eşleşir.",
  appendSection: true,
  examples: [example],
};
