import type { WorkedExample } from "./guides/types";

export const sampleCylinderTitle = "Su seviyesinden özkütleyi bul";
export const startingWater = 40;
export const sampleStart = { mass: 80, volume: 20, immersed: false };
export const workedSample = { mass: 120, volume: 30, immersed: true };
const decimal = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
export const cylinderY = (ml: number) => 197 - ml * 1.55;

export function readSample({ mass, volume, immersed }: typeof sampleStart) {
  if (
    !Number.isInteger(mass) ||
    mass < 60 ||
    mass > 180 ||
    !Number.isInteger(volume) ||
    volume < 10 ||
    volume > 40
  )
    throw new RangeError("Numune ölçüleri deney aralığının dışında.");
  const level = startingWater + (immersed ? volume : 0);
  const displaced = level - startingWater;
  const density = immersed ? mass / displaced : null;
  const exact = immersed && (100 * mass) % displaced === 0;
  const equation =
    density === null
      ? ""
      : mass +
        " ÷ " +
        displaced +
        (exact ? " = " : " ≈ ") +
        decimal.format(density) +
        " g/cm³";
  // Compare to sample K (80 g, 20 cm³) without a rounded display value.
  const comparison = immersed ? Math.sign(mass * 20 - 80 * displaced) : null;
  return {
    level,
    displaced,
    density,
    equation,
    comparison,
    surfaceY: cylinderY(level),
    size: Math.cbrt(volume / 20),
  };
}

const cylinderExample: WorkedExample = {
  title: "İki su okumasından numune hacmi",
  prompt:
    "Numune havada 120 g geliyor. Dereceli kap başlangıçta 40 mL gösterirken numune tamamen batınca okuma 70 mL oluyor. Özkütlesi nedir? 80 g ve 20 cm³ olan K numunesiyle karşılaştır.",
  strategy:
    "Terazideki kütleyi kullan. Hacmi bulurken son okumadan ilk okumayı çıkar.",
  steps: [
    {
      label: "Yer değiştiren suyu bul",
      expression: "70 − 40 = 30 mL",
      explanation:
        "Su taşmadı. Su emmeyen numune tamamen suyun altında. İki okuma arasındaki fark numunenin hacmine eşit.",
    },
    {
      label: "Birimi dönüştür ve böl",
      expression: "30 mL = 30 cm³; 120 ÷ 30 = 4 g/cm³",
      explanation: "Birim hacme düşen kütle 4 gramdır.",
    },
    {
      label: "Diğer numuneyi denetle",
      expression: "80 ÷ 20 = 4 g/cm³",
      explanation:
        "İki numunenin kütlesi ve hacmi farklı olsa da oranları eşit.",
    },
  ],
  answer: "İki numunenin de özkütlesi 4 g/cm³.",
  check:
    "4 g/cm³ × 30 cm³ = 120 g. Aynı özkütleyi ölçmek tek başına maddelerin kimliğini belirlemez.",
  pitfall:
    "Kütleyi 70’e bölmek. Son seviye hem başlangıçtaki suyun hem batan numunenin kapladığı toplam hacmi gösterir.",
};
export const sampleCylinderSupplement = {
  title: sampleCylinderTitle,
  figureTitle: sampleCylinderTitle,
  appendSection: true as const,
  paragraphs: [
    "Düzgün biçimi olmayan bir katıyı tartıp dereceli kaptaki suya tamamen batırabilirsin. Hacim, su seviyesindeki artıştır. Burada su taşmıyor, numune su emmiyor ve içinde hava kabarcığı kalmıyor. Okumayı göz hizasında, su yüzeyinin en alçak noktasından yap.",
    "Kütle ile hacmi bağımsız değiştirdiğinde farklı numuneler karşılaştırıyorsun. Hepsi aynı sıcaklık ve basınçta. Hacim değişmeden kütle artarsa özkütle artar. İkisi aynı oranda değişirse özkütle korunur.",
  ],
  summary:
    "Özkütle = havada ölçülen kütle ÷ batan numunenin hacmi. Hacim için son ve ilk seviye farkını al. 1 mL = 1 cm³.",
  examples: [cylinderExample],
};
