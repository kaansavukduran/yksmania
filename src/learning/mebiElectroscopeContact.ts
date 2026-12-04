import { electroscopeChargeText } from "./electroscopeInduction070";
import type { WorkedExample } from "./guides/types";

export const electroscopeContactTitle = "Temasla elektroskobun yükünü değiştir";
export const electroscopeContactExampleTitle = "Eşit ve zıt yükler dokununca";
export const initialScopeCharge = 6;

export function electroscopeContact(objectCharge: number) {
  const total = initialScopeCharge + objectCharge;
  const sharedCharge = total / 2;
  const change = Math.abs(sharedCharge) - initialScopeCharge;
  const observation = sharedCharge === 0 ? "Kapanır" : change > 0 ? "Daha çok açılır" : change < 0 ? "Daha az açılır" : "Açıklık aynı kalır";
  return { total, sharedCharge, observation };
}

export function chargeInNanocoulombs(charge: number) {
  return `${electroscopeChargeText(charge)} nC`;
}

const example: WorkedExample = {
  title: electroscopeContactExampleTitle,
  prompt: "Başlangıçta +6 nC yüklü bir elektroskoba aynı yük sığasına sahip −6 nC yüklü iletken bir cisim dokunuyor. Cisim ayrıldıktan sonra elektroskopta kaç nC yük kalır? Yapraklar ne yapar?",
  strategy: "İki iletkenin toplam yükünü bul. Bu örnekte ideal eşit sığa verildiği için denge yükünü ikiye böl.",
  steps: [
    { label: "İşaretleriyle topla", expression: "(+6) + (−6) = 0 nC", explanation: "Elektroskop ve dokunan cisim birlikte yalıtılmış. İkisi arasındaki aktarım toplam yükü değiştirmez." },
    { label: "Son yükü bul", expression: "0 / 2 = 0 nC", explanation: "Elektroskop nötr kalır ve yapraklar kapanır. Çizimde dokunma öncesiyle cisim ayrıldıktan sonraki durumu karşılaştır.", figureTitle: electroscopeContactExampleTitle },
  ],
  answer: "Elektroskopta 0 nC kalır ve yapraklar kapanır.",
  check: "İki iletkenin son yükleri 0 nC ve 0 nC. Toplam yine 0 nC.",
  pitfall: "Temassız yaklaşmada da yapraklar kapanabilir. Aynı gözlem tek başına net yükün değiştiğini göstermez.",
};

export const electroscopeContactSupplement = {
  title: electroscopeContactTitle,
  figureTitle: electroscopeContactTitle,
  paragraphs: [
    "Elektroskop +6 nC ile başlıyor. Topuza dokunan iletkenle elektron alışverişi yapabilir. Sistemi topraktan yalıtılmış ve iki iletkenin yük sığasını eşit kabul et. Temas dengesi sonrasında her birinde toplam yükün yarısı kalır.",
    "Yaprakların açıklığını ayırdıktan sonra gözle. Başlangıç yükü +6 nC iken son yük +6 veya −6 nC olursa bu modelde açıklık aynı kalır. Son yükün büyüklüğü artarsa açıklık büyür. Sıfır yükte yapraklar kapanır.",
    "Açıklık yükün işaretini tek başına göstermez. Şekildeki açılar yalnızca daha açık, daha kapalı ve kapalı durumlarını temsil eder.",
  ],
  summary: "İşaretli toplamı ikiye böl. Yaprak açıklığını karşılaştırmak için elektroskobun başlangıç ve son yük büyüklüklerini karşılaştır.",
  table: {
    headers: ["Gelen cismin yükü", "Elektroskobun son yükü", "Yapraklar"],
    rows: [-18, -6, 2, 6, 10].map(charge => {
      const state = electroscopeContact(charge);
      return [chargeInNanocoulombs(charge), chargeInNanocoulombs(state.sharedCharge), state.observation];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
