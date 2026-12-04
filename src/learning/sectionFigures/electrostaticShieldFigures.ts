import { electrostaticShield, electrostaticShieldExampleTitle, electrostaticShieldTitle, modelExternalField } from "../electrostaticShield";
import { circle, pol, txt, v, vec, type FigureDef, type Tone } from "./figureKit";

function fieldLabel(value: number) {
  return `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)} N/C`;
}

function draw(field: number) {
  const { external, induced, cavity } = electrostaticShield(field);
  const length = field / modelExternalField;
  const center = v(0, 0);
  const signedMarks = [-150, -120, -60, -30, 30, 60, 120, 150].map(angle => {
    const positive = (Math.abs(angle) < 90) === (field > 0);
    const tone: Tone = positive ? "warn" : "b";
    return txt(pol(1.87, angle, center), positive ? "+" : "−", "c", { tone, bold: true, small: true });
  });
  return {
    els: [
      circle(center, 1.48, { tone: "ink" }),
      circle(center, 1.67, { tone: "ink" }),
      txt(v(0, 2.60), "Kapalı metal kabuk", "c", { small: true, bold: true }),
      ...(field === 0 ? [] : signedMarks),
      txt(v(0, 1.01), "Boşluk", "c", { small: true }),
      ...(field === 0 ? [] : [
        vec(v(-.60 * length, .55), v(.60 * length, .55), { tone: "b" as const }),
        vec(v(.60 * length, -.08), v(-.60 * length, -.08), { tone: "warn" as const }),
      ]),
      txt(v(0, -.83), "Net 0 N/C", "c", { small: true, bold: true }),
      txt(v(0, -2.45), `Dış kaynak ${fieldLabel(external)}`, "c", { tone: "b", small: true }),
      txt(v(0, -2.99), `Yüzey katkısı ${fieldLabel(induced)}`, "c", { tone: "warn", small: true }),
    ],
    readout: [
      `Sağı artı yön seç. Dış kaynak ${fieldLabel(external)}. Yüzey yüklerinin boşluğa katkısı ${fieldLabel(induced)}.`,
      `Boşlukta net alan ${fieldLabel(cavity)}. Kabuğun toplam yükü sıfır.`,
    ],
  };
}

export const electrostaticShieldFigures = {
  [electrostaticShieldTitle]: {
    caption: "Sabit dış alanı sola veya sağa çevir. Yüzey işaretleri tersine dönerken boşluktaki iki alanın toplamını izle.",
    alt: "Yüksüz boşluğu çevreleyen metal kabuğun dış yüzeyinin karşılıklı taraflarında artı ve eksi işaretleri. Boşluk içinde dış kaynak ile yüzey katkısının okları karşıt.",
    param: { label: "Uygulanan alan", unit: " N/C", min: -5, max: 5, step: 5, init: 5 },
    draw,
  },
  [electrostaticShieldExampleTitle]: {
    caption: "Dış kaynak +5 N/C, yüzey yüklerinin katkısı −5 N/C. Net alan 0 N/C.",
    alt: "Metal kabuğun boşluğunda eşit boyda karşıt iki ok. Biri sağa, diğeri sola. Net alan sıfır.",
    draw: () => draw(modelExternalField),
  },
} satisfies Record<string, FigureDef>;
