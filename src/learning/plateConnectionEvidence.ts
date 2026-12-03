import type { WorkedExample } from "./guides/types";

export const plateConnectionTitle = "Levhaları ayırmadan önce bağlantıyı kontrol et";

export function plateConnectionRatios(gap: number, connected: boolean) {
  const capacitance = 1 / gap;
  const voltage = connected ? 1 : gap;
  return { gap, capacitance, voltage, charge: connected ? capacitance : 1, field: voltage / gap };
}

const plateConnectionExample: WorkedExample = {
  title: "Aynı aralık, iki farklı alan",
  prompt: "İki özdeş levha düzeneği aynı başlangıç gerilimine kadar yükleniyor. Birinin üreteci bağlı kalıyor. Diğerinin bağlantısı yük kaçırmadan kesiliyor. İki düzenekte de levha aralığı iki katına çıkarılırsa elektrik alan ve gerilim nasıl değişir?",
  strategy: "Önce sabit kalan niceliği seç. Sonra aynı yeni aralığı iki deney için ayrı uygula.",
  steps: [
    { label: "Bağlı çift", expression: "V = V₀, E = V₀/(2d₀) = E₀/2", explanation: "Üreteç gerilimi korur. Aralık arttığında sığa ve levha yükü azalır.", figureTitle: plateConnectionTitle },
    { label: "Bağlantı kesik", expression: "Q = Q₀, E ≈ Q₀/(εA) = E₀, V = E₀·2d₀ = 2V₀", explanation: "Yük kaçmıyorsa ve levha alanı ile ortam aynıysa orta bölgedeki alan korunur.", figureTitle: plateConnectionTitle },
  ],
  answer: "Bağlı düzende alan yarıya iner, gerilim aynı kalır. Bağlantısı kesilende alan aynı kalır, gerilim iki katına çıkar.",
  check: "İki durumda da yeni E×d, o düzeneğin yeni V değerini verir.",
  pitfall: "Üreteç bağlı kuralını, levhalar üreteçten ayrıldığında da uygulamak.",
};

export const plateConnectionSupplement = {
  title: plateConnectionTitle,
  figureTitle: plateConnectionTitle,
  appendSection: true as const,
  paragraphs: [
    "Levhalar aynı üretece bağlı kaldığında gerilim sabittir. Aralığı iki katına çıkarmak E = V/d ile alanı yarıya indirir. Aynı levha alanı ve ortamda sığa azaldığı için Q = CV ile levha yükü de yarıya iner.",
    "Üreteci ayırınca levhalardaki yük, kaçak yoksa korunur. Kenarlardan uzak, geniş levhalı ideal modelde E ≈ Q/(εA) olur. Aralık iki katına çıksa da alan aynı kalır. Bu durumda V = Ed nedeniyle gerilim iki katına çıkar.",
  ],
  summary: "Bağlı düzende V, bağlantısı kesik ideal düzende Q korunur. Aynı yeni aralıkta alan iki deneyde farklı değişir.",
  examples: [plateConnectionExample],
};
