import { createElement, useEffect, useState, type ComponentType } from "react";
import { isContentReady } from "../domain/contentSplit/loader";
import { clearRouteRetry, RouteLoading } from "../components/RouteBoundary";

/*
 * Route components. Today is imported statically: it paints from the light
 * content index (F7b, src/domain/contentSplit) without waiting for lesson
 * bodies. Every other screen imports the full content first (added by
 * scripts/vite-content-split.mjs), so it never sees a light lesson and both
 * download in parallel. The first paint therefore does not download the content
 * registry; it is warmed when the browser is idle (App.tsx), so later
 * navigation renders synchronously.
 *
 * An offline reload once aborted a route chunk request without settling the
 * import (Chromium). RouteLoading and RouteBoundary
 * (src/components/RouteBoundary.tsx) offer a retry and, once per session,
 * reload from the service worker cache.
 */
export { Today } from "./Today";

type Route<P> = ComponentType<P> & { preload: () => Promise<unknown> };

function route<P extends object>(load: () => Promise<ComponentType<P>>): Route<P> {
  let component: ComponentType<P> | undefined;
  let pending: Promise<ComponentType<P>> | undefined;
  const preload = () =>
    (pending ??= load().then(
        (loaded) => {
          // The build makes every screen import the full content first.
          if (!isContentReady()) throw Error("CONTENT_LOAD");
          clearRouteRetry();
          return (component = loaded);
        },
        (error: unknown) => {
          pending = undefined;
          throw error;
        },
      ));
  function LazyRoute(props: P) {
    // Plain state instead of Suspense: React throttles a Suspense reveal with
    // a timer, which a paused test clock (and a busy phone) would delay.
    const [, setLoaded] = useState(0);
    const [error, setError] = useState<unknown>();
    useEffect(() => {
      if (component) return;
      let live = true;
      preload().then(
        () => live && setLoaded((n) => n + 1),
        (failure: unknown) => live && setError(failure ?? Error("CONTENT_LOAD")),
      );
      return () => {
        live = false;
      };
    }, []);
    if (error) throw error; // RouteBoundary offers a retry.
    // A loaded screen renders synchronously: no fallback on warm navigation.
    if (component) return createElement(component, props);
    return createElement(RouteLoading);
  }
  return Object.assign(LazyRoute, { preload });
}

export const Courses = route(() => import("./Courses").then((m) => m.Courses));
export const Foundations = route(() => import("./Foundations").then((m) => m.Foundations));
export const Cheatsheets = route(() => import("./Cheatsheets").then((m) => m.Cheatsheets));
export const Calendar = route(() => import("./Calendar").then((m) => m.Calendar));
export const Mistakes = route(() => import("./Mistakes").then((m) => m.Mistakes));
export const Exams = route(() => import("./Exams").then((m) => m.Exams));
export const World = route(() => import("./World").then((m) => m.World));
export const Settings = route(() => import("./Settings").then((m) => m.Settings));
export const Theory = route(() => import("./Theory").then((m) => m.Theory));
export const Study = route(() => import("./Study").then((m) => m.Study));
export const Result = route(() => import("./Study").then((m) => m.Result));
export const Topic = route(() => import("./Topic").then((m) => m.Topic));
export const Academy = route(() => import("./Academy").then((m) => m.Academy));

const lazyRoutes = [Courses, Theory, Study, Result, Topic, Foundations, Cheatsheets, Exams, Mistakes, Calendar, Academy, World, Settings];

/** Warms every screen after the full content, one at a time, without blocking. */
export async function preloadRoutes() {
  for (const lazy of lazyRoutes) {
    try {
      await lazy.preload();
    } catch {
      return; // A later navigation retries through RouteBoundary.
    }
  }
}
