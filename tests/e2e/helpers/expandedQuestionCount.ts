import { forge1113QuestionsByLesson } from "../../../src/learning/forge1113QuestionBank";

// Preserve each source pack's expected size and count its separately authored additions.
export function expandedQuestionCount(lessonId: string, sourceCount: number) {
  return sourceCount + (forge1113QuestionsByLesson[lessonId]?.length ?? 0);
}
