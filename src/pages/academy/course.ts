import { lessonById, subjectById } from "../../domain/content";
import { foundationById } from "../../learning/foundations";
import { lessonTopic } from "../../domain/studyPlan";
import type { orderedAcademyEpisodes } from "../../learning/academyJourney";

export type Episode = (typeof orderedAcademyEpisodes)[number];

/** Bölümün klasik ders bağı: ders adı, rozet, klasik ders ve soru konusu. */
export function describeCourse(episode: Episode) {
  const foundation = episode.foundation
    ? foundationById(episode.lessonId)
    : undefined;
  const lesson = foundation ? undefined : lessonById(episode.lessonId);
  const subject = subjectById(foundation?.subjectId ?? lesson?.subjectId ?? "");
  const subjectName = subject ? `${subject.exam} ${subject.name.tr}` : "";
  const href = episode.foundation ? "#/foundations" : "#/lesson";
  const studyId = foundation
    ? foundation.prepares.find((id) => lessonTopic[id])
    : episode.lessonId;
  return {
    foundation,
    track: foundation ? "foundation" : subject?.exam,
    subjectId: subject?.id,
    subjectName: subject?.name.tr,
    trackSubjectName: subjectName,
    lessonName: foundation?.title ?? lesson?.title.tr,
    href: `${href}?id=${encodeURIComponent(episode.lessonId)}`,
    label: foundation ? `Temel İnşa · ${subjectName}` : subjectName,
    topic: studyId ? lessonTopic[studyId] : undefined,
  };
}

/** Klasik soru setinin bağlantısı (Alıştırma çöz ile aynı hedef). */
export const questionsHref = (topic: string) =>
  `#/topic?id=${encodeURIComponent(topic)}&mode=questions`;
