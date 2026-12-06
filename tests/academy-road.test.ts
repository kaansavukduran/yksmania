import { describe, expect, it } from "vitest";
import { orderedAcademyEpisodes, academyRecordKey } from "../src/learning/academyJourney";
import {
  academyRoad,
  buildRoad,
  chapterFrame,
  finaleId,
  finaleQuestions,
  greetingState,
  regionFrames,
  regionOfFinale,
  regionProgress,
  retryOrder,
  roadGreeting,
  stopOffset,
  stopState,
} from "../src/learning/academyRoad";

const journeyIndex = new Map(orderedAcademyEpisodes.map(({ id }, index) => [id, index]));

describe("Academy road", () => {
  it("places every one of the 535 chapters exactly once", () => {
    const ids = academyRoad.flatMap((region) => region.episodes.map(({ id }) => id));
    expect(orderedAcademyEpisodes).toHaveLength(535);
    expect(ids).toHaveLength(535);
    expect(new Set(ids).size).toBe(535);
    expect(new Set(ids)).toEqual(new Set(orderedAcademyEpisodes.map(({ id }) => id)));
  });

  it("keeps journey order inside each region and starts with Temel İnşa, then TYT, then AYT", () => {
    for (const region of academyRoad) {
      const positions = region.episodes.map(({ id }) => journeyIndex.get(id)!);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    }
    expect(academyRoad[0]).toMatchObject({ id: "temel-insa", title: "Temel İnşa", exam: "foundation" });
    expect(academyRoad[0].episodes).toHaveLength(25);
    const exams = academyRoad.map(({ exam }) => exam);
    expect(exams).toEqual([...exams].sort((a, b) => ["foundation", "TYT", "AYT"].indexOf(a) - ["foundation", "TYT", "AYT"].indexOf(b)));
    const count = (exam: string) => academyRoad.filter((r) => r.exam === exam).reduce((sum, r) => sum + r.episodes.length, 0);
    expect([count("TYT"), count("AYT")]).toEqual([313, 197]);
    // Sorting the flattened road by journey position gives the journey back.
    const flat = academyRoad.flatMap((region) => region.episodes);
    expect([...flat].sort((a, b) => journeyIndex.get(a.id)! - journeyIndex.get(b.id)!)).toEqual(orderedAcademyEpisodes);
  });

  it("gives every region an authored frame", () => {
    expect(academyRoad).toHaveLength(16);
    for (const region of academyRoad) {
      expect(regionFrames[region.id], region.id).toBeDefined();
      expect(region.stake.length).toBeLessThan(140);
    }
    expect(buildRoad(orderedAcademyEpisodes)).toEqual(academyRoad);
  });

  it("selects finale questions deterministically from the region's own challenges", () => {
    for (const region of academyRoad) {
      const first = finaleQuestions(region);
      expect(finaleQuestions(region)).toEqual(first);
      expect(first.length, region.id).toBe(Math.min(5, region.episodes.length));
      expect(new Set(first.map(({ episode }) => episode.id)).size).toBe(first.length);
      for (const question of first) {
        expect(region.episodes).toContain(question.episode);
        expect(question.prompt).toBe(question.episode.challenge.question);
        expect(question.options).toHaveLength(question.episode.challenge.answers.length);
        const correct = question.episode.challenge.answers.find((answer) => answer.correct)!;
        expect(question.options[question.answer]).toBe(correct.label);
        expect(question.reasons[question.answer]).toBe(correct.feedback);
      }
    }
    const tyt = academyRoad.find(({ id }) => id === "temel-insa")!;
    expect(regionOfFinale(finaleId(tyt.id))).toBe(tyt);
    expect(regionOfFinale("parantez-isyani")).toBeUndefined();
  });

  it("reshuffles the options after each wrong try and is stable per round", () => {
    const base = ["a", "b", "c"];
    expect(retryOrder(base, "x", 0)).toEqual(base);
    let previous = base;
    for (let round = 1; round < 6; round++) {
      const next = retryOrder(base, "x", round);
      expect(next).not.toEqual(previous);
      expect([...next].sort()).toEqual(base);
      expect(retryOrder(base, "x", round)).toEqual(next);
      previous = next;
    }
  });

  it("derives stop state, progress, greeting and frame lines from saved records only", () => {
    const region = academyRoad[0];
    const [a, b, c] = region.episodes;
    const explorations = {
      [academyRecordKey(a.id)]: { stage: "done", completed: true },
      [academyRecordKey(b.id)]: { stage: "learn", completed: false },
    };
    expect(stopState(explorations, a.id, c.id)).toBe("done");
    expect(stopState(explorations, b.id, c.id)).toBe("started");
    expect(stopState(explorations, c.id, c.id)).toBe("current");
    expect(stopState(explorations, region.episodes[5].id, c.id)).toBe("new");
    expect(regionProgress(region, explorations)).toEqual({ done: 1, total: 25, complete: false });
    expect(greetingState({})).toBe("new");
    expect(greetingState(explorations)).toBe("going");
    const all = Object.fromEntries(region.episodes.map(({ id }) => [academyRecordKey(id), { stage: "done", completed: true }]));
    expect(greetingState(all)).toBe("regionDone");
    expect(roadGreeting("2026-12-06", "going")).toBe(roadGreeting("2026-12-06", "going"));
    for (const day of ["2026-12-06", "2026-12-07", "2026-12-08"])
      expect(roadGreeting(day, "new")).not.toMatch(/puan|XP|neden|hâlâ yapmadın/i);
    const frame = chapterFrame(a.id)!;
    expect(frame.region).toBe(region);
    expect(frame.intro).toContain(region.rival);
    expect(stopOffset(0)).toBe(0.5);
    for (let i = 0; i < 40; i++) expect(stopOffset(i)).toBeGreaterThanOrEqual(0);
  });

  it("keeps interface strings free of dingbat glyphs", () => {
    const text = JSON.stringify(regionFrames) + academyRoad.map(({ id }) => chapterFrame(academyRoad.find((r) => r.id === id)!.episodes[0].id)!.outro).join("");
    expect(text).not.toMatch(/[✀-➿]/);
  });
});
