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
import { depthFigures236 } from "../src/learning/sectionFigures/depthFigures236";
import {
  ENLIGHTENMENT_PERIODS236,
  MEDIEVAL_PERIODS236,
  RENAISSANCE_PERIODS236,
  ancientExamples236,
  ancientLifeProbe236,
  ancientLifeRules236,
  ancientProbe236,
  ancientRows236,
  ancientSupplement236,
  assessAutonomy236,
  assessPublicity236,
  autonomyProbe236,
  classifyAncient236,
  classifyGroundArg236,
  classifyLife236,
  classifyWill236,
  depth236Supplements,
  enlightenmentExamples236,
  enlightenmentRows236,
  enlightenmentSupplement236,
  evalRenClaim236,
  groundProbe236,
  humanismProbe236,
  isHumanism236,
  medievalExamples236,
  medievalRows236,
  medievalSupplement236,
  publicityProbe236,
  renaissanceClaimProbe236,
  renaissanceExamples236,
  renaissanceRows236,
  renaissanceSupplement236,
  willProbe236,
} from "../src/learning/depth236";

const lessons236 = {
  "ilk-cag-felsefesi": [ancientSupplement236, ancientExamples236],
  "orta-cag-felsefesi": [medievalSupplement236, medievalExamples236],
  "ronesans-felsefesi": [renaissanceSupplement236, renaissanceExamples236],
  "aydinlanma-felsefesi": [enlightenmentSupplement236, enlightenmentExamples236],
} as const;
const rawText = (id: string) => JSON.stringify(lessonGuides.get(id));

describe("TYT Felsefe 3 depth 0.236", () => {
  it("appends a table section, a figure and two examples without touching the raw guide", () => {
    for (const [id, [added, examples]] of Object.entries(lessons236)) {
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
      expect(shown.examples.slice(0, raw.examples.length)).toEqual(raw.examples);
      expect(shown.examples).toHaveLength(raw.examples.length + 2);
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
      const figure = sectionFigures[id]?.[added.title];
      expect(figure, id).toBeDefined();
      expect(figure!.steps!.length).toBe(added.table.rows.length);
      for (let step = 0; step < figure!.steps!.length; step++) {
        const frame = figure!.draw(0, step);
        expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity|null|undefined/);
        expect(frame.readout!.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("exports clean typography, self-contained examples and plate-free SVG figures for all four lessons", () => {
    expect(Object.keys(depth236Supplements)).toEqual(Object.keys(lessons236));
    expect(Object.keys(depthFigures236)).toEqual(Object.keys(lessons236));
    for (const [id, [added, examples]] of Object.entries(lessons236)) {
      const raw = lessonGuides.get(id)!;
      expect(raw.sections.some(({ title }) => title === added.title), id).toBe(false);
      expect(raw.examples.some(({ title }) => examples.some((e) => e.title === title)), id).toBe(false);
      expect(added.figureTitle).toBe(added.title);
      expect(added.appendSection).toBe(true);
      expect(added.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(added.paragraphs.length).toBeLessThanOrEqual(3);
      expect(added.table.layout).toBe("table");
      expect(added.table.rows.length).toBe(8);
      expect(added.table.headers.length).toBe(5);
      expect(added.table.rows.every((row) => row.length === added.table.headers.length)).toBe(true);
      expect(examples).toHaveLength(2);
      for (const example of examples) {
        expect(example.steps.length).toBeGreaterThanOrEqual(3);
        for (const field of [example.title, example.prompt, example.strategy, example.answer, example.check, example.pitfall]) {
          expect(field.trim().length).toBeGreaterThan(10);
        }
        expect(JSON.stringify(example)).not.toMatch(/ÖSYM|resmî sınav|resmi sınav/i);
        expect(JSON.stringify(example)).not.toMatch(/undefined|\bNaN\b|Infinity|\[object/);
      }
      const textAll = JSON.stringify([added.title, added.figureTitle, added.paragraphs, added.summary, added.table, examples]);
      expect(textAll).not.toMatch(/undefined|\bNaN\b|Infinity|\[object|\.\.\.|,,|;;|,\.|\.,|[✀-➿]/);
      expect(textAll).not.toMatch(/(^|[\s(|])-\d/);
      expect(textAll).not.toMatch(/\b(the|and|yes|true|false|valid|scale|node)\b/i);

      const figure = depthFigures236[id][added.title];
      expect(figure, id).toBeDefined();
      expect(figure.steps!.length).toBe(added.table.rows.length);
      const figStrings: string[] = [figure.caption, figure.alt, ...figure.steps!];
      for (let step = 0; step < figure.steps!.length; step++) {
        const frame = figure.draw(0, step);
        expect(frame.readout!.length).toBeGreaterThanOrEqual(2);
        expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity|null|undefined/);
        figStrings.push(...frame.readout!);
        const single = { ...figure, steps: undefined, draw: () => frame };
        const html = renderToStaticMarkup(createElement(SectionFigureView, { def: single, title: added.title }));
        expect(html).toContain('role="img"');
        expect(html).toContain("<figcaption>");
        expect(html, `${id} step ${step}`).not.toContain("sf-plate-group");
      }
      const figText = JSON.stringify(figStrings);
      expect(figText).not.toMatch(/(^|[\s(|])-\d|[✓✕✦★➜—]|\.\.\./);
      expect(figText).not.toMatch(/(?<!\p{L})(turuncu|kırmızı|mavi|yeşil|mor)(?!\p{L})/iu);
      expect(figText).not.toMatch(/\b(the|and|yes|true|false|valid|step)\b/i);
    }
  });

  it("matches ilk-cag-felsefesi raw guide terms without dates and recomputes both classifiers", () => {
    const lesson = rawText("ilk-cag-felsefesi");
    for (const r of ancientRows236) {
      for (const n of r.thinkers) expect(lesson, n).toContain(n);
    }
    for (const r of ancientLifeRules236) expect(lesson, r.thinker).toContain(r.thinker);
    for (const term of ["Arkhe", "apeiron", "nous", "atom", "logos", "Protagoras", "Gorgias", "ironi", "doğurtma", "episteme", "doxa", "dört neden", "Tao", "Konfüçyüs", "Epiktetos"]) {
      expect(lesson.toLocaleLowerCase("tr-TR")).toContain(term.toLocaleLowerCase("tr-TR"));
    }
    // Raw guide has zero dates/centuries; supplement and figure must not add any.
    expect(JSON.stringify([ancientSupplement236, depthFigures236["ilk-cag-felsefesi"]])).not.toMatch(/\b1[0-9]{3}\b|yüzyıl|M\.Ö\.|MÖ|\bMS\b/);

    // Independent classification check for Example 1.
    const byRule = (domain: string, clue: string) => ancientRows236.find((r) => r.domain === domain && r.clue === clue);
    for (const p of ancientProbe236) {
      expect(classifyAncient236(p.domain, p.clue)).toBe(byRule(p.domain, p.clue));
      expect(p.row).toBe(byRule(p.domain, p.clue));
    }
    expect(ancientProbe236.map((p) => p.row.id)).toEqual(["cokcu-oge", "degisim-logos", "degismez-varlik", "aristoteles-form"]);
    expect(ancientExamples236[0].answer).toBe(
      "A: Çokçu öğeler ve atom (Empedokles, Anaksagoras, Demokritos); B: Değişim ve logos (Herakleitos); C: Varlığın birliği ve değişmezlik (Parmenides); D: Tekilde form, dört neden ve orta (Aristoteles).",
    );

    // Independent classification check for Example 2.
    for (const p of ancientLifeProbe236) {
      expect(classifyLife236(p.criterion)).toBe(p.rule);
    }
    expect(ancientLifeProbe236.map((p) => p.rule.thinker)).toEqual(["Epiktetos", "Konfüçyüs", "Lao Tzu", "Aristoteles"]);
    expect(ancientExamples236[1].answer).toBe("1: Epiktetos; 2: Konfüçyüs; 3: Lao Tzu; 4: Aristoteles.");
  });

  it("matches orta-cag-felsefesi traditions, periods and recomputes ground-argument and will classifiers", () => {
    const lesson = rawText("orta-cag-felsefesi");
    for (const r of medievalRows236) {
      for (const n of r.thinkers) expect(lesson, n).toContain(n);
    }
    for (const p of Object.values(MEDIEVAL_PERIODS236)) expect(lesson, p).toContain(p);
    for (const term of ["Patristik", "Skolastik", "apoloji", "ontolojik", "hudûs", "mümkün", "zorunlu", "kesb", "asabiyet", "erdemli şehir", "adcılık", "kavramcılık", "ılımlı gerçekçilik"]) {
      expect(lesson.toLocaleLowerCase("tr-TR")).toContain(term.toLocaleLowerCase("tr-TR"));
    }
    // No individual 4-digit years invented.
    expect(JSON.stringify(medievalSupplement236)).not.toMatch(/\b1[0-9]{3}\b/);

    expect(medievalRows236.filter((r) => r.tradition !== "İslam")).toHaveLength(4);
    expect(medievalRows236.filter((r) => r.tradition === "İslam")).toHaveLength(4);

    // Example 1: ground argument classifier.
    for (const p of groundProbe236) expect(classifyGroundArg236(p.start)).toBe(p.rule);
    expect(groundProbe236.map((p) => p.rule.thinker)).toEqual(["Anselmus", "El Kindî", "İbn Sînâ", "Eş‘arî"]);
    expect(medievalExamples236[0].answer).toBe(
      "A: Anselmus (Ontolojik argüman); B: El Kindî (Hudûs yaklaşımı); C: İbn Sînâ (Mümkün–zorunlu varlık ayrımı); D: Eş‘arî (Değişimden dayanak örneği).",
    );

    // Example 2: free will classifier.
    for (const p of willProbe236) expect(classifyWill236(p.mode)).toBe(p.rule);
    expect(willProbe236.map((p) => [p.rule.school, p.rule.allowsChoice])).toEqual([
      ["Mu‘tezile", true],
      ["Cebriyye", false],
      ["Eş‘arî", true],
      ["Mâtürîdî", true],
    ]);
    expect(medievalExamples236[1].answer).toBe("1: Mu‘tezile; 2: Cebriyye; 3: Eş‘arî; 4: Mâtürîdî. Özgür iradeyi kabul etmeyen yalnız Cebriyye çizgisidir.");
  });

  it("matches ronesans-felsefesi scope without leaking other lessons and recomputes humanism and claim rules", () => {
    const lesson = rawText("ronesans-felsefesi");
    for (const r of renaissanceRows236) {
      for (const n of r.names) expect(lesson, n).toContain(n);
    }
    for (const p of Object.values(RENAISSANCE_PERIODS236)) expect(lesson, p).toContain(p);
    // Must not pull thinkers that belong to 15-17-yuzyil-felsefesi and are absent from ronesans-felsefesi.
    expect(JSON.stringify(renaissanceSupplement236)).not.toMatch(/Machiavelli|Thomas More|Bacon|Galileo|Hobbes/);

    // Independent humanism rule check: needs both insanEgitimi & klasikKultur and no ezberAktarim; diniBaglilik never disqualifies.
    const checkHum = (ms: readonly string[]) => ms.includes("insanEgitimi") && ms.includes("klasikKultur") && !ms.includes("ezberAktarim");
    for (const p of humanismProbe236) {
      expect(isHumanism236(p.marks)).toBe(checkHum(p.marks));
      expect(p.fits).toBe(checkHum(p.marks));
    }
    expect(humanismProbe236.map((p) => p.fits)).toEqual([false, true, false, true]);
    expect(isHumanism236(["insanEgitimi", "klasikKultur", "diniBaglilik"])).toBe(true);
    expect(renaissanceExamples236[0].answer).toBe("Yalnız P2 ve P4 hümanizm ölçütüne uyar; P1 ve P3 uymaz.");

    // Independent inference-status check.
    for (const c of renaissanceClaimProbe236) {
      expect(evalRenClaim236(c)).toBe(c.hasMechanismLink && !c.leapsToAbsolute ? "desteklenir" : "aşırı sıçrama");
    }
    expect(renaissanceClaimProbe236.map((c) => c.status)).toEqual(["aşırı sıçrama", "desteklenir", "desteklenir", "aşırı sıçrama"]);
    expect(renaissanceExamples236[1].answer).toBe("Desteklenir: Ç2 ve Ç3. Aşırı sıçrama: Ç1 ve Ç4.");
  });

  it("matches aydinlanma-felsefesi raw guide and recomputes autonomy and publicity gate rules", () => {
    const lesson = rawText("aydinlanma-felsefesi");
    for (const r of enlightenmentRows236) {
      for (const n of r.names) expect(lesson, n).toContain(n);
    }
    for (const p of Object.values(ENLIGHTENMENT_PERIODS236)) expect(lesson, p).toContain(p);
    for (const term of ["ergin olmayış", "özerklik", "keyfîlik", "kamusal", "hoşgörü", "Candide", "Gulliver’in Gezileri", "Emile", "etkin zihin", "yanılabilirlik", "yasallık"]) {
      expect(lesson.toLocaleLowerCase("tr-TR")).toContain(term.toLocaleLowerCase("tr-TR"));
    }

    // Example 1: autonomy classifier.
    expect(autonomyProbe236.map((d) => [d.key, d.result.autonomous, d.result.verdict])).toEqual([
      ["D1", true, "Özerk yargı (destekli)"],
      ["D2", false, "Ergin olmayış (gerekçesiz otorite)"],
      ["D3", false, "Keyfî tercih (gerekçesiz öznellik)"],
      ["D4", false, "Gerekçesiz refleks karşıtlık"],
    ]);
    // Support alone neither creates nor destroys autonomy.
    expect(assessAutonomy236({ hasOwnReason: true, usesSupport: true, obeysBlindly: false, arbitraryPreference: false, reflexReject: false }).autonomous).toBe(true);
    expect(assessAutonomy236({ hasOwnReason: true, usesSupport: false, obeysBlindly: false, arbitraryPreference: false, reflexReject: false }).autonomous).toBe(true);
    expect(enlightenmentExamples236[0].answer).toMatch(/^Yalnız D1 özerk yargıyı örnekler/);

    // Example 2: all 8 boolean combinations of the three publicity gates.
    for (const publicReason of [false, true]) {
      for (const openSource of [false, true]) {
        for (const appealPath of [false, true]) {
          const res = assessPublicity236({ publicReason, openSource, appealPath });
          const expectedCount = Number(publicReason) + Number(openSource) + Number(appealPath);
          expect(res.openCount).toBe(expectedCount);
          expect(res.open.length + res.missing.length).toBe(3);
          expect(res.infallible).toBe(false);
        }
      }
    }
    expect(publicityProbe236.map((k) => [k.key, k.audit.openCount, k.audit.infallible])).toEqual([
      ["K1", 0, false],
      ["K2", 1, false],
      ["K3", 2, false],
      ["K4", 3, false],
    ]);
    expect(publicityProbe236[1].audit.missing).toEqual(["erişilebilir kaynak", "itiraz yolu"]);
    expect(enlightenmentExamples236[1].answer).toMatch(/^Tam kamusal denetim yalnız K4’te \(3\/3 kapı\) sağlanır/);
  });
});
