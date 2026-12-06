import { describe, expect, it } from "vitest";
import { initialState, type AppState, type Session } from "../src/domain/model";
import { lessonById, subjects } from "../src/domain/content";
import { setTopicCompletion, studyTopics } from "../src/domain/studyPlan";
import { masteryMap, topicAnswers } from "../src/domain/mastery";
import {
  dayLabel,
  evidenceShare,
  gainedSince,
  isMastered,
  layoutMasteryMap,
  moveIndex,
  nextStepText,
  nodeAriaLabel,
  nodeVisual,
  reasonText,
  regionColumns,
  signatures,
  sittingEvidence,
  sittingText,
} from "../src/components/masteryMapModel";

const LESSON = "tyt-geo-temel-acilar-031";
const TOPIC = "topic-tyt-geo-temel-acilar-031";
const lesson = lessonById(LESSON)!;
const session = (id: string, date: string, okCount: number): Session => ({
  id,
  lessonId: LESSON,
  date,
  finishedAt: `${date}T12:00:00.000Z`,
  kind: "learn",
  minutes: 10,
  note: "",
  questionCount: lesson.questions.length,
  responses: lesson.questions.map((q, i) => ({
    questionId: q.id,
    selected: i < okCount ? q.answer : (q.answer + 1) % q.options.length,
    correct: i < okCount,
    assisted: false,
    confidence: "medium",
  })),
});
const withSessions = (sessions: Session[]): AppState => ({ ...initialState(), sessions });

describe("F6 mastery map layout", () => {
  const map = layoutMasteryMap();
  it("places every one of the 510 plan topics exactly once, TYT and AYT, 15 regions", () => {
    const ids = map.flatMap((c) => c.regions.flatMap((r) => r.nodes.map((n) => n.topicId)));
    expect(ids.length).toBe(studyTopics.length);
    expect(new Set(ids).size).toBe(studyTopics.length);
    expect(map.map((c) => c.exam)).toEqual(["TYT", "AYT"]);
    expect(map[0].total).toBe(studyTopics.filter((t) => subjects.find((s) => s.id === t.subjectId)?.exam === "TYT").length);
    expect(map[0].total + map[1].total).toBe(510);
    expect(map.reduce((n, c) => n + c.regions.length, 0)).toBe(15);
  });
  it("is deterministic and follows plan order row by row", () => {
    expect(layoutMasteryMap()).toEqual(map);
    for (const region of map.flatMap((c) => c.regions)) {
      const orders = region.nodes.map((n) => n.order);
      expect(orders).toEqual([...orders].sort((a, b) => a - b));
      region.nodes.forEach((n, i) => {
        expect(n.index).toBe(i);
        expect(n.row * region.cols + n.col).toBe(i);
        expect(n.col).toBeLessThan(region.cols);
      });
      expect(region.cols).toBeGreaterThanOrEqual(6);
      expect(region.cols).toBeLessThanOrEqual(10);
      expect(region.rows).toBe(Math.ceil(region.nodes.length / region.cols));
    }
  });
  it("regionColumns depends on topic count only and stays within 6–10", () => {
    expect(regionColumns(1)).toBe(6);
    expect(regionColumns(55)).toBe(10);
    expect(regionColumns(30)).toBe(7);
  });
  it("arrow keys stay inside the region grid", () => {
    const region = { cols: 4, nodes: Array.from({ length: 10 }) as never[] };
    expect(moveIndex(region, 0, "ArrowLeft")).toBe(0);
    expect(moveIndex(region, 0, "ArrowRight")).toBe(1);
    expect(moveIndex(region, 1, "ArrowDown")).toBe(5);
    expect(moveIndex(region, 7, "ArrowDown")).toBe(7);
    expect(moveIndex(region, 9, "ArrowUp")).toBe(5);
    expect(moveIndex(region, 2, "ArrowUp")).toBe(2);
    expect(moveIndex(region, 9, "ArrowRight")).toBe(9);
    expect(moveIndex(region, 4, "Home")).toBe(0);
    expect(moveIndex(region, 4, "End")).toBe(9);
    expect(moveIndex(region, 4, "a")).toBe(4);
  });
});

describe("F6 node state comes from masteryMap only", () => {
  it("a brand-new student: everything undiscovered, 0 share", () => {
    const share = evidenceShare(masteryMap(initialState(), "2026-12-06").values());
    expect(share.counts.none).toBe(510);
    expect(share.share).toBe(0);
    expect(share.mastered).toBe(0);
  });
  it("a manual tick is its own category and never counts as mastery or colour", () => {
    const s = setTopicCompletion(initialState(), TOPIC, "theory", true, "2026-12-01");
    const map = masteryMap(s, "2026-12-02");
    const m = map.get(TOPIC)!;
    expect(nodeVisual(m)).toBe("manual");
    expect(isMastered(m)).toBe(false);
    const share = evidenceShare(map.values());
    expect(share.manual).toBe(1);
    expect(share.mastered).toBe(0);
    expect(share.evidence).toBe(0);
    expect(share.share).toBe(0);
    expect(nodeAriaLabel(m, m.title, m.order)).toContain("işaretledin, henüz kanıt yok");
    expect(nextStepText(m, true)).toContain("%80");
  });
  it("real evidence maps to explained / independent / delayed and to the share", () => {
    const weak = masteryMap(withSessions([session("s1", "2026-12-01", 5)]), "2026-12-01").get(TOPIC)!;
    expect(nodeVisual(weak)).toBe("explained");
    expect(isMastered(weak)).toBe(false);
    const s = withSessions([session("s1", "2026-12-01", 9), session("s2", "2026-12-08", 8)]);
    const map = masteryMap(s, "2026-12-08");
    const m = map.get(TOPIC)!;
    expect(nodeVisual(m)).toBe("delayed");
    expect(isMastered(m)).toBe(true);
    const share = evidenceShare(map.values());
    expect(share.mastered).toBe(1);
    expect(share.share).toBeCloseTo(1 / 510);
    const indep = masteryMap(withSessions([session("s1", "2026-12-01", 9)]), "2026-12-01").get(TOPIC)!;
    expect(nodeVisual(indep)).toBe("independent");
    expect(nextStepText(indep, true)).toContain("7 Aralık");
  });
  it("evidence lines read like '7 Aralık: 8/10 yardımsız'", () => {
    const s = withSessions([session("s1", "2026-12-07", 8)]);
    const rows = sittingEvidence(topicAnswers(s).filter((a) => a.topicId === TOPIC));
    expect(rows).toHaveLength(1);
    expect(sittingText(rows[0])).toBe(`7 Aralık: 8/${lesson.questions.length} yardımsız (öğrenme oturumu)`);
    expect(dayLabel("2026-12-31")).toBe("31 Aralık");
  });
  it("'yeni kazanılan' only for evidence gains since the previous visit, never on the first visit", () => {
    const before = masteryMap(initialState(), "2026-12-01");
    const manual = masteryMap(setTopicCompletion(initialState(), TOPIC, "theory", true, "2026-12-01"), "2026-12-01");
    const after = masteryMap(withSessions([session("s1", "2026-12-01", 9)]), "2026-12-01");
    expect(gainedSince(null, after)).toEqual([]);
    expect(gainedSince(signatures(before), manual)).toEqual([]);
    expect(gainedSince(signatures(before), after)).toEqual([TOPIC]);
    expect(gainedSince(signatures(after), after)).toEqual([]);
  });
  it("weak reasons are student language", () => {
    expect(reasonText("low-accuracy", { confidentWrong: 0, recentAccuracy: 0.4 })).toBe("son cevaplarında yardımsız doğru %40");
    expect(reasonText("confident-wrong", { confidentWrong: 2, recentAccuracy: 1 })).toContain("2 soru");
  });
});
