import { describe, expect, it } from "vitest";
import { bounds, checkGroup, order, pickWord, stories } from "../src/learning/sentenceGroups";

describe("TYT-TUR-17", () => {
  const answers = [
    ["ikram etti", "Mahallenin fırıncısı", "fırından çıkan simitleri", "iki çocuğa", "dün sabah"],
    ["iade etti", "iki çocuk", "boş tepsiyi", "fırıncıya", "Öğleyin"],
  ];
  for (const [i, scene] of stories.entries()) {
    it(`keeps each word in exactly one group in ${scene.title}`, () => {
      expect(scene.groups.map(g => g.text).join(" ") + ".").toBe(scene.sentence);
      expect(order.map(role => scene.find(role).text)).toEqual(answers[i]);
      const positions = scene.groups.flatMap(g => scene.words.slice(g.start, g.end + 1).map((_, j) => g.start + j));
      expect(positions).toEqual(scene.words.map((_, j) => j));
    });

    it(`accepts only the entire phrase for each predicate question in ${scene.title}`, () => {
      for (const role of order) {
        const group = scene.find(role);
        for (let start = 0; start < scene.words.length; start++) {
          for (let end = start; end < scene.words.length; end++) {
            const pick = pickWord(pickWord(null, end), start);
            expect(bounds(pick)).toEqual({ start, end });
            const result = checkGroup(scene, role, role === "predicate" ? null : role, pick);
            expect(result?.correct).toBe(start === group.start && end === group.end);
          }
        }
      }
    });

    it(`distinguishes the recipient from the subject in ${scene.title}`, () => {
      const subject = scene.find("subject");
      const pick = { first: subject.start, last: subject.end };
      expect(checkGroup(scene, "subject", null, pick)).toBeNull();
      expect(checkGroup(scene, "subject", "subject", null)).toBeNull();
      expect(checkGroup(scene, "subject", "recipient", pick)?.note).toContain("başka bir ögeyi");
      expect(scene.question("recipient")).toBe("Kime " + answers[i][0] + "?");
      expect(checkGroup(scene, "subject", "subject", pick)?.note).toBe(subject.why);
    });
  }

  it("diagnoses a split participle group and a boundary crossing differently", () => {
    const scene = stories[0];
    const { start, end } = scene.find("object");
    expect(checkGroup(scene, "object", "object", { first: end })?.note).toContain("Nesne eksik");
    expect(checkGroup(scene, "object", "object", { first: start - 1, last: end })?.note).toContain("başka bir ögeye");
    expect(checkGroup(scene, "object", "object", pickWord({ first: end }, start))?.correct).toBe(true);
  });

  it("starts a new range after a pair and accepts a one-word time cue", () => {
    const pick = pickWord({ first: 3, last: 4 }, 0);
    expect(bounds(pick)).toEqual({ start: 0, end: 0 });
    expect(checkGroup(stories[1], "time", "time", pick)?.correct).toBe(true);
  });
});
