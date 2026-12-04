import type { WorkedExample } from "./guides/types";
import { formatOhmMeasurement } from "./ohmFixedResistance";

export const seriesCellPolarityTitle = "Seri pillerde gerilimleri işaretiyle topla";
export const seriesCellPolarityExampleTitle = "İki pilin etkisine karşı 4 V";
export const seriesBulbResistance = 6;
const fixedCell = 1.5;
export const seriesCellModes = ["Bir pil", "İki aynı yönlü pil", "Üç aynı yönlü pil", "Üçüncü pil ters", "Seri yol açık"] as const;

export function seriesCellPolarity(mode: number, thirdVolts: number) {
  const cells = [
    [fixedCell],
    [fixedCell, fixedCell],
    [fixedCell, fixedCell, thirdVolts],
    [fixedCell, fixedCell, -thirdVolts],
    [fixedCell, fixedCell],
  ][mode];
  const emf = cells.reduce((sum, value) => sum + value, 0);
  const closed = mode !== 4;
  const current = closed ? emf / seriesBulbResistance : 0;
  const power = current * current * seriesBulbResistance;
  return { cells, emf, current, power, closed };
}

const f = formatOhmMeasurement;
const example: WorkedExample = {
  title: seriesCellPolarityExampleTitle,
  prompt: "6 Ω yükle aynı kapalı yolda iki 1,5 V üreteç aynı yönde, üçüncü 4 V üreteç ters yönde. Net EMK ve akımın yönü nedir?",
  strategy: "İlk iki pilin desteklediği yönü pozitif al. Ters üçüncü pilin EMK’sini bu toplama eksiyle kat.",
  steps: [
    { label: "İşaretli EMK toplamı", expression: "εeş = 1,5 + 1,5 − 4 = −1 V", explanation: "Üçüncü pilin etkisi diğer iki pilin toplamından büyük. Eksi işaret akımın seçilen yönün tersine olduğunu gösterir.", figureTitle: seriesCellPolarityExampleTitle },
    { label: "Akımın büyüklüğü", expression: "|I| = 1 V / 6 Ω = 1/6 A", explanation: "Tek seri yol olduğundan üç pilden geçen akım büyüklüğü aynıdır." },
  ],
  answer: "Seçilen yönde −1 V. Akım 1/6 A ve üçüncü pilin desteklediği yönde.",
  check: "Yön değişse de dirençte harcanan güç pozitiftir. P = I²R.",
  pitfall: "Akımı pil sayısına bölme. Seri yolun her yerinden aynı akım geçer.",
};

export const seriesCellPolaritySupplement = {
  title: seriesCellPolarityTitle,
  figureTitle: seriesCellPolarityTitle,
  paragraphs: [
    "Bir seri devreyi tek tur dolaş. Bir pilin eksi ucundan artı ucuna geçerken EMK’sini artı, artıdan eksiye geçerken eksi yaz. Aynı yöndeki pillerin etkileri eklenir.",
    "Örnek 6 Ω yükü sabit tutuyor. İki aynı yönlü 1,5 V pil toplam 3 V verir. Ters üçüncü pil 3 V olduğunda toplam sıfırdır. 3 V’tan büyük olduğunda akım yönü değişir. Bir seri yolda tüm pillerin akım büyüklüğü aynıdır. Bağlantı açılırsa EMK kalabilir ama yükten akım geçmez.",
    "Lamba sabit dirençli bir modeldir. Güç I²R olduğundan aynı lambadaki akım büyüklüğü arttıkça güç artar. Gerçek bir lambanın parlama eşiği yalnız pil sayısından çıkarılamaz.",
  ],
  summary: "İşaretli EMK’leri topla. I = εeş / R. Sonucun işareti akım yönünü, mutlak değeri akım büyüklüğünü gösterir.",
  table: {
    headers: ["Bağlantı", "Net EMK", "İşaretli akım", "Lamba gücü"],
    rows: seriesCellModes.map((mode, index) => {
      const state = seriesCellPolarity(index, 3);
      return [mode, `${f(state.emf)} V`, `${f(state.current)} A`, `${f(state.power)} W`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
