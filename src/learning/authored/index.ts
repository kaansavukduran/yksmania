import { useEffect, useState } from "react";
import type { AuthoredLesson } from "./types";

export type { AuthoredDistractor, AuthoredExample, AuthoredLesson, AuthoredPrediction, AuthoredSet, AuthoredStep } from "./types";

/*
 * Yazılmış etkileşimler ayrı ve tembel bir parçadır: ders açılınca bir kez
 * yüklenir. Yüklenemezse ya da ders için kayıt yoksa oynatıcı bugünkü
 * türetilmiş davranışına döner.
 */
let cache: Promise<Readonly<Record<string, AuthoredLesson>>> | null = null;

export function loadAuthoredLessons() {
  cache ??= import("./all").then(
    (m) => m.authoredLessons,
    () => {
      cache = null;
      return {};
    },
  );
  return cache;
}

/** Dersin yazılmış etkileşimleri; yüklenene kadar ya da yoksa undefined. */
export function useAuthoredLesson(guideId: string): AuthoredLesson | undefined {
  const [state, setState] = useState<{ id: string; lesson: AuthoredLesson | undefined } | null>(null);
  useEffect(() => {
    let live = true;
    loadAuthoredLessons().then((all) => {
      if (live) setState({ id: guideId, lesson: all[guideId] });
    });
    return () => {
      live = false;
    };
  }, [guideId]);
  return state?.id === guideId ? state.lesson : undefined;
}
