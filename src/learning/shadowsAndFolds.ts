import type { WorkedExample } from "./guides/types";

export const equalShadowsTitle = "Gölgeyi her ışık için ayrı ölç";
export const equalShadowsExampleTitle = "İki gölgesi eşit olan çubuğu yerleştir";
export const lightSpacing = 12;
export const stickHeight = 2;
export const leftLightHeight = 4;
export const rightLightHeight = 6;

export function doubleShadows(stickX: number) {
  const rightward = stickX * stickHeight / (leftLightHeight - stickHeight);
  const leftward = (lightSpacing - stickX) * stickHeight / (rightLightHeight - stickHeight);
  return { leftward, rightward, leftEnd: stickX - leftward, rightEnd: stickX + rightward };
}

export const equalShadowsExample: WorkedExample = {
  title: equalShadowsExampleTitle,
  prompt: "Yükseklikleri 4 ve 6 m olan iki noktasal lamba arası 12 m. Araya 2 m’lik dik çubuk konuyor. Her lambanın ayrı başına oluşturduğu gölge eşit uzunluktaysa çubuk sol lambadan kaç metre uzaktadır?",
  strategy: "Her kenarda ışık, çubuğun ucu ve gölgenin ucu aynı doğru üzerindedir. İki benzer üçgen kur.",
  steps: [
    { label: "Sol ışığın gölgesini bul", explanation: "Çubuk soldan x m uzakta. Işık ile çubuk tepesi arasındaki düşey fark 2 m. Gölgenin karşısındaki düşey de 2 m. Sağa düşen gölge x m.", figureTitle: equalShadowsTitle },
    { label: "Sağ ışığın gölgesini bul", explanation: "Sağ ışığa uzaklık 12 − x. Düşey fark 6 − 2 = 4 m. Sola düşen gölge (12 − x) · 2/4 m." },
    { label: "İki gölgeyi eşitle", explanation: "x = (12 − x)/2, yani 3x = 12. Çubuk soldan 4 m uzakta. İki gölge de 4 m." },
  ],
  answer: "Sol lambadan 4 m.",
  check: "Sağ lambaya 8 m kalır. Düşey oran 2/4 olduğundan sağ ışığın gölgesi 4 m’dir.",
  pitfall: "Benzerlikte lamba yüksekliğinin tamamını kullanma. İlk üçgende lamba ile çubuğun tepesi arasındaki fark gerekir.",
};

export const layeredFoldTitle = "Katlanan yüzeyde kâğıt katlarını say";
export const layeredFoldExampleTitle = "Dört son bölgeden ilk kâğıt alanını bul";
export const sheetWidth = 11;
export const sheetHeight = 8;
export const lowerFold = 2;

export function foldRegions(leftFold: number) {
  const right = sheetWidth - 2 * leftFold;
  const top = sheetHeight - 2 * lowerFold;
  return [
    { label: "A", x: leftFold, y: lowerFold, width: right, height: top, layers: 1 },
    { label: "B", x: 0, y: lowerFold, width: leftFold, height: top, layers: 2 },
    { label: "C", x: 0, y: 0, width: leftFold, height: lowerFold, layers: 4 },
    { label: "D", x: leftFold, y: 0, width: right, height: lowerFold, layers: 2 },
  ];
}

export const layeredFoldExample: WorkedExample = {
  title: layeredFoldExampleTitle,
  prompt: "Bir dikdörtgenin sol kenarı 3 birim, alt kenarı 2 birim içeri katlanıyor. Son çizimde A, B, C, D bölgeleri 20, 12, 6, 10 birim². İlk kâğıdın alanı kaç?",
  strategy: "Görünen her bölgenin alanını, üzerinde üst üste duran kâğıt katlarıyla çarp.",
  steps: [
    { label: "Sol katı izle", explanation: "Sol şerit bir kez üst üste gelir. Alt kenarı katlamadan önce bu şerit iki kat kâğıttır." },
    { label: "Alt katı izle", explanation: "Katlanmadan kalan A bir kat. B ve D ikişer kat. İki katlamanın çakıştığı C dört kat.", figureTitle: layeredFoldTitle },
    { label: "Alanı geri kur", explanation: "20 + 2 · 12 + 4 · 6 + 2 · 10 = 88 birim²." },
  ],
  answer: "88 birim².",
  check: "Başlangıçta kenarlar 11 ve 8 birimdir. Çarpımları yine 88.",
  pitfall: "Görünen alan 48 birim². Katlanmış kâğıdın üstten görünen alanı, bütün kâğıdın alanı değildir.",
};
