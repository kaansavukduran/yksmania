import { describe, expect, it } from "vitest";
import {
  attemptsLeft,
  checkCloze,
  checkMatch,
  checkOrder,
  clozeBank,
  formatNumberTr,
  moveItem,
  nearestIndex,
  parseCloze,
  parseNumberTr,
  placeMatch,
  placementHint,
  placementSlot,
  predictCorrect,
  quizPick,
  quizStart,
  shuffle,
  shuffleNotIdentity,
  stepAdvance,
  stepBack,
  stepNeedsChoice,
  stepPick,
  stepStart,
  stepSummary,
  withinTolerance,
  type StepDef,
} from "../src/ui/interactive/core";

describe("sıralama", () => {
  const ids = ["a", "b", "c", "d"];
  it("tohumlu karışım belirlenimci ve girdiyi değiştirmez", () => {
    expect(shuffle(ids, 7)).toEqual(shuffle(ids, 7));
    expect(ids).toEqual(["a", "b", "c", "d"]);
    expect([...shuffle(ids, 7)].sort()).toEqual(ids);
  });
  it("sıralama karışımı hiçbir tohumda zaten doğru sırayı vermez", () => {
    for (let s = 0; s < 300; s++) expect(shuffleNotIdentity(ids, s)).not.toEqual(ids);
    expect(shuffleNotIdentity(["x", "y"], 1)).toEqual(["y", "x"]);
    expect(shuffleNotIdentity(["x"], 1)).toEqual(["x"]);
  });
  it("öğe taşır ve sınırları kırpar", () => {
    expect(moveItem(ids, 0, 2)).toEqual(["b", "c", "a", "d"]);
    expect(moveItem(ids, 3, 0)).toEqual(["d", "a", "b", "c"]);
    expect(moveItem(ids, 1, 99)).toEqual(["a", "c", "d", "b"]);
    expect(moveItem(ids, 9, 0)).toEqual(ids);
  });
  it("sırayı öğe öğe denetler", () => {
    const r = checkOrder(["a", "c", "b", "d"], ids);
    expect(r.correct).toBe(false);
    expect(r.perItem).toEqual([true, false, false, true]);
    expect(r.correctCount).toBe(2);
    expect(r.expectedIndex.c).toBe(2);
    expect(checkOrder(ids, ids).correct).toBe(true);
    expect(checkOrder(["a", "b", "c"], ids).correct).toBe(false);
  });
});

describe("eşleştirme", () => {
  const pairs = [
    { id: "p1", left: "Mitokondri", right: "ATP" },
    { id: "p2", left: "Ribozom", right: "Protein" },
    { id: "p3", left: "Lizozom", right: "Sindirim" },
  ];
  it("dolu hedefe yerleştirmede takas yapar", () => {
    let s = placeMatch({ p1: null, p2: null, p3: null }, "p1", "p2");
    s = placeMatch(s, "p2", "p1");
    expect(s).toEqual({ p1: "p2", p2: "p1", p3: null });
    // p3 havuzdan p2 hedefine gelir: oradaki p1 havuza (p3'ün eski yeri) döner.
    s = placeMatch(s, "p3", "p2");
    expect(s).toEqual({ p1: null, p2: "p1", p3: "p2" });
    // Hedefteki kart başka hedefe taşınınca eski hedefi boşalır ya da takaslanır.
    s = placeMatch(s, "p3", "p1");
    expect(s).toEqual({ p1: null, p2: "p2", p3: "p1" });
    expect(placeMatch(s, "p3", null).p3).toBeNull();
  });
  it("eşleşmeleri denetler, boşu yanlış sayar", () => {
    const r = checkMatch({ p1: "p1", p2: "p3", p3: null }, pairs);
    expect(r).toMatchObject({ correct: false, correctCount: 1, total: 3, complete: false });
    expect(r.perItem).toEqual({ p1: true, p2: false, p3: false });
    expect(checkMatch({ p1: "p1", p2: "p2", p3: "p3" }, pairs).correct).toBe(true);
  });
});

describe("Türkçe sayı okuma", () => {
  const ok = (raw: string, unit?: string) => {
    const r = parseNumberTr(raw, unit);
    return r.ok ? r.value : r.reason;
  };
  it("ondalık virgül ve noktayı kabul eder", () => {
    expect(ok("3,5")).toBe(3.5);
    expect(ok("3.5")).toBe(3.5);
    expect(ok(" -2,25 ")).toBe(-2.25);
    expect(ok("−4")).toBe(-4);
    expect(ok("+7")).toBe(7);
    expect(ok(",5")).toBe(0.5);
    expect(ok("12,")).toBe(12);
  });
  it("binlik ayraçları, kesri, üssü ve sondaki birimi okur", () => {
    expect(ok("1.250,75")).toBe(1250.75);
    expect(ok("1.250.000")).toBe(1250000);
    expect(ok("1 250")).toBe(1250);
    expect(ok("3/4")).toBe(0.75);
    expect(ok("2,5e3")).toBe(2500);
    expect(ok("12 m/s", "m/s")).toBe(12);
    expect(ok("0,25 mol", "mol")).toBe(0.25);
  });
  it("boş ve geçersiz girdiyi ayırır", () => {
    expect(ok("")).toBe("empty");
    expect(ok("   ")).toBe("empty");
    expect(ok("abc")).toBe("invalid");
    expect(ok("3,5,1")).toBe("invalid");
    expect(ok("1,250.5")).toBe("invalid");
    expect(ok("1.25.3")).toBe("invalid");
    expect(ok("3/0")).toBe("invalid");
    expect(ok("12 km", "m/s")).toBe("invalid");
  });
  it("toleransı uygular", () => {
    expect(withinTolerance(5, { answer: 5 })).toBe(true);
    expect(withinTolerance(0.1 + 0.2, { answer: 0.3 })).toBe(true);
    expect(withinTolerance(5.04, { answer: 5, tolerance: 0.05 })).toBe(true);
    expect(withinTolerance(5.06, { answer: 5, tolerance: 0.05 })).toBe(false);
    expect(withinTolerance(0.254, { answer: 0.25, relativeTolerance: 0.02 })).toBe(true);
    expect(withinTolerance(0.26, { answer: 0.25, relativeTolerance: 0.02 })).toBe(false);
    expect(withinTolerance(-3.5, { answer: -3.5 })).toBe(true);
  });
  it("Türkçe biçimde yazar", () => {
    expect(formatNumberTr(3.5)).toBe("3,5");
    expect(formatNumberTr(-2)).toBe("−2");
    expect(formatNumberTr(1250)).toBe("1250");
    expect(formatNumberTr(12500)).toBe("12.500");
  });
});

describe("boşluk doldurma", () => {
  const model = parseCloze("Çalıştı [[ama]] kazanamadı; [[yine de|gene de]] üzülmedi.");
  it("metni ve boşlukları ayırır", () => {
    expect(model.blanks).toEqual([
      { index: 0, accepted: ["ama"] },
      { index: 1, accepted: ["yine de", "gene de"] },
    ]);
    expect(model.parts.map((p) => (p.kind === "text" ? p.text : `#${p.blank}`))).toEqual([
      "Çalıştı ",
      "#0",
      " kazanamadı; ",
      "#1",
      " üzülmedi.",
    ]);
  });
  it("Türkçe büyük-küçük harf ve boşluk farkını yok sayar, eş yanıtı kabul eder", () => {
    expect(checkCloze(["AMA", " gene  de "], model.blanks)).toEqual({ correct: true, perBlank: [true, true], correctCount: 2, complete: true });
    const r = checkCloze(["fakat", null], model.blanks);
    expect(r).toEqual({ correct: false, perBlank: [false, false], correctCount: 0, complete: false });
    expect(checkCloze(["İSTANBUL"], parseCloze("[[istanbul]]").blanks).correct).toBe(true);
  });
  it("banka her boşluğun ilk yanıtını ve çeldiricileri içerir", () => {
    const bank = clozeBank(model.blanks, ["çünkü"], 3);
    expect(bank.map((b) => b.text).sort()).toEqual(["ama", "çünkü", "yine de"].sort());
    expect(new Set(bank.map((b) => b.id)).size).toBe(3);
  });
});

describe("mikro sınav politikası", () => {
  it("varsayılan iki hakta biter, aynı şık iki kez sayılmaz", () => {
    let s = quizPick(quizStart(), 1, 2, 2);
    expect(s).toEqual({ attempts: [1], done: false, correct: false });
    expect(attemptsLeft(s, 2)).toBe(1);
    expect(quizPick(s, 1, 2, 2)).toBe(s);
    s = quizPick(s, 0, 2, 2);
    expect(s).toEqual({ attempts: [1, 0], done: true, correct: false });
    expect(quizPick(s, 2, 2, 2)).toBe(s);
  });
  it("doğru seçim hemen bitirir; sınırsız kipte doğruya kadar sürer", () => {
    expect(quizPick(quizStart(), 2, 2, 1)).toEqual({ attempts: [2], done: true, correct: true });
    expect(quizPick(quizStart(), 0, 2, 1).done).toBe(true);
    let s = quizStart();
    for (const c of [0, 1, 3]) s = quizPick(s, c, 2, "unlimited");
    expect(s.done).toBe(false);
    s = quizPick(s, 2, 2, "unlimited");
    expect(s).toEqual({ attempts: [0, 1, 3, 2], done: true, correct: true });
  });
});

describe("adım oynatıcı", () => {
  const steps: StepDef[] = [
    { text: "x = 180 km", choices: [{ text: "Toplam yol", correct: true }, { text: "Hız ortalaması" }] },
    { text: "t = 2 sa", choices: [{ text: "Böl" }, { text: "Çarp" }, { text: "Toplam süre", correct: true }] },
    { text: "v = 90 km/sa" },
  ];
  it("açma kipinde seçim istemeden ilerler ve geri alır", () => {
    let s = stepStart();
    expect(stepNeedsChoice(steps, s, false)).toBe(false);
    s = stepAdvance(steps, s, false);
    s = stepAdvance(steps, s, false);
    s = stepAdvance(steps, s, false);
    expect(s.revealed).toBe(3);
    expect(stepAdvance(steps, s, false)).toBe(s);
    expect(stepBack(s).revealed).toBe(2);
    expect(stepBack(stepStart()).revealed).toBe(0);
  });
  it("seç kipinde doğru aday adımı açar, yanlış aday elenir", () => {
    let s = stepStart();
    expect(stepNeedsChoice(steps, s, true)).toBe(true);
    expect(stepAdvance(steps, s, true)).toBe(s);
    let r = stepPick(steps, s, 0);
    expect(r.correct).toBe(true);
    s = r.state;
    expect(s.revealed).toBe(1);
    r = stepPick(steps, s, 1);
    expect(r).toMatchObject({ correct: false, state: { revealed: 1 } });
    s = r.state;
    expect(stepPick(steps, s, 1).state).toBe(s);
    s = stepPick(steps, s, 2).state;
    expect(s.revealed).toBe(2);
    expect(stepNeedsChoice(steps, s, true)).toBe(false);
    s = stepAdvance(steps, s, true);
    expect(s.revealed).toBe(3);
    expect(stepSummary(steps, s)).toEqual([
      { step: 0, picks: [0], firstTryCorrect: true },
      { step: 1, picks: [1, 2], firstTryCorrect: false },
    ]);
    expect(stepPick(steps, s, 0)).toEqual({ state: s, correct: false });
  });
});

describe("zaman şeridi ve tahmin", () => {
  const order = ["1299", "1302", "1326", "1329", "1354"];
  it("yerleştirme yuvasını ve yön ipucunu verir", () => {
    const visible = ["1299", "1302", "1329", "1354"];
    expect(placementSlot(order, visible, "1326")).toBe(2);
    expect(placementHint(order, visible, "1326", 2)).toBe("correct");
    expect(placementHint(order, visible, "1326", 0)).toBe("later");
    expect(placementHint(order, visible, "1326", 4)).toBe("earlier");
    expect(placementSlot(order, ["1302", "1326"], "1299")).toBe(0);
    expect(placementSlot(order, ["1299", "1302"], "1354")).toBe(2);
  });
  it("sürgü kesrini en yakın olaya çevirir", () => {
    expect(nearestIndex(0, 5)).toBe(0);
    expect(nearestIndex(0.49, 5)).toBe(2);
    expect(nearestIndex(1, 5)).toBe(4);
    expect(nearestIndex(2, 5)).toBe(4);
    expect(nearestIndex(0.5, 1)).toBe(0);
  });
  it("seçenekli ve sayısal tahmini değerlendirir", () => {
    expect(predictCorrect({ kind: "choice", answer: 2 }, 2)).toBe(true);
    expect(predictCorrect({ kind: "choice", answer: 2 }, 1)).toBe(false);
    expect(predictCorrect({ kind: "number", answer: 4, tolerance: 0.5 }, 4.4)).toBe(true);
    expect(predictCorrect({ kind: "number", answer: 4 }, 5)).toBe(false);
  });
});
