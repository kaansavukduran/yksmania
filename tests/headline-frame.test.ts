import { expect, it } from "vitest";
import { headlineScope, headlineTitle, passages } from "../src/learning/headlineFrame";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("keeps existing paragraph reading before the identical new lesson and sheet section", () => {
  const guide = studyGuide("paragrafta-konu")!;
  const sheet = studyCheatSheet("detail-281")!;
  expect(guide.sections).toHaveLength(19);
  expect(guide.sections[0].title).toBe("Konu neyi adlandırır?");
  expect(guide.sections[1].title).toBe("Konu ve ana düşünce");
  for (const sections of [guide.sections, sheet.sections]) {
    expect(sections.filter(s => s.title === headlineTitle)).toHaveLength(1);
    expect(sections.at(-1)).toMatchObject({ title: headlineTitle, figureTitle: headlineTitle });
  }
});

it("separates a single detail, precise coverage and an unsupported addition", () => {
  const [seed, sound] = passages;
  expect(headlineScope()).toMatchObject({ fits: false, extra: false });
  expect(headlineScope(seed.titles[0])).toMatchObject({ first: 2, last: 2, fits: false });
  expect(headlineScope(sound.titles[1])).toMatchObject({ first: 1, last: 1, fits: false });
  for (const passage of passages) {
    expect(passage.pictures).toHaveLength(passage.sentences.length);
    const ranges = passage.titles.map(headlineScope);
    expect(ranges.filter(s => s.fits)).toEqual([expect.objectContaining({ first: 1, last: 3, extra: false })]);
    expect(ranges.filter(s => s.extra)).toEqual([expect.objectContaining({ first: 1, last: 3, fits: false })]);
    expect(passage.ideas.filter(i => i.supported)).toHaveLength(1);
  }
  expect(seed.ideas[2].supported).toBe(true);
  expect(sound.ideas[0].supported).toBe(true);
});
