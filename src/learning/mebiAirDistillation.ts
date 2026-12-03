import type { GuideSection, WorkedExample } from "./guides/types";

export const airDistillationTitle = "Azot ve oksijenin kaynama sınırlarını karşılaştır";
export const nitrogenDewarTitle = "Sıvı azot için kullanılan Dewar kabı";
export const nitrogenDewarSource = "https://commons.wikimedia.org/w/index.php?title=File:Filling-of-dewar-container-with-liquid-nitrogen.jpg&oldid=1252761847";
export const nitrogenDewarLicence = "https://creativecommons.org/licenses/by-sa/4.0/";

export const dryAirComposition = [["N₂", 78], ["O₂", 21], ["Diğer gazlar", 1]] as const;
const celsius = (kelvin: number) => kelvin - 273.15;
export const normalAirBoiling = [
  { formula: "N₂", name: "Azot", temperature: Number(celsius(77.34).toFixed(1)) },
  { formula: "O₂", name: "Oksijen", temperature: Math.round(celsius(90.2)) },
] as const;
export const airTempLabel = (temperature: number) => String(temperature).replace("-", "−").replace(".", ",");
export const pureGasPhase = (temperature: number, threshold: number) => temperature < threshold ? "Sıvı" : temperature > threshold ? "Gaz" : "Faz dengesi";

const table: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kuru havadaki bileşen", "Hacimce yaklaşık pay", "Saf maddenin normal kaynama noktası"],
  rows: dryAirComposition.map(([formula, fraction]) => {
    const phase = normalAirBoiling.find((species) => species.formula === formula);
    return [formula, `%${fraction}`, phase ? `${airTempLabel(phase.temperature)} °C` : "Birden çok tür içerir"];
  }),
};

const example: WorkedExample = {
  title: "−190 °C’de saf azot ve saf oksijen",
  prompt: "Normal basınçta ayrı iki kapta saf N₂ ve saf O₂ var. −190 °C, azotun yaklaşık −195,8 °C ve oksijenin yaklaşık −183 °C kaynama noktasını nasıl keser? Her kapta hangi faz beklenir?",
  strategy: "Aynı sıcaklığı her saf maddenin kendi kaynama noktasıyla karşılaştır.",
  steps: [
    { label: "Azot", expression: "−190 °C > −195,8 °C", explanation: "Normal basınçta bu koşul saf azotun gaz tarafındadır." },
    { label: "Oksijen", expression: "−190 °C < −183 °C", explanation: "Bu koşul saf oksijenin sıvı tarafındadır. Sıcaklık erime sıcaklığının üzerindedir.", figureTitle: airDistillationTitle },
  ],
  answer: "Saf azot gaz, saf oksijen sıvı.",
  check: "Sayı doğrusunda −190, −195,8 ile −183 arasındadır.",
  pitfall: "Saf madde sınırlarını karışımın kesin ayırma sıcaklıkları saymak.",
};

export const mebiAirSupplements = [{
  title: airDistillationTitle,
  figureTitle: airDistillationTitle,
  paragraphs: [
    "Kuru havanın yaklaşık hacim payları %78 N₂, %21 O₂ ve %1 diğer gazlardır. Su buharı miktarı değişkendir. Kuru hava payına su buharını bir daha ekleme.",
    "Saf azotun normal kaynama noktası saf oksijeninkinden düşüktür. Sıvı havayı ısıtırken gaz tarafı önce azotça zenginleşir. Gaz karışımı soğurken ilk sıvı oksijence zenginleşir. Çizimdeki sıcaklıklar ayrı saf maddelere aittir. Gerçek karışımda sıcaklık ve bileşim birlikte değişir.",
  ],
  summary: "Normal basınçta saf N₂ yaklaşık −195,8 °C, O₂ yaklaşık −183 °C’de kaynar. Sıvı hava ısınırken azot gaz fazına daha kolay geçer.",
  appendSection: true as const,
  table,
  examples: [example],
}, {
  title: "Sıvı azot fotoğrafında ne görürüz?",
  figureTitle: nitrogenDewarTitle,
  paragraphs: ["Gerçek fotoğrafta sıvı azot için ayrılmış bir Dewar kabının dolum bağlantısı görülür. Metal bağlantıdaki beyaz kırağı, çevredeki su buharının çok soğuk yüzeyde birikip katılaşmasıyla oluşur. Fotoğraftan azotun kaynama sıcaklığını ölçemeyiz."],
  summary: "Dewar kabı ve kırağı çok düşük sıcaklık koşulunu gösterir. Saf azotun kaynama noktası ayrı ölçüm verisidir.",
  appendSection: true as const,
}];
