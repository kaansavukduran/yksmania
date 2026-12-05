import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { SectionFigureView, type FigureDef } from "../src/learning/sectionFigures/figureKit";
import { RecallCheckCard, revealIn } from "../src/learning/RecallCheckCard";

const played: FigureDef = {
  caption: "Bir nokta doğru üzerinde ilerler.",
  alt: "Doğru parçası ve üzerinde hareket eden nokta.",
  param: { label: "Konum", min: 0, max: 10, step: 1, init: 2 },
  steps: ["Doğru", "Nokta"],
  draw: (value) => ({
    els: [
      { k: "seg", a: [0, 0], b: [10, 0] },
      { k: "seg", a: [value, 0], b: [value, 1] },
    ],
  }),
};

const figure = () =>
  renderToStaticMarkup(createElement(SectionFigureView, { def: played, title: "Hareket" }));

function stubMotion({ app, system }: { app: "on" | "off"; system: "reduce" | "no-preference" }) {
  vi.stubGlobal("document", { documentElement: { dataset: { motion: app } } });
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: system === "reduce" && query.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("lesson reading motion gates", () => {
  it("offers figure playback only when both the app setting and the system allow motion", () => {
    stubMotion({ app: "on", system: "no-preference" });
    expect(figure()).toContain(">Oynat<");
    stubMotion({ app: "off", system: "no-preference" });
    expect(figure()).not.toContain(">Oynat<");
    stubMotion({ app: "on", system: "reduce" });
    expect(figure()).not.toContain(">Oynat<");
  });

  it("keeps the step controls, slider and caption whatever the motion setting", () => {
    for (const app of ["on", "off"] as const) {
      stubMotion({ app, system: "no-preference" });
      const html = figure();
      expect(html).toContain(">Geri<");
      expect(html).toContain(">İleri<");
      expect(html).toContain("1/2 · Doğru");
      expect(html).toContain('type="range"');
      expect(html).toContain("Bir nokta doğru üzerinde ilerler.");
    }
  });

  it("reveals answers through the shared gate and never leaves a fill behind", () => {
    const element = { animate: vi.fn() } as unknown as Element;
    stubMotion({ app: "off", system: "no-preference" });
    revealIn(element);
    expect(element.animate).not.toHaveBeenCalled();
    stubMotion({ app: "on", system: "reduce" });
    revealIn(element);
    expect(element.animate).not.toHaveBeenCalled();
    stubMotion({ app: "on", system: "no-preference" });
    revealIn(element, 90);
    expect(element.animate).toHaveBeenCalledTimes(1);
    const [frames, options] = vi.mocked(element.animate).mock.calls[0];
    expect((frames as Keyframe[]).at(-1)).toEqual({ opacity: 1, transform: "none" });
    expect(options).toMatchObject({ delay: 90, fill: "backwards" });
  });

  it("still keeps the recall answer behind one tap", () => {
    stubMotion({ app: "on", system: "no-preference" });
    const html = renderToStaticMarkup(
      createElement(RecallCheckCard, { check: { after: 1, prompt: "Hız nedir?", answer: "Birim zamandaki yol." } }),
    );
    expect(html).toContain("Cevabı göster");
    expect(html).not.toContain("Birim zamandaki yol.");
  });
});
