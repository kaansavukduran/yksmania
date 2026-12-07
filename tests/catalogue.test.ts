import { describe, it, expect } from "vitest";
import {
  parseCatalogue,
  matchSource,
  visibleIn,
  matchesSourceTopic,
  hashPdf,
} from "../src/domain/catalogue";
import curriculum from "../src/data/curriculum.json";
import details from "../src/data/detail-topics.json";
import { subjects } from "../src/domain/content";
const catalogue = {
  format: "yksmania-source-catalogue",
  version: 1,
  name: "Test archive",
  createdAt: "2026-11-13T00:00:00Z",
  entries: [
    {
      id: "sample-1",
      name: "Özgün.pdf",
      subjectIds: ["tyt-matematik"],
      kind: "mixed",
      provider: "ogm",
      bytes: 8,
    },
  ],
};
describe("source catalogue and workbook coverage", () => {
  it("retains the 341 earlier references, adds AYT poetry and preserves 479 detailed headings without marking them as lessons", () => {
    expect(curriculum).toHaveLength(342);
    expect(curriculum.at(-1)).toMatchObject({ id: "AYT-EDE-01", subjectId: "ayt-edebiyat" });
    expect(new Set(curriculum.map((t) => t.id)).size).toBe(342);
    expect(details).toHaveLength(479);
    expect(curriculum.filter((t) => t.exam === "TYT")).toHaveLength(201);
    expect(curriculum.filter((t) => t.exam === "AYT")).toHaveLength(141);
    expect(new Set(curriculum.map((t) => t.subjectId))).toEqual(
      new Set(subjects.map((s) => s.id)),
    );
    expect(curriculum.find((t) => t.id === "AYT-BIO-29")?.title).toBe(
      "Çevre, varyasyon, adaptasyon ve seçilim",
    );
  });
  it("rejects duplicate identities and unknown subjects before replacing a catalogue", () => {
    expect(() =>
      parseCatalogue(
        JSON.stringify({
          ...catalogue,
          entries: [catalogue.entries[0], catalogue.entries[0]],
        }),
      ),
    ).toThrow();
    expect(() =>
      parseCatalogue(
        JSON.stringify({
          ...catalogue,
          entries: [{ ...catalogue.entries[0], subjectIds: ["unknown"] }],
        }),
      ),
    ).toThrow();
    expect(() => parseCatalogue("{broken")).toThrow();
  });
  it("matches Unicode filenames and refuses ambiguous matches", () => {
    const c = parseCatalogue(JSON.stringify(catalogue));
    expect(matchSource("Özgün.pdf", c)?.id).toBe("sample-1");
    c.entries.push({ ...c.entries[0], id: "sample-2" });
    expect(matchSource("Özgün.pdf", c)).toBeUndefined();
  });
  it("separates cheatsheets from theory and questions while keeping mixed resources in both", () => {
    for (const mode of ["theory", "questions"] as const)
      expect(visibleIn("cheatsheet", mode)).toBe(false);
    for (const kind of ["theory", "questions", "mixed", "exam"] as const)
      expect(visibleIn(kind, "cheatsheets")).toBe(false);
    expect(visibleIn("cheatsheet", "cheatsheets")).toBe(true);
    expect(visibleIn("theory", "questions")).toBe(false);
    expect(visibleIn("questions", "theory")).toBe(false);
    expect(
      visibleIn("mixed", "theory") && visibleIn("mixed", "questions"),
    ).toBe(true);
  });
  it("uses explicit topic IDs before Unicode filename fallback and refuses partial-word matches", () => {
    const topic = { id: "detail-11", title: "Hücre Organelleri" };
    expect(matchesSourceTopic("hucre.pdf", ["detail-11"], topic)).toBe(true);
    expect(
      matchesSourceTopic("Hücre Organelleri.pdf", ["detail-12"], topic),
    ).toBe(false);
    expect(
      matchesSourceTopic(
        "011 - TYT - Biyoloji - Hücre Organelleri - Kopya Kağıdı.pdf",
        undefined,
        topic,
      ),
    ).toBe(true);
    expect(matchesSourceTopic("Hücre bölünmeleri.pdf", undefined, topic)).toBe(
      false,
    );
    expect(
      matchesSourceTopic("Suyun özellikleri.pdf", undefined, {
        id: "detail-4",
        title: "Su",
      }),
    ).toBe(false);
  });
  it("hashes PDF chunks consistently, rejects invalid bytes and stops an aborted import", async () => {
    const f = new File(["%PDF-1.4\nhello"], "test.pdf");
    expect(await hashPdf(f)).toBe(await hashPdf(new File([f], "copy.pdf")));
    await expect(hashPdf(new File(["bad"], "bad.pdf"))).rejects.toThrow();
    const a = new AbortController();
    a.abort();
    await expect(hashPdf(f, a.signal)).rejects.toThrow();
  });
});
