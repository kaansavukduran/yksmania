export const chalkRulerTitle = "Tebeşiri üç farklı cetvelle ölç";
export const chalkSteps = [10, 5, 1] as const;
export const chalkUnits = ["mm", "cm", "m"] as const;

export type ChalkStep = typeof chalkSteps[number];
export type ChalkUnit = typeof chalkUnits[number];

const mmPerUnit = { mm: 1, cm: 10, m: 1000 };
export const chalkTip = 47;
export const rulerEnd = 60;
export const numberOnRuler = (mm: number, unit: ChalkUnit) => String(mm / mmPerUnit[unit]).replace(".", ",");
export const lengthLabel = (mm: number, unit: ChalkUnit) => numberOnRuler(mm, unit) + " " + unit;
export const divisionLabel = (step: ChalkStep) => lengthLabel(step, step === 10 ? "cm" : "mm");

// The stick stays fixed. When changing rulers, keep the marker on the closest available tick.
export function chalkRuler(step: ChalkStep, marker: number, unit: ChalkUnit) {
  if (!chalkSteps.includes(step) || !Number.isInteger(marker) || marker < 0 || marker > rulerEnd) {
    throw new RangeError("RULER_GRID");
  }
  const ticks = Array.from({ length: rulerEnd / step + 1 }, (_, i) => i * step);
  const snap = (mm: number) => Math.round(mm / step) * step;
  const reading = snap(marker);
  const closest = snap(chalkTip);
  const label = lengthLabel(reading, unit);
  const correct = closest === reading;
  const equivalent = chalkUnits.map(u => lengthLabel(reading, u)).join(" = ");
  const feedback = correct
    ? (reading === chalkTip ? "Çizgi uçla çakıştı." : "Uca en yakın çizgiyi buldun. Bu, yaklaşık bir okuma.") + " " + equivalent
    : (reading < closest ? "Sağa" : "Sola") + " kaydır. O yöndeki komşu çizgi tebeşirin ucuna daha yakın.";
  return { ticks, reading, step, unit, label, closest, correct, feedback, equivalent };
}

export const clipQuestion = {
  prompt: "Bir ataşın boyunu 3,6 cm okudun. Metre cinsinden ne yazarsın?",
  options: [
    { text: "0,36 m", why: "10’a böldün. Bir metrede 100 santimetre var. 3,6’yı 100’e böl." },
    { text: "0,036 m", why: "3,6 ÷ 100 = 0,036. Metre daha büyük birim olduğu için aynı uzunluğu daha küçük bir sayıyla yazdın." },
    { text: "0,0036 m", why: "1000’e bölmek milimetreyi metreye çevirir. Ataşın boyu santimetreyle verilmiş." },
  ],
  correct: 1,
} as const;

export const chalkRulerSupplement = {
  title: chalkRulerTitle, figureTitle: chalkRulerTitle, appendSection: true as const,
  paragraphs: [
    "Tebeşirin sol ucunu cetvelin sıfırına dayadın. Sağ ucu iki çizginin arasında kalırsa ne yazarsın? Bu denemede ara değer tahmin etme. En yakın çizgiyi seç.",
    "Önce aynı cetvelde birimi değiştir. İşaret yerinden oynadı mı? Sonra daha sık bölmeli bir cetvel seç. Uca daha yakın bir çizgi bulabilir misin?",
  ],
  summary: "Uzunluğun SI birimi metredir. 1 m = 100 cm = 1000 mm. Birimi değiştirirken aynı uzunluğu başka bir sayıyla yazarsın. Cetvelin en küçük bölmesi ise birbirinden ayırt edebildiğin çizgilerin aralığını belirler.",
};
