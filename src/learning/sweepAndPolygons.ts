import type { GuideSection, WorkedExample } from "./guides/types";
import { add, ang, fmt, pol, poly, pt, seg, v, type FigureDef, type V } from "./sectionFigures/figureKit";

export const sweepTitle = "İki yay arasındaki taranan alan";
export const sweepExampleTitle = "Taranan alandan camın yarıçapını bul";
export const polygonTitle = "Ortak kenardan çıkan iki açıyı ayır";
export const polygonExampleTitle = "Düzgün dokuzgen ve beşgende kalan açı";

const center = v(0, 0);
const innerRadius = 1;
const outerRadius = 5;
const glassRadiusSquared = 32;
const glassRadius = Math.sqrt(glassRadiusSquared);
const arc = (radius: number, degrees: number) => Array.from({ length: 49 }, (_, index) => pol(radius, degrees * index / 48));
const glassOutline = poly(arc(glassRadius, 180), { tone: "muted" });

export function sweepArea(degrees: number) {
  const areaPi = (outerRadius ** 2 - innerRadius ** 2) * degrees / 360;
  return { areaPi, glassShare: areaPi / (glassRadiusSquared / 2) };
}

export const sweepFigure: FigureDef = {
  caption: "Sileceğin dönüş açısını değiştir. Boyanan bölge, 1 ile 5 birim uzaklıktaki iki yayın arasında kalır.",
  alt: "Bir yarım dairenin çap ortası O’dur. Silecek sağa yatık konumdan dönünce taranan halka dilimi boyanır. Merkezdeki küçük alan ve dış camın kalan bölümü taranmaz.",
  param: { label: "Sileceğin dönüş açısı (derece)", min: 30, max: 180, step: 15, init: 120 },
  draw: (degrees) => {
    const { areaPi, glassShare } = sweepArea(degrees);
    const tip = pol(outerRadius, degrees);
    return {
      els: [
        glassOutline,
        poly([...arc(outerRadius, degrees), ...arc(innerRadius, degrees).reverse()], { tone: "a", fill: "a" }),
        seg(center, pol(outerRadius, 0), { tone: "muted", dash: true }),
        seg(center, tip, { tone: "a", dash: true }),
        seg(pol(innerRadius, degrees), tip, { tone: "ink", bold: true }),
        ang(center, pol(outerRadius, 0), tip, undefined, { tone: "b", r: 25 }),
        pt(center, "O", "s", "ink"),
      ],
      readout: [
        `${degrees}°/360° × (5² − 1²)π = ${fmt(areaPi)}π birim².`,
        `Yarım daire alanı 16π birim². Taranan pay %${fmt(100 * glassShare, 2)}.`,
      ],
    };
  },
};

const left = v(-1, 0);
const shared = v(1, 0);
function polygonOnEdge(sides: number) {
  const vertices: V[] = [left, shared];
  for (let index = 1; index < sides - 1; index++) {
    vertices.push(add(vertices[index], pol(2, index * 360 / sides)));
  }
  return vertices;
}
const pentagon = polygonOnEdge(5);

export function polygonAngles(sides: number) {
  const outerTurn = 360 / sides;
  const outerInterior = 180 - outerTurn;
  const apex = 72 - outerTurn;
  const base = (180 - apex) / 2;
  return { outerTurn, outerInterior, apex, base, remaining: outerInterior - base };
}

export const polygonFigure: FigureDef = {
  caption: "Ortak kenardan başlayarak sağ köşeleri birleştir. Beşgen sabitken dış çokgenin kenar sayısını değiştir.",
  alt: "Düzgün beşgen dıştaki düzgün çokgenle alt kenarını paylaşır. V ortak sağ köşe, J beşgenin komşu köşesi, W dış çokgenin komşu köşesidir. VJ ve VW eşit kenarlardır. Adımlarda ilgili açı vurgulanır.",
  param: { label: "Dış çokgenin kenar sayısı", min: 6, max: 12, step: 1, init: 9 },
  steps: ["Köşeleri yerleştir", "İkizkenar üçgeni kur", "Kalan açıyı bul"],
  draw: (sides, step) => {
    const outer = polygonOnEdge(sides);
    const j = pentagon[2];
    const w = outer[2];
    const { outerTurn, outerInterior, apex, base, remaining } = polygonAngles(sides);
    return {
      els: [
        poly(outer, { tone: "b" }),
        poly(pentagon, { tone: "a" }),
        seg(left, shared, { tone: "ink", bold: true }),
        pt(shared, "V", "s", "ink"),
        pt(j, "J", "nw", "a"),
        pt(w, "W", "e", "b"),
        ...(step === 0 ? [] : [
          seg(j, w, { tone: "ink", bold: true }),
          step === 1
            ? ang(shared, w, j, undefined, { tone: "ink", r: 24 })
            : ang(w, j, outer[3], undefined, { tone: "ink", r: 24 }),
        ]),
      ],
      readout: step === 0
        ? [`Beşgenin dış açısı 72°. Dış çokgenin dış açısı ${fmt(outerTurn, 2)}°.`]
        : step === 1
          ? [`V’deki fark ${fmt(apex, 2)}°. Eşit kenarlı VJ ve VW’nin karşısındaki açılar ${fmt(base, 2)}°.`]
          : [`W’nin iç açısı ${fmt(outerInterior, 2)}°. Aranan parça ${fmt(remaining, 2)}°.`],
    };
  },
};

const sweepExample: WorkedExample = {
  title: sweepExampleTitle,
  prompt: "Yarım daire camda dış uç merkezden 5 birim, iç uç 1 birim uzakta. Silecek 120° döndüğünde cam alanının yarısı taranıyor. Camın yarıçapı kaç birim?",
  strategy: "Aynı merkez açıdaki iki dilimi çıkar. Taranan payı bütün cam alanına göre yaz.",
  steps: [
    { label: "Halkayı çıkar", explanation: "Halkanın tam alanı π(5² − 1²) = 24π. 120° tam dönüşün üçte biri.", figureTitle: sweepTitle },
    { label: "Taranan alanı camla karşılaştır", explanation: "Taranan 8π, yarım daire camın yarısı. Camın kendisi 16π." },
    { label: "Yarıçapı bul", explanation: "πR²/2 = 16π. R² = 32, dolayısıyla R = 4√2 birim." },
  ],
  answer: "4√2 birim.",
  check: "Cam alanının yarısı π·32/4 = 8π. Bu, sileceğin hesaplanan alanına eşittir.",
  pitfall: "120° için tam halka alanını kullanırsan taranan bölgeyi üç kat büyük bulursun.",
};

const polygonExample: WorkedExample = {
  title: polygonExampleTitle,
  prompt: "Bir düzgün beşgen ile düzgün dokuzgenin alt kenarı ortaktır. Ortak sağ köşe V, bu kenar dışındaki komşuları J ve W’dir. WJ doğru parçasının W’de dokuzgenin üst kenarıyla yaptığı açı nedir?",
  strategy: "Ortak kenardan yapılan dış dönüşleri karşılaştır. Sonra W’deki dokuzgen iç açısını iki parçaya ayır.",
  steps: [
    { label: "Dönüşleri ayır", explanation: "Beşgen 360°/5 = 72°, dokuzgen 360°/9 = 40° döner. V’deki aralık 32°.", figureTitle: polygonTitle },
    { label: "İkizkenar üçgeni kullan", explanation: "VJ ve VW ortak kenarla aynı uzunluktadır. J ve W’de üçgen taban açısı (180° − 32°)/2 = 74°.", figureTitle: polygonTitle },
    { label: "W’de kalan parçayı ölç", explanation: "Dokuzgenin iç açısı 180° − 40° = 140°. WJ bu açıyı böler. Kalan 140° − 74° = 66°.", figureTitle: polygonTitle },
  ],
  answer: "66°.",
  check: "VJW üçgeninde 32° + 74° + 74° = 180°. W’de 74° + 66° = 140°.",
  pitfall: "32° açısı V’dedir. Soru W’deki iç açının üçgen dışında kalan parçasını ister.",
};

export const sweepSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: sweepTitle,
  figureTitle: sweepTitle,
  paragraphs: [
    "Aynı merkez açısı için büyük dilimin alanından küçük dilimin alanını çıkar. Halka diliminin alanı (açı/360°) × π × (dış yarıçap² − iç yarıçap²).",
    "Yarım dairenin alanı πR²/2. Yarım dairenin yarısı πR²/4. Bunların hangisinin sorulduğunu işlemden önce belirle.",
  ],
  summary: "Açı/360° oranı tam halkaya uygulanır. Taranan alanı karşılaştıracağın cam alanı ayrıca hesaplanır.",
  appendSection: true,
  examples: [sweepExample],
};

export const polygonSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: polygonTitle,
  figureTitle: polygonTitle,
  paragraphs: [
    "Düzgün n kenarlı çokgende köşedeki dış dönüş 360°/n, iç açı 180° − 360°/n. Ortak bir kenardan iki çokgen de aynı tarafa açılırsa komşu kenarların arasındaki açı, dış dönüşlerin farkıdır.",
    "İki çokgenin bütün kenarları ortak kenar kadar olduğundan komşu kenarlar eşittir. Uçları birleştirince ikizkenar üçgen elde edilir. Üçgenin taban açısını çokgenin iç açısından çıkar.",
  ],
  summary: "Ortak kenar, iki eş kenarlı bir üçgen kurmayı sağlar. Dış dönüş farkından üçgenin tepe açısı ve taban açıları bulunur.",
  appendSection: true,
  examples: [polygonExample],
};
