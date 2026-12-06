import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { answerState, bubbleSide, stageDirection } from "../src/pages/Academy";

const css = readFileSync(new URL("../src/pages/academy.css", import.meta.url), "utf8");

describe("Absürd Akademi hikâye hareketi", () => {
  it("aşama geçişinin yönünü aşama sırasından bulur", () => {
    expect(stageDirection("intro", "learn")).toBe("forward");
    expect(stageDirection("learn", "challenge")).toBe("forward");
    expect(stageDirection("challenge", "done")).toBe("forward");
    expect(stageDirection("done", "intro")).toBe("back");
    expect(stageDirection("challenge", "learn")).toBe("back");
  });

  it("yalnız kontrol edilen seçili seçeneği doğru ya da yanlış işaretler", () => {
    expect(answerState({ correct: true }, true, true)).toBe("correct");
    expect(answerState({ correct: false }, true, true)).toBe("incorrect");
    expect(answerState({}, true, true)).toBe("incorrect");
    expect(answerState({ correct: true }, true, false)).toBeUndefined();
    expect(answerState({ correct: true }, false, true)).toBeUndefined();
  });

  it("Aion’un sözlerini diğer karakterlerden ayırır", () => {
    expect(bubbleSide("Aion")).toBe("aion");
    expect(bubbleSide(" Aion ")).toBe("aion");
    expect(bubbleSide("Kâtip")).toBe("npc");
    expect(bubbleSide("Mikro-Bot")).toBe("npc");
  });

  it("animasyonlar hareket standardının süre ve eğrilerini kullanır", () => {
    const animations = [...css.matchAll(/animation(?:-delay)?:\s*([^;]+);/g)].map((m) => m[1]);
    expect(animations.length).toBeGreaterThanOrEqual(5);
    for (const value of animations) {
      const raw = value.replace(/var\(--[\w-]+(?:,[^)]*)?\)/g, "");
      expect(raw).not.toMatch(/\d+m?s\b/);
      expect(raw).not.toMatch(/\b(ease|ease-in|ease-out|ease-in-out|linear|cubic-bezier)\b/);
    }
    for (const name of ["academy-stage-in", "academy-stage-back", "academy-bubble-in", "academy-pop", "academy-shake"])
      expect(css).toContain(`@keyframes ${name}`);
  });

  it("azaltılmış hareketi ortak kurala bırakır ve animasyonlar durağan düzende biter", () => {
    expect(css).not.toMatch(/prefers-reduced-motion/);
    // Her kare yalnız başlangıç ya da ara durumu verir; son durum CSS'in kendisidir.
    const frames = [...css.matchAll(/@keyframes [\w-]+ \{([\s\S]*?)\n\}/g)].map((m) => m[1]);
    expect(frames.length).toBe(5);
    for (const body of frames) expect(body).not.toMatch(/\b(to|100%)\s*\{/);
  });

  it("kartın tamamı başlık bağlantısının dokunma alanıdır", () => {
    expect(css).toMatch(/\.academy-map li \{\s*position: relative;/);
    expect(css).toMatch(/\.academy-map h2 a::after \{\s*content: "";\s*position: absolute;\s*inset: 0;/);
  });
});
