import type { WorkedExample } from "./guides/types";

export const anaerobicEnergyTitle = "Prokaryot zarındaki enerji düzenini gör";

const anaerobicEnergyExample: WorkedExample = {
  title: "Oksijensiz ortamda iki ATP yolunu ayır",
  prompt: "Bir bakteride glikoliz sırasında bir ara ürün ADP’ye fosfat veriyor. Aynı hücre, başka bir süreçte elektronları zar zinciri üzerinden nitrata aktararak proton farkı kuruyor. İki ATP üretim yolunu tanımla.",
  strategy: "Birinde fosfatı kimin verdiğine, diğerinde ATP sentazı hangi farkın çalıştırdığına bak.",
  steps: [
    { label: "Fosfatın doğrudan aktarılması", expression: "Fosfatlı ara ürün + ADP → ATP + ürün", explanation: "Fosfat bir ara üründen ADP’ye geçer. Bu olay substrat düzeyinde fosforilasyondur.", figureTitle: anaerobicEnergyTitle },
    { label: "Elektronlar ve proton farkı", expression: "Elektron vericisi → ETS → NO₃⁻", explanation: "Nitrat elektron alırken hücre zarı boyunca proton farkı oluşabilir.", figureTitle: anaerobicEnergyTitle },
    { label: "ATP sentaz", explanation: "Protonların zardan geri geçişi ATP sentazı çalıştırır. Bu ATP üretimi oksidatif fosforilasyondur.", figureTitle: anaerobicEnergyTitle },
  ],
  answer: "İlk olay substrat düzeyinde, ikinci olay oksidatif fosforilasyondur. İkinci olay için O₂’nin yerine örnekte nitrat elektron alır.",
  check: "ATP sentazın kullandığı proton akışı ile zincirde ilerleyen elektronları ayrı göster.",
  pitfall: "Oksijensiz ortamda oksidatif fosforilasyon yapılamayacağını sanmak.",
};

export const anaerobicEnergySupplement = {
  title: anaerobicEnergyTitle,
  figureTitle: anaerobicEnergyTitle,
  paragraphs: [
    "Glikolizde bir ara ürünün ADP’ye doğrudan fosfat aktarması substrat düzeyinde fosforilasyondur. Solunumsal elektron taşıma zincirine bağlı ATP üretimi ise oksidatif fosforilasyondur. Buradaki “oksidatif”, elektron vericisinin oksitlenmesini anlatır. Son elektron alıcısı, bu oksijensiz örnekte nitrattır.",
  ],
  summary: "Substrat düzeyinde bir ara ürün ADP’ye fosfat verir. Oksidatif fosforilasyonda elektron taşıma zincirinin kurduğu proton farkı ATP sentazı çalıştırır. Modelde O₂ yerine nitrat son alıcıdır.",
  examples: [anaerobicEnergyExample],
};
