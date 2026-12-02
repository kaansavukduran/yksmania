import { describe, expect, it } from "vitest";
import { questionGuidanceSchema } from "../src/domain/questionHelpModel";
import { includedAngleSourceFigure, threeSidesSourceFigure } from "../src/learning/congruenceSourceCoordinates";
import { geometryConsistencyFigure } from "../src/learning/congruenceSourceConsistency";
import { anglePairSourceFigure } from "../src/learning/congruenceSourceAnglePairs";
import { akaKkkSourceRecall, crossedEqualLengthsFigure, kakSourceRecall } from "../src/learning/congruenceSourceRecall";
import { geometryFigures031 } from "../src/learning/sectionFigures/geometryFigures031";
import { componentFigure, ratioRepairFigure } from "../src/learning/rightTriangleTrig";
import { angleAt, dist } from "../src/learning/sectionFigures/figureKit";
import { equalMeasuresFigure, shapeSimilarityFigure } from "../src/learning/ogmShapeSimilarity";
import { ogmCongruenceFigure } from "../src/learning/geometryCongruenceOgm";
import {
  geometryFoundation031Guides as guides,
  geometryFoundation031Lessons as lessons,
  geometryFoundation031Sheets as sheets,
  geometryFoundation031Topics as topics,
} from "../src/learning/geometryFoundation031";

const ids = [
  "tyt-geo-temel-acilar-031",
  "tyt-geo-ucgende-acilar-031",
  "tyt-geo-ucgen-esitsizligi-031",
  "tyt-geo-dik-ucgen-031",
  "tyt-geo-eslik-benzerlik-031",
  "tyt-geo-ucgen-merkezleri-031",
];
const questionCounts = [10, 15, 15, 10, 10, 10];
const sheetSections = [5, 8, 7, 6, 6, 5];
const sheetExamples = [2, 6, 4, 2, 3, 2];
const question = (unit: number, number: number) =>
  lessons.find((l) => l.id === ids[unit])!.questions[number - 1];
const answer = (unit: number, number: number) => {
  const q = question(unit, number);
  return q.options[q.answer].tr;
};

describe("031 temel geometri: bağımsız öğretim ve matematik denetimi", () => {
  it("keeps the two KAK proofs attached to distinct vertical angles", () => {
    const frames = [1, 2].map((step) => crossedEqualLengthsFigure.draw(0, step, -1));
    const halfAngles = frames.map(({ els }) => {
      const [left, right] = els.filter((element) => element.k === "poly");
      const [o, a, b] = left.ps;
      const [intersection, c, d] = right.ps;
      expect(o).toEqual(intersection);
      expect(dist(o, a)).toBeCloseTo(dist(o, c), 10);
      expect(dist(o, b)).toBeCloseTo(dist(o, d), 10);
      expect(dist(a, b)).toBeCloseTo(dist(c, d), 10);
      const angle = angleAt(o, a, b);
      expect(angle).toBeCloseTo(angleAt(o, c, d), 10);
      return angle;
    });
    expect(halfAngles[0] + halfAngles[1]).toBeCloseTo(180, 10);
    expect(frames[0].readout?.join()).toContain("AB = CD");
    expect(frames[1].readout?.join()).toContain("AD = CB");
    expect(kakSourceRecall).toHaveLength(16);
    expect(akaKkkSourceRecall).toHaveLength(16);
    expect(new Set([...kakSourceRecall, ...akaKkkSourceRecall].map((item) => item.prompt)).size).toBe(32);
  });

  it("preserves the actual endpoints of each source AKA length", () => {
    const cases = [
      { angles: [47, 58, 75], side: [0, 1], length: 9 },
      { angles: [60, 70, 50], side: [0, 2], length: 8 },
      { angles: [50, 60, 70], side: [1, 2], length: 7 },
    ];
    cases.forEach(({ angles, side: [i, j], length }, pick) => {
      const firstFrame = anglePairSourceFigure.draw(0, 0, pick);
      const lastFrame = anglePairSourceFigure.draw(0, 2, pick);
      const triangles = firstFrame.els.filter((element) => element.k === "poly");
      expect(triangles).toHaveLength(2);
      triangles.forEach(({ ps }) => {
        expect(dist(ps[i], ps[j])).toBeCloseTo(length, 9);
        angles.forEach((angle, index) => {
          expect(angleAt(ps[index], ps[(index + 1) % 3], ps[(index + 2) % 3])).toBeCloseTo(angle, 9);
        });
      });
      expect(firstFrame.els.filter((element) => element.k === "angle")).toHaveLength(4);
      expect(lastFrame.els.filter((element) => element.k === "angle")).toHaveLength(4);
      const emphasized = lastFrame.els.filter((element) => element.k === "seg");
      const finalTriangles = lastFrame.els.filter((element) => element.k === "poly");
      expect(emphasized).toHaveLength(2);
      emphasized.forEach((edge, index) => {
        expect(edge.a).toEqual(finalTriangles[index].ps[i]);
        expect(edge.b).toEqual(finalTriangles[index].ps[j]);
      });
    });
  });

  it("checks the KAK example and repairs only the incompatible third side", () => {
    const frame = (step: number) => geometryConsistencyFigure.draw(0, step, -1);
    const triangle = frame(0).els.find((element) => element.k === "poly")!;
    const [a, b, c] = triangle.ps;
    expect(dist(a, b)).toBeCloseTo(6, 9);
    expect(dist(a, c)).toBeCloseTo(8, 9);
    expect(angleAt(a, b, c)).toBeCloseTo(60, 9);
    const cosineLaw = Math.sqrt(6 ** 2 + 8 ** 2 - 2 * 6 * 8 * Math.cos(Math.PI / 3));
    expect(dist(b, c)).toBeCloseTo(cosineLaw, 9);
    const foot = frame(1).els.find((element) => element.k === "pt" && element.label === "H");
    expect(foot?.k === "pt" ? foot.p : undefined).toEqual([4, 0]);
    const lengths = (step: number) => frame(step).els.flatMap((element) =>
      element.k === "seg" ? [dist(element.a, element.b)] : []
    );
    expect(lengths(2)[0]).toBe(9);
    expect(lengths(2)[1]).toBeCloseTo(cosineLaw, 9);
    lengths(3).forEach((length) => expect(length).toBeCloseTo(cosineLaw, 9));
    expect(frame(3).readout).toContain("EF = 2√13 seçilince iki çizgi aynı uzunlukta olur. Bu veride 2x + 1 = 2√13, x = (2√13 − 1)/2.");
  });

  it("represents the actual OGM congruence measurements in each mirrored pair", () => {
    for (const pick of [0, 1, 2]) {
      const [left, right] = ogmCongruenceFigure.draw(0, 0, pick).els.filter((element) => element.k === "poly");
      const lengths = ([a, b, c]: typeof left.ps) => [dist(a, b), dist(a, c), dist(b, c)];
      const sides = lengths(left.ps);
      lengths(right.ps).forEach((side, index) => expect(side).toBeCloseTo(sides[index], 9));
      const [a, b, c] = left.ps;
      if (pick === 0) {
        expect(sides[0]).toBeCloseTo(9, 9);
        expect(sides[1]).toBeCloseTo(12, 9);
        expect(angleAt(a, b, c)).toBeCloseTo(55, 9);
      } else if (pick === 1) {
        expect(sides[0]).toBeCloseTo(6, 9);
        expect(angleAt(a, b, c)).toBeCloseTo(50, 9);
        expect(angleAt(b, a, c)).toBeCloseTo(65, 9);
      } else {
        [4, 6, 8].forEach((side, index) => expect(sides[index]).toBeCloseTo(side, 9));
      }
    }
  });

  it("adds actual parallel bases and exact scale only at the second AA stage", () => {
    const figure = geometryFigures031["tyt-geo-eslik-benzerlik-031"]["Benzerliği hangi veriler kanıtlar?"];
    for (const step of [0, 1]) {
      const [upper, lower] = figure.draw(0, step).els.filter((element) => element.k === "poly");
      const [O, A, B] = upper.ps;
      const [, D, C] = lower.ps;
      expect(A[1]).toBe(B[1]);
      expect(dist(A, B)).toBeCloseTo(4, 10);
      expect(dist(O, A)).toBeCloseTo(6, 10);
      expect(dist(O, C)).toBeCloseTo(15, 10);
      if (step === 0) expect(C[1]).not.toBe(D[1]);
      else {
        expect(C[1]).toBe(D[1]);
        expect(dist(C, D)).toBeCloseTo(10, 10);
        expect(dist(O, C) / dist(O, A)).toBeCloseTo(dist(C, D) / dist(A, B), 10);
      }
    }
  });

  it("keeps only positive intersections on the ray for the nonincluded angle", () => {
    const figure = geometryFigures031["tyt-geo-eslik-benzerlik-031"]["Arada olmayan açı iki üçgene izin verebilir"];
    for (const [radius, count] of [[2, 0], [2.5, 1], [4, 2], [5, 1], [5.5, 1]]) {
      const frame = figure.draw(radius, 0, -1);
      const positions = frame.els.flatMap((element) =>
        element.k === "pt" && element.label?.startsWith("C") ? [element.p] : []
      );
      expect(positions).toHaveLength(count);
      for (const [x, y] of positions) {
        expect(x).toBeGreaterThan(0);
        expect(y / x).toBeCloseTo(Math.tan(Math.PI / 6), 10);
        expect(Math.hypot(x - 5, y)).toBeCloseTo(radius, 10);
      }
      if (count === 2) expect(positions[0][0]).toBeLessThan(positions[1][0]);
    }
  });

  it("altı yeni birimi eski çalışma kimliklerine bağlamadan ekler", () => {
    expect(lessons.map((l) => l.id)).toEqual(ids);
    expect(
      new Set(lessons.flatMap((l) => l.questions.map((q) => q.id))).size,
    ).toBe(questionCounts.reduce((total, count) => total + count, 0));
    for (const id of ids) {
      expect(topics[id]).toBe(`topic-${id}`);
      expect(sheets.find((s) => s.lessonId === id)?.topicId).toBe(
        `topic-${id}`,
      );
      expect(lessons.find((l) => l.id === id)?.subjectId).toBe("tyt-geometri");
    }
  });

  it("her birimde kavram, gerekçeli örnek ve geri çağırma bulunur", () => {
    expect(guides).toHaveLength(6);
    expect(sheets).toHaveLength(6);
    for (const g of guides) {
      expect(g.sections.length).toBeGreaterThanOrEqual(6);
      expect(g.examples.length).toBeGreaterThanOrEqual(3);
      expect(g.recall.length).toBeGreaterThanOrEqual(3);
      expect(g.source).toContain("MEBİ");
      expect(g.sections.every((s) => s.paragraphs.length >= 2)).toBe(true);
      expect(
        g.examples.every(
          (e) =>
            e.steps.length >= 3 && e.check.length > 12 && e.pitfall.length > 12,
        ),
      ).toBe(true);
      // Built-in teaching cannot send the learner away to supply missing source files.
      expect(JSON.stringify(g)).not.toMatch(
        /PDF.?yi yükle|PDF ekle|kaynağını yükle|anlatım henüz hazırlanmadı/i,
      );
    }
  });

  it("özgün sorular önceki kimliklerini korur ve beş seçenek için gerekçe taşır", () => {
    lessons.forEach((lesson, index) => {
      expect(lesson.questions).toHaveLength(questionCounts[index]);
      expect(lesson.questions.slice(0, 10).map((q) => q.id)).toEqual(
        Array.from({ length: 10 }, (_, i) => `f031-${lesson.id}-${i + 1}`),
      );
      expect(lesson.tags).toContain("Özgün öğretim soruları");
      for (const q of lesson.questions) {
        expect(q.options).toHaveLength(5);
        expect(new Set(q.options.map((o) => o.tr)).size).toBe(5);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(5);
        expect(q.prompt.tr).not.toMatch(
          /yukarıdaki|aşağıdaki şekil|önceki şekil|şekilde gösterilen/i,
        );
        const guidance = questionGuidanceSchema.parse(q.guidance);
        expect(guidance.steps.length).toBeGreaterThanOrEqual(3);
        expect(guidance.optionReasons).toHaveLength(5);
        expect(
          guidance.optionReasons.every((reason) => reason.length > 10),
        ).toBe(true);
        expect(q.explanation.tr).toContain(guidance.check);
      }
      // Correct choices are distributed; no unit teaches the answer position.
      expect(
        new Set(lesson.questions.slice(0, 10).map((q) => q.answer)).size,
      ).toBe(5);
    });
  });

  it("kopya kağıtları tam anlatımdan ayrı, kısa formül ve koşul kartlarıdır", () => {
    for (const [index, id] of ids.entries()) {
      const guide = guides.find((g) => g.id === id)!;
      const sheet = sheets.find((s) => s.lessonId === id)!;
      expect(sheet.sections).toHaveLength(sheetSections[index]);
      expect(sheet.examples).toHaveLength(sheetExamples[index]);
      expect(sheet.cautions.length).toBeGreaterThanOrEqual(3);
      const fullText = guide.sections.flatMap((s) => s.paragraphs).join(" ");
      const quickText = sheet.sections.flatMap((s) => s.text).join(" ");
      expect(quickText.length).toBeLessThan(fullText.length * 0.7);
      expect(quickText).not.toBe(fullText);
    }
    const rightSheet = sheets.find((s) => s.lessonId === ids[3])!;
    const rightText = rightSheet.sections.flatMap((s) => s.text).join(" ");
    expect(rightText).toContain("A=90°");
    expect(rightText).toContain("AH⊥BC");
    expect(rightText).toContain("h²=pq");
    const similaritySheet = sheets.find((s) => s.lessonId === ids[4])!;
    expect(similaritySheet.sections.flatMap((s) => s.text).join(" ")).toContain(
      "t/(1−t)",
    );
  });

  it("açı sorularında eşitlik ve bütünlerlik ayrımını korur", () => {
    const x = (43 - 5) / (4 - 2);
    const adjacent = 180 - (4 * x + 5);
    expect(adjacent).toBe(99);
    expect(answer(0, 4)).toBe(String(adjacent));
    const sameSideX = (180 - 15 + 5) / 5;
    expect(answer(0, 8)).toBe(String(2 * sameSideX + 15));
    expect(answer(0, 9)).toBe(String((102 + 78) / 2));
    expect(answer(0, 10)).toContain("paralel");
  });

  it("üçgen açısında köşe ve yardımcı çizgi koşullarını ayrı hesaplar", () => {
    expect(answer(1, 1)).toBe(String(180 - 48 - 67));
    expect(answer(1, 4)).toBe(String(180 - 2 * 64));
    expect(answer(1, 5)).toBe(String(360 - 114 - 128));
    const halfA = (180 - 68 - 44) / 2;
    const altitudeAngle = 90 - 68;
    expect(answer(1, 9)).toBe(String(Math.abs(halfA - altitudeAngle)));
    expect(answer(1, 10)).toBe(String(180 - (180 - 40 - 60 - 30) - 60));
  });

  it("üçgen eşitsizliği sıkıdır; birden çok koşulun kesişimi alınır", () => {
    const valid = (a: number, b: number, c: number) =>
      a > 0 && b > 0 && c > Math.abs(a - b) && c < a + b;
    expect(valid(4, 9, 5)).toBe(false);
    expect(valid(4, 9, 13)).toBe(false);
    const candidates = Array.from({ length: 30 }, (_, x) => x);
    expect(answer(2, 2)).toBe(
      String(candidates.filter((x) => valid(6, 10, x)).length),
    );
    expect(answer(2, 4)).toBe(
      String(candidates.filter((x) => valid(5, 8, x) && valid(7, 9, x)).length),
    );
    expect(answer(2, 10)).toBe(
      String(
        Math.max(...candidates.filter((x) => valid(5, 7, x) && 5 + 7 + x < 20)),
      ),
    );
    expect(answer(2, 7)).toContain("Dik");
    expect(answer(2, 8)).toContain("Dar");
    expect(answer(2, 9)).toContain("Geniş");
  });

  it("Pisagor ve Öklid anahtarlarını gerçek dik üçgen modeliyle sınar", () => {
    expect(answer(3, 1)).toBe(String(Math.hypot(7, 24)));
    expect(answer(3, 2)).toBe(String(Math.sqrt(15 ** 2 - 9 ** 2)));
    const p = 4,
      q = 9,
      A = { x: p, y: Math.sqrt(p * q) };
    const B = { x: 0, y: 0 },
      C = { x: p + q, y: 0 };
    const dot = (B.x - A.x) * (C.x - A.x) + (B.y - A.y) * (C.y - A.y);
    expect(dot).toBe(0);
    expect(answer(3, 6)).toBe(String(A.y));
    expect(answer(3, 10)).toBe(String(12 ** 2 / 9));
    expect(answer(3, 8)).toBe("36/5");
    expect((9 * 12) / Math.hypot(9, 12)).toBe(36 / 5);
    expect(
      question(3, 7).guidance!.optionReasons[question(3, 7).answer],
    ).toContain("125");
  });

  it("bileşen çiziminde eğik uzunluğu ve dikliği her açıda korur", () => {
    for (const [angle, horizontal, vertical] of [
      [30, 4 * Math.sqrt(3), 4],
      [45, 4 * Math.sqrt(2), 4 * Math.sqrt(2)],
      [60, 4, 4 * Math.sqrt(3)],
    ]) {
      const triangle = componentFigure.draw(angle, 2, -1).els.find((el) => el.k === "poly")!;
      const [origin, foot, tip] = triangle.ps;
      expect(foot[1]).toBe(origin[1]);
      expect(tip[0]).toBe(foot[0]);
      expect(dist(origin, foot)).toBeCloseTo(horizontal, 12);
      expect(dist(foot, tip)).toBeCloseTo(vertical, 12);
      expect(dist(origin, tip)).toBeCloseTo(8, 12);
    }
    const repair = ratioRepairFigure.draw(0, 2, -1).els.find((el) => el.k === "poly")!;
    const [origin, foot, tip] = repair.ps;
    expect(dist(foot, tip) / dist(origin, foot)).toBe(7 / 24);
    expect(dist(origin, foot) / dist(origin, tip)).toBe(24 / 25);
  });

  it("eş açının açıklığını ve şekil ölçeğini çizimin gerçek ölçülerine bağlar", () => {
    const segments = equalMeasuresFigure.draw(0, 0, -1).els.filter((el) => el.k === "seg");
    expect(segments.map((line) => dist(line.a, line.b))).toEqual([4, 4]);
    const rays = equalMeasuresFigure.draw(0, 1, -1).els.filter((el) => el.k === "ray");
    expect(dist(rays[0].a, rays[0].b)).not.toBeCloseTo(dist(rays[2].a, rays[2].b));
    for (let i = 0; i < rays.length; i += 2) {
      expect(angleAt(rays[i].a, rays[i].b, rays[i + 1].b)).toBeCloseTo(45, 10);
    }
    for (const scale of [1, 1.25, 1.5, 1.75, 2]) {
      const triangles = shapeSimilarityFigure.draw(scale, 0, -1).els.filter((el) => el.k === "poly");
      for (const [index, { ps }] of triangles.entries()) {
        for (let side = 0; side < 3; side++) {
          expect(dist(ps[side], ps[(side + 1) % 3])).toBeCloseTo(4 * (index === 0 ? 1 : scale), 10);
        }
      }
      const model = shapeSimilarityFigure.draw(scale, 1, -1);
      expect(model.els.filter((el) => el.k === "circle").map((el) => el.r)).toEqual([2, 2 * scale]);
      expect(model.readout?.join(" ").includes("eş ve benzerdir")).toBe(scale === 1);
    }
  });

  it("benzerlikte karşılıklı parçayı, yönü ve alanın karesini ayırır", () => {
    expect(answer(4, 1)).toBe("11");
    expect(answer(4, 4)).toBe(String((10 * 9) / 6));
    expect(answer(4, 5)).toBe(String(20 * Math.sqrt(9 / 25)));
    expect(answer(4, 6)).toBe(String((15 * 4) / (4 + 6)));
    expect(answer(4, 7)).toBe(String((8 * 3) / 2));
    expect(answer(4, 9)).toBe(String(81 * (1 - (2 / 3) ** 2)));
    expect(answer(4, 10)).toBe(String((4 * 9) / 6));
  });

  it("merkezlerde kenar/köşe uzaklığı ve iç/dış parça koşullarını korur", () => {
    expect(answer(5, 1)).toBe(String((10 * 6) / (6 + 9)));
    expect(answer(5, 2)).toBe(String((18 * 2) / 3));
    expect(answer(5, 3)).toBe(String(48 / 2));
    expect(answer(5, 4)).toBe(String(90 + 80 / 2));
    expect(answer(5, 6)).toBe(String(26 / 2));
    const external = 10;
    expect(external / (external + 5)).toBe(6 / 9);
    expect(answer(5, 9)).toBe(String(external));
    expect(answer(5, 10)).toBe(String(Math.sqrt(5 ** 2 - (6 / 2) ** 2)));
    const example = guides[5].examples.find(
      (e) => e.title === "Kenarortay uzunluğunu bağımsız denetle",
    )!;
    const A = { x: 5 / 2, y: (5 * Math.sqrt(3)) / 2 };
    expect(Math.hypot(A.x, A.y)).toBeCloseTo(5, 12);
    expect(Math.hypot(A.x - 8, A.y)).toBeCloseTo(7, 12);
    expect((A.x - 4) ** 2 + A.y ** 2).toBeCloseTo(21, 12);
    expect(example.answer).toContain("√21");
    expect(example.check).toContain("A=(5/2,5√3/2)");
  });

  it("yanlış seçenek gerekçeleri sabit veriyi değiştirmeyi önermeden çelişkiyi gösterir", () => {
    const reasonFor = (unit: number, number: number, option: string) => {
      const q = question(unit, number);
      const i = q.options.findIndex((o) => o.tr === option);
      expect(i).toBeGreaterThanOrEqual(0);
      return q.guidance!.optionReasons[i];
    };
    // x=90 in x+2x+80+100 gives 450°, not a full turn.
    expect(reasonFor(0, 6, "90")).toContain(String(90 + 2 * 90 + 80 + 100));
    // Fixed hypotenuses fix both midpoint distances, regardless of leg lengths.
    expect(reasonFor(3, 9, "10√2")).toContain("her durumda10");
    expect(reasonFor(5, 6, "13√2")).toContain("her durumda13");
    expect(reasonFor(3, 8, "5")).toContain("75≠108");
  });
});

it("keeps the given 6 and 8 sides and translates all three exact source coordinates", () => {
  for (const angle of [60, 90, 120]) {
    const frame = includedAngleSourceFigure.draw(angle, 0, -1);
    const points = frame.els.find((element) => element.k === "poly")!.ps;
    const [A, B, C] = points;
    expect(dist(A, B)).toBe(6);
    expect(dist(A, C)).toBeCloseTo(8, 12);
    expect(angleAt(A, B, C)).toBeCloseTo(angle, 12);
    expect(dist(B, C) ** 2).toBeCloseTo(6 ** 2 + 8 ** 2 - 2 * 6 * 8 * Math.cos(angle * Math.PI / 180), 12);
    if (angle === 90) expect(points).toEqual([[0, 0], [6, 0], [0, 8]]);
  }
  const separated = threeSidesSourceFigure.draw(0, 0, -1).els.filter((element) => element.k === "poly");
  expect(separated[1].ps).toEqual([[10, 0], [16, 0], [10, 8]]);
  expect(separated[1].ps.map(([x, y]) => [x - 10, y])).toEqual(separated[0].ps);
  expect(threeSidesSourceFigure.draw(0, 1, -1).els.filter((element) => element.k === "poly")).toHaveLength(1);
});
