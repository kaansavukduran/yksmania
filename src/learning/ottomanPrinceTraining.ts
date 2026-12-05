import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { boardFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanPrinceTrainingTitle = "Saray eğitimi ile sancak deneyimini ayır";
export const ottomanPrinceTrainingSource = "https://islamansiklopedisi.org.tr/sehzade";

const stages = [
  { name: "Saray", tag: "İlk eğitim", what: "Hocalar bilgi verirdi. Şehzadeler okuma, yazma ve binicilik gibi alanlarda çalışırdı.", tone: "c" },
  { name: "Sancak", tag: "Yerel yönetim", what: "Sancağa giden şehzade yerel idareyi uygulamada tanırdı. Lala, hem eğitimde hem yönetim işlerinde ona yardım ederdi.", tone: "a" },
  { name: "Kafes", tag: "Kapalı yaşam", what: "Sancağa çıkış kalkınca şehzadeler sarayda tutuldu. Bu değişim yerel yönetim tecrübesini azalttı.", tone: "b" },
] as const;

export const ottomanPrinceTrainingFigure: FigureDef = {
  ...boardFig(
    [...stages],
    1,
    "Şehzadenin ders aldığı, görev üstlendiği ve sarayda kaldığı durumları ayrı ayrı aç.",
    "Üç kutu sarayda ilk eğitim, sancakta yönetim ve kafeste kapalı yaşamı gösterir. Öğeler seçilebilir.",
    "Veraset, tahta kimin geçtiğiyle ilgilidir. Burada şehzadenin nerede deneyim kazandığını incele.",
    4.8,
    0.9,
    true,
  ),
  source: { label: "TDV İslâm Ansiklopedisi · Şehzade", url: ottomanPrinceTrainingSource },
};

const princeTrainingExample: WorkedExample = {
  title: "Manisa’ya giden bir şehzadenin eğitimini oku",
  scopeNote: "TDV’nin Manisa ve lala kaydına dayalı özgün örnek",
  prompt: "Şehzade Mehmed, ilerideki Fatih Sultan Mehmed, bir lala eşliğinde Manisa’ya gönderildi. Sarayda ders almıştı. Manisa görevi ona hangi ek deneyimi kazandırabilirdi?",
  strategy: "Sarayda alınan dersleri ve yerinde üstlenilen işi iki satıra yaz.",
  steps: [
    { label: "Sarayda alınan dersi tanı", explanation: "Saray eğitimi okuma, yazma, dinî bilgiler ve askerî beceriler için temel sağlardı.", figureTitle: ottomanPrinceTrainingTitle },
    { label: "Manisa’daki görevi ayır", explanation: "Manisa’da bir sancak yönetiliyordu. Lala şehzadeye yardım ederken şehzade gerçek yönetim işlerini görürdü." },
    { label: "Sonucun sınırını kontrol et", explanation: "Bir şehzadenin Manisa’da deneyim kazanması, hanedanın her üyesinin aynı eğitimi aldığını göstermez." },
  ],
  answer: "Manisa görevi saray derslerine yerel yönetim deneyimi eklerdi. Lala uygulamada da şehzadeye destek olurdu.",
  check: "Bir kayıtta şehzadenin nerede yaşadığını, başka bir kayıtta kimin tahta çıktığını görürsen her iki kaydın hangi soruyu cevapladığını yaz.",
  pitfall: "Sarayda kalmayı her türlü eğitimin sona ermesiyle özdeş tutmak veya eğitim yolunu tek başına veraset kuralı saymak.",
};

export const ottomanPrinceTrainingSupplement = {
  title: ottomanPrinceTrainingTitle,
  appendSection: true as const,
  figureTitle: ottomanPrinceTrainingTitle,
  paragraphs: [
    "Sancak, bir yönetim bölgesiydi. Osmanlı şehzadesi sarayda temel eğitim aldıktan sonra sancakta yerel yönetimi görebilirdi. Yanındaki deneyimli yetiştiriciye lala denirdi.",
    "Sancağa çıkış kalkınca şehzadeler sarayda tutuldu. Bu yeni düzen, sancakta görev yaparak öğrenme fırsatını azalttı. Tahta geçişte yaş önceliği ise verasetle ilgili ayrı bir değişimdi.",
  ],
  summary: "Saray ilk eğitimi, sancak yerel yönetim deneyimini verdi. Sancağa çıkış kalkınca bu uygulama sona erdi.",
  table: {
    headers: ["Yer", "Deneyim"],
    rows: [["Saray", "İlk dersler ve talim"], ["Sancak", "Lalayla yerel yönetim"], ["Kafes", "Sarayda kapalı yaşam"]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [princeTrainingExample],
};
