import { priceLifecycle, successivePercent } from "./forge011Math";
import { interestModel } from "./forge012Math";

export const rollbackTitle = "Ters yüzde aynı yüzdeyi geri eklemek değildir";
export const saleFloorTitle = "İndirim sınırını korunacak kâra göre hesapla";
export const yieldBaseTitle = "Para paylaşımı ile yeniden yatırmayı ayır";

export const ribbonCases = {
  restore: {
    title: rollbackTitle,
    question: "Etiketi yeniden 200 TL yapabilir misin?",
    firstName: "İlk indirim", firstRates: [20, 50, 100],
    secondName: "Sonraki artış", initial: 20, limit: 100,
    labels: ["İlk fiyat", "İndirimli fiyat", "Son fiyat"], ceiling: 400,
    guide: "İlk fiyat",
    paragraph: "200 TL’lik bir çantaya önce indirim, sonra zam uygula. Etiketi eski fiyatına döndürmek için kaç lira eklemen gerektiğini bul. Bu farkı indirimli fiyata böl.",
    summary: "200 TL’den %20 inince 160 TL kalır. Geri gereken 40 TL, 160 TL’nin %25’idir. Tam indirimde fiyat sıfırlandığı için yüzde artışıyla ilk tutara dönemezsin.",
  },
  profit: {
    title: saleFloorTitle,
    question: "En az %20 kârı koruyarak ne kadar indirim yapabilirsin?",
    firstName: "Maliyete eklenen oran", firstRates: [50, 100],
    secondName: "Etiket indirimi", initial: 20, limit: 100,
    labels: ["Maliyet", "Etiket", "Satış"], ceiling: 600,
    guide: "En düşük satış",
    paragraph: "Maliyeti 300 TL olan çantada %20 kâr için 60 TL kazanmalısın. Etiketi değiştirince 360 TL’lik satış hedefi yerinde kalır. İndirim yüzdesinin tabanı ise değişir.",
    summary: "450 TL’lik etikette 360 TL’nin altına düşmeden en çok 90 TL indirebilirsin. İndirim sınırı 90/450 = %20. 90/300 hesabı maliyeti taban alır.",
  },
  yield: {
    title: yieldBaseTitle,
    question: "İlk yılın getirisini de yatırmak kaç lira fark yaratır?",
    firstName: "İlk yıl getirisi", firstRates: [10, 20, 0],
    secondName: "İkinci yıl getirisi", initial: 15, limit: 50,
    labels: ["Anapara", "İlk yıl sonu", "İkinci yıl sonu"], ceiling: 7200,
    guide: "İlk getiri ayrı tutulursa",
    paragraph: "4.000 TL’yi iki tam yıl boyunca izle. İlk yılın getirisini ana paraya kattığında ikinci yılın yüzdesi yeni tutara uygulanır. Kesik çizgide ilk getiriyi ayırıp sakladığını ve ikinci yıl yalnız 4.000 TL’yi yatırdığını düşün. Vergi ve masraf yok.",
    summary: "Birinci yıl %10, ikinci yıl %15 getiride 4.000 TL önce 4.400 TL olur. İkinci yıl 660 TL kazanırsın. İlk 400 TL’yi kenarda tutsaydın ikinci yıl 600 TL kazanırdın. Aradaki 60 TL, 400 TL’nin %15’idir.",
  },
};

export type RibbonKind = keyof typeof ribbonCases;

export function ribbonSupplement(kind: RibbonKind) {
  const { title, paragraph, summary } = ribbonCases[kind];
  return { title, figureTitle: title, paragraphs: [paragraph], summary };
}

const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
export const lira = (n: number) => format.format(n) + " TL";
// All starting amounts and integer rates in this workshop give exact kuruş.
// Remove floating-point residue before comparing a result with the target.
const money = (amount: number) => Math.round(amount * 100) / 100;

export function priceRibbon(kind: RibbonKind, first: number, second: number) {
  const spec = ribbonCases[kind];
  if (!spec.firstRates.includes(first) || !Number.isInteger(second) || second < 0 || second > spec.limit)
    throw new RangeError("Etkinliğin dışında bir yüzde seçtin.");
  if (kind === "restore") {
    const { middle, final } = successivePercent(200, -first, second);
    const prices = [200, money(middle), money(final)];
    const gap = money(200 - final);
    const removed = money(200 - middle);
    return {
      prices, target: 200,
      verdict: !middle ? "Fiyat sıfırlandı. Sıfırın her yüzdesi sıfırdır." :
        !gap ? "İlk fiyata geri döndün." : gap > 0 ? "İlk fiyata " + lira(gap) + " kaldı." : "İlk fiyatı " + lira(-gap) + " aştın.",
      reason: !middle ? "Geri dönüş için bir tutar eklemek gerekir." :
        "İndirim " + lira(removed) + ". Aynı tutarı geri eklemek için " + format.format(removed) + " ÷ " +
        format.format(middle) + " = %" + format.format(100 * removed / middle) + " artış gerekir.",
    };
  }
  if (kind === "profit") {
    const { label, sale, gain, rate } = priceLifecycle(300, first, second);
    const prices = [300, money(label), money(sale)];
    const limit = 100 * (label - 360) / label;
    return {
      prices, target: 360,
      verdict: (prices[2] === 360 ? "Tam sınırdasın." : prices[2] < 360 ? "Hedefin altındasın." : "Hedefi geçtin.") +
        (money(gain) === 0 ? " Maliyetini geri aldın." : " Maliyete göre %" + format.format(Math.abs(rate)) +
          (gain > 0 ? " kâr ettin." : " zarar ettin.")),
      reason: "En çok " + lira(label - 360) + " indirim yapabilirsin. Bu farkı " + lira(label) +
        " olan etikete bölünce indirim sınırı %" + format.format(limit) + " olur.",
    };
  }
  const middle = interestModel(4000, first, 12, false)!.total;
  const final = interestModel(middle, second, 12, false)!.total;
  const target = money(middle + interestModel(4000, second, 12, false)!.interest);
  const extra = money(final - target);
  return {
    prices: [4000, money(middle), money(final)], target,
    verdict: extra ? "İlk getiriyi de yatırınca " + lira(extra) + " fazla kazanırsın."
      : "Dönemlerden birinin oranı sıfır. İki yöntem de aynı tutarı verir.",
    reason: "Yalnız 4.000 TL’yi yeniden yatırsan ikinci yıl " + lira(target - middle) +
      " kazanırdın. Aradaki fark, ilk yıl kazandığın " + lira(middle - 4000) + " üzerinden hesaplanan %" + second + " getiridir.",
  };
}
