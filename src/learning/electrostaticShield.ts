import type { WorkedExample } from "./guides/types";

export const electrostaticShieldTitle = "Kapalı metal kabuk dış alanı nasıl ekranlar?";
export const electrostaticShieldExampleTitle = "Dış alan varken boşluktaki alanı bul";
export const modelExternalField = 5;

export function electrostaticShield(external: number) {
  const induced = external === 0 ? 0 : -external;
  return { external, induced, cavity: external + induced };
}

const example: WorkedExample = {
  title: electrostaticShieldExampleTitle,
  prompt: "İçinde ayrı bir yük bulunmayan kapalı metal kabuk, sağa doğru 5 N/C’lik sabit dış alan içinde. Denge kurulduğunda kapalı boşlukta net elektrik alan ne olur?",
  strategy: "Uygulanan alan ile kabuğun yüzeyindeki yeniden dağılan yüklerin oluşturduğu alanı aynı doğrultuda topla.",
  steps: [
    { label: "Yüzeydeki işaretleri yerleştir", explanation: "Metal elektronları sola doğru yer değiştirir. Sol yüzeyde negatif ve sağ yüzeyde pozitif yük fazlası oluşur." },
    { label: "Boşluktaki iki etkiyi topla", expression: "+5 + (−5) = 0 N/C", explanation: "Dengede yüklerin oluşturduğu alan, boşlukta dışarıdan uygulanan alanı dengeler.", figureTitle: electrostaticShieldExampleTitle },
  ],
  answer: "Elektrostatik dengede boşluğun net elektrik alanı 0 N/C.",
  check: "Dışarıdaki alan sıfır olmaz. Boşluğa ayrıca yüklü bir cisim konursa oradaki toplam alanı yeniden düşünmek gerekir.",
  pitfall: "Her elektromanyetik dalganın açık ya da delikli bir kafes tarafından tamamen durdurulacağını varsayma.",
};

export const electrostaticShieldSupplement = {
  title: electrostaticShieldTitle,
  figureTitle: electrostaticShieldTitle,
  paragraphs: [
    "Boş bir kapalı metal kabuğu sabit elektrik alan içine koy. Metal içindeki serbest elektronlar dış alana ters yönde yer değiştirir. Yüzeyde eşit büyüklükte pozitif ve negatif yük fazlaları oluşur. Başlangıçta nötr olan yalıtılmış kabuğun toplam yükü sıfır kalır.",
    "Elektrostatik dengeye gelindiğinde metalin içindeki ve boşluktaki net alan sıfırdır. Modelde alan sağa ise yüzey yüklerinin boşluktaki katkısı sola yönelir. Dış alanı sola çevirerek yüzey işaretlerinin de tersine döndüğünü incele.",
    "Bu karşılaştırma ideal kapalı metal kabuk ve sabit dış alan içindir. Açıklıklar, malzeme ile elektromanyetik dalganın frekansı ekranlamayı etkiler. Gerçek cihazları karşılaştırırken bu ayrıntılara bakılır.",
  ],
  summary: "Sabit dış alanda, ideal kapalı iletkenin yüksüz boşluğunda denge net alanı sıfırdır. Yüzey yükleri dış etkiyle yer değiştirir.",
  table: {
    headers: ["Uygulanan alan", "Yüzey yüklerinin boşluğa katkısı", "Boşlukta net alan"],
    rows: [-5, 0, 5].map(field => {
      const { external, induced, cavity } = electrostaticShield(field);
      return [external, induced, cavity].map(value => `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)} N/C`);
    }),
  },
  examples: [example],
  appendSection: true as const,
};
