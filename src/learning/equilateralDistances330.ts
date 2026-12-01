import { dist, fmt, foot, poly, pt, right, seg, ticks, v, type FigureDef } from "./sectionFigures/figureKit";

export const equilateralDistancesTitle = "İç noktadan kenarlara üç dik uzaklığı topla";

const side = 12;
const height = (side * Math.sqrt(3)) / 2;
const vertices = [v(-side / 2, 0), v(side / 2, 0), v(0, height)] as const;
const heights = [1 / 3, 1 / 2, 2 / 3] as const;
const sides = [
  { start: vertices[0], end: vertices[1], name: "AB", tone: "a" },
  { start: vertices[1], end: vertices[2], name: "BC", tone: "b" },
  { start: vertices[2], end: vertices[0], name: "CA", tone: "c" },
] as const;

export const equilateralDistancesFigure: FigureDef = {
  caption: "P’yi sağa veya sola taşı. Üç dik uzaklıktan biri artarken bir diğeri azalabilir. Üç eş tabanın oluşturduğu küçük üçgenlerin alanları her konumda bütün üçgeni verir.",
  alt: "ABC eşkenar üçgeninin içinde P var. P’den AB, BC ve CA kenarlarına üç dikme iniyor. Her kenar, P ile birlikte küçük bir üçgenin tabanını oluşturuyor. Uzaklıklar ve toplamları şeklin altında okunur.",
  param: { label: "P’nin yatay konumu (%)", min: -75, max: 75, step: 5, init: 50 },
  steps: ["Alt bölgede", "Ortada", "Üst bölgede"],
  draw: (offset, step) => {
    const proportion = heights[step] ?? heights[0];
    const x = (offset / 100) * (side / 2) * (1 - proportion);
    const point = v(x, height * proportion);
    const measurements = sides.map(({ start, end, name, tone }) => {
      const projection = foot(point, start, end);
      return { start, end, name, tone, projection, length: dist(point, projection) };
    });
    const total = measurements.reduce((sum, { length }) => sum + length, 0);
    return {
      els: [
        ...sides.map(({ start, end, tone }) => poly([point, start, end], { tone, fill: tone, thin: true })),
        poly([...vertices]),
        ...sides.map(({ start, end }) => ticks(start, end, 1)),
        ...measurements.flatMap(({ projection, end, tone }) => [
          seg(point, projection, { tone, bold: true }),
          right(projection, point, end, tone),
        ]),
        pt(vertices[0], "A", "sw"),
        pt(vertices[1], "B", "se"),
        pt(vertices[2], "C", "n"),
        pt(point, "P", "n"),
      ],
      readout: [
        measurements.map(({ name, length }) => `${name} ≈ ${fmt(length, 2)} cm`).join(" · "),
        `Uzaklıkların toplamı ≈ ${fmt(total, 2)} cm. Üçgenin yüksekliği 6√3 cm.`,
      ],
    };
  },
};

export const equilateralDistancesSupplement = {
  title: equilateralDistancesTitle,
  figureTitle: equilateralDistancesTitle,
  appendSection: true,
  paragraphs: [
    "ABC eşkenar üçgeninin içindeki bir P noktasını üç köşeye bağla. Böylece bütün alan PAB, PBC ve PCA alanlarına ayrılır. Bu üç küçük üçgenin tabanları AB, BC ve CA’dır. P’den kenarlara inen dikmeler, bu küçük üçgenlerin yükseklikleridir.",
    "Her kenar a uzunluğunda, ABC’nin yüksekliği h olsun. Küçük alanların toplamı a·d₁/2 + a·d₂/2 + a·d₃/2, büyük alan a·h/2’dir. Ortak a/2 çarpanını sadeleştirince d₁ + d₂ + d₃ = h kalır. P iç bölgede yer değiştirse de büyük alan ve üç taban uzunluğu sabittir.",
    "Üçgen eşkenar değilse her küçük alan kendi kenarıyla çarpılır. Kenar uzunlukları farklıyken aynı sadeleştirmeyi yapamazsın. P dış bölgedeyse üç küçük alanın toplamı da bu şekilde bütün üçgenin alanını vermez.",
  ],
  summary: "Eşkenar üçgenin içindeki P için üç dik uzaklığın toplamı üçgenin yüksekliğidir. Ortak kenar uzunluğu, küçük üçgenlerin alanları toplandığında sadeleşir.",
  examples: [{
    title: "İki uzaklıktan üçüncüyü bul",
    prompt: "12 cm kenarlı eşkenar üçgenin içinde P var. P’nin AB’ye dik uzaklığı 2√3 cm, BC’ye dik uzaklığı √3 cm. CA’ya dik uzaklığı kaç santimetredir?",
    strategy: "Önce bütün üçgenin yüksekliğini hesapla. Bu değer, üç dik uzaklığın toplamıdır.",
    steps: [
      { label: "Yüksekliği bul", explanation: "Tepe yüksekliği, 12 cm’lik tabanı iki 6 cm parçaya ayırır.", expression: "h² = 12² − 6² = 108, dolayısıyla h = 6√3 cm." },
      { label: "Bilinenleri toplamdan çıkar", explanation: "Üç küçük alanın eş tabanlara dayanması, uzunlukların doğrudan toplanmasını sağlar.", expression: "d = 6√3 − 2√3 − √3 = 3√3 cm.", figureTitle: equilateralDistancesTitle },
    ],
    answer: "3√3 cm.",
    check: "Çizimde alt bölgede yatay konum %50 iken üç uzaklığı oku. 3,46 + 1,73 + 5,20 ≈ 10,39 cm.",
    pitfall: "3√3 değerini yaklaşık uzunlukların her birini ayrı yuvarlayıp çıkararak tam değer diye yazmak.",
  }],
} satisfies { title: string; figureTitle: string; appendSection: true; paragraphs: string[]; summary: string; examples: readonly import("./guides/types").WorkedExample[] };
