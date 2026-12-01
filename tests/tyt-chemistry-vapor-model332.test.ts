import { describe, expect, it } from "vitest";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

describe("TYT Kimya buhar ve nem modelleri", () => {
  it("yoğuşmayı sıfırdan başlatır ve denge bölgesinde iki hızı eşit çizer", () => {
    const figure = sectionFigures["buharlasma-buhar-basinci"]["Kapalı kapta ters olay birikir"];
    expect(figure.steps).toEqual(["Başlangıç", "Buhar birikiyor", "Dinamik denge"]);
    const frames = figure.steps!.map((_, step) => figure.draw(0, step));
    const curve = frames[0].els.find((element) => element.k === "poly" && element.tone === "c");
    const plateau = frames[0].els.find((element) => element.k === "seg" && element.tone === "c");
    if (curve?.k !== "poly" || plateau?.k !== "seg") throw new Error("Yoğuşma grafiği bulunamadı.");
    expect(curve.ps[0]).toEqual([0, 0]);
    expect(curve.ps.every((point) => point[1] >= 0)).toBe(true);
    expect(curve.ps.at(-1)).toEqual(plateau.a);
    expect(plateau.a[1]).toBe(plateau.b[1]);

    const rates = frames.map(({ els }) => {
      const evaporation = els.find((element) => element.k === "circle" && element.tone === "a");
      const condensation = els.find((element) => element.k === "circle" && element.tone === "c");
      if (evaporation?.k !== "circle" || condensation?.k !== "circle") throw new Error("Adımın hızları bulunamadı.");
      expect(evaporation.c[0]).toBe(condensation.c[0]);
      return { evaporation: evaporation.c[1], condensation: condensation.c[1] };
    });
    expect(rates[0].condensation).toBe(0);
    expect(rates[1].condensation).toBeGreaterThan(0);
    expect(rates[1].condensation).toBeLessThan(rates[1].evaporation);
    expect(rates[2].condensation).toBe(rates[2].evaporation);
    expect(rates[2].condensation).toBe(plateau.a[1]);
    expect(frames[2].readout?.join(" ")).toContain("eşit ve sıfırdan büyüktür");
  });

  it("toplam basınç ve bileşim sabitken aynı kısmi basınçla üç nem hesabını gösterir", () => {
    const figure = sectionFigures["kaynama-bagil-nem"]["Nem, su buharının bilgisidir"];
    expect(figure.caption).toContain("Hareketli pistonlu, sızdırmaz");
    expect(figure.caption).toContain("toplam basınç sabit kalır");
    expect(figure.caption).toContain("su buharı mol kesri de değişmez");
    expect(figure.caption).toContain("Yüzde hesabı ek pratiktir");
    expect(figure.steps).toEqual(["25 °C", "50 °C", "70 °C"]);
    const frames = figure.steps!.map((_, step) => figure.draw(0, step));
    for (const [index, result] of ["%50", "%12,9", "%5,1"].entries()) {
      const frame = frames[index];
      expect(frame.els).toEqual(expect.arrayContaining([expect.objectContaining({ k: "text", s: "11,9 mmHg" })]));
      expect(frame.readout?.join(" ")).toContain(`11,9 ÷ ${["23,8", "92,5", "233,7"][index]} = ${result}`);
    }
  });
});
