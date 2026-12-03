import type { WorkedExample } from "./guides/types";
import { teachingPipePressure } from "./pressureOfficialCases";
import { fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const flowStepsTitle = "Dar boruda önce sürati, sonra basıncı bul";
export const flowRecallTitle = "Daralan boruda hesabı adım adım tamamla";
export const threePipeSectionsTitle = "Üç kesitte aynı debiyi taşı";

const examples = [
  { areas: [6, 3], speed: 2, pressureKPa: 120 },
  { areas: [8, 4], speed: 1, pressureKPa: 110 },
] as const;

export function exampleFlowState(index: number) {
  const given = examples[index];
  const { narrowSpeed, pressureDifference } = teachingPipePressure(given.speed);
  return { ...given, narrowSpeed, narrowKPa: given.pressureKPa - pressureDifference / 1000, pressureDifference };
}

const areaKLM = [6, 2, 3];
const speedK = 2;
export const sectionFlowSpeeds = areaKLM.map((area) => speedK * areaKLM[0] / area);
const steps = ["Verilenleri oku", "Sürati hesapla", "Basıncı hesapla"];

function tube(areas: readonly number[], speeds: readonly (number | undefined)[], labels: readonly string[]): El[] {
  const widths = areas.map((area) => 0.7 * Math.sqrt(area));
  const sectionLength = 4.3;
  const upper = widths.flatMap((width, i) => [v(sectionLength * i + (i ? 0.6 : 0), width), v(sectionLength * (i + 1) - 0.3, width)]);
  const lower = widths.flatMap((width, i) => [v(sectionLength * i + (i ? 0.6 : 0), -width), v(sectionLength * (i + 1) - 0.3, -width)]);
  return [
    poly([...upper, ...lower.reverse()], { tone: "b", fill: "b" }),
    seg(v(0, 0), v(sectionLength * areas.length - 0.3, 0), { tone: "muted", dash: true }),
    ...areas.flatMap((area, i) => {
      const x = sectionLength * i + 2.05;
      const speed = speeds[i];
      const label = speed === undefined ? [] : [
        vec(v(x - 1.05, 0), v(x - 1.05 + speed * 0.43, 0), { bold: true, tone: "a" }),
        txt(v(x, -widths[i] - 0.32), `${fmt(speed)} m/s`, "s", { small: true }),
      ];
      return [txt(v(x, widths[i] + 0.32), `${labels[i]} · ${area} cm²`, "n", { small: true }), ...label];
    }),
  ];
}

function stagedFlow(index: number): FigureDef {
  const { areas, speed, pressureKPa, narrowSpeed, narrowKPa, pressureDifference } = exampleFlowState(index);
  return {
    caption: "Aynı yükseklikte akan su. Akış sürekli, kayıplar ihmal ediliyor.",
    alt: "Soldaki kesit daha geniş. Bölüm adımları bilinmeyen sürati ve statik basıncı ayrı sırada açar.",
    steps,
    draw: (_, step) => ({
      els: tube(areas, [speed, step > 0 ? narrowSpeed : undefined], ["Geniş", "Dar"]),
      readout: [
        `Geniş kesitte ${speed} m/s ve ${pressureKPa} kPa. Suyun özkütlesi 1000 kg/m³.`,
        step === 0 ? "Kesit alanlarıyla dar kesitteki sürati hesapla."
          : `${areas[0]} × ${speed} = ${areas[1]} × ${narrowSpeed}. Dar kesitte sürat ${narrowSpeed} m/s.`,
        step < 2 ? "Dar kesitin basıncını bulmak için süratler arasındaki farkı hesaba kat."
          : `Statik basınç ${pressureDifference} Pa azalır. Dar kesit ${fmt(narrowKPa, 2)} kPa.`,
      ],
    }),
  };
}

export const sourcePressureFlowFigures: Record<string, FigureDef> = {
  [flowStepsTitle]: stagedFlow(0),
  [flowRecallTitle]: stagedFlow(1),
  [threePipeSectionsTitle]: {
    caption: "Boru içinde su birikmiyor. Boru daralıp genişlerken debi aynı.",
    alt: "Yatay boru soldan sağa geniş K, dar L ve orta genişlikte M kesitlerinden oluşuyor.",
    steps: ["Alanları oku", "Süratleri karşılaştır"],
    draw: (_, step) => ({
      els: tube(areaKLM, step ? sectionFlowSpeeds : [speedK, undefined, undefined], ["K", "L", "M"]),
      readout: step
        ? ["K 2 m/s, L 6 m/s, M 4 m/s. Sürat sırası L > M > K.", "Her kesitte alan × sürat = 1200 cm³/s."]
        : ["K 6 cm², L 2 cm², M 3 cm². K’de su 2 m/s.", "Yalnız sürat sırasını bul. Basınç hesabı bu soruda istenmiyor."],
    }),
  },
};

const flowExample: WorkedExample = {
  title: "İki yatay kesitte denklemleri sırayla kur",
  scopeNote: "Ek pratik",
  prompt: "Kayıpsız ve sürekli akan su, 6 cm² kesitte 2 m/s süratte ve 120 kPa basınçta. Aynı yükseklikteki ikinci kesit 3 cm². Su 1000 kg/m³. İkinci kesitte sürati ve statik basıncı bul.",
  strategy: "Önce aynı debiden sürati, daha sonra aynı yükseklikte enerji denkleminden basıncı bul.",
  steps: [
    { label: "Debi", expression: "6 × 2 / 3 = 4 m/s", explanation: "Sürekli akışta su birikmiyor. İki kesitten de bir saniyede aynı hacim geçer.", figureTitle: flowStepsTitle },
    { label: "Basınç farkı", expression: "½ × 1000 × (4² − 2²) = 6000 Pa", explanation: "Aynı yükseklikte yerçekimi terimleri sadeleşir. Hareket terimi dar kesitte büyür." },
    { label: "Statik basınç", expression: "120 − 6 = 114 kPa", explanation: "Birime dikkat et. Bulduğun 6000 Pa, 6 kPa." },
  ],
  answer: "4 m/s ve 114 kPa.",
  check: "Dar kesitte daha yüksek sürat ve daha düşük statik basınç. ρv²’nin birimi kg/(m·s²), yani Pa.",
  pitfall: "Aynı yükseklik, aynı akım çizgisi ve ihmal edilen kayıplar varsayımlarından biri değişirse doğrudan bu sonuç çıkmaz.",
};

export const sourcePressureFlowSupplements = [
  {
    title: flowStepsTitle,
    figureTitle: flowStepsTitle,
    appendSection: true as const,
    paragraphs: ["Önce bir saniyede geçen su hacmini iki kesitte eşitle. Kesit alanı yarıya düştüğünde, akış sürati iki katına çıkar.", "Sürtünme ihmal ediliyor ve noktalar aynı yükseklikteyse iki kesitin P + ½ρv² toplamı eşittir. Dar kesitte hareket terimi arttığı için statik basınç düşer."],
    summary: "6 → 3 cm², 2 → 4 m/s. Statik basınç 120 → 114 kPa.",
    examples: [flowExample],
  },
  {
    title: flowRecallTitle,
    figureTitle: flowRecallTitle,
    appendSection: true as const,
    paragraphs: ["Geniş kesit 8, dar kesit 4 cm². İlk sürat 1 m/s ve basınç 110 kPa. Önce dar kesit süratini kendi kâğıdına yaz. Sonra iki kesit aynı yükseklikte olduğu için hangi terimin sadeleştiğini bul.", "Sonuçları sırasıyla aç. İlk adımda bulduğun sürat, ikinci adımın basınç farkı hesabına girer."],
    summary: "8 ve 4 cm² alanlarında, 1 m/s ve 110 kPa’dan başla. Çizimde önce sürati, sonra basıncı aç.",
  },
  {
    title: threePipeSectionsTitle,
    figureTitle: threePipeSectionsTitle,
    appendSection: true as const,
    paragraphs: ["K en geniş, L en dar, M ikisinin arasında. Suyun debisi aynı kaldığında, alan küçükse sürat büyür.", "Kesitlerin oranı sürat sırası için yeterli. Süratleri hesapladıktan sonra her birini kendi alanıyla çarpıp aynı debiyi geri bul."],
    summary: "K, L ve M kesitlerinde alan × sürat aynı. Sürat sırasını bul ve sonucu çizimde aç.",
  },
];
