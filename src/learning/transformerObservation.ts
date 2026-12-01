import type { GuideSection, WorkedExample } from "./guides/types";

export const transformerObservationSection = "Birbirine değmeyen sargılar enerji aktarır";
export const transformerObservationTitle = "Ortak akı değişince çıkışta ne olur?";
export const transformerObservationExampleTitle = "İki sargı arasında tel olmadan enerji nasıl geçer?";
export const transformerExtraScope = "Ek pratik. Transformatörlerin matematiksel hesapları 2026 TTKB kapsamının dışındadır.";
export const transformerNumericalExamples = [
  "Alçaltıcı ve direnç yükü", "Yükseltici aynı gücü paylaşır",
  "Verim ile kaybı ayrı bul", "Aynı hat gücünde iki gerilim",
];

export const transformerModes = [
  { label: "Doğru akımı aç", flux: "transition" },
  { label: "Sabit doğru akım", flux: "steady" },
  { label: "İdeal alternatif akım", flux: "alternating" },
  { label: "Kayıplı alternatif akım", flux: "alternating" },
] as const;

export const transformerInputTurns = 4;

export function transformerObservation(modeIndex: number, outputTurns: number) {
  const mode = transformerModes[modeIndex] ?? transformerModes[0];
  const transfer = mode.flux === "alternating";
  return {
    flux: mode.flux,
    output: mode.flux === "steady" ? "none" : transfer ? "continuous" : "transient",
    relation: Math.sign(outputTurns - transformerInputTurns),
    loss: mode.label === "Kayıplı alternatif akım",
  };
}

export const transformerObservationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Giriş durumu", "Ortak manyetik akı", "İkincil uçlarında"],
  rows: [
    ["Doğru akım yeni açıldı", "Kısa süre değişir", "Geçici gerilim"],
    ["Doğru akım kararlı", "Sabit", "İndüksiyon gerilimi yok"],
    ["Alternatif akım", "Düzenli değişir", "Alternatif gerilim"],
  ],
};

export const transformerObservationExample: WorkedExample = {
  title: transformerObservationExampleTitle,
  prompt: "Aynı çekirdekte birbirine tel ile bağlanmamış giriş ve çıkış sargısı var. Çıkış sargısı daha az sarımlı ve dirençli bir yükü besliyor. Önce doğru akım açılıyor. Ardından ideal alternatif kaynak deneniyor. Çıkışta ne değişir? Gerçek bir trafoda neden ısınma olur?",
  strategy: "Çekirdekteki ortak manyetik akının zamanla değişip değişmediğini izle. Sonra gerilim ve gücü ayrı karşılaştır.",
  steps: [
    { label: "Geçiş ile sabit durumu ayır", explanation: "Doğru akım yeni açılırken ortak akı kısa süre değişir. Çıkış uçlarında geçici gerilim oluşur. Akı sabitlendiğinde sürekli çıkış oluşmaz.", figureTitle: transformerObservationTitle },
    { label: "Alternatif akımda değişimi izle", explanation: "Ortak akı düzenli değiştiği için çıkış gerilimi de alternatiftir. İdeal modelde daha az çıkış sarımı daha küçük çıkış gerilimi verir." },
    { label: "Yük ve kayıpları düşün", explanation: "Bağlı yükten çıkış akımı geçer. İdeal modelde giriş gücü çıkış gücüne eşittir. Gerçekte sargı ve çekirdekte ısınma gibi kayıplar olduğundan çıkış gücü daha küçüktür." },
  ],
  answer: "Doğru akımın açılışında geçici çıkış oluşur, akı sabitlenince sona erer. Alternatif akım, daha az sarımlı çıkışta daha küçük bir alternatif gerilim verir. Gerçek trafoda giriş gücünün bir kısmı ısınmaya gider.",
  check: "Modelde çıkış sarımlarını artır. İdeal alternatif akım seçiliyken gerilimin karşılaştırması değişir. Sabit doğru akıma dönünce sarım eklemek sürekli gerilim oluşturmaz.",
  pitfall: "Çekirdekte manyetik akı bulunması tek başına çıkış gerilimi oluşturmaz. Akı zamanla değişmelidir.",
};

export const transformerUseTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kullanım yeri", "Gerilim değişimi", "Gerekçe"],
  rows: [
    ["Santralden iletim hattına geçiş", "Yükselir", "Aynı güç taşınırken hat akımı ve ısıl kayıp azalır."],
    ["Yerel dağıtım", "Düşer", "İletim gerilimi dağıtım şebekesine uygun seviyeye indirilir."],
    ["Düşük gerilimli bir cihazın trafolu beslemesi", "Düşer", "Cihazın istediği alternatif gerilim seviyesine yaklaşılır."],
  ],
};
