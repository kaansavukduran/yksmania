import { describe, expect, it, vi } from "vitest";
import {
  MAX_SEGMENTS,
  ProgressSegments,
  bringQuestionIntoView,
  questionScrollTop,
  questionSegments,
  streakAnnouncement,
  unaidedStreak,
} from "../src/components/AnswerOptions";

const ok = { correct: true, assisted: false };
const helped = { correct: true, assisted: true };
const wrong = { correct: false, assisted: false };

describe("unaidedStreak (the sound cue's combo notion)", () => {
  it("counts only the trailing unaided-correct run", () => {
    expect(unaidedStreak([])).toBe(0);
    expect(unaidedStreak([ok])).toBe(1);
    expect(unaidedStreak([ok, ok, ok])).toBe(3);
    expect(unaidedStreak([ok, wrong, ok, ok])).toBe(2);
    expect(unaidedStreak([ok, ok, helped])).toBe(0);
    expect(unaidedStreak([ok, ok, wrong])).toBe(0);
  });
  it("matches the old inline combo loop used for the correct sound", () => {
    const legacy = (rs: { correct: boolean; assisted: boolean }[]) => {
      let combo = 1;
      for (let i = rs.length - 1; i >= 0; i--) {
        if (!rs[i].correct || rs[i].assisted) break;
        combo++;
      }
      return combo;
    };
    for (const rs of [[], [ok], [helped, ok], [ok, wrong, ok, ok, ok], [ok, helped]])
      expect(1 + unaidedStreak(rs)).toBe(legacy(rs));
  });
});

describe("streakAnnouncement", () => {
  it("speaks at 2 and every fifth, only right after the answer", () => {
    expect(streakAnnouncement(1, true)).toBe("");
    expect(streakAnnouncement(2, true)).toBe("Üst üste 2 yardımsız doğru.");
    expect(streakAnnouncement(3, true)).toBe("");
    expect(streakAnnouncement(4, true)).toBe("");
    expect(streakAnnouncement(5, true)).toBe("Üst üste 5 yardımsız doğru.");
    expect(streakAnnouncement(10, true)).toBe("Üst üste 10 yardımsız doğru.");
    expect(streakAnnouncement(5, false)).toBe("");
    expect(streakAnnouncement(0, true)).toBe("");
  });
});

describe("questionSegments", () => {
  it("marks answered, current and remaining questions", () => {
    expect(questionSegments([ok, helped, wrong], 5, 3)).toEqual(["correct", "assisted", "wrong", "current", "todo"]);
    // Checked question: its response exists, so it shows its result.
    expect(questionSegments([ok], 3, 0)).toEqual(["correct", "todo", "todo"]);
    expect(questionSegments([], 0, 0)).toEqual([]);
  });
  it("draws nothing for a single question or a very long set", () => {
    expect(ProgressSegments({ states: ["current"] })).toBeNull();
    expect(ProgressSegments({ states: Array(MAX_SEGMENTS + 1).fill("todo") })).toBeNull();
    expect(ProgressSegments({ states: ["correct", "current"] })).not.toBeNull();
  });
});

describe("questionScrollTop", () => {
  it("leaves the page alone when the card and stem are already in view", () => {
    expect(questionScrollTop({ top: 20 }, { top: 120, bottom: 150 }, 844, 0)).toBeUndefined();
  });
  it("scrolls back to the card top after a long previous question", () => {
    // Reported bug: scrollY ≈ 911 and the new stem far above the viewport.
    expect(questionScrollTop({ top: -540 }, { top: -460, bottom: -430 }, 844, 911)).toBe(359);
  });
  it("aims at the stem when a long passage would push it below the fold", () => {
    expect(questionScrollTop({ top: -500 }, { top: 300, bottom: 330 }, 844, 900)).toBe(1188);
  });
  it("never returns a negative offset", () => {
    expect(questionScrollTop({ top: -5 }, { top: 2, bottom: 30 }, 800, 0)).toBe(0);
  });
});

describe("bringQuestionIntoView", () => {
  it("scrolls instantly and focuses the stem without a second scroll", () => {
    const scrollTo = vi.fn();
    const focus = vi.fn();
    const card = { getBoundingClientRect: () => ({ top: -540 }) as DOMRect };
    const stem = { getBoundingClientRect: () => ({ top: -460, bottom: -430 }) as DOMRect, focus };
    bringQuestionIntoView(card, stem, { innerHeight: 844, scrollY: 911, scrollTo });
    expect(scrollTo).toHaveBeenCalledWith({ top: 359, behavior: "instant" });
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });
  it("only moves focus when nothing needs scrolling, and ignores missing nodes", () => {
    const scrollTo = vi.fn();
    const focus = vi.fn();
    bringQuestionIntoView(
      { getBoundingClientRect: () => ({ top: 10 }) as DOMRect },
      { getBoundingClientRect: () => ({ top: 90, bottom: 120 }) as DOMRect, focus },
      { innerHeight: 844, scrollY: 0, scrollTo },
    );
    expect(scrollTo).not.toHaveBeenCalled();
    expect(focus).toHaveBeenCalledOnce();
    expect(() => bringQuestionIntoView(null, null, { innerHeight: 1, scrollY: 0, scrollTo })).not.toThrow();
  });
});
