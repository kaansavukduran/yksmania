import type { WorkedExample } from "./guides/types";

export const icePressureScaleTitle = "Buzun erime eşiğinde basıncın payı";
export const icePressureExampleTitle = "50 kPa ek basınç erime eşiğini ne kadar değiştirir?";
export const snowyMountainPhotoTitle = "Mayısta Matterhorn’da kar";
export const snowFootprintPhotoTitle = "Kar üzerinde ayakkabı izi";

// Near the triple point of ordinary water, inverse slope of IAPWS R14-08(2011), Eq. 1.
const iceMeltingSlopePerMPa = -0.07426;
export function iceMeltingChange(extraPressureKPa: number) {
  return iceMeltingSlopePerMPa * extraPressureKPa / 1000;
}

export const icePressureSections = [
  {
    title: icePressureScaleTitle,
    figureTitle: icePressureScaleTitle,
    paragraphs: [
      "Sıradan buz erirken hacmi küçülür. Dengeye yakın bir buz ve su örneğinde basınç arttıkça erime sıcaklığı bir miktar azalır. 0 °C yakınında küçük basınç değişimleri için çizimde yaklaşık doğrusal bir model var.",
      "50 kPa ek basınç altında erime eşiği yaklaşık 0,0037 °C azalır. Bu küçük farkı anlamlandırmak için karın sıcaklığına ve aldığı ısıya da bak.",
    ],
    summary: "Erirken hacmi azalan buzda basınç artışı, erime sıcaklığını az düşürür. 0 °C yakınında 50 kPa için düşüş yaklaşık 0,0037 °C’dir.",
  },
  {
    title: snowyMountainPhotoTitle,
    figureTitle: snowyMountainPhotoTitle,
    paragraphs: ["21 Mayıs tarihli fotoğrafta Matterhorn çevresinde kar örtüsü görülüyor. Dağdaki karın kalmasında sıcaklık, güneşlenme, rüzgâr ve ne zaman yeni kar yağdığı gibi koşullar rol oynar."],
    summary: "Kar örtüsü sıcaklığa, güneşlenmeye ve yeni yağan kara da bağlıdır.",
  },
  {
    title: snowFootprintPhotoTitle,
    figureTitle: snowFootprintPhotoTitle,
    paragraphs: ["Ayakkabının yükü karı sıkıştırır ve taban deseninin izi kalabilir. Karın erimesini incelerken karın sıcaklığını, sıvı su oluşumunu ve ayakkabıdan aktarılabilecek ısıyı göz önünde tut."],
    summary: "Taban izi sıkışmayı gösterir. Erimeyi değerlendirmek için buzun sıcaklığına ve sıvı su oluşumuna bak.",
  },
];

export const icePressureExample: WorkedExample = {
  title: icePressureExampleTitle,
  scopeNote: "Ek pratik",
  prompt: "Saf buz ve su erime dengesine yakın. Bu koşullarda her 1 MPa ek basınç erime eşiğini yaklaşık 0,07426 °C düşürüyor. Basınç 50 kPa artarsa eşik nasıl değişir?",
  strategy: "Ek basıncı MPa cinsine çevir ve yaklaşık eğimle çarp.",
  steps: [
    { label: "Birimi çevir", expression: "50 kPa = 0,05 MPa", explanation: "1 MPa bin kPa. Küçük bir basınç aralığında doğrusal yaklaşımı kullanıyoruz." },
    { label: "Değişimi bul", expression: "ΔT ≈ −0,07426 × 0,05 = −0,0037 °C", explanation: "Eksi işareti eşiğin alçaldığını söyler. Grafiğin eğimi aşağı yönlü.", figureTitle: icePressureScaleTitle },
  ],
  answer: "Erime eşiği yaklaşık 0,0037 °C düşer.",
  check: "0,05 MPa, 1 MPa’nın yirmide biri. Beklenen sıcaklık farkı da yirmide biri kadar.",
  pitfall: "Basıncın sonucunu bir ayak izinden tek başına çıkarmak için sıcaklık ve ısı aktarımı bilgisi eksik kalır.",
};

export const icePressureSupplements = [
  ...icePressureSections.map((section) => ({ ...section, appendSection: true as const })),
  { title: icePressureExampleTitle, paragraphs: [], examples: [icePressureExample] },
];
