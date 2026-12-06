import { useSyncExternalStore } from "react";
import { LITE_CONTENT } from "./mode";
import { markUpgraded } from "./lite";
import * as content from "../content";
import * as academy from "../../learning/academyEpisodes";
import * as questionHelp from "../../learning/questionHelp";
import type * as Full from "./full";

/*
 * F7b · Tam içeriğin yüklenmesi. Uygulama derlemesinde açılış hafif dizinle
 * çizilir; ders gövdeleri, sorular, rehberlik ve Akademi sahneleri ilk
 * çizimden sonra boşta (ya da bir ekran istediğinde hemen) tek parça olarak
 * yüklenir ve hafif nesneler yerinde yükseltilir. Testlerde ve geliştirme
 * sunucusunda içerik zaten tamdır; bu modül hemen “hazır” der.
 */

type Upgraders = {
  upgradeContent?: (full: typeof Full.content) => void;
  upgradeAcademy?: (full: typeof Full.academy) => void;
  bindQuestionHelp?: (full: typeof Full.questionHelp) => void;
};

let ready = !LITE_CONTENT;
let pending: Promise<void> | undefined;
const listeners = new Set<() => void>();

export const isContentReady = () => ready;

/** Tam içerik modülü (full.ts) değerlendirilirken bir kez çağrılır. */
export function applyFullContent(full: Pick<typeof Full, "content" | "academy" | "questionHelp">) {
  if (ready) return;
  (content as unknown as Upgraders).upgradeContent?.(full.content);
  (academy as unknown as Upgraders).upgradeAcademy?.(full.academy);
  (questionHelp as unknown as Upgraders).bindQuestionHelp?.(full.questionHelp);
  markUpgraded();
  ready = true;
  performance.mark?.("yks:content-ready");
  for (const listener of listeners) listener();
}

/** Tam içeriği bir kez yükler. Başarısız yükleme bir sonraki çağrıda yeniden denenir. */
export function loadFullContent(): Promise<void> {
  if (ready) return Promise.resolve();
  pending ??= import("./full").then(() => undefined, (error: unknown) => {
    pending = undefined;
    throw error;
  });
  return pending;
}

/** İçerik hazırsa hemen, değilse yüklenince çalıştırır. */
export function whenContentReady(run: () => void) {
  if (ready) run();
  else void loadFullContent().then(run, () => undefined);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useContentReady() {
  return useSyncExternalStore(subscribe, isContentReady, isContentReady);
}

/**
 * İlk çizimden sonra tam içeriği ısıtır: tarayıcı boşalınca ya da öğrenci ilk
 * kez dokunup gezinince (hangisi önce gelirse).
 */
export function preloadWhenIdle(after: () => void = () => undefined) {
  if (ready) {
    after();
    return () => undefined;
  }
  let started = false;
  const events = ["pointerdown", "keydown", "hashchange"] as const;
  const start = () => {
    if (started) return;
    started = true;
    for (const event of events) window.removeEventListener(event, start, true);
    void loadFullContent().then(after, () => undefined);
  };
  for (const event of events) window.addEventListener(event, start, { capture: true, passive: true });
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
    .requestIdleCallback;
  if (idle) idle(start, { timeout: 1500 });
  else setTimeout(start, 200);
  return () => {
    for (const event of events) window.removeEventListener(event, start, true);
  };
}
