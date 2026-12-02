import { fmt, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const ropeForceSourceTitle = "İp kuvvetinin yönünü dengeyle kontrol et";
export const barPressureSourceTitle = "Üst ve alt yüzey kuvvetlerini ayrı ölç";

const weightPerLitre = 10;
const topRopeWeight = 30;
const topRopeTension = 18;
const lighterWeight = 3;
const lighterVolume = 1;
export const ropeForceSourceStates = [
  { label: "Üst ip · denge", weight: topRopeWeight, buoyancy: topRopeWeight - topRopeTension, signedTension: topRopeTension, litres: (topRopeWeight - topRopeTension) / weightPerLitre, floats: false },
  { label: "Alt ip · denge", weight: lighterWeight, buoyancy: lighterVolume * weightPerLitre, signedTension: lighterWeight - lighterVolume * weightPerLitre, litres: lighterVolume, floats: false },
  { label: "Kesilince · ilk an", weight: lighterWeight, buoyancy: lighterVolume * weightPerLitre, signedTension: 0, litres: lighterVolume, floats: false },
  { label: "Kesilince · son denge", weight: lighterWeight, buoyancy: lighterWeight, signedTension: 0, litres: lighterWeight / weightPerLitre, floats: true },
];

const box = (x: number, y: number, width: number, height: number) =>
  [v(x, y), v(x + width, y), v(x + width, y + height), v(x, y + height)];

function verticalArrow(x: number, y: number, offset: number, label: string, tone: Tone, anchor: "e" | "w" = "e"): El[] {
  const tip = v(x, y + offset);
  return [vec(v(x, y), tip, { tone, bold: true }), txt(tip, label, anchor, { tone, small: true })];
}

export const ropeForceSourceFigure: FigureDef = {
  caption: "İp cisme bağlı olduğu yöne doğru çeker. İp kesilince önce ilk kuvvet farkını, daha sonra yeni yüzme dengesini oku.",
  alt: "Seçili durumda yukarı kaldırma, aşağı ağırlık ve varsa ipin yönü görünür. İlk örnek ağır blok üstten tutulur. Son üç örnek hafif blok alttan bağlıyken ve ip kesildikten sonra incelenir.",
  steps: ropeForceSourceStates.map(({ label }) => label),
  draw: (_, step) => {
    const { weight, buoyancy, signedTension, litres, floats } = ropeForceSourceStates[step];
    const surface = 4.2;
    const height = 1.65 * (weight === topRopeWeight ? 1.2 : 1);
    const bottom = floats ? surface - height * litres : 1.9;
    const middle = bottom + height / 2;
    const lengthPerNewton = 0.08;
    const net = buoyancy + signedTension - weight;
    return {
      els: [
        poly(box(0, 0, 7, surface), { tone: "b", fill: "b", thin: true }),
        poly([v(0, 5.3), v(0, 0), v(7, 0), v(7, 5.3)], { open: true, bold: true }),
        poly(box(2.55, bottom, 1.9, height), { tone: "ink", fill: "muted" }),
        poly(box(2.55, bottom, 1.9, height * (floats ? litres : 1)), { tone: "a", fill: "a", thin: true }),
        ...(signedTension > 0 ? [seg(v(3.5, 6), v(3.5, bottom + height), { tone: "muted", dash: true }), poly(box(3.12, 5.25, 0.76, 1.15), { tone: "c", fill: "c" })] : []),
        ...(signedTension < 0 ? [seg(v(3.5, bottom), v(3.5, 0), { tone: "muted", dash: true })] : []),
        ...verticalArrow(1.25, middle, -weight * lengthPerNewton, "G", "warn", "w"),
        ...verticalArrow(5.5, middle, buoyancy * lengthPerNewton, "Fₖ", "a"),
        ...(signedTension ? verticalArrow(4.65, signedTension > 0 ? bottom + height : bottom, signedTension * lengthPerNewton, "T", "c") : []),
      ],
      readout: [
        `Ağırlık ${weight} N aşağı, kaldırma ${buoyancy} N yukarı. Batan hacim ${fmt(litres)} L.`,
        signedTension ? `İp ${Math.abs(signedTension)} N ${signedTension > 0 ? "yukarı" : "aşağı"} çeker. Net kuvvet 0 N.`
          : net ? `İp yok. ${buoyancy} − ${weight} = ${net} N yukarı, blok ilk anda yükselmeye başlar.`
          : "İp yok. Yüzeyde yeni dengede kaldırma ağırlığa eşit, net kuvvet 0 N.",
      ],
    };
  },
};

const faceArea = 0.01;
const heightMetres = 0.3;
const waterSpecificWeight = 10000;
export function pressureSurfaceForces(topDecimetres: number) {
  const topPressure = waterSpecificWeight * topDecimetres / 10;
  const bottomPressure = topPressure + waterSpecificWeight * heightMetres;
  return {
    topPressure, bottomPressure,
    topForce: topPressure * faceArea,
    bottomForce: bottomPressure * faceArea,
    net: (bottomPressure - topPressure) * faceArea,
  };
}

export const barPressureSourceFigure: FigureDef = {
  caption: "Prizmayı daha derine indir. Üst yüzeyi aşağı, alt yüzeyi yukarı iten iki basınç kuvveti birlikte büyür.",
  alt: "Aynı boy dik prizma suda tamamen batık. Üst yüzeyde aşağı, alt yüzeyde yukarı birer kuvvet oku var. Kaydırıcı üst yüzey derinliğini değiştirir. Yatay yüzeylerin alanı eşit.",
  param: { label: "Üst yüzey derinliği", min: 2, max: 5, step: 1, init: 2, unit: " dm" },
  draw: (depth) => {
    const { topPressure, bottomPressure, topForce, bottomForce, net } = pressureSurfaceForces(depth);
    const surface = 10;
    const top = surface - depth * 0.85;
    const bottom = top - 3 * 0.85;
    const lengthPerNewton = 0.028;
    return {
      els: [
        poly(box(0, 0, 7, surface), { tone: "b", fill: "b", thin: true }),
        poly([v(0, 10.5), v(0, 0), v(7, 0), v(7, 10.5)], { open: true, bold: true }),
        poly(box(2.45, bottom, 2.1, top - bottom), { tone: "ink", fill: "muted" }),
        seg(v(1.7, top), v(2.45, top), { tone: "muted", dash: true }),
        seg(v(4.55, bottom), v(5.4, bottom), { tone: "muted", dash: true }),
        ...verticalArrow(1.7, top, -topForce * lengthPerNewton, "Üst", "warn", "w"),
        ...verticalArrow(5.4, bottom, bottomForce * lengthPerNewton, "Alt", "a"),
      ],
      readout: [
        `Üst yüzey ${fmt(depth / 10)} m derinde. ${fmt(topPressure)} Pa ve aşağı ${topForce} N.`,
        `Alt yüzey ${fmt((depth + 3) / 10)} m derinde. ${fmt(bottomPressure)} Pa ve yukarı ${bottomForce} N.`,
        `Net sıvı kuvveti ${bottomForce} − ${topForce} = ${net} N yukarı. Yüzeyler arası 0,3 m değişmedi.`,
      ],
    };
  },
};

export const buoyancyForceSourceSupplements = [
  {
    title: ropeForceSourceTitle,
    figureTitle: ropeForceSourceTitle,
    appendSection: true as const,
    paragraphs: ["Ağır cisim yukarıdan asılıysa ip ve sıvı ağırlığı birlikte dengeler. Alttan tutulan hafif cisimde ip ağırlıkla aynı yönde çeker. Önce okları çiz, sonra hangi kuvvetlerin aynı yönde olduğunu topla.", "Ek pratik. Üst ip örneği 30 N ağırlık ve 18 N dinamometre gösterir. Alt ip örneğinde blok 0,3 kg ve toplam hacmi 1 L’dir. İp kesildiği an ile son yüzme dengesini ayrı aç."],
    summary: "Üst ipte Fk = 30 − 18 = 12 N ve Vb = 1,2 L. Alt ipte 10 = 3 + 7 N. Kesilince ilk anda net 7 N yukarı, yüzeyde Fk = 3 N ve Vb = 0,3 L.",
  },
  {
    title: barPressureSourceTitle,
    figureTitle: barPressureSourceTitle,
    appendSection: true as const,
    paragraphs: ["Durgun sıvı yüzeye dik kuvvet uygular. Alttaki daha derin yüzey yukarı, üstteki yüzey aşağı itilir. Karşılıklı düşey yan yüzeylerde aynı derinlikte eşit, zıt kuvvetler birbirini götürür.", "Ek pratik. Üst yüzey 0,2 m, alt yüzey 0,5 m derinde ve her birinin alanı 0,01 m². Su için ρ = 1000 kg/m³, g = 10 m/s². İki yüzeyi birlikte aşağı kaydırınca 0,3 m yükseklik sabit kalır."],
    summary: "0,2 m’de üst kuvvet 20 N, 0,5 m’de alt kuvvet 50 N. Fk = 30 N yukarı. Aynı prizma daha derine indirilince iki kuvvet artar ve fark 30 N kalır.",
  },
];
