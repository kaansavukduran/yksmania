import type { AppState } from "../domain/model";
import { lessonTopic, studyTopics } from "../domain/studyPlan";
import { academyEpisodes } from "./academyEpisodes";
import { foundationLessons } from "./foundations";

const planOrder = new Map(studyTopics.map(({ id, order }) => [id, order]));
const foundationOrder = new Map(foundationLessons.map(({ id }, index) => [id, index]));

export const orderedAcademyEpisodes = [...academyEpisodes].sort((a, b) => {
  const rank = (episode: typeof a) => episode.foundation
    ? foundationOrder.get(episode.lessonId) ?? foundationLessons.length
    : foundationLessons.length + (planOrder.get(lessonTopic[episode.lessonId]) ?? Infinity);
  return rank(a) - rank(b);
});

export const academyRecordKey = (id: string) => `academy:${id}`;
export const academyEpisodeHref = (id: string) => `#/academy?id=${encodeURIComponent(id)}`;

export function academyJourney(explorations: AppState["explorations"], afterId?: string) {
  const unfinished = (id: string) => !explorations[academyRecordKey(id)]?.completed;
  if (afterId !== undefined) {
    const current = orderedAcademyEpisodes.findIndex(({ id }) => id === afterId);
    const episode = orderedAcademyEpisodes.slice(current + 1).find(({ id }) => unfinished(id))
      ?? orderedAcademyEpisodes.find(({ id }) => unfinished(id));
    return episode ? { episode, resumed: !!explorations[academyRecordKey(episode.id)] } : undefined;
  }

  const resumed = orderedAcademyEpisodes.find(({ id }) => unfinished(id) && explorations[academyRecordKey(id)]);
  if (resumed) return { episode: resumed, resumed: true };
  const episode = orderedAcademyEpisodes.find(({ id }) => unfinished(id));
  return episode ? { episode, resumed: false } : undefined;
}
