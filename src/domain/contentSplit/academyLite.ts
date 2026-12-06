import index from "virtual:yks-lite-index";
import type { AcademyEpisode } from "../../learning/academyEpisodes";
import { liteEpisodes, upgradeEpisodes } from "./liteContent";

/*
 * F7b · Uygulama derlemesinde `src/learning/academyEpisodes.ts` yerine geçen
 * hafif modül. Kimlik, ders, başlık ve yer hafiftir; sahne, yöntem, etkinlik
 * ve görev tam içerikle yerinde gelir.
 */

export const academyEpisodes: readonly AcademyEpisode[] = liteEpisodes(index);

export const academyEpisodeForLesson = (lessonId: string) =>
  academyEpisodes.find((episode) => episode.lessonId === lessonId);

export function upgradeAcademy(full: { academyEpisodes: readonly AcademyEpisode[] }) {
  upgradeEpisodes(academyEpisodes, full.academyEpisodes);
}
