import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const rootTypeQuestionId = "f023-bio-bitki-kok-anatomisi-2";

type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Diagram["segments"]>[number];
const soil: Segment = { from: [24, 65], to: [408, 65], dashed: true };
const baseA: Segment = { from: [107, 42], to: [107, 65] };
const baseB: Segment = { from: [320, 42], to: [320, 65] };
const labelA = { at: [107, 26], text: "A", anchor: "middle" } as const;
const labelB = { at: [320, 26], text: "B", anchor: "middle" } as const;
const mainB: Segment = { from: [320, 65], to: [320, 192], emphasis: true };
const rootsA: Segment[] = [
  { from: [100, 65], to: [57, 155] }, { from: [102, 65], to: [76, 177] },
  { from: [106, 65], to: [100, 181] }, { from: [109, 65], to: [117, 173] },
  { from: [113, 65], to: [141, 174] }, { from: [116, 65], to: [159, 156] },
];
const sideRootsB: Segment[] = [
  { from: [320, 94], to: [278, 120] }, { from: [320, 115], to: [365, 143] },
  { from: [320, 137], to: [286, 161] }, { from: [320, 159], to: [352, 180] },
];
const given: Diagram = {
  kind: "geometry", title: "A ve B’nin kök düzeni",
  alt: "A’da gövde tabanından altı benzer ince kök çıkıyor. B’de gövdenin altında çizgisi kalın bir ana kök ve bu eksene bağlı dört ince yan kök var.",
  caption: null,
  viewBox: [0, -28, 432, 244],
  labels: [labelA, labelB],
  segments: [soil, baseA, baseB, ...rootsA, mainB, ...sideRootsB],
};

export const rootTypeQuestionFigures = {
  figure: given,
  hintFigure: {
    ...given,
    title: "Köklerin başlangıç noktalarını izle",
    alt: "Halka A ve B’de her gövdenin kökle birleştiği yeri işaretler. A ve B’deki kök çizgileri kökteki şekille aynıdır.",
    circles: [{ center: [107, 65], radius: 16 }, { center: [320, 65], radius: 16 }],
    caption: "Önce her kökün hangi yapıya bağlandığını bul. Sonra çizgilerin kalınlığını karşılaştır.",
  },
  stepFigures: [
    {
      ...given, title: "A’nın benzer kalınlıktaki kökleri",
      alt: "Sol tarafta A’nın gövde tabanına bağlanan altı ince kökü vurgulanıyor.",
      segments: [soil, baseA, ...rootsA.map(root => ({ ...root, emphasis: true }))],
      labels: [labelA],
      caption: "Altı kök doğrudan gövde tabanına bağlanır. Bir kök diğerlerinden belirgin biçimde kalın görünmez.",
    },
    {
      ...given, title: "B’nin ana ekseni ve yan kökleri",
      alt: "Sağ tarafta B’nin kalın orta ekseni ve ona dört farklı noktadan bağlanan ince yan kökler görülüyor.",
      segments: [soil, baseB, mainB, ...sideRootsB], labels: [labelB],
      caption: "İnce kökler bu kez gövdeden doğrudan çıkmaz. Belirgin ana köke bağlanır.",
    },
    {
      kind: "table", title: "Kök düzenlerinin adları",
      alt: "A gövde tabanında benzer kökleri olan saçak köktür. B baskın ana ekseni olan kazık köktür.",
      headers: ["Bitki", "Ayırt edici özellik", "Kök düzeni"],
      rows: [["A", "Gövde tabanından çıkan benzer kökler", "Saçak kök"], ["B", "Kalın ana kök ve ince yan kökler", "Kazık kök"]],
    },
  ],
} satisfies { figure: Diagram; hintFigure: Diagram; stepFigures: SourceQuestionFigureSpec[] };
