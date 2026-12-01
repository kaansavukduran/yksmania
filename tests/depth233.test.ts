import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonTopic } from "../src/domain/studyPlan";
import { theorySupplements } from "../src/learning/theorySupplements";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { sectionFigureGuideIds } from "../src/learning/sectionFigures/figureGuideIds";
import { SectionFigureView } from "../src/learning/sectionFigures/figureKit";
import { depthFigures233 } from "../src/learning/sectionFigures/depthFigures233";
import {
  aestheticBoundaryProbe233, artExamples233, artProbe233, artRows233, artSupplement233, authorityProbe233,
  classifyAestheticBoundary233, classifyArt233, classifyEthics233, classifyFreedom233, classifyGodArg233,
  classifyPolitics233, classifyReligion233, critiqueProbe233, depth233Supplements, ethicsExamples233, ethicsProbe233,
  ethicsRows233, ethicsSupplement233, evaluateAuthority233, evaluateReadingMove233, filmBridge233, filmCounter233,
  filmOverreach233, freedomProbe233, godArgProbe233, godArgs233, politicsExamples233, politicsProbe233, politicsRows233,
  politicsSupplement233, readingExamples233, readingRows233, readingSupplement233, readingVerdicts233,
  religionExamples233, religionProbe233, religionRows233, religionSupplement233, type ReadingMove233,
} from "../src/learning/depth233";

const lessons233 = {
  "ahlak-felsefesi": [ethicsSupplement233, ethicsExamples233],
  "din-felsefesi": [religionSupplement233, religionExamples233],
  "siyaset-felsefesi": [politicsSupplement233, politicsExamples233],
  "sanat-felsefesi": [artSupplement233, artExamples233],
  "felsefi-okuma-ve-yazma": [readingSupplement233, readingExamples233],
} as const;
const rawText = (id: string) => JSON.stringify(lessonGuides.get(id));

describe("TYT Felsefe 2 depth 0.233", () => {
  it("appends a table section, a figure and two examples without touching the raw guide", () => {
    expect(Object.keys(depth233Supplements).sort()).toEqual(Object.keys(lessons233).sort());
    for (const [id, [added, examples]] of Object.entries(lessons233)) {
      expect(sectionFigureGuideIds, id).toContain(id);
      const raw = lessonGuides.get(id)!;
      const shown = studyGuide(id)!;
      expect(raw.sections.some(({ title }) => title === added.title), id).toBe(false);
      expect(raw.examples.some(({ title }) => examples.some((e) => e.title === title)), id).toBe(false);
      expect(shown.sections.slice(0, raw.sections.length).map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
      expect(shown.sections.slice(0, raw.sections.length).map(({ paragraphs }) => paragraphs)).toEqual(raw.sections.map(({ paragraphs }) => paragraphs));
      const appended = (theorySupplements[id] ?? []).filter((s) => s.appendSection).length;
      expect(shown.sections).toHaveLength(raw.sections.length + appended);
      expect(shown.sections.filter(({ table }) => table === added.table)).toHaveLength(1);
      const last = shown.sections.at(-1)!;
      expect(last.title).toBe(added.title);
      expect(last.figureTitle).toBe(added.title);
      expect(added.figureTitle).toBe(added.title);
      expect(last.paragraphs).toEqual(added.paragraphs);
      expect(last.table?.layout).toBe("table");
      expect(last.table!.rows.length).toBeGreaterThanOrEqual(5);
      expect(last.table!.rows.length).toBeLessThanOrEqual(8);
      expect(last.table!.headers.length).toBeLessThanOrEqual(5);
      expect(last.table!.rows.every((row) => row.length === last.table!.headers.length)).toBe(true);
      expect(shown.examples.slice(-2)).toEqual(examples);
      const previous = shown.examples.slice(0, -2);
      const hasFacadeExample = id === "sanat-felsefesi";
      if (hasFacadeExample) {
        const title = "Cepheden yargıya hangi ayrıntıyla geçtin?";
        expect(raw.examples.some((example) => example.title === title)).toBe(false);
        expect(previous.splice(1, 1)[0]?.title).toBe(title);
      }
      expect(previous, id).toEqual(raw.examples);
      expect(shown.examples).toHaveLength(raw.examples.length + examples.length + Number(hasFacadeExample));
      expect(theorySupplements[id]).toEqual([added]);
      const sheet = studyCheatSheet(lessonTopic[id])!;
      expect(sheet.lessonId).toBe(id);
      const sheetSection = sheet.sections.at(-1)!;
      expect(sheetSection.title).toBe(added.title);
      expect(sheetSection.table).toBe(last.table);
      expect(sheetSection.text).toEqual([added.summary]);
      expect(sheetSection.figureTitle).toBe(added.figureTitle);
      expect(JSON.stringify(sheet)).toContain(added.table.rows[0][0]);
      expect(sheet.examples.slice(-2).map(({ title }) => title)).toEqual(examples.map(({ title }) => title));
      expect(sheet.cautions.slice(-2)).toEqual(examples.map(({ pitfall }) => pitfall));
      for (const example of examples) {
        expect(example.steps.length).toBeGreaterThanOrEqual(3);
        for (const field of [example.title, example.prompt, example.strategy, example.answer, example.check, example.pitfall]) {
          expect(field.trim().length).toBeGreaterThan(10);
        }
        expect(JSON.stringify(example)).not.toMatch(/ÖSYM|resmî sınav|resmi sınav/i);
        expect(JSON.stringify(example)).not.toMatch(/undefined|\bNaN\b|Infinity|\[object/);
      }
      const serialized = JSON.stringify(added);
      expect(serialized).not.toMatch(/undefined|\bNaN\b|Infinity|\[object|\.\.(?!\.)/);
      expect(serialized).not.toMatch(/-\d/);
      expect(serialized).not.toMatch(/[✀-➿]/);
      expect(JSON.stringify([added.paragraphs, added.summary, added.table])).not.toMatch(/\b(the|and|yes|true|false|valid|scale|node)\b/i);
      // No historical dates added beyond the raw guide.
      expect(serialized).not.toMatch(/\b1[0-9]{3}\b|yüzyıl|M\.Ö\.|MÖ/i);
      const figure = sectionFigures[id]?.[added.title];
      expect(figure, id).toBeDefined();
      expect(figure).toBe(depthFigures233[id][added.title]);
      expect(figure!.steps!.length).toBeGreaterThanOrEqual(5);
      const html = renderToStaticMarkup(createElement(SectionFigureView, { def: figure!, title: added.title }));
      expect(html).toContain('role="img"');
      expect(html).toContain("<figcaption>");
      const figText = JSON.stringify([figure!.caption, figure!.alt, figure!.steps]);
      expect(figText).not.toMatch(/-\d|[✀-➿]|\.\.\./);
      expect(figText).not.toMatch(/(?<!\p{L})(turuncu|kırmızı|mavi|yeşil|mor)(?!\p{L})/iu);
      for (let step = 0; step < figure!.steps!.length; step++) {
        const frame = figure!.draw(0, step);
        expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity|null|undefined/);
        expect(JSON.stringify(frame.readout)).not.toMatch(/-\d|[✀-➿]/);
        expect(frame.readout!.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("maps ahlak approaches, thinkers and freedom criteria as the lesson does", () => {
    const lesson = rawText("ahlak-felsefesi");
    for (const r of ethicsRows233) for (const n of r.names) expect(lesson, n).toContain(n);
    for (const term of ["Sokrates", "Aristoteles", "Aristippos", "Epikuros", "Etik egoizm", "Bentham", "Mill", "Kant", "Bergson", "Belirlenimsizlik", "Otodeterminizm", "kadercilik"]) {
      expect(lesson).toContain(term);
    }
    expect(ethicsRows233.map((r) => [r.approach, r.names.join(", ")])).toEqual([
      ["Bilgi ve erdem", "Sokrates"],
      ["Erdem ve ölçülü seçim", "Aristoteles"],
      ["Haz yaklaşımı (hedonizm)", "Aristippos, Epikuros"],
      ["Etik egoizm", ""],
      ["Faydacı yaklaşım", "Bentham, Mill"],
      ["Ödev ahlakı", "Kant"],
      ["Etik sezgi", "Bergson"],
    ]);
    expect(ethicsSupplement233.table.rows[3][1]).toBe("Derste ad verilmez");
    // Independent two-step ethics matcher.
    for (const p of ethicsProbe233) {
      const hit = ethicsRows233.filter((r) => r.axis === p.axis && r.criterionKey === p.criterionKey);
      expect(hit).toHaveLength(1);
      expect(classifyEthics233({ axis: p.axis, criterionKey: p.criterionKey })).toBe(hit[0]);
      expect(p.row).toBe(hit[0]);
    }
    expect(ethicsProbe233.map((p) => p.row.approach)).toEqual([
      "Ödev ahlakı",
      "Faydacı yaklaşım",
      "Erdem ve ölçülü seçim",
      "Etik egoizm",
    ]);
    expect(ethicsExamples233[0].answer).toBe("A: Ödev ahlakı; B: Faydacı yaklaşım; C: Erdem ve ölçülü seçim; D: Etik egoizm.");
    // Independent freedom classifier.
    const freedomRule = (p: { causallyDetermined: boolean; allowsFreeWill: boolean; selfRational: boolean; outcomeInevitable: boolean }) =>
      p.outcomeInevitable ? "Kadercilik" : p.selfRational ? "Otodeterminizm" : !p.causallyDetermined ? "Belirlenimsizlik" : p.allowsFreeWill ? "Bağdaşırcı yorum" : "Katı belirlenimci yorum";
    for (const p of freedomProbe233) {
      expect(classifyFreedom233(p.profile)).toBe(freedomRule(p.profile));
      expect(p.verdict).toBe(freedomRule(p.profile));
    }
    expect(freedomProbe233.map((p) => p.verdict)).toEqual([
      "Katı belirlenimci yorum",
      "Bağdaşırcı yorum",
      "Belirlenimsizlik",
      "Kadercilik",
    ]);
    expect(classifyFreedom233({ causallyDetermined: false, allowsFreeWill: true, selfRational: true, outcomeInevitable: false })).toBe("Otodeterminizm");
    expect(ethicsExamples233[1].answer).toBe("F1: Katı belirlenimci yorum; F2: Bağdaşırcı yorum; F3: Belirlenimsizlik; F4: Kadercilik.");
  });

  it("maps din stances and God arguments accurately against the raw guide", () => {
    const lesson = rawText("din-felsefesi");
    for (const r of religionRows233) for (const n of r.names) expect(lesson, n).toContain(n);
    for (const g of godArgs233) for (const n of g.names) expect(lesson, n).toContain(n);
    for (const term of ["Klasik teizm", "Deizm", "Panteizm", "Panenteizm", "Ateizm", "Agnostisizm", "Spinoza", "Anselmus", "El Kindî", "Thomas", "Ontolojik", "Kozmolojik", "Teleolojik"]) {
      expect(lesson).toContain(term);
    }
    expect(religionRows233.map((r) => [r.approach, r.names.join(", ")])).toEqual([
      ["Klasik teizm", ""],
      ["Deizm", ""],
      ["Panteizm", "Spinoza"],
      ["Panenteizm", ""],
      ["Ateizm", ""],
      ["Agnostisizm", ""],
    ]);
    // Independent profile classifier.
    const stanceRule = (p: (typeof religionRows233)[number]["profile"]) => {
      if (p.axis === "bilgi-imkani") return "Agnostisizm";
      if (p.godClaim === "yok") return "Ateizm";
      if (!p.transcendent && p.immanent) return "Panteizm";
      if (p.transcendent && p.immanent) return "Panenteizm";
      return p.revelationActive ? "Klasik teizm" : "Deizm";
    };
    for (const r of religionRows233) {
      expect(stanceRule(r.profile)).toBe(r.approach);
      expect(classifyReligion233(r.profile)?.approach).toBe(r.approach);
    }
    for (const p of religionProbe233) expect(p.row.approach).toBe(stanceRule(p.profile));
    expect(religionExamples233[0].answer).toBe("A: Deizm; B: Panteizm; C: Panenteizm; D: Klasik teizm.");
    // Example 2: God arguments.
    expect(godArgProbe233.map((p) => classifyGodArg233(p.start).name)).toEqual([
      "Ontolojik argüman",
      "Kozmolojik argüman",
      "Teleolojik argüman",
    ]);
    expect(godArgProbe233.filter((p) => !p.arg.usesWorldObservation).map((p) => p.key)).toEqual(["K1"]);
    expect(religionExamples233[1].answer).toMatch(/^K1: Ontolojik argüman; K2: Kozmolojik argüman; K3: Teleolojik argüman\. Yalnız K1/);
  });

  it("maps siyaset theories and independently evaluates authority layers", () => {
    const lesson = rawText("siyaset-felsefesi");
    for (const r of politicsRows233) for (const n of r.names) expect(lesson, n).toContain(n);
    for (const term of ["Doğal toplumsallık", "Augustinus", "Hobbes", "Locke", "Rousseau", "Montesquieu", "Rawls", "Yasallık", "Meşruiyet", "İktidar"]) {
      expect(lesson).toContain(term);
    }
    expect(politicsRows233.map((r) => [r.approach, r.names.join(", ")])).toEqual([
      ["Doğal toplumsallık", "Platon, Aristoteles"],
      ["Dinî temellendirme", "Augustinus"],
      ["Sözleşme: güvenlik ve ortak güç", "Hobbes"],
      ["Sözleşme: hakların korunması", "Locke"],
      ["Sözleşme: genel irade", "Rousseau"],
      ["Kuvvetler ayrılığı", "Montesquieu"],
      ["Adalet ve fark ilkesi", "Rawls"],
    ]);
    for (const p of politicsProbe233) {
      const hit = politicsRows233.find((r) => r.category === p.category && r.goal === p.goal);
      expect(classifyPolitics233({ category: p.category, goal: p.goal })).toBe(hit);
      expect(p.row).toBe(hit);
    }
    expect(politicsProbe233.map((p) => p.row.names[0])).toEqual(["Hobbes", "Rousseau", "Montesquieu", "Locke"]);
    expect(politicsExamples233[0].answer).toBe(
      "S1: Hobbes (Sözleşme: güvenlik ve ortak güç); S2: Rousseau (Sözleşme: genel irade); S3: Montesquieu (Kuvvetler ayrılığı); S4: Locke (Sözleşme: hakların korunması).",
    );
    // Independent 4-layer authority evaluator.
    for (const p of authorityProbe233) {
      const ev = evaluateAuthority233(p.case);
      const countTrue = [p.case.hasPower, p.case.followsProcedure, p.case.widelyAccepted, p.case.justifiedByRights].filter(Boolean).length;
      expect(ev.present).toHaveLength(countTrue);
      expect(ev.missing).toHaveLength(4 - countTrue);
      expect(ev.allFour).toBe(false);
    }
    expect(authorityProbe233[0].eval.present).toEqual(["fiilî iktidar", "yasallık"]);
    expect(authorityProbe233[0].eval.missing).toEqual(["sosyolojik kabul", "normatif meşruiyet"]);
    expect(authorityProbe233[1].eval.present).toEqual(["sosyolojik kabul", "normatif meşruiyet"]);
    expect(authorityProbe233[2].eval.missing).toEqual(["fiilî iktidar"]);
    expect(politicsExamples233[1].answer).toContain("K1’de fiilî iktidar ve yasallık var, sosyolojik kabul ve normatif meşruiyet eksik");
  });

  it("maps sanat approaches, poles and aesthetic boundaries as the lesson does", () => {
    const lesson = rawText("sanat-felsefesi");
    for (const r of artRows233) for (const n of r.names) expect(lesson, n).toContain(n);
    for (const term of ["Platon", "Aristoteles", "Yaratım", "Croce", "Schiller", "Kant", "Hegel", "Zanaat", "Öznelci", "Nesnelci"]) {
      expect(lesson).toContain(term);
    }
    expect(artRows233.map((r) => [r.approach, r.names.join(", ")])).toEqual([
      ["Taklit: görünüşün temsili", "Platon"],
      ["Taklit: olasılık ve düzen", "Aristoteles"],
      ["Yaratım ve özgün kuruluş", ""],
      ["Sezgi ve ifade", "Croce"],
      ["Oyun olarak sanat", "Schiller"],
      ["Çıkar gözetmeyen beğeni", "Kant"],
      ["Düşüncenin duyusal görünüşü", "Hegel"],
    ]);
    expect(artSupplement233.table.rows[2][1]).toBe("Bölümde ad verilmez");
    for (const p of artProbe233) {
      const hit = artRows233.find((r) => r.relation === p.relation && r.focus === p.focus);
      expect(classifyArt233({ relation: p.relation, focus: p.focus })).toBe(hit);
      expect(p.row).toBe(hit);
    }
    expect(artProbe233.map((p) => p.row.names[0])).toEqual(["Hegel", "Schiller", "Croce", "Aristoteles"]);
    expect(artExamples233[0].answer).toBe(
      "E1: Hegel (Düşüncenin duyusal görünüşü); E2: Schiller (Oyun olarak sanat); E3: Croce (Sezgi ve ifade); E4: Aristoteles (Taklit: olasılık ve düzen).",
    );
    // Independent boundary rule.
    const boundaryRule = (b: { humanMade: boolean; primaryAim: string; criterionLocus: string }) =>
      !b.humanMade
        ? "Estetik alanı (doğal güzel; insan ürünü sanat eseri değil)"
        : b.primaryAim === "islevsel-ihtiyac"
          ? "Zanaat odağı (işlevsel ihtiyaç öncelikli)"
          : b.criterionLocus === "eser-ozelligi"
            ? "Nesnelci güzellik ölçütü"
            : "Öznelci güzellik ölçütü";
    for (const p of aestheticBoundaryProbe233) {
      expect(classifyAestheticBoundary233(p.boundary)).toBe(boundaryRule(p.boundary));
      expect(p.verdict).toBe(boundaryRule(p.boundary));
    }
    expect(artExamples233[1].answer).toBe(
      "M1: Estetik alanı (doğal güzel; insan ürünü sanat eseri değil); M2: Zanaat odağı (işlevsel ihtiyaç öncelikli); M3: Nesnelci güzellik ölçütü; M4: Öznelci güzellik ölçütü.",
    );
  });

  it("evaluates every felsefi-okuma-ve-yazma move independently", () => {
    const lesson = rawText("felsefi-okuma-ve-yazma");
    for (const term of ["Sav", "Öncül", "Örtük öncül", "Karşı örnek", "Tutarlılık", "Doğruluk", "Karşı görüş"]) {
      expect(lesson).toContain(term);
    }
    const independentOk = (m: ReadingMove233): boolean => {
      switch (m.kind) {
        case "scope": return m.sourceQuantifier === m.summaryQuantifier;
        case "premise-conclusion": return m.claimId === m.labeledClaim && m.premiseId === m.labeledPremise;
        case "hidden-premise": return m.bridgeFrom === m.premiseConcept && m.bridgeTo === m.conclusionConcept && !m.treatedAsUnquestionable;
        case "positive-example": return !(m.claimQuantifier === "bütün" && m.claimsUniversalProof);
        case "counterexample": return m.sameDomain && m.breaksClaim && !m.claimsOppositeUniversal;
        case "consistency-truth": return m.separatesBoth;
        case "critique": return m.preservesScope && !m.targetsPerson && m.targetsPremiseOrInference;
      }
    };
    const expected = readingRows233.map((r) => independentOk(r.move));
    expect(expected).toEqual([false, true, true, false, true, true, false]);
    expect(readingVerdicts233.map((r) => r.ok)).toEqual(expected);
    expect(readingSupplement233.table.rows.map((r) => r[3])).toEqual(expected.map((b) => (b ? "Evet" : "Hayır")));
    // Examples.
    expect(filmBridge233.ok).toBe(true);
    expect(filmCounter233.ok).toBe(true);
    expect(filmOverreach233.ok).toBe(false);
    expect(readingExamples233[0].answer).toContain("Festivalde büyük ödül alan her filmi izleyen herkes beğenir.");
    expect(critiqueProbe233.map((p) => independentOk(p.move))).toEqual([false, false, true]);
    expect(critiqueProbe233.map((p) => p.verdict.ok)).toEqual([false, false, true]);
    expect(evaluateReadingMove233(critiqueProbe233[2].move).ok).toBe(true);
    expect(readingExamples233[1].answer).toMatch(/^Yalnız Y3 adil ve hedefe yönelik bir eleştiridir/);
  });
});
