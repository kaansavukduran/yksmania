import type { WorkedExample } from "./guides/types";

export const wholeTrayTitle = "Kalan fidelerden başlangıcı bul";
export const shareTrayTitle = "Tam kasalarla siparişi karşıla";
export const firstTrays = { total: 24, sent: 2 };

export function readTrays({ total, sent }: typeof firstTrays) {
  if (!Number.isInteger(total) || total < 12 || total > 36 || total % 6 ||
      !Number.isInteger(sent) || sent < 0 || sent > 6) throw new RangeError("Altı eş kasa için geçersiz seçim.");
  const per = total / 6;
  const shipped = sent * per;
  const left = total - shipped;
  const note = "Her kasada " + per + " fide. " + sent + " kasa gitti, " + (6 - sent) + " kasa kaldı.";
  const caption = "Toplam " + total + " fide. " + note + " Giden " + shipped + " fide, kalan " + left + " fide.";
  const goal = 12;
  const possible = goal % per === 0;
  const answer = !possible ? "Tam kasalarla 12 fide gönderilemez. İki kasada 10, üç kasada 15 fide var."
    : shipped === goal ? "Sipariş tamam. Pay " + sent + " çünkü " + sent + " × " + per + " = 12."
    : shipped < goal ? (goal - shipped) + " fide eksik." : (shipped - goal) + " fide fazla.";
  return { total, sent, per, shipped, left, note, caption, possible, answer };
}

const wholeExample: WorkedExample = {
  title: "Kalan dört kasayı say",
  prompt: "Altı kasada eşit sayıda fide vardı. İki kasa gönderildikten sonra 20 fide kaldı. Başlangıçta kaç fide vardı?",
  strategy: "Önce geride kaç kasa kaldığını bul. Kalan fideleri yalnız bu kasalara böl.",
  steps: [
    { label: "Kalan kasa", expression: "6 − 2 = 4", explanation: "Giden iki kasa, kalan fidelerin sayımına girmez." },
    { label: "Tek kasa", expression: "20 ÷ 4 = 5", explanation: "Kasalar eşit dolu. Giden iki kasada da beşer fide vardı." },
    { label: "İlk toplam", expression: "6 × 5 = 30", explanation: "Başlangıçta kalan dört kasa ile giden iki kasa bir aradaydı." },
  ],
  answer: "Başlangıçta 30 fide vardı.",
  check: "30 − 2 × 5 = 20. Gidenlerle kalanlar aynı toplamı veriyor.",
  pitfall: "20 fideyi ilk baştaki altı kasaya bölmek.",
};
const shareExample: WorkedExample = {
  title: "Aynı sipariş için değişen pay",
  prompt: "Altı eşit dolu kasada 24 fide var. Tam kasalar göndererek 12 fideyi ayır. Gönderilen kısmı paydası 6 olan bir kesirle yaz. Toplam 36 olsaydı pay ne olurdu?",
  strategy: "Bir kasadaki fide sayısını bul. Sipariş miktarını bu sayıya bölerek kaç kasa gerektiğini hesapla.",
  steps: [
    { label: "24 fide", expression: "24 ÷ 6 = 4", explanation: "Her kasada dört fide var. Altı kasanın her biri bütünün 1/6’sı." },
    { label: "İlk pay", expression: "12 ÷ 4 = 3", explanation: "Üç kasa seç. Gönderilen kısım 3/6, yani bütünün yarısı." },
    { label: "Yeni bütün", expression: "36 ÷ 6 = 6 ve 12 ÷ 6 = 2", explanation: "Kasalar artık altışar fide taşıyor. Aynı sipariş için iki kasa yeter." },
  ],
  answer: "Payda 6 iken ilk pay 3, yeni pay 2 olur.",
  check: "24 × 3/6 = 12 ve 36 × 2/6 = 12. İki farklı kesir aynı sayıda fideyi gösteriyor.",
  pitfall: "Sipariş aynı kaldığı için kesrin de aynı kalacağını sanmak.",
};

export const wholeTraySupplement = {
  title: wholeTrayTitle, appendSection: true as const, figureTitle: wholeTrayTitle, examples: [wholeExample],
  paragraphs: [
    "Bir kasadaki fide sayısına x diyelim. Her kasada aynı sayıda fide varsa iki kasa 2x, altı kasa 6x fide taşır. Bir kasayı tek bir fide gibi sayma.",
    "Giden ile kalanı aynı birimde yaz. Altı kasadan ikisi yola çıkarsa kalan miktar 6x − 2x = 4x olur. Kalan fide sayısını biliyorsan önce x’i, sonra başlangıçtaki 6x’i bulabilirsin.",
  ],
  summary: "Eşit dolu kasalarda kalan fide sayısını kalan kasa sayısına böl. Bir kasadaki fide sayısını başlangıçtaki kasa sayısıyla çarp.",
};

export const shareTraySupplement = {
  title: shareTrayTitle, appendSection: true as const, figureTitle: shareTrayTitle, examples: [shareExample],
  paragraphs: [
    "Altı kasa eşit sayıda fide içeriyorsa bir kasa bütünün altıda biridir. Payda 6, bütünün kaç eş parçaya ayrıldığını gösterir. Pay ise gönderdiğin kasa sayısıdır.",
    "Bütün değiştiğinde önce yeni kasayı say. Yalnız tam kasa gönderebiliyorsan istenen fide sayısının bir kasadaki fide sayısına tam bölünmesi gerekir. Tek tek fide göndermek serbest olsaydı bu koşul kalkardı.",
  ],
  summary: "Payda 6 iken tek kasadaki miktar bütünün 1/6’sıdır. Sipariş miktarını tek kasa miktarına böl. Tam kasa şartı varsa sonucun tam sayı olduğunu da kontrol et.",
};
