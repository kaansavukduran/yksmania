import type { WorkedExample } from "./guides/types";
import { fmt, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const faceComparisonTitle = "Aynı bloğu iki yüzü üzerinde dene";
export const blockSupportTitle = "İp çekerken zemine ne kadar kuvvet kalır?";

const g = 10;
const comparisonWeight = 60;
const comparisonAreas = [0.02, 0.01];
const blockMass = 8;
const blockWeight = blockMass * g;
const blockArea = 0.02;

export function blockContactState(upwardForce: number) {
  const support = Math.max(0, blockWeight - upwardForce);
  return {
    support,
    pressure: support / blockArea,
    lifts: upwardForce > blockWeight,
  };
}

const block = (x: number, y: number, width: number, height: number) =>
  poly([v(x, y), v(x + width, y), v(x + width, y + height), v(x, y + height)], { tone: "a", fill: "a" });

export const solidPressureContactFigures: Record<string, FigureDef> = {
  [faceComparisonTitle]: {
    caption: "Bloğu döndür. Ağırlık değişmeden yere değen yüzey değişir.",
    alt: "Aynı dikdörtgen blok yatay zeminde. Seçim, bloğun geniş veya dar yüzü üzerine dönmesini sağlar. Ağırlık her iki durumda 60 N.",
    steps: ["Geniş yüz", "Dar yüz"],
    draw: (_, step) => {
      const area = comparisonAreas[step];
      const width = area * 200;
      const height = 8 / width;
      return {
        els: [
          seg(v(0.8, 0), v(9.2, 0), { tone: "muted" }),
          block(5 - width / 2, 0, width, height),
          txt(v(5, height / 2), "60 N", "c", { small: true, bold: true }),
          seg(v(5 - width / 2, 0), v(5 + width / 2, 0), { tone: "c", bold: true }),
        ],
        readout: [
          `Temas alanı ${fmt(area, 3)} m². Basınç 60 N / ${fmt(area, 3)} m² = ${fmt(comparisonWeight / area)} Pa.`,
        ],
      };
    },
  },
  [blockSupportTitle]: {
    caption: "Yukarı çekiş pozitif, aşağı itiş negatif. Ağırlık 80 N, taban alanı 0,02 m².",
    alt: "Yatay zemin ve 8 kg’lık blok. Oklar ağırlığı, uygulanan düşey kuvveti ve varsa zeminin cisme verdiği tepkiyi gösterir. Yukarı kuvvet ağırlığı geçerse blok yerden ayrılır.",
    param: { label: "Uygulanan düşey kuvvet", min: -30, max: 100, step: 10, init: 30, unit: " N" },
    draw: (upwardForce) => {
      const { support, pressure, lifts } = blockContactState(upwardForce);
      const bottom = lifts ? 0.65 : 0;
      const middle = bottom + 1.85;
      const arrowScale = 0.027;
      const weightTip = v(3.3, middle - blockWeight * arrowScale);
      const appliedTip = v(5, middle + upwardForce * arrowScale);
      const supportTip = v(6.7, bottom + support * arrowScale);
      return {
        els: [
          seg(v(0, 0), v(10, 0), { tone: "muted", bold: true }),
          block(2.5, bottom, 5, 2.7),
          vec(v(3.3, middle), weightTip, { tone: "warn", bold: true }),
          txt(weightTip, "G", "w", { tone: "warn", bold: true }),
          ...(upwardForce ? [vec(v(5, middle), appliedTip, { tone: "c", bold: true }), txt(appliedTip, "F", "n", { tone: "c", bold: true })] : []),
          ...(support ? [vec(v(6.7, bottom), supportTip, { tone: "a", bold: true }), txt(supportTip, "N", "e", { tone: "a", bold: true })] : []),
        ],
        readout: [
          `Zemin tepkisi ${support} N. Zemine yapılan basınç ${fmt(pressure)} Pa.`,
          lifts ? "Yukarı kuvvet ağırlığı geçti. Temas kesilir ve blok yukarı ivmelenir."
            : support === 0 ? "Yukarı kuvvet ağırlığa eşit. Temas sınırında zemin yük taşımaz."
            : upwardForce < 0 ? "Aşağı itiş ağırlıkla aynı yönde. Zemin ikisini de dengeler."
            : "Yatay zeminde düşey kuvvetler dengede. Zemin yalnız kalan yükü taşır.",
        ],
      };
    },
  },
};

const examples: WorkedExample[] = [
  {
    title: "Santimetrekareden pascala geç",
    scopeNote: "Ek pratik",
    prompt: "6 kg’lık blok yatay zemine 150 cm² yüzeyiyle oturuyor. Başka düşey kuvvet yok, g = 10 m/s². Zemine yaptığı basınç kaç pascal?",
    strategy: "Kütleden ağırlığı bul, temas alanını metrekareye dönüştür ve oranı kur.",
    steps: [
      { label: "Zemine aktarılan kuvvet", explanation: "Blok düşeyde dengede. Yatay zemine 60 N aktarılır.", expression: "6 · 10 = 60 N" },
      { label: "Alan dönüşümü", explanation: "Uzunluk çevrimini iki boyuta uygula. Bu yüzden 1 cm², 1 m²’nin on binde biridir.", expression: "150 · (0,01)² = 0,015 m²" },
      { label: "Birim alana düşen kuvvet", explanation: "Bir pascal, metrekareye düşen bir newtondur.", expression: "60 / 0,015 = 4000 Pa" },
    ],
    answer: "4000 Pa = 4 kPa.",
    check: "4000 Pa · 0,015 m² = 60 N.",
    pitfall: "Formülde 150 cm² doğrudan kullanılırsa çıkan birim N/cm² olur. Bu sayı pascal değildir.",
  },
  {
    title: "İp ile zeminin taşıdığı yükü ayır",
    scopeNote: "Ek pratik",
    prompt: "8 kg’lık blok 0,02 m² yüzeyiyle yatay zeminde. İp 30 N yukarı çekiyor ve blok dengede. g = 10 m/s². Zemine yapılan basıncı bul.",
    strategy: "Önce üç düşey kuvvetin yönünü belirle. Basınç için zeminin taşıdığı yükü kullan.",
    steps: [
      { label: "Ağırlığı hesapla", explanation: "8 kg’lık kütlenin ağırlığı aşağı yönlü 80 N’dur.", expression: "8 · 10 = 80 N" },
      { label: "Dengeyi kur", explanation: "Tepki ve ip yukarı, ağırlık aşağı. Çizimde F ipi, N zeminin tepkisini gösterir.", expression: "N + 30 = 80 N", figureTitle: blockSupportTitle },
      { label: "Basıncı bul", explanation: "Zemine aktarılan 50 N’luk kuvvet 0,02 m² alana dağılır.", expression: "50 / 0,02 = 2500 Pa" },
    ],
    answer: "2500 Pa.",
    check: "İp yokken 4000 Pa. Aynı büyüklükte aşağı itişte 5500 Pa. Yukarı çekiş 80 N’ı aşarsa basınç sıfır.",
    pitfall: "Denge denkleminde ipi unutup 80 N’un tamamını zemine yükleme. Zemin cismi aşağı çekemez.",
  },
];

export const solidPressureContactSupplements = [
  {
    title: faceComparisonTitle,
    figureTitle: faceComparisonTitle,
    appendSection: true as const,
    paragraphs: ["Ağırlık cismin yerçekiminden gördüğü kuvvettir. Zeminin taşıdığı kuvveti bulurken cismin üzerine etki eden diğer düşey kuvvetleri de hesaba kat. Cisim yatay zeminde dengedeyse ve başka düşey kuvvet yoksa, zemin ağırlığın tamamını taşır.", "60 N’luk aynı bloğu geniş ve dar yüzü üzerine döndür. İkinci konumda temas alanı yarıya iner. Aynı kuvvet daha küçük alana dağıldığı için basınç iki katına çıkar."],
    summary: "0,020 m² temasta 3000 Pa, 0,010 m² temasta 6000 Pa. İki konumda da P · A = 60 N.",
    table: {
      layout: "table" as const,
      headers: ["Dönüşüm", "İşlem", "Örnek"],
      rows: [
        ["1 cm² = 0,0001 m²", "(0,01 m)²", "150 cm² = 0,015 m²"],
        ["1 kPa = 1000 Pa", "1000 ile çarp.", "6 kPa = 6000 Pa"],
        ["1 g/cm³ = 1000 kg/m³", "0,001 kg / 0,000001 m³", "0,8 g/cm³ = 800 kg/m³"],
      ],
    },
  },
  {
    title: blockSupportTitle,
    figureTitle: blockSupportTitle,
    appendSection: true as const,
    paragraphs: ["Cisim duruyorsa zemin tepkisi ve uygulanan düşey kuvvetin toplamı ağırlığı dengeler. İp yukarı çekince tepki azalır. El aşağı bastırınca tepki artar. Aynı taban alanında basınç da tepkiyle birlikte değişir.", "Yukarı kuvvet ağırlığa eşit olduğunda zeminin taşıdığı yük sıfırdır. Çekiş daha büyükse cisim yükselmeye başlar ve temas kesilir."],
    summary: "Temas varsa zemin tepkisi 80 − F newtondur. Temas kesilirse tepki ve basınç sıfırdır. Basınç, tepkinin 0,02 m²’ye bölümüdür.",
    examples,
  },
];
