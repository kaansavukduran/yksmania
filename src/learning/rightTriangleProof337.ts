import { fmt, poly, pt, right, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";
import { geometry031Right } from "./geometryFoundation031Model";
import type { GuideSection, WorkedExample } from "./guides/types";

export const projectionFigureTitle = "Dikme ayağını koordinat düzleminde bul";
export const rearrangementFigureTitle = "Dört dik üçgenden Pisagor bağıntısı";

const point = ({ x, y }: { x: number; y: number }) => v(x, y);

export const projectionFigure: FigureDef = {
  caption: "Yatay ve düşey eksenlerin birimi aynı. Izgara çizgileri 2 birim aralıklıdır. Yükseklik, A’dan BC’ye dik inen doğru parçasıdır. H’nin koordinatları, BH ile HC’nin uzunluklarından farklı bilgi verir.",
  alt: "A orijinde, B yatay eksende, C düşey eksende. Eş aralıklı koordinat ızgarasında A’dan hipotenüse inen dikme ve H’nin eksenlere izdüşümleri gösterilir.",
  param: { label: "AC uzunluğu", min: 4, max: 12, step: 1, init: 8, unit: " br" },
  draw: (ac) => {
    const model = geometry031Right(6, ac);
    const [A, B, C, H] = [model.A, model.B, model.C, model.H].map(point);
    const els: El[] = [
      ...[2, 4, 6].map((x) => seg(v(x, 0), v(x, 12), { tone: "muted", thin: true })),
      ...[2, 4, 6, 8, 10, 12].map((y) => seg(v(0, y), v(6, y), { tone: "muted", thin: true })),
      vec(A, v(7, 0)),
      vec(A, v(0, 13)),
      txt(v(7.1, 0), "x", "e"),
      txt(v(0, 13), "y", "n"),
      poly([A, B, C], { tone: "ink", bold: true }),
      seg(A, H, { tone: "a", bold: true }),
      right(A, B, C),
      right(H, B, A),
      seg(H, v(H[0], 0), { tone: "c", dash: true, thin: true }),
      seg(H, v(0, H[1]), { tone: "c", dash: true, thin: true }),
      pt(A, "A", "sw"),
      pt(B, "B", "s"),
      pt(C, "C", "w"),
      pt(H, "H", "ne", "a"),
      txt(v(-0.9, -0.7), "", "c"),
      txt(v(7.9, 13.8), "", "c"),
    ];
    return {
      els,
      readout: [
        `A(0; 0), B(6; 0), C(0; ${ac}). H ≈ (${fmt(model.H.x, 2)}; ${fmt(model.H.y, 2)}).`,
        `BC ≈ ${fmt(model.hypotenuse, 2)} br. BH ≈ ${fmt(model.p, 2)} br, HC ≈ ${fmt(model.q, 2)} br, AH ≈ ${fmt(model.height, 2)} br.`,
        `Alan: 6 · ${ac} ÷ 2 = ${3 * ac} br². Hipotenüsü taban seçince aynı alandan AH = 6 · ${ac} ÷ BC bulunur.`,
      ],
    };
  },
};

export const rearrangementFigure: FigureDef = {
  caption: "Büyük kareye dört eş dik üçgen yerleştir. Ortada kalan dört kenarı hipotenüsler oluşturur. Komşu iki dar açının toplamı 90° olduğundan iç bölgenin açıları diktir. Alanı iki yoldan hesaplayarak Pisagor bağıntısını kur.",
  alt: "Büyük karenin dört köşesindeki eş dik üçgenler ortada dönük bir kare bırakıyor. İç karenin kenarları, dört üçgenin hipotenüsleri. Üç adım dış kareyi, üçgenleri ve iç kareyi sırayla gösterir.",
  steps: ["Dış kareyi kur", "Dört eş üçgeni yerleştir", "İç karenin alanını bul"],
  param: { label: "İkinci dik kenar", min: 4, max: 12, step: 1, init: 8, unit: " br" },
  draw: (b, step) => {
    const a = 6;
    const side = a + b;
    const outer = [v(0, 0), v(side, 0), v(side, side), v(0, side)];
    const inner = [v(a, 0), v(side, a), v(b, side), v(0, b)];
    const els: El[] = [
      poly(outer, { tone: "ink", bold: true }),
      txt(v(a / 2, 0), "a", "s"),
      txt(v(a + b / 2, 0), "b", "s"),
      txt(v(side / 2, side), `a + b = ${side}`, "n"),
      txt(v(-1.1, -1.4), "", "c"),
      txt(v(side + 1.1, side + 1.4), "", "c"),
    ];
    if (step >= 1) {
      for (const [index, vertex] of outer.entries()) {
        els.push(poly([vertex, inner[index], inner[(index + 3) % 4]], { tone: "b", fill: "b" }));
      }
    }
    if (step === 2) {
      els.push(
        poly(inner, { tone: "a", fill: "a", bold: true }),
        right(inner[0], inner[1], inner[3]),
        txt(v(side / 2, side / 2), "c²", "c", { tone: "a", bold: true }),
      );
    }
    return {
      els,
      readout: [
        [`Dış kare: (${a} + ${b})² = ${side ** 2} br².`],
        [`Her köşe üçgeni: ${a} · ${b} ÷ 2 = ${a * b / 2} br². Dördü toplam ${2 * a * b} br².`],
        [`İç kare: (${a} + ${b})² − 2 · ${a} · ${b} = ${a * a + b * b} br².`, `Genel olarak c² = (a + b)² − 2ab = a² + b².`],
      ][step],
    };
  },
};

const example = geometry031Right(6, 8);
const projectionExample: WorkedExample = {
  title: "Dikme ayağının koordinatlarını ve yüksekliği ayır",
  prompt: "A(0; 0), B(6; 0), C(0; 8) olsun. A’dan BC’ye inen dikmenin ayağı H ve yüksekliğin uzunluğu nedir?",
  strategy: "Hipotenüsün uzunluğunu bul. H’nin yerini B’den C’ye giden eş ilerleme oranıyla hesapla. Sonra yüksekliği alandan denetle.",
  steps: [
    { label: "Hipotenüsü bul", explanation: "Dik kenarlar 6 ve 8 olduğundan BC = √(36 + 64) = 10 birim." },
    { label: "H’yi BC üzerinde bul", explanation: "AB² = BC · BH, yani BH = 3,6 birim. H, B’den C’ye yolun 3,6 ÷ 10 = 0,36’sı kadar ileridedir.", expression: "x = 6 + 0,36 · (0 − 6) = 3,84. y = 0 + 0,36 · (8 − 0) = 2,88.", figureTitle: projectionFigureTitle },
    { label: "Alanla yüksekliği denetle", explanation: "Alan 6 · 8 ÷ 2 = 24 birimkare. Tabanı BC seçince taban değişir ve alan aynı kalır.", expression: "10 · AH ÷ 2 = 24. AH = 4,8 birim." },
  ],
  answer: `H(${fmt(example.H.x, 2)}; ${fmt(example.H.y, 2)}), AH = ${fmt(example.height, 2)} birim.`,
  check: "B’den C’ye yön (−6; 8). H’nin bileşenleri ile iç çarpımı −6 · 3,84 + 8 · 2,88 = 0. Bu yüzden AH, BC’ye diktir.",
  pitfall: "H’nin x koordinatını BH veya AH uzunluğu yerine yazma. Bunlar farklı niceliklerdir.",
};

const projectionTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Aranan", "Nereden okunur?", "6 ve 8 örneği"],
  rows: [
    ["H’nin yeri", "H’nin iki eksene izdüşümü", `(${fmt(example.H.x, 2)}; ${fmt(example.H.y, 2)})`],
    ["BH ve HC", "BC üzerinde kalan iki uzunluk", `${fmt(example.p, 2)} ve ${fmt(example.q, 2)} birim`],
    ["AH", "A ile H arasındaki dikme", `${fmt(example.height, 2)} birim`],
  ],
};

export const rightTriangleProofSupplements = [
  {
    title: projectionFigureTitle,
    figureTitle: projectionFigureTitle,
    paragraphs: [
      "A’yı orijine, B’yi yatay ve C’yi düşey eksene yerleştir. A’dan BC’ye inen dikmenin ayağı H, hipotenüs üzerindeki bir noktadır. H’nin yatay ve düşey koordinatları ayrı okunur. H, B’den C’ye BH/BC oranında ileridedir. Yatay ve düşey değişime aynı oranı uygula.",
      "Üçgenin alanını iki yoldan yaz. Dik kenarlar taban ve yükseklik olabilir. Hipotenüsü taban alınca yükseklik AH olur. Bu nedenle AB · AC = BC · AH. Eksenler aynı aralıkla çizildiğinden diklik ve konum birlikte okunabilir.",
    ],
    summary: "H’nin yeri iki koordinatla, AH tek uzunlukla gösterilir. H, B’den C’ye BH/BC oranında ileridedir. Alanı eşitleyince AH = AB · AC ÷ BC.",
    appendSection: true as const,
    table: projectionTable,
    examples: [projectionExample],
  },
  {
    title: rearrangementFigureTitle,
    figureTitle: rearrangementFigureTitle,
    paragraphs: [
      "Kenar uzunluğu a + b olan karenin dört köşesine, dik kenarları a ve b olan birer eş dik üçgen koy. İçte kalan dört kenarın her biri bir üçgenin hipotenüsüdür ve uzunluğu c’dir. Bir kenar birleşiminde iki dar üçgen açısı toplam 90° tutar. Doğru açı 180° olduğundan arada kalan iç açı da 90° olur. İç bölge bir karedir.",
      "Dış karenin alanı (a + b)². Dört dik üçgenin toplam alanı 4 · ab/2 = 2ab. Kalan karenin alanı c² = (a + b)² − 2ab = a² + b². 6 ve 8 için dış alan 196 ve köşe üçgenleri toplam 96 birimkaredir. Ortada 100 birimkare kalır, c = 10 birimdir.",
    ],
    summary: "Dış kareden dört eş dik üçgeni çıkar. Hipotenüslerin oluşturduğu iç karenin alanı (a + b)² − 2ab = a² + b² olur.",
    appendSection: true as const,
  },
];
