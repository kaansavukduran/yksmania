import { describe, expect, it } from "vitest";
import { kayseriClimateSupplement, mgmClimateSupplement, seasonalClimateSupplement } from "../src/learning/mgmClimateNormals334";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonTopic } from "../src/domain/studyPlan";
import { theorySupplements } from "../src/learning/theorySupplements";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { sectionFigureGuideIds } from "../src/learning/sectionFigures/figureGuideIds";
import {
  SPHERES234, boundaryProbe234, boundaryRows234, classifyGeoInquiry234, climateExamples234, climateRows234,
  climateSupplement234, coastalChain234, coldTrio234, crustRadialPct234, deltaProbe234, depth234Supplements,
  dogaInsanExamples234, dogaInsanSupplement234, earthRadiusKm234, earthShells234, elevationDeltaC234,
  evaluateBoundary234, evaluateClimate234, fieldNotes234, geoInquiryRows234, internalExamples234,
  internalForceRows234, internalSupplement234, isostasyDensity234, isostasyShiftM234, lapsePer100m234,
  localWinds234, mountainWindExample234, reboundSea234, reducedTempC234, relativeSeaLevel234, ridgeSpread234,
  seafloorAgeMyr234, southMed234, summitTempC234, tectonicExamples234, tectonicSupplement234,
  turkeyClimateExamples234, turkeyClimateSupplement234, turkeyLapseExample234, turkeyProfiles234,
} from "../src/learning/depth234";
import { depthFigures234 } from "../src/learning/sectionFigures/depthFigures234";

const lessons234 = {
  "doga-insan-cografya": [dogaInsanSupplement234, dogaInsanExamples234],
  "buyuk-iklim-tipleri": [climateSupplement234, climateExamples234],
  "turkiye-iklimi": [turkeyClimateSupplement234, turkeyClimateExamples234],
  "dunyanin-tektonik-olusumu": [tectonicSupplement234, tectonicExamples234],
  "ic-kuvvetler": [internalSupplement234, internalExamples234],
} as const;

const rawText = (id: string) => JSON.stringify(lessonGuides.get(id));

describe("TYT Coğrafya 2 depth 0.234", () => {
  it("appends a table section, a figure and two examples without touching the raw guide", () => {
    expect(Object.keys(depth234Supplements).sort()).toEqual([
      "buyuk-iklim-tipleri",
      "dunyanin-tektonik-olusumu",
      "ic-kuvvetler",
      "turkiye-iklimi",
    ]);

    for (const [id, [added, examples]] of Object.entries(lessons234)) {
      expect(sectionFigureGuideIds, id).toContain(id);
      const raw = lessonGuides.get(id)!;
      const shown = studyGuide(id)!;
      expect(raw.sections.some(({ title }) => title === added.title), id).toBe(false);
      expect(raw.examples.some(({ title }) => examples.some((e) => e.title === title)), id).toBe(false);
      expect(shown.sections.slice(0, raw.sections.length).map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
      expect(shown.sections.slice(0, raw.sections.length).map(({ paragraphs }) => paragraphs)).toEqual(raw.sections.map(({ paragraphs }) => paragraphs));
      const additions = theorySupplements[id]!;
      const supplementIndex = additions.findIndex((entry) => entry === added);
      expect(supplementIndex).toBeGreaterThanOrEqual(0);
      const earlier = additions.slice(0, supplementIndex);
      const sectionOffset = earlier.filter((entry) => entry.appendSection).length;
      expect(shown.sections.slice(raw.sections.length).map(({ title }) => title)).toEqual(additions.map(({ title }) => title));
      expect(shown.sections.filter(({ table }) => table === added.table)).toHaveLength(1);
      const last = shown.sections[raw.sections.length + sectionOffset];
      expect(last.table).toBe(added.table);
      expect(last.title).toBe(added.title);
      expect(last.figureTitle).toBe(added.title);
      expect(added.figureTitle).toBe(added.title);
      expect(last.paragraphs).toEqual(added.paragraphs);
      expect(last.table?.layout).toBe("table");
      expect(last.table!.rows.length).toBeGreaterThanOrEqual(5);
      expect(last.table!.rows.length).toBeLessThanOrEqual(8);
      expect(last.table!.headers.length).toBeGreaterThanOrEqual(3);
      expect(last.table!.headers.length).toBeLessThanOrEqual(5);
      expect(last.table!.rows.every((row) => row.length === last.table!.headers.length)).toBe(true);
      const addedExamples = additions.flatMap(({ examples }) => examples ?? []);
      const exampleOffset = earlier.reduce((sum, entry) => sum + (entry.examples?.length ?? 0), 0);
      expect(addedExamples.slice(exampleOffset, exampleOffset + examples.length)).toEqual(examples);
      expect(shown.examples.slice(0, raw.examples.length)).toEqual(raw.examples);
      expect(shown.examples.slice(raw.examples.length)).toEqual(addedExamples);

      const sheet = studyCheatSheet(lessonTopic[id])!;
      expect(sheet.lessonId).toBe(id);
      expect(sheet.sections.slice(-additions.length).map(({ title }) => title)).toEqual(additions.map(({ title }) => title));
      const sheetSection = sheet.sections[sheet.sections.length - additions.length + sectionOffset];
      expect(sheetSection.title).toBe(added.title);
      expect(sheetSection.table).toBe(last.table);
      expect(sheetSection.text).toEqual([added.summary]);
      expect(sheetSection.figureTitle).toBe(added.figureTitle);
      expect(JSON.stringify(sheet)).toContain(added.table.rows[0][0]);
      expect(sheet.examples.slice(-addedExamples.length).map(({ title }) => title)).toEqual(addedExamples.map(({ title }) => title));
      expect(sheet.cautions.slice(-addedExamples.length)).toEqual(addedExamples.map(({ pitfall }) => pitfall));

      for (const example of examples) {
        expect(example.steps.length).toBeGreaterThanOrEqual(3);
        for (const field of [example.title, example.prompt, example.strategy, example.answer, example.check, example.pitfall]) {
          expect(field.trim().length).toBeGreaterThan(10);
        }
        expect(JSON.stringify(example)).not.toMatch(/ÖSYM|resmî sınav|resmi sınav/i);
        expect(JSON.stringify(example)).not.toMatch(/undefined|\bNaN\b|Infinity|\[object/);
      }

      const all = JSON.stringify([added.title, added.paragraphs, added.summary, added.table.headers, added.table.rows, examples]);
      expect(all).not.toMatch(/undefined|NaN|Infinity|\[object|\.\.\.|,,|;;|,\.|\.,|[✀-➿]/);
      expect(all).not.toMatch(/(^|[\s(|"])-\d/);
      expect(all).not.toMatch(/\b(the|and|yes|true|false|valid|scale|node|layer|plate|climate|fault)\b/i);

      const directFig = depthFigures234[id]?.[added.title];
      expect(directFig, id).toBeDefined();
      const figure = sectionFigures[id]?.[added.title];
      expect(figure, id).toBeDefined();
      expect(figure!.steps!.length).toBe(added.table.rows.length);
      expect(figure!.steps!.length).toBeGreaterThanOrEqual(5);
      for (let step = 0; step < figure!.steps!.length; step++) {
        const frame = figure!.draw(0, step);
        const rawFrame = JSON.stringify(frame);
        expect(rawFrame).not.toMatch(/\bNaN\b|Infinity|null|undefined|\[object|[✀-➿]/);
        expect(frame.readout!.length).toBeGreaterThanOrEqual(2);
        expect(JSON.stringify(frame.readout)).not.toMatch(/(^|[\s(|"])-\d/);
      }
      expect(JSON.stringify([figure!.caption, figure!.alt, figure!.steps])).not.toMatch(/(^|[\s(|"])-\d|undefined|NaN|\.\.\.|[✀-➿]/);
    }
  });

  it("keeps the earlier doga-insan-cografya supplements before the new classification tree", () => {
    expect(theorySupplements["doga-insan-cografya"]!.map(({ title }) => title)).toEqual([
      "Aynı akarsuyu üç farklı soruyla incele",
      dogaInsanSupplement234.title,
      "Araştırma sorusundan coğrafya dalına",
    ]);
    expect(theorySupplements["buyuk-iklim-tipleri"]).toEqual([climateSupplement234, seasonalClimateSupplement]);
    expect(theorySupplements["turkiye-iklimi"]).toEqual([turkeyClimateSupplement234, mgmClimateSupplement, kayseriClimateSupplement, seasonalClimateSupplement]);
    expect(theorySupplements["dunyanin-tektonik-olusumu"]).toEqual([tectonicSupplement234]);
    expect(theorySupplements["ic-kuvvetler"]).toEqual([internalSupplement234]);
  });

  it("verifies the 4-sphere and geography sub-branch classifier and both doga-insan examples", () => {
    const lesson = rawText("doga-insan-cografya").toLocaleLowerCase("tr-TR");
    for (const term of ["litosfer", "atmosfer", "hidrosfer", "biyosfer", "jeomorfoloji", "klimatoloji", "hidrografya", "biyocoğrafya", "nüfus coğrafyası", "yerleşme coğrafyası", "ekonomik coğrafya", "siyasi coğrafya"]) {
      expect(lesson).toContain(term);
    }
    expect(SPHERES234).toEqual(["Litosfer", "Atmosfer", "Hidrosfer", "Biyosfer", "Beşerî"]);
    expect(geoInquiryRows234).toHaveLength(8);
    const expectedMap: Record<string, [string, string, string]> = {
      yerSekli: ["Litosfer", "Fiziki", "Jeomorfoloji"],
      iklimDuzen: ["Atmosfer", "Fiziki", "Klimatoloji"],
      suRejimi: ["Hidrosfer", "Fiziki", "Hidrografya"],
      canliDagilis: ["Biyosfer", "Fiziki", "Biyocoğrafya"],
      nufusHareket: ["Beşerî", "Beşerî", "Nüfus coğrafyası"],
      yerlesmeBicim: ["Beşerî", "Beşerî", "Yerleşme coğrafyası"],
      ekonomikAg: ["Beşerî", "Beşerî", "Ekonomik coğrafya"],
      sinirYetki: ["Beşerî", "Beşerî", "Siyasi coğrafya"],
    };
    geoInquiryRows234.forEach((r, i) => {
      const calc = classifyGeoInquiry234(r.focus);
      expect([calc.primarySphere, calc.division, calc.branch]).toEqual(expectedMap[r.focus]);
      expect(r.interacting.length).toBeGreaterThanOrEqual(2);
      expect(r.interacting).not.toContain(r.primarySphere);
      expect(dogaInsanSupplement234.table.rows[i]).toEqual([r.question, r.primarySphere, r.interacting.join(", "), r.division, r.branch]);
    });
    expect(deltaProbe234.map((d) => d.branch)).toEqual(["Ekonomik coğrafya", "Yerleşme coğrafyası", "Hidrografya"]);
    expect(dogaInsanExamples234[0].answer).toContain("Ekonomik coğrafya");
    expect(dogaInsanExamples234[0].answer).toContain("Yerleşme coğrafyası");
    expect(dogaInsanExamples234[0].answer).toContain("Hidrografya");
    expect(coastalChain234.links.map((l) => l.sphere)).toEqual(["Beşerî", "Biyosfer", "Atmosfer", "Hidrosfer", "Litosfer"]);
    expect(dogaInsanExamples234[1].answer).toContain("Beşerî → Biyosfer → Atmosfer → Hidrosfer → Litosfer");
  });

  it("recomputes every climate regime rule, range, total rainfall and both climate examples", () => {
    const lesson = rawText("buyuk-iklim-tipleri").toLocaleLowerCase("tr-TR");
    for (const term of ["ekvatoral", "savan", "çöl", "akdeniz", "okyanusal", "sert karasal", "tundra", "0 °c", "10 °c"]) {
      expect(lesson).toContain(term);
    }
    expect(JSON.stringify(climateSupplement234)).toContain("temsilî istasyon");
    const independentClassify = (cold: number, warm: number, rain: readonly [number, number, number, number]) => {
      const tot = rain[0] + rain[1] + rain[2] + rain[3];
      const range = warm - cold;
      const uni = Math.min(...rain) / Math.max(...rain);
      const sumPct = (rain[2] / tot) * 100;
      const winPct = (rain[0] / tot) * 100;
      if (warm < 0) return "Kutup (buz örtülü)";
      if (warm < 10) return "Tundra";
      if (tot < 250) return "Çöl (sıcak temsilî)";
      if (cold >= 18) return uni >= 0.65 ? "Ekvatoral" : "Savan";
      if (cold < 0 && range >= 25) return "Sert karasal";
      if (sumPct <= 12 && winPct >= 40) return "Akdeniz";
      if (uni >= 0.55) return "Ilıman okyanusal";
      return "Step (yarı kurak)";
    };
    climateRows234.forEach((r, i) => {
      const tot = r.rainMm[0] + r.rainMm[1] + r.rainMm[2] + r.rainMm[3];
      const range = r.warmestC - r.coldestC;
      expect(r.annualRainMm).toBe(tot);
      expect(r.annualRangeC).toBe(range);
      expect(r.climate).toBe(independentClassify(r.coldestC, r.warmestC, r.rainMm));
      expect(climateSupplement234.table.rows[i][0]).toBe(`${r.code} · ${r.climate}`);
    });
    expect(climateRows234.map((r) => r.climate)).toEqual([
      "Ekvatoral",
      "Savan",
      "Çöl (sıcak temsilî)",
      "Akdeniz",
      "Ilıman okyanusal",
      "Sert karasal",
      "Tundra",
      "Kutup (buz örtülü)",
    ]);
    // Examples.
    expect(coldTrio234.map((c) => [c.annualRangeC, c.climate])).toEqual([
      [32, "Sert karasal"],
      [27, "Tundra"],
      [28, "Kutup (buz örtülü)"],
    ]);
    expect(climateExamples234[0].answer).toContain("32 °C");
    expect(climateExamples234[0].answer).toContain("tundra");
    const g = evaluateClimate234({ code: "G", short: "G", coldestC: 11, warmestC: 26, rainMm: [360, 160, 25, 175], biomeHint: "maki" });
    expect(southMed234.evaluated).toMatchObject({ annualRangeC: 15, annualRainMm: 720, summerSharePct: 3.5, winterSharePct: 50, climate: g.climate });
    expect(climateExamples234[1].answer).toContain("720 mm");
    expect(climateExamples234[1].answer).toContain("Güney Yarım Küre");
  });

  it("recomputes lapse-rate elevation reduction (−0,5 °C / 100 m) and both Turkey climate examples", () => {
    const lesson = rawText("turkiye-iklimi").toLocaleLowerCase("tr-TR");
    for (const term of ["200 m", "karadeniz", "akdeniz", "marmara", "i̇ç anadolu", "kırkikindi", "güneydoğu", "poyraz", "kıble"]) {
      if (term === "i̇ç anadolu") expect(lesson).toContain("anadolu");
      else expect(lesson).toContain(term);
    }
    expect(lapsePer100m234).toBe(0.5);
    expect(JSON.stringify(turkeyClimateSupplement234)).toContain("temsilî istasyon");
    turkeyProfiles234.forEach((p, i) => {
      const delta = Number(((p.elevationM / 100) * 0.5).toFixed(1));
      const reduced = Number((p.actualMeanC + delta).toFixed(1));
      expect(elevationDeltaC234(p.elevationM)).toBe(delta);
      expect(reducedTempC234(p.actualMeanC, p.elevationM)).toBe(reduced);
      expect(p.elevDeltaC).toBe(delta);
      expect(p.reducedMeanC).toBe(reduced);
      expect(turkeyClimateSupplement234.table.rows[i][0]).toBe(p.name);
    });
    expect(turkeyLapseExample234).toMatchObject({ actualDiff: 9, reducedDiff: 0 });
    expect(turkeyClimateExamples234[0].answer).toContain("14 °C");
    expect(turkeyClimateExamples234[0].answer).toContain("0 °C");
    expect(summitTempC234(18, 1600)).toBe(10);
    expect(mountainWindExample234).toMatchObject({ dropC: 8, passC: 10 });
    expect(localWinds234.kible.from).toBe("güney");
    expect(localWinds234.poyraz.from).toBe("kuzeydoğu");
    expect(turkeyClimateExamples234[1].answer).toContain("10 °C");
    expect(turkeyClimateExamples234[1].answer).toContain("Poyraz");
  });

  it("verifies plate boundary rules, Earth shell thickness sum, seafloor spreading age and both tectonic examples", () => {
    const lesson = rawText("dunyanin-tektonik-olusumu").toLocaleLowerCase("tr-TR");
    for (const term of ["litosfer", "astenosfer", "büyük ölçüde katı", "dış çekirdek sıvı", "10v", "rift", "hendek", "ada yayı", "transform"]) {
      expect(lesson).toContain(term);
    }
    expect(earthShells234.reduce((s, sh) => s + sh.thicknessKm, 0)).toBe(6371);
    expect(earthRadiusKm234).toBe(6371);
    expect(crustRadialPct234).toBe(Number(((35 / 6371) * 100).toFixed(2)));
    expect(boundaryRows234).toHaveLength(6);
    boundaryRows234.forEach((r, i) => {
      const check = evaluateBoundary234({ id: r.id, short: r.short, motion: r.motion, pair: r.pair });
      expect(r).toEqual(check);
      expect(tectonicSupplement234.table.rows[i]).toEqual([r.motion, r.pair, r.crustBudget, r.landform, r.processSign]);
    });
    expect(boundaryRows234.filter((r) => r.subduction).map((r) => r.id)).toEqual(["B3", "B4"]);
    expect(boundaryRows234.filter((r) => r.newOceanCrust).map((r) => r.id)).toEqual(["B1"]);
    // Examples: 5 cm/yıl total -> 2,5 cm/yıl half; 150 km -> 6 my, 250 km -> 10 my, diff 4 my.
    expect(seafloorAgeMyr234(150, 2.5)).toBe(6);
    expect(seafloorAgeMyr234(250, 2.5)).toBe(10);
    expect(ridgeSpread234).toMatchObject({ halfRateCmYr: 2.5, ageK: 6, ageL: 10, ageDiff: 4 });
    expect(tectonicExamples234[0].answer).toContain("2,5 cm/yıl");
    expect(tectonicExamples234[0].answer).toContain("6 milyon yıl");
    expect(tectonicExamples234[0].answer).toContain("10 milyon yıl");
    expect(boundaryProbe234.map((p) => [p.key, p.row.subduction, p.row.newOceanCrust])).toEqual([
      ["P", false, false],
      ["R", true, false],
      ["S", false, false],
    ]);
    expect(tectonicExamples234[1].answer).toContain("yalnız R’de");
  });

  it("verifies internal force mechanisms, isostatic shift, relative sea level and both ic-kuvvetler examples", () => {
    const lesson = rawText("ic-kuvvetler").toLocaleLowerCase("tr-TR");
    for (const term of ["antiklinal", "senklinal", "normal fay", "ters fay", "horst", "graben", "0,9", "3,3", "transgresyon", "regresyon", "batolit", "dayk", "sill", "kaldera", "maar", "hiposantr", "episantr"]) {
      expect(lesson).toContain(term);
    }
    expect(internalForceRows234).toHaveLength(7);
    expect(internalSupplement234.table.rows).toEqual(
      internalForceRows234.map((r) => [r.mechanism, r.stressOrTrigger, r.movement, r.structure, r.caution]),
    );
    expect(isostasyDensity234).toEqual({ ice: 0.9, support: 3.3 });
    expect(isostasyShiftM234(1100)).toBe(300);
    expect(isostasyShiftM234(660)).toBe(180);
    expect(relativeSeaLevel234(120, 180)).toEqual({
      seaChangeM: 120,
      landChangeM: 180,
      relativeM: -60,
      trend: "regresyon (deniz gerilemesi)",
    });
    expect(reboundSea234.landRiseM).toBe(180);
    expect(reboundSea234.rel.relativeM).toBe(-60);
    expect(internalExamples234[0].answer).toContain("+180 m");
    expect(internalExamples234[0].answer).toContain("−60 m");
    expect(internalExamples234[0].answer).toContain("regresyon");
    expect(fieldNotes234.map((n) => n.key)).toEqual(["A", "B", "C", "D"]);
    expect(internalExamples234[1].answer).toContain("Ters fay");
    expect(internalExamples234[1].answer).toContain("Dayk");
    expect(internalExamples234[1].answer).toContain("Şiddet farkı");
  });
});
