import { experimentalProbabilityTitle, trialPercent, trialSeries } from "./experimentalProbability";
import type { WorkedExample } from "./guides/types";

const example: WorkedExample = {
  title: "Yüzde elli bir seride sabit kalmak zorunda mı?",
  prompt: "Adil para modelinde 10 atışta 5 tura, aynı serinin ilk 25 atışında 11 tura gözleniyor. Her iki deneysel oranı bul. Teorik tura olasılığı değişti mi?",
  strategy: "Her iki satırda tura sayısını o satırdaki toplam atış sayısına böl. Teorik olasılığı adil para varsayımıyla ayrı hesapla.",
  steps: [
    { label: "İlk 10 atışı oku", expression: "5 / 10 = %50", explanation: "İlk seriyi 10 atışa getir. Gözlenen oran, bu noktada teorik kesik çizgiye denk gelir.", figureTitle: experimentalProbabilityTitle },
    { label: "Toplam 25 atışa kadar izle", expression: "11 / 25 = %44", explanation: "İlk 10 atış, 25 atış toplamının içindedir. İlk 10’u ikinci kez toplama." },
    { label: "Modeli veriden ayır", explanation: "Adil para varsayımıyla tek atışta tura olasılığı 1/2. Sonraki atış, oranı %50’ye döndürmek zorunda değildir." },
  ],
  answer: "Deneysel oranlar %50 ve %44. Teorik olasılık 1/2 olarak kalır.",
  check: "25 × 0,44 = 11 ve 10 × 0,50 = 5. Her yüzde kendi atış toplamına bağlıdır.",
  pitfall: "Başta %50 gözlemlediğin için sonraki ölçümlerde farkın hep azalacağını bekleme.",
};

export const experimentalProbabilitySupplement = {
  title: experimentalProbabilityTitle,
  figureTitle: experimentalProbabilityTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir para atışında iki sonuç var: yazı ve tura. Adil para modelinde ikisi eş olasılıklı, bu yüzden teorik tura olasılığı 1/2. Deneysel oran, gözlenen tura sayısının toplam atış sayısına bölünmesiyle bulunur.",
    "Grafikte iki sabit örnek seri var. Böylece aynı ayarı yeniden açtığında aynı kayıt okunur. Atış sayısı arttıkça serinin başından daha çok atış eklenir. Gözlenen oran bazen %50’ye yaklaşır, bazen uzaklaşır. Adil olma varsayımı tek bir küçük örnekten çıkarılmaz.",
    "İki seri aynı sayıda atışta farklı sonuç verebilir. Grafiğin bir noktası, tek atışın sonucu değil o ana kadarki bütün atışların oranıdır. Adil ve bağımsız atış modeli, bir sonraki sonucu önceki sayıların açığına göre değiştirmez.",
  ],
  summary: "Teorik olasılığı varsayımdan, deneysel oranı gözlenen sayımlardan bul. Adil para için 1/2 sabit kalır. Gözlenen tura sayısını o ana kadarki toplam atışa böl.",
  table: {
    layout: "table" as const,
    headers: ["Atış sayısı", "Seri 1 tura ve oran", "Seri 2 tura ve oran"],
    rows: [10, 25, 50, 100].map((n) =>
      [String(n), ...trialSeries.map((series) => {
        const value = series[n - 1];
        return `${value.heads}/${n} · %${trialPercent(value)}`;
      })]),
  },
  examples: [example],
};
