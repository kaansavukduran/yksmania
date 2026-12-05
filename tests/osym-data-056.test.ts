import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import curriculum from "../src/data/curriculum.json";
import { officialBooklets, pastExamReferencesForTopic } from "../src/domain/pastExams";
import { studyTopics } from "../src/domain/studyPlan";
import { osymBooklets, osymRows } from "../src/learning/osym";
import { processedBooklets, rowsForTopic, topicPatternSummary } from "../src/domain/osymPatterns";

const FORMS = ["düz", "öncül", "grafik", "tablo", "şekil", "paragraf", "deney", "eşleştirme", "sıralama", "hesap", "harita"];
const headings = new Map(curriculum.map((c) => [c.id, c.subjectId]));
const details = new Map(studyTopics.map((t) => [t.id, t.subjectId]));
const TYT = ["tyt-turkce", "tyt-tarih", "tyt-cografya", "tyt-felsefe", "tyt-din", "tyt-matematik", "tyt-geometri", "tyt-fizik", "tyt-kimya", "tyt-biyoloji"];
const AYT = ["ayt-matematik", "ayt-geometri", "ayt-fizik", "ayt-kimya", "ayt-biyoloji"];

describe("processed ÖSYM booklets", () => {
  it("uses official TYT Social Sciences positions for philosophy and religious culture", () => {
    const social = osymRows.filter(({ e, test }) => e === "TYT" && test === "Sosyal Bilimler");
    for (const { y, q, subject, alt } of social) {
      if (q >= 11 && q <= 15) {
        expect(subject, `${y} TYT Sosyal ${q}`).toBe("tyt-felsefe");
        expect(alt, `${y} TYT Sosyal ${q}`).not.toBe(true);
      } else if (q >= 16 && q <= 20) {
        expect(subject, `${y} TYT Sosyal ${q}`).toBe("tyt-din");
      }
    }
    expect(social.find(({ y, q }) => y === 2023 && q === 13)).toMatchObject({
      subject: "tyt-felsefe", c: "TYT-FEL-06", topic: "detail-102", physicalPage: 19, a: "B",
    });
  });
  it("every row names a real heading of its own subject and stays in scope", () => {
    for (const r of osymRows) {
      const where = `${r.y} ${r.e} ${r.test} ${r.q}`;
      expect(r.e === "TYT" ? TYT : AYT, where).toContain(r.subject);
      for (const c of [r.c, r.c2]) if (c !== null) expect(headings.get(c), `${where} ${c}`).toBe(r.subject);
      for (const t of [r.topic, r.topic2]) if (t !== null) expect(details.get(t), `${where} ${t}`).toBe(r.subject);
      if (r.sharedTytTopics) {
        expect(r.e, where).toBe("AYT");
        expect(r.subject, where).toMatch(/^ayt-(geometri|matematik|fizik|kimya|biyoloji)$/);
        expect(r.physicalPage, where).toBeDefined();
        expect(r.sharedTytTopics.length, where).toBeGreaterThan(0);
        expect(new Set(r.sharedTytTopics).size, where).toBe(r.sharedTytTopics.length);
        for (const t of r.sharedTytTopics) {
          // The 2018 chemistry question explicitly tests amino acids and the peptide bond.
          const peptideBond = r.y === 2018 && r.test === "Fen Bilimleri" && r.q === 26
            && r.subject === "ayt-kimya" && r.physicalPage === 44 && t === "detail-7";
          expect(details.get(t), `${where} ${t}`).toBe(peptideBond ? "tyt-biyoloji" : r.subject.replace(/^ayt-/, "tyt-"));
        }
      }
      if (r.c === null) expect(r.c2, where).toBeNull();
      expect(["A", "B", "C", "D", "E", "iptal"], where).toContain(r.a);
      expect(FORMS, where).toContain(r.form);
      expect([1, 2, 3], where).toContain(r.difficulty);
      expect(typeof r.context, where).toBe("boolean");
      expect(r.topicNote.trim().length, where).toBeGreaterThanOrEqual(4);
      if (r.physicalPage !== undefined) {
        const matches = officialBooklets.filter((booklet) => booklet.year === r.y && booklet.exam === r.e);
        expect(matches, where).toHaveLength(1);
        expect(new URL(matches[0].url), where).toMatchObject({ protocol: "https:", hostname: "dokuman.osym.gov.tr" });
        expect(Number.isInteger(r.physicalPage), where).toBe(true);
        expect(r.physicalPage, where).toBeGreaterThan(0);
        expect(r.physicalPage, where).toBeLessThanOrEqual(matches[0].pages);
      }
    }
  });

  it("links the verified 2026 vakfiye question to both history topics without duplicating it", () => {
    const fromBooklet = ({ y, e, test, q }: (typeof osymRows)[number]) =>
      y === 2026 && e === "TYT" && test === "Sosyal Bilimler" && q === 3;
    const original = osymRows.filter(fromBooklet);
    expect(original).toHaveLength(1);
    const record = original[0];
    expect(record).toMatchObject({ a: "A", physicalPage: 17, form: "paragraf", topic: "detail-238", topic2: "detail-235" });
    for (const id of ["detail-235", "detail-238"]) {
      expect(rowsForTopic(osymRows, id).filter(fromBooklet)).toEqual([record]);
      expect(pastExamReferencesForTopic(id)).toContainEqual(expect.objectContaining({
        bookletId: "2026-tyt", test: "Sosyal Bilimler", question: 3, page: 17, answerPage: 45, answer: "A",
      }));
    }
  });

  it("serves verified right-triangle topics with the physical question page from each booklet", () => {
    const topic = "topic-tyt-geo-dik-ucgen-031";
    const rows = rowsForTopic(osymRows, topic);
    const verified = [
      [2018, 32, 31, "C", "topic"],
      [2019, 32, 32, "A", "topic"],
      [2019, 34, 32, "B", "topic"],
      [2020, 32, 33, "C", "topic"],
      [2020, 33, 33, "A", "topic2"],
      [2020, 37, 34, "C", "topic2"],
      [2021, 32, 35, "B", "topic2"],
      [2021, 35, 36, "B", "topic2"],
      [2022, 33, 34, "B", "topic2"],
      [2022, 36, 35, "E", "topic2"],
      [2023, 34, 32, "C", "topic"],
      [2024, 33, 34, "C", "topic"],
      [2025, 34, 33, "D", "topic"],
      [2025, 36, 34, "E", "topic2"],
      [2026, 33, 34, "E", "topic2"],
      [2026, 34, 34, "C", "topic"],
      [2026, 36, 35, "B", "topic2"],
    ] as const;

    for (const [y, q, physicalPage, a, slot] of verified) {
      expect(rows).toContainEqual(expect.objectContaining({
        y, e: "TYT", test: "Temel Matematik", q, physicalPage, a, subject: "tyt-geometri", [slot]: topic,
      }));
    }
  });

  it("links 2026 TYT 36 directly from Deltoid and preserves its right-triangle mapping", () => {
    const topic = "topic-tyt-geo-yamuk-deltoid-032";
    expect(rowsForTopic(osymRows, topic)).toContainEqual(expect.objectContaining({
      y: 2026, e: "TYT", q: 36, a: "B", physicalPage: 35, form: "şekil",
      topic, topic2: "topic-tyt-geo-dik-ucgen-031",
    }));
  });

  it("places verified triangle-angle and auxiliary-line questions on their detailed topics", () => {
    const angles = "topic-tyt-geo-ucgende-acilar-031";
    const centers = "topic-tyt-geo-ucgen-merkezleri-031";
    const angleRows = rowsForTopic(osymRows, angles);
    const centerRows = rowsForTopic(osymRows, centers);
    const rowsByTopic = { [angles]: angleRows, [centers]: centerRows };
    const verified = [
      [2018, 30, 30, "D", "topic", angles],
      [2018, 37, 32, "B", "topic2", angles],
      [2019, 31, 31, "D", "topic2", angles],
      [2020, 31, 32, "D", "topic", angles],
      [2021, 31, 35, "D", "topic", angles],
      [2021, 34, 36, "E", "topic", centers],
      [2023, 31, 31, "E", "topic2", angles],
      [2023, 32, 32, "B", "topic", angles],
      [2023, 33, 32, "D", "topic", angles],
      [2024, 32, 34, "E", "topic", angles],
      [2025, 33, 33, "E", "topic2", angles],
      [2026, 31, 34, "E", "topic2", angles],
    ] as const;

    for (const [y, q, physicalPage, a, slot, topic] of verified) {
      expect(rowsByTopic[topic]).toContainEqual(expect.objectContaining({
        y, e: "TYT", test: "Temel Matematik", q, physicalPage, a, subject: "tyt-geometri", [slot]: topic,
      }));
    }

    const existing = { y: 2024, e: "TYT", test: "Temel Matematik", q: 32 };
    expect(angleRows.filter(({ y, e, test, q }) => y === existing.y && e === existing.e && test === existing.test && q === existing.q)).toHaveLength(1);
    expect(pastExamReferencesForTopic(angles)).toContainEqual(expect.objectContaining({
      bookletId: "2024-tyt", test: existing.test, question: existing.q, page: 34, answerPage: 43, answer: "E",
    }));
  });

  it("serves verified triangle area, similarity and inequality links once per topic", () => {
    const similarity = "topic-tyt-geo-eslik-benzerlik-031";
    const area = "lesson:alan-donusumleri";
    const inequality = "topic-tyt-geo-ucgen-esitsizligi-031";
    const rowsByTopic = {
      [similarity]: rowsForTopic(osymRows, similarity),
      [area]: rowsForTopic(osymRows, area),
      [inequality]: rowsForTopic(osymRows, inequality),
    };
    const verified = [
      [2018, 31, 30, "C", similarity, null],
      [2018, 33, 31, "C", null, area],
      [2021, 33, 35, "C", similarity, null],
      [2021, 38, 37, "B", area, similarity],
      [2022, 32, 33, "A", similarity, null],
      [2022, 34, 34, "B", area, similarity],
      [2023, 35, 33, "C", similarity, area],
      [2023, 37, 33, "C", null, similarity],
      [2024, 34, 35, "A", area, null],
      [2024, 35, 35, "D", similarity, null],
      [2025, 32, 33, "D", inequality, null],
      [2025, 35, 33, "A", area, similarity],
      [2026, 32, 34, "D", inequality, null],
      [2026, 35, 35, "A", similarity, area],
    ] as const;

    for (const [y, q, physicalPage, a, topic, topic2] of verified) {
      for (const id of [topic, topic2]) {
        if (id === null) continue;
        const matches = rowsByTopic[id].filter((row) => row.y === y && row.q === q);
        expect(matches).toEqual([expect.objectContaining({
          y, e: "TYT", test: "Temel Matematik", q, physicalPage, a, subject: "tyt-geometri", topic, topic2,
        })]);
      }
    }

    expect(rowsByTopic[inequality]).not.toContainEqual(expect.objectContaining({
      y: 2021, e: "TYT", test: "Temel Matematik", q: 32,
    }));
    expect(pastExamReferencesForTopic(inequality)).toContainEqual(expect.objectContaining({
      bookletId: "2021-tyt", test: "Temel Matematik", question: 32, page: 35, answerPage: 45, answer: "B",
    }));
  });

  it("links 11 verified TYT polygon and disk questions to their physical pages and answer keys", () => {
    const polygon = "topic-tyt-geo-cokgenler-032";
    const disk = "topic-tyt-geo-daire-040";
    const circle = "topic-tyt-geo-cember-aci-040";
    const verified = [
      [2018, 36, 32, 42, "A", disk],
      [2019, 36, 33, 43, "E", disk],
      [2019, 37, 33, 43, "D", polygon],
      [2020, 38, 34, 44, "B", polygon],
      [2021, 36, 36, 45, "C", polygon],
      [2022, 37, 35, 45, "B", polygon],
      [2023, 38, 33, 42, "B", polygon],
      [2024, 38, 36, 43, "E", polygon],
      [2025, 38, 35, 43, "C", polygon],
      [2026, 14, 28, 45, "B", polygon],
      [2026, 38, 36, 45, "C", polygon],
    ] as const;
    for (const [year, question, page, answerPage, answer, topic] of verified) {
      const booklet = officialBooklets.find(({ id }) => id === `${year}-tyt`);
      expect(booklet).toMatchObject({ pages: answerPage, url: expect.stringMatching(/^https:\/\/dokuman\.osym\.gov\.tr\//) });
      const matches = topicPatternSummary(osymRows, topic, "TYT")?.matches.filter(({ y, test, q }) =>
        y === year && test === "Temel Matematik" && q === question);
      expect(matches).toEqual([expect.objectContaining({ subject: "tyt-geometri", topic, physicalPage: page, a: answer })]);
    }
    expect(topicPatternSummary(osymRows, circle, "TYT")?.matches).toContainEqual(expect.objectContaining({
      y: 2021, test: "Temel Matematik", q: 36, physicalPage: 36, a: "C", topic: polygon, topic2: circle,
    }));
  });

  it("stores the verified physical page for each of the 63 TYT physics questions", () => {
    const verified = [
      [2018, [34, 34, 35, 35, 35, 35, 36], "ECADDBE", 42],
      [2019, [35, 35, 36, 36, 36, 37, 37], "CBDEEDA", 43],
      [2020, [36, 36, 37, 37, 37, 38, 38], "BEAADDC", 44],
      [2021, [38, 38, 38, 39, 39, 39, 40], "EDDCBAD", 45],
      [2022, [38, 38, 38, 39, 39, 40, 40], "BEEAEDA", 45],
      [2023, [35, 35, 35, 36, 36, 36, 37], "ADBBACC", 42],
      [2024, [37, 37, 37, 37, 38, 38, 39], "EADBEAD", 43],
      [2025, [36, 36, 36, 37, 37, 37, 38], "BADDAAE", 43],
      [2026, [37, 37, 38, 38, 38, 39, 39], "DBEACDC", 45],
    ] as const;

    for (const [year, pages, answers, keyPage] of verified) {
      const where = `${year} TYT Fen Bilimleri`;
      const rows = osymRows.filter((row) =>
        row.y === year && row.e === "TYT" && row.subject === "tyt-fizik",
      );
      expect(rows.map((row) => [row.test, row.q, row.physicalPage, row.a]), where).toEqual(
        pages.map((page, index) => ["Fen Bilimleri", index + 1, page, answers[index]]),
      );
      expect(rows.every((row) => row.topic || row.topic2), where).toBe(true);
      expect(officialBooklets.find((booklet) => booklet.id === `${year}-tyt`)?.pages, where).toBe(keyPage);
    }
  });

  it("describes questions in our own short sentences, never as a transcript", () => {
    for (const r of osymRows) {
      const where = `${r.y} ${r.e} ${r.test} ${r.q}`;
      expect(r.pattern.length, where).toBeLessThanOrEqual(110);
      expect(r.skill.length, where).toBeLessThanOrEqual(160);
      expect(r.trap.length, where).toBeLessThanOrEqual(160);
      for (const text of [r.pattern, r.skill, r.trap, r.topicNote]) {
        // No option lists, no stems, no file identifiers or links.
        expect(text, where).not.toMatch(/\b[A-E]\)\s|https?:|[A-Za-z0-9_-]{25,}|\.\.\.|—/);
      }
    }
  });

  it("holds complete booklets: one row per question, alternates marked", () => {
    const seen = new Set<string>();
    for (const r of osymRows) {
      const key = `${r.y}-${r.e}-${r.test}-${r.q}-${r.alt ? "alt" : ""}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
    for (const b of processedBooklets(osymRows)) {
      const rows = osymRows.filter((r) => r.y === b.year && r.e === b.exam);
      const count = (test: string) => rows.filter((r) => r.test === test && !r.alt).length;
      if (b.exam === "TYT") {
        expect([count("Türkçe"), count("Sosyal Bilimler"), count("Temel Matematik"), count("Fen Bilimleri")], `${b.year} TYT`).toEqual([40, 20, 40, 20]);
        expect(rows.filter((r) => r.alt).length, `${b.year} TYT seçmeli felsefe`).toBe(5);
      } else {
        expect([count("Matematik"), count("Fen Bilimleri")], `${b.year} AYT`).toEqual([40, 40]);
      }
    }
  });

  it("keeps the counter in docs equal to the booklets in the app", () => {
    const doc = readFileSync("docs/OSYM_SAYACI.md", "utf8");
    const counted = Number(doc.match(/sayac:osym-pdf islenen=(\d+) toplam=1001/)![1]);
    expect(counted).toBe(osymBooklets.length);
    expect(processedBooklets(osymRows).length).toBe(osymBooklets.length);
  });
});
