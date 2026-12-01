import { describe, expect, it } from "vitest";
import { academyEpisodeForLesson } from "../src/learning/academyEpisodes";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import type { FigureFrame } from "../src/learning/sectionFigures/figureKit";

function activity(lessonId: string) {
  const model = academyEpisodeForLesson(lessonId)?.activity;
  if (!model || !("figureTitle" in model)) throw new Error(`Etkinlik bulunamadı: ${lessonId}`);
  const figure = model.figure ?? sectionFigures[lessonId]?.[model.figureTitle];
  if (!figure?.steps) throw new Error(`Adımlı çizim bulunamadı: ${lessonId}`);
  return { labels: figure.steps, frames: figure.steps.map((_, step) => figure.draw(0, step)) };
}

const emphasized = ({ els }: FigureFrame) => els.flatMap((element) => element.k === "text" && element.bold ? [element.s] : []);
const arrows = ({ els }: FigureFrame) => els.filter((element) => element.k === "vec" && element.bold);
const readout = (frame: FigureFrame) => frame.readout?.join(" ");

describe("Hikâyeli çalışmada kimya ve biyoloji şekilleri", () => {
  it("Cl–Cl dipolsüzdür ve H–Cl ile H–F okları negatif uca yönelir", () => {
    const { labels, frames: [chlorine, hcl, hf] } = activity("kovalent-bag-polar-apolar");
    expect(labels).toEqual(["Cl–Cl", "H–Cl", "H–F"]);
    expect(arrows(chlorine)).toHaveLength(0);
    expect(emphasized(chlorine)).toContain("Apolar bağ");
    expect(readout(chlorine)).toContain("3,16 − 3,16 = 0");
    for (const polar of [hcl, hf]) {
      expect(arrows(polar)).toMatchObject([{ a: [0.1, 0.68], b: [2.4, 0.68] }]);
      expect(polar.els).toEqual(expect.arrayContaining([
        expect.objectContaining({ k: "text", s: "δ+", p: [0, -0.46] }),
        expect.objectContaining({ k: "text", s: "δ−", p: [2.5, -0.46] }),
      ]));
    }
    expect(readout(hcl)).toContain("= 0,96");
    expect(readout(hf)).toContain("= 1,78");
  });

  it("mide şemasında enzim etkinleşmesini ve protein hidrolizini ayrı gösterir", () => {
    const { labels, frames: [activation, digestion] } = activity("sindirim-mide");
    expect(labels).toEqual(["Pepsinin etkinleşmesi", "Proteinin parçalanması"]);
    expect(arrows(activation)).toMatchObject([{ a: [178, -70], b: [360, -70] }]);
    expect(arrows(digestion)).toMatchObject([{ a: [160, -250], b: [342, -250] }]);
    expect(readout(activation)).toContain("pepsinojen, etkin enzim olan pepsine dönüşür");
    expect(readout(digestion)).toContain("Daha küçük peptitler oluşur");
  });

  it("fotosentezde girdileri, karbon bağlanmasını ve yeniden kullanılan taşıyıcıları izletir", () => {
    const { labels, frames: [light, carbon, recycle] } = activity("ayt-fotosentez-tepkimeler");
    expect(labels).toHaveLength(3);
    expect(emphasized(light)).toEqual(expect.arrayContaining(["O₂", "ışık, H₂O"]));
    expect(emphasized(carbon)).toEqual(expect.arrayContaining(["CO₂", "trioz fosfat"]));
    expect(arrows(recycle)).toMatchObject([{ a: [4.7, -0.45], b: [1.7, -0.45] }]);
    expect(readout(light)).toContain("Su parçalandığında O₂ açığa çıkar");
    expect(readout(recycle)).toContain("NADP⁺, ışığa bağlı tepkimelerde yeniden kullanılabilir");
  });

  it("yaprak kesitinde üç doku sistemi sırayla vurgulanır", () => {
    const { labels, frames: [cover, ground, vascular] } = activity("ayt-yaprak-yapisi");
    expect(labels).toEqual(["Örtü doku", "Temel doku", "İletim doku"]);
    expect(emphasized(cover)).toEqual(["epidermis", "kütikula", "alt epidermis"]);
    expect(emphasized(ground)).toEqual(["palizat mezofil", "sünger mezofil"]);
    expect(emphasized(vascular)).toEqual(["damar: iletim"]);
    expect(readout(vascular)).toContain("ksilem su ve mineralleri getirir");
  });
});
