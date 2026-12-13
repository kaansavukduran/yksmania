import { eq036Balance, eq036Format, eq036Fraction, eq036Solve } from "./linearEquationsSource036Model";

export const panBalanceTitle = "Terazide kutuyu yalnız bırak";

export const panBalanceSupplement = {
  title: panBalanceTitle,
  figureTitle: panBalanceTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir kuyumcu eş kollu terazide özdeş kutuları tartıyor. Her kutunun gram cinsinden kütlesine x diyelim. Bir kefede üç kutu ve iki tane 1 gramlık ağırlık varsa o kefe 3x + 2 gram taşır.",
    "Dengedeki iki kefeden de aynı kütleyi alırsan bir taraf ağır basamaz. Önce ortak kutuları, sonra ortak gramları kaldır. İşlem sırasını değiştirince de aynı kutu kütlesini bulabiliyor musun?",
  ],
  summary: "Eşit iki kütleden aynı miktarı çıkar. Bir kefede yalnız özdeş kutular, diğerinde yalnız gram ağırlıkları kalınca iki tarafı da kalan kutu sayısına böl. Sonucu ilk eşitliğin her iki yanında denetle.",
  recall: [{
    prompt: "3x + 2 = x + 9 eşitliğinde sağdaki kutuyu alınca sol kefeden ne almalısın?",
    answer: "Aynı kütlede bir kutu al. İki kutu ve 2 g, toplam 9 g eder. İki taraftan 2 g çıkar ve 7 gramı ikiye böl. Bir kutu 7/2 gramdır.",
  }],
};

export const weighings = [
  { boxes: 3, grams: 2, otherBoxes: 1, otherGrams: 10 },
  { boxes: 4, grams: 1, otherBoxes: 1, otherGrams: 7 },
  { boxes: 3, grams: 2, otherBoxes: 1, otherGrams: 9 },
] as const;

export type Weighing = typeof weighings[number];
export type PanTarget = "left" | "right" | "both";
type Item = "boxes" | "grams";
type Side = Exclude<PanTarget, "both">;

export interface PanMove {
  item: Item;
  target: PanTarget;
}

export function term(boxes: number, grams: number) {
  const boxTerm = boxes === 1 ? "x" : boxes + "x";
  return boxes ? boxTerm + (grams ? " + " + grams : "") : String(grams);
}

export function initialEquation(w: Weighing) {
  return term(w.boxes, w.grams) + " = " + term(w.otherBoxes, w.otherGrams);
}

// Every comparison uses the ORIGINAL mass. Solving a changed equation would
// silently give the boxes a different mass after a one-sided mistake.
export function panFrame(w: Weighing, moves: readonly (PanMove | "divide")[]) {
  const root = eq036Solve(w.boxes, w.grams, w.otherBoxes, w.otherGrams).root;
  if (!root) throw new RangeError("Kutunun tek bir kütlesi olmalı.");
  let a: number = w.boxes, b: number = w.grams, c: number = w.otherBoxes, d: number = w.otherGrams;
  let pending: { item: Item; target: Side } | null = null;
  let divided = false;
  let note = "Kutuların hepsi aynı kütlede. İki yandan da birer kutu alınca toplamlar eşit kalır.";
  for (const move of moves) {
    if (divided) throw new RangeError("Tek kutu kaldı.");
    if (move === "divide") {
      if (pending || b || c) throw new RangeError("Önce ortak yükleri ayır.");
      divided = true;
      note = "İki tarafı da " + a + " eşit paya ayır. Solda her paya bir kutu, sağda " + eq036Format(eq036Fraction(d, a)) + " g düşer.";
      continue;
    }
    const { item, target } = move;
    if (pending && (target !== pending.target || item !== pending.item)) throw new RangeError("Eksik işlemi tamamla.");
    if (!pending && (item === "boxes" ? !c : !b)) throw new RangeError("Bu ortak yük zaten çıkarıldı.");
    const boxes = item === "boxes" ? w.otherBoxes : 0;
    const grams = item === "grams" ? w.grams : 0;
    if (target !== "right") { a -= boxes; b -= grams; }
    if (target !== "left") { c -= boxes; d -= grams; }
    if (a < 1 || b < 0 || c < 0 || d < 0) throw new RangeError("Bu yük kefede kalmadı.");
    pending = (pending || target === "both") ? null : { item, target: target === "left" ? "right" : "left" };
    const removed = boxes ? term(boxes, 0) : String(grams);
    note = pending
      ? (target === "left" ? "Sol" : "Sağ") + " kefe hafifledi. Kutunun kütlesi değişmedi. İlk denklemin çözümü bu iki tarafı artık eşitlemiyor."
      : "İki taraftan da " + removed + " çıkarınca denge korundu. " +
        (!b && !c ? "Şimdi kutuların toplam kütlesini biliyorsun." : b ? "Solda hâlâ gram ağırlıkları var." : "Sağda hâlâ bir kutu var.");
  }
  const measured = eq036Balance(a, b, c, d, root.n, root.d);
  const sign = Math.sign(measured.difference.n);
  const relation = sign > 0 ? " > " : sign < 0 ? " < " : " = ";
  const share = eq036Fraction(d, divided ? a : 1);
  const left = divided ? "x" : term(a, b);
  const right = divided ? eq036Format(share) : term(c, d);
  const direction = sign > 0 ? "Sol kefe aşağıda" : sign < 0 ? "Sağ kefe aşağıda" : "Kefeler dengede";
  const check = divided ? eq036Balance(w.boxes, w.grams, w.otherBoxes, w.otherGrams, share.n, share.d) : null;
  return {
    leftBoxes: divided ? 1 : a, leftGrams: b, rightBoxes: c, rightGrams: share.n / share.d,
    expression: left + relation + right, direction, sign, pending, note, divided,
    canDivide: !b && !c && !pending && !divided, parts: a,
    check: check && "İlk terazide x yerine " + eq036Format(share) + " yaz. Solda " + w.boxes + " × " + eq036Format(share) +
      " + " + w.grams + " = " + eq036Format(check.left) + " g, sağda " + eq036Format(share) + " + " + w.otherGrams +
      " = " + eq036Format(check.right) + " g elde edersin.",
  };
}
