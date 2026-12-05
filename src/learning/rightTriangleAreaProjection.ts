import { dim, fmt, poly, pt, right, seg, v, type FigureDef } from "./sectionFigures/figureKit";

export const projectionLengthsTitle = "İzdüşümlerden kenarları ve alanı bul";
export const twoAreaBasesTitle = "Aynı dik üçgenin alanını iki tabanla bul";

function rightTriangle(p: number, q: number) {
  const c = p + q;
  const h = Math.sqrt(p * q);
  const a = Math.sqrt(p * c);
  const b = Math.sqrt(q * c);
  const A = v(p, h), B = v(0, 0), C = v(c, 0), H = v(p, 0);
  const elements = [
    poly([A, B, C], { fill: "a" }), right(A, B, C), seg(A, H, { tone: "b", dash: true }),
    right(H, A, C), pt(A, "A", "n"), pt(B, "B", "w"), pt(C, "C", "e"), pt(H, "H", "s", "b"),
  ];
  return { A, B, C, H, a, b, c, h, area: c * h / 2, elements };
}

function decimalLength(value: number) {
  const rounded = Math.round(value * 100) / 100;
  return `${Math.abs(value - rounded) > 1e-9 ? "≈" : ""}${fmt(rounded, 2)}`;
}

export const projectionLengthsFigure: FigureDef = {
  caption: "BH’yi değiştir. H, dik köşeden hipotenüse inen dikmenin ayağıdır.",
  alt: "Üstte A dik köşesi, altta hipotenüs BC. A’dan BC’ye inen dikme, tabanı BH ve HC olarak ayırır. Başlangıçta BH 9 ve HC 16 birimdir.",
  param: { label: "BH uzunluğu", min: 4, max: 16, step: 1, init: 9, unit: " br" },
  steps: ["Verilen parçaları tanı", "Dikmeyi hesapla", "Kenarları ve alanı doğrula"],
  draw: (p, step) => {
    const q = 16;
    const { A, B, C, H, a, b, c, h, area, elements } = rightTriangle(p, q);
    return {
      els: [
        ...elements, dim(B, H, String(p), A), dim(H, C, String(q), A),
        ...(step > 0 ? [dim(A, H, decimalLength(h), C, "b")] : []),
        ...(step === 2 ? [dim(A, B, decimalLength(a), C, "a"), dim(A, C, decimalLength(b), B, "a")] : []),
      ],
      readout: [
        [`BH = ${p} ve HC = ${q}. Önce iki parçayı toplayıp BC’yi bul.`],
        [`BC = ${c}. AH² = ${p} · ${q} = ${p * q}. AH uzunluğu ${decimalLength(h)} birimdir.`],
        [`AB² = ${c} · ${p}, AC² = ${c} · ${q}. AB ${decimalLength(a)}, AC ${decimalLength(b)} birimdir.`,
          `Alan = BC · AH / 2. İki dik kenarla da aynı değer bulunur. Alan ${decimalLength(area)} birim².`],
      ][step],
    };
  },
};

export const twoAreaBasesFigure: FigureDef = {
  caption: "Bir dik kenarı değiştir. Önce dik kenarları, sonra hipotenüs ile ona dik yüksekliği kullan.",
  alt: "A köşesi dik olan ABC üçgeninde AB ve AC dik kenarlardır. İkinci adımda BC tabanının ve A’dan BC’ye inen AH dikmesinin ölçüleri açılır.",
  param: { label: "AB uzunluğu", min: 5, max: 9, step: 4, init: 9, unit: " br" },
  steps: ["Dik kenarlarla alan", "Hipotenüsle aynı alan"],
  draw: (a, step) => {
    const b = 12;
    const c = Math.hypot(a, b);
    const { A, B, C, H, h, elements } = rightTriangle(a * a / c, b * b / c);
    const area = a * b / 2;
    return {
      els: [
        ...elements,
        ...(step === 0 ? [dim(A, B, String(a), C, "a"), dim(A, C, String(b), B, "a")]
          : [dim(B, C, String(c), A, "a"), dim(A, H, decimalLength(h), C, "b")]),
      ],
      readout: step === 0 ? [`Alan = ${a} · ${b} / 2 = ${area} birim².`]
        : [`BC = ${c}. Aynı alan ${c} · AH / 2 = ${area}. Buradan AH uzunluğu ${decimalLength(h)} birimdir.`],
    };
  },
};

export const rightTriangleAreaProjectionSupplements = [
  {
    title: projectionLengthsTitle,
    figureTitle: projectionLengthsTitle,
    appendSection: true as const,
    workedStep: { title: "İzdüşümlerden bütün kenarlara", index: 1 },
    paragraphs: [
      "Dik köşeden hipotenüse inen dikmenin uzunluğuna h de. Hipotenüs h değil, dikme ayağının ayırdığı p ve q parçalarının toplamıdır. Küçük üçgenlerin benzerliğinden h² = p · q çıkar.",
      "BH = 9 ve HC = 16 için BC = 25, AH = 12. AB için 25 · 9’un, AC için 25 · 16’nın karekökünü al. 15 ve 20 dik kenarları alanı 150 birim² verir.",
    ],
    summary: "Hipotenüs 25, dikme 12, dik kenarlar 15 ve 20 birim. Dik kenarlarla veya hipotenüs tabanıyla alan 150 birim².",
  },
  {
    title: twoAreaBasesTitle,
    figureTitle: twoAreaBasesTitle,
    appendSection: true as const,
    paragraphs: [
      "Alanı hesaplamak için bir taban ve ona dik bir yükseklik seç. Taban olarak bir dik kenarı alırsan diğer dik kenar yüksekliktir. Hipotenüsü taban alırsan dik köşeden ona ayrıca dikme indir.",
    ],
    summary: "Dik kenarlar 9 ve 12 iken alan 54 birim². Taban 15 birimlik hipotenüs olunca yükseklik 36/5 birim.",
    examples: [{
      title: "Dik kenarlardan hipotenüse ait yüksekliği bul",
      prompt: "Dik kenarlar 9 ve 12 birim. Hipotenüse ait yüksekliği iki alan hesabıyla bul.",
      strategy: "Aynı üçgenin bir dik kenarını ve hipotenüsünü sırayla taban seç.",
      steps: [
        { label: "Dik kenarlarla alanı bul", expression: "9 · 12 / 2 = 54", explanation: "İki dik kenar birer taban ve yüksekliktir." },
        { label: "Yeni tabanı tanı", expression: "BC = √(9² + 12²) = 15", explanation: "Hipotenüsün yüksekliği BC’ye dik olmalıdır.", figureTitle: twoAreaBasesTitle },
        { label: "Alanlar eşit olsun", expression: "15 · h / 2 = 54 → h = 108/15 = 36/5", explanation: "Aynı üçgenin alanı, taban değiştirince aynı kalır." },
      ],
      answer: "Hipotenüse ait yükseklik 36/5, yani 7,2 birim.",
      check: "15 · 7,2 / 2 = 54 birim². 9 · 12 / 2 de 54 birim².",
      pitfall: "Hipotenüsü taban alınca doğrudan 9 veya 12’yi onun yüksekliği sanmak.",
    }],
  },
];
