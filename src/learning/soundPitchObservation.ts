import type { WorkedExample } from "./guides/types";

export const soundPitchTitle = "Aynı sürede titreşimleri say";
export const lionPitchPhotoTitle = "Aslan ve pes ses örneği";
export const canaryPitchPhotoTitle = "Kanarya ve tiz ses örneği";
export const soundPitchWindowMs = 20;
export const comparisonFrequencyHz = 200;
export const pitchExampleTitle = "Aynı sürede 4 ve 8 titreşim";

export function pitchWindowState(frequencyHz: number) {
  return { frequencyHz, cycles: frequencyHz * soundPitchWindowMs / 1000, periodMs: 1000 / frequencyHz };
}

export const pitchExample: WorkedExample = {
  title: pitchExampleTitle,
  prompt: "İki ses kaynağı eşit genlikle titreşiyor. 20 milisaniyede birincisi 4, ikincisi 8 tam titreşim yapıyor. Hangi ses daha tiz ve kaynakların frekansları kaç Hz?",
  strategy: "Süreyi saniyeye çevir. Tam titreşim sayısını süreye böl.",
  steps: [
    { label: "Birimi çevir", expression: "20 ms = 0,020 s", explanation: "Frekans, bir saniyedeki titreşim sayısı olarak ifade edilir." },
    { label: "Frekansları hesapla", expression: "4 / 0,020 = 200 Hz · 8 / 0,020 = 400 Hz", explanation: "Aynı sürede daha çok titreşen ikinci kaynak daha tiz. Çizimde ikinci frekansı 400 Hz yap.", figureTitle: soundPitchTitle },
  ],
  answer: "İkinci kaynak daha tiz. Frekanslar sırasıyla 200 ve 400 Hz.",
  check: "400 Hz, 200 Hz’nin iki katı. Aynı sürede 8, 4’ün iki katı.",
  pitfall: "Tizliği grafiğin tepe yüksekliğinden çıkarmaya çalışma. Aynı sürede kaç tam titreşim olduğunu say.",
};

export const soundPitchSupplements = [
  {
    title: soundPitchTitle,
    figureTitle: soundPitchTitle,
    appendSection: true as const,
    paragraphs: [
      "Ses yüksekliği, sesin ince ya da kalın algılanmasıdır. Aynı sürede daha çok tam titreşim yapan basit ses daha tizdir. Bir saniyedeki tam titreşim sayısına frekans denir. Birimi hertz, gösterimi Hz.",
      "Grafik zamanla değişen titreşimi gösteriyor. İki dalganın tepe yüksekliği aynı. İkinci frekansı değiştirip aynı 20 ms içine kaç tam titreşim sığdığını karşılaştır. Bir tam titreşimin süresi periyottur.",
    ],
    summary: "Aynı sürede daha çok tam titreşim yapan basit ses daha tizdir. Tepe yüksekliği genliği gösterir.",
    examples: [pitchExample],
  },
  {
    title: lionPitchPhotoTitle,
    figureTitle: lionPitchPhotoTitle,
    appendSection: true as const,
    paragraphs: ["Aslanın kükremesi ders kitabında kalın ses örneği. Fotoğraf ses kaynağını tanıtıyor. Titreşimleri sayma grafiğindeki frekanslar ideal örneklere ait."],
    summary: "Aslanın kükremesi pes sese örnektir. Frekansı okumak için aynı süredeki tam titreşimleri karşılaştır.",
  },
  {
    title: canaryPitchPhotoTitle,
    figureTitle: canaryPitchPhotoTitle,
    appendSection: true as const,
    paragraphs: ["Kanaryanın ötüşü ders kitabında ince ses örneği. Tiz seste titreşim daha sık tekrarlanır. Sesin şiddetini ayrıca değerlendir."],
    summary: "Kanaryanın ötüşü tiz sese örnektir. Yüksek frekansta tam titreşimler daha sık tekrarlanır.",
  },
];
