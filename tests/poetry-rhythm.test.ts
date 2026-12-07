import { describe, expect, it } from "vitest";
import { lessons, subjects } from "../src/domain/content";
import { lessonTopic, studyTopics, topicLessons } from "../src/domain/studyPlan";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { countNuclei, freeLines, matchesSyllables, measuredStanza, measureLine, poetryFigureTitle, poetryLessonId, poetryPairs, poetryTopicId, splitPoetryEnding } from "../src/learning/poetryRhythm";

describe("AYT Edebiyat şiir atölyesi", () => {
  it("keeps every earlier topic's position and appends a distinct lesson and reference", () => {
    expect(studyTopics.slice(510).map((s) => [s.order, s.id])).toEqual([
      [511, "topic-ayt-geo-kati-kesit-yerlesim-f5c"], [512, "topic-ayt-geo-kesik-donel-birlesik-f5c"],
      [513, "topic-ayt-mat-turev-uygulamalari-f5c"], [514, poetryTopicId],
    ]);
    expect(subjects.find((s) => s.id === "ayt-edebiyat")?.exam).toBe("AYT");
    expect(topicLessons(poetryTopicId).map((l) => l.id)).toEqual([poetryLessonId]);
    expect(lessonTopic[poetryLessonId]).toBe(poetryTopicId);
    expect(studyGuide(poetryLessonId)?.sections.some((s) => s.figureTitle === poetryFigureTitle)).toBe(true);
    expect(studyCheatSheet(poetryTopicId)?.sections.some((s) => s.figureTitle === poetryFigureTitle)).toBe(true);
    const questions = lessons.find((l) => l.id === poetryLessonId)!.questions;
    expect(questions.map((q) => q.options[q.answer].tr)).toEqual(["söyler", "-da rediftir, öncesinde uyak yoktur", "Cinaslı uyak", "ol", "S ünsüzünün birçok sözcükte yinelenmesi"]);
    questions.forEach((q) => expect(q.guidance?.optionReasons[q.answer]).toMatch(/^Doğru:/));
  });
  it("keeps the syllable count unchanged while the reader moves the pause", () => {
    const perWord = [[1,3,3],[1,3,3],[1,2,1,3],[2,2,3]];
    for (const [i,line] of measuredStanza.entries()) {
      expect(line.words.map(countNuclei)).toEqual(perWord[i]);
      expect(measureLine(line, line.pauseAfter)).toEqual({left:4,right:3,total:7});
      for (let boundary=1; boundary<line.words.length; boundary++) {
        const left=perWord[i].slice(0,boundary).reduce((a,b)=>a+b,0);
        expect(measureLine(line,boundary)).toEqual({left,right:7-left,total:7});
      }
      expect(matchesSyllables(line,line.endSyllables.join(" - "))).toBe(true);
      expect(matchesSyllables(line,line.endSyllables.join(""))).toBe(false);
    }
    expect(freeLines.map(countNuclei)).toEqual([12,9]);
  });
  it("separates grammatical repetition from the sounds left behind", () => {
    const expected = [[["taş","larda"],["kaş","larda"]],[["avlu","da"],["kapı","da"]],[["yazma",""],["yazma",""]]];
    poetryPairs.forEach((pair, i) => {
      expect(pair.words.map((word) => {
        const { base, ending } = splitPoetryEnding(word,pair.sharedEnding.length);
        return [base,ending];
      })).toEqual(expected[i]);
      for(const word of pair.words) for(let n=0;n<=word.length;n++) {
        const {base,ending}=splitPoetryEnding(word,n);
        expect(base+ending).toBe(word);
        expect([...ending]).toHaveLength(n);
      }
    });
    expect(poetryPairs.map((p)=>p.rhyme)).toEqual(["aş","","yazma"]);
  });
});
