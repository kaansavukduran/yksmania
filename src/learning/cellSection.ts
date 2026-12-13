import type { WorkedExample } from "./guides/types";

export const cellSectionTitle = "DNA’yı hangi sınır çevreliyor?";
export const features = {
  membrane: [
    "Hücre zarı",
    "İki hücrenin de dış sınırında hücre zarı var. Madde geçişini düzenler. Bakterinin duvarı bu kesitte gösterilmiyor.",
  ],
  ribosome: [
    "Ribozom",
    "Küçük tanecikler her iki hücrede de protein üretir. Ribozom zarsızdır. Tek başına hücre tipini göstermez.",
  ],
  dna: [
    "DNA",
    "Bakteride ana DNA sitoplazmanın nükleoit bölgesinde. Hayvan hücresinde kromozomların DNA’sı çekirdeğin içinde. İkisinde de kalıtsal bilgi var.",
  ],
  envelope: [
    "Çekirdek zarı",
    "Bakteride DNA’yı çevreleyen bir çekirdek zarı yok. Tipik hayvan hücresinde çift zarlı çekirdek, kromozomları sitoplazmadan ayırır.",
  ],
} as const;
export type Feature = keyof typeof features;
export const featureIds = Object.keys(features) as Feature[];
export type Point = readonly [number, number, number];
export const grains: Point[] = [
  [-66, -26, 2],
  [-57, 27, 6],
  [-37, -48, 6],
  [39, 35, 9],
  [64, -16, 4],
  [52, -36, 2],
  [68, 12, 6],
  [-11, 52, 5],
  [-40, 39, 2],
  [14, -51, 4],
];

// Orthographic projection of a round cutaway. The slicing plane is z = 0.
// Separation is a teaching aid, not a phase of the cell cycle.
export function project([x, y, z]: Point, degrees: number) {
  const a = (degrees * Math.PI) / 180;
  const depth = x * Math.sin(a) + y * Math.cos(a);
  return [
    120 + x * Math.cos(a) - y * Math.sin(a),
    145 + depth * 0.62 - z * Math.sqrt(1 - 0.62 ** 2),
  ] as const;
}
export function geometry(animal: boolean, angle: number, separation: number) {
  const lift = separation / 100;
  const core = animal ? -12 : 0;
  const dna = Array.from({ length: 241 }, (_, i) => {
    const t = (2 * Math.PI * i) / 240;
    const radius = (animal ? 12 : 25) + 4 * Math.sin(7 * t);
    return project(
      [
        core + radius * Math.cos(3 * t),
        radius * Math.sin(2 * t),
        8 + lift * 121 + 2 * Math.cos(5 * t),
      ],
      angle,
    );
  });
  return {
    dna,
    grains: grains.map(([x, y, z]) => project([x, y, z + lift * 36], angle)),
    nucleus: animal ? project([core, 0, 4 + lift * 52], angle) : null,
    center: project([core, 0, 8 + lift * 121], angle),
  };
}
const example: WorkedExample = {
  title: "Hangi gözlem ikisini ayırır?",
  prompt:
    "Bir bakteriyle çekirdekli bir yanak hücresinin etiketleri karıştı. İki örnekte de DNA ve ribozom var. X örneğinde ana DNA bir çekirdek zarıyla çevrili. X hangisi?",
  strategy:
    "Ortaktaki özellikleri bir kenara ayırıp DNA’nın bulunduğu bölmeye bak.",
  steps: [
    {
      label: "Ortakları bul",
      explanation:
        "DNA ve ribozom her iki örnekte de var. Bu iki bulgu seçim yaptırmaz.",
    },
    {
      label: "İç sınırı izle",
      explanation:
        "Bakteride çekirdek zarı bulunmaz. X’teki zar hücrenin dış sınırının içinde ve ana DNA’yı çevreliyor.",
    },
  ],
  answer: "X, yanak hücresidir.",
  check:
    "Diğer örnekte çekirdek zarı olmasa da DNA ve protein üretimi bulunabilir.",
  pitfall: "Hücre zarını çekirdek zarı sanmak. Hücre zarı iki örnekte de var.",
};
export const cellSectionSupplement = {
  title: cellSectionTitle,
  figureTitle: cellSectionTitle,
  appendSection: true as const,
  examples: [example],
  paragraphs: [
    "Hücre canlıların temel yapı ve işlev birimidir. Bir canlı tek hücreden de oluşabilir. Yeni hücreler var olan hücrelerin bölünmesiyle oluşur.",
    "Prokaryot hücrelerde zarla çevrili çekirdek bulunmaz. Bakteriler ve arkeler bu gruptadır. Ökaryot canlılara hayvanlar, bitkiler, mantarlar ve protistler örnektir.",
    "Kesitte önce dış sınırı bul. Ardından DNA’nın hemen çevresinde ikinci bir bölme ara. Olgun insan alyuvarı gelişirken çekirdeğini kaybeder. Tek bir özelleşmiş hücrede çekirdeği görememek, canlıyı prokaryot saymaya yetmez.",
  ],
  summary:
    "Bakteri ve tipik hayvan hücresinde hücre zarı, sitoplazma, ribozom ve DNA ortaktır. Bakteride ana DNA nükleoit bölgesindedir. Hayvan hücresinde çekirdek zarı kromozomları sitoplazmadan ayırır.",
};
