import { useEffect, useRef, useState } from "react";
import { APP_VERSION } from "./version";
import {
  BookOpen,
  Blocks,
  Files,
  Route,
  ClipboardCheck,
  ListChecks,
  CalendarDays,
  Compass,
  Home,
  Settings2,
  Sprout,
  Wifi,
  WifiOff,
  Check,
  AlertCircle,
  Menu,
  X,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { Capacitor } from "@capacitor/core";
import { useApp } from "./store";
import { ExamDeadlineWatcher } from "./pages/ExamDeadlineWatcher";
import { TrophyToasts } from "./components/Trophies";
import { RouteBoundary } from "./components/RouteBoundary";
import { isContentReady, loadFullContent, preloadWhenIdle, useContentReady } from "./domain/contentSplit/loader";
import {
  preloadRoutes,
  Academy,
  Calendar,
  Cheatsheets,
  Courses,
  Exams,
  Foundations,
  Mistakes,
  Result,
  Settings,
  Study,
  Theory,
  Today,
  Topic,
  World,
} from "./pages/routes";
import { useConfirmationDialog } from "./components/ConfirmationDialog";
import type { Lesson, ReviewStage } from "./domain/model";
import { reviewOutcome, reviewQuestionOrder } from "./domain/learningReviews";
import { localDate } from "./domain/scheduler";
const routes = [
  { route: "/today", key: "today", Icon: Home },
  { route: "/foundations", key: "foundations", Icon: Blocks },
  { route: "/courses", key: "courses", Icon: BookOpen },
  { route: "/cheatsheets", key: "cheatsheets", Icon: Files },
  { route: "/questions", key: "questions", Icon: ListChecks },
  { route: "/exams", key: "exams", Icon: ClipboardCheck },
  { route: "/academy", key: "academy", Icon: Route },
  { route: "/calendar", key: "calendar", Icon: CalendarDays },
  { route: "/mistakes", key: "mistakes", Icon: Sprout },
  { route: "/world", key: "world", Icon: Compass },
  { route: "/settings", key: "settings", Icon: Settings2 },
];
const workerRegistrationRetryDelays = [400, 1200];

function WorkerRegistration({
  onReady,
  onError,
}: {
  onReady: (ready: boolean, apply?: () => void) => void;
  onError: () => void;
}) {
  const requestedUpdate = useRef(false);
  const {
    needRefresh: [ready],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError: onError,
    onNeedReload: () => {
      if (!requestedUpdate.current) window.location.reload();
    },
    // register() resolves before precaching finishes. If that first install
    // fails, the worker turns redundant without a register error, so report
    // it and let WebUpdates retry on the same page.
    onRegisteredSW: (_url, registration) => {
      if (!registration || registration.active || registration.waiting) return;
      const worker = registration.installing;
      if (!worker) {
        // The failed install may have already cleared its registration slot.
        onError();
        return;
      }
      const onStateChange = () => {
        if (worker.state === "redundant" || worker.state === "activated") {
          worker.removeEventListener("statechange", onStateChange);
          if (worker.state === "redundant" && !registration.active && !registration.waiting) onError();
        }
      };
      worker.addEventListener("statechange", onStateChange);
      onStateChange();
    },
  });
  // The development PWA hook can return a fresh updater each render. Keep
  // its latest implementation without turning an App state notification into
  // an effect/setApply/render loop. Production still invokes the latest worker.
  const workerUpdater = useRef(updateServiceWorker);
  workerUpdater.current = updateServiceWorker;
  useEffect(() => {
    const reloadAfterUpdate = () => {
      if (requestedUpdate.current) window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", reloadAfterUpdate);
    return () => navigator.serviceWorker.removeEventListener("controllerchange", reloadAfterUpdate);
  }, []);
  useEffect(
    () =>
      onReady(ready, () => {
        requestedUpdate.current = true;
        void workerUpdater.current(true).catch(() => {
          requestedUpdate.current = false;
        });
      }),
    [ready, onReady],
  );
  return null;
}

function WebUpdates({ onReady }: {
  onReady: (ready: boolean, apply?: () => void) => void;
}) {
  const [attempt, setAttempt] = useState(0);
  const [failedAttempt, setFailedAttempt] = useState(-1);

  useEffect(() => {
    const delay = workerRegistrationRetryDelays[attempt];
    if (failedAttempt !== attempt || delay === undefined) return;
    let timer: number | undefined;
    const retry = () => {
      timer = window.setTimeout(() => setAttempt(attempt + 1), delay);
    };
    if (navigator.onLine) retry();
    else window.addEventListener("online", retry, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", retry);
    };
  }, [attempt, failedAttempt]);

  return <WorkerRegistration
    key={attempt}
    onReady={onReady}
    onError={() => setFailedAttempt((previous) => Math.max(previous, attempt))}
  />;
}

export default function App() {
  const { state, t, commit, status, retry, toast } = useApp();
  const { confirm, confirmationDialog } = useConfirmationDialog();
  const startLock = useRef(false);
  // F7b: Today paints from the light content index. The full content and the
  // other screens are warmed once the browser is idle after the first paint.
  const contentReady = useContentReady();
  useEffect(() => preloadWhenIdle(() => void preloadRoutes()), []);
  const [route, setRoute] = useState(() => location.hash.slice(1) || "/today");
  const [online, setOnline] = useState(navigator.onLine);
  const webHosted = !Capacitor.isNativePlatform() &&
    ["http:", "https:"].includes(location.protocol);
  const [offlineAvailable, setOfflineAvailable] = useState(
    () => !webHosted || navigator.serviceWorker?.controller?.state === "activated",
  );
  const [menu, setMenu] = useState(false);
  // The same breakpoint drives layout and keyboard access, even with enlarged text.
  const navWidth = Math.max(850, Math.round(850 * state.settings.scale * state.settings.textSize / 10000));
  const navQuery = `(max-width:${navWidth}px)`;
  const [mobile, setMobile] = useState(() => matchMedia(navQuery).matches);
  useEffect(() => {
    const media = matchMedia(navQuery);
    const listener = () => {
      setMobile(media.matches);
      if (!media.matches) setMenu(false);
    };
    listener();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [navQuery]);
  useEffect(() => {
    const workers = webHosted ? navigator.serviceWorker : undefined;
    if (!workers) return;
    let controller: ServiceWorker | null = null;
    const updateReadiness = () => setOfflineAvailable(controller?.state === "activated");
    const watchController = () => {
      controller?.removeEventListener("statechange", updateReadiness);
      controller = workers.controller;
      controller?.addEventListener("statechange", updateReadiness);
      updateReadiness();
    };
    workers.addEventListener("controllerchange", watchController);
    watchController();
    return () => {
      workers.removeEventListener("controllerchange", watchController);
      controller?.removeEventListener("statechange", updateReadiness);
    };
  }, [webHosted]);
  const closeMenu = () => {
    setMenu(false);
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(".mobile-menu")?.focus());
  };
  useEffect(() => {
    if (!menu || !mobile) return;
    const onKey = (event: KeyboardEvent) => {
      // Keep navigation keys within the drawer. The invisible lesson and
      // question views still listen on window, even when their DOM is inert.
      if (event.key !== "f" && event.key !== "F") event.stopPropagation();
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document
      .querySelector<HTMLButtonElement>('.sidebar button[aria-current="page"]')
      ?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [menu, mobile]);
  const [updateReady, setUpdateReady] = useState(false);
  const [apply, setApply] = useState<() => void>(() => () => {});
  const navigate = (r: string) => {
    location.hash = r;
    setMenu(false);
  };
  // Zen odak modu: kenar çubuğu, üst çubuk ve alt bilgi gizlenir. F açar/kapatır,
  // Esc çıkar. Tercih cihazdadır; öğrenme kaydı değildir.
  const [zen, setZenState] = useState(() => {
    try {
      return localStorage.getItem("yksmania.zen") === "1";
    } catch {
      return false;
    }
  });
  const setZen = (on: boolean) => {
    if (on) setMenu(false);
    setZenState(on);
    try {
      localStorage.setItem("yksmania.zen", on ? "1" : "0");
    } catch {
      /* yalnız bu oturum */
    }
  };
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const el = event.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable='true'], dialog, [role='dialog']")) return;
      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        setZen(!zen);
      } else if (event.key === "Escape" && zen) setZen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zen]);
  useEffect(() => {
    const handle = () => {
      setRoute(location.hash.slice(1) || "/today");
      setMenu(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handle);
    const yes = () => setOnline(true);
    const no = () => setOnline(false);
    window.addEventListener("online", yes);
    window.addEventListener("offline", no);
    return () => {
      window.removeEventListener("hashchange", handle);
      window.removeEventListener("online", yes);
      window.removeEventListener("offline", no);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = "tr";
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.dataset.font = state.settings.font;
    document.documentElement.style.fontSize = `${(16 * state.settings.scale) / 100}px`;
    document.documentElement.style.setProperty(
      "--text-scale",
      String(state.settings.textSize / 100),
    );
    document.documentElement.dataset.motion = state.settings.motion
      ? "on"
      : "off";
  }, [
    state.settings.theme,
    state.settings.font,
    state.settings.scale,
    state.settings.textSize,
    state.settings.motion,
  ]);
  const start = async (lesson: Lesson, reviewId?: string, practice = false) => {
    if (startLock.current) return;
    startLock.current = true;
    try {
      if (!isContentReady()) {
        try {
          await loadFullContent();
        } catch {
          toast("İçerik yüklenemedi. Bağlantını denetleyip yeniden dene.");
          return;
        }
      }
      if (practice && !lesson.questions.length) {
        navigate(`/lesson?id=${encodeURIComponent(lesson.id)}`);
        return;
      }
      if (!practice && !reviewId) {
        navigate(`/lesson?id=${encodeURIComponent(lesson.id)}`);
        return;
      }
      if (
        state.draft &&
        state.draft.lessonId === lesson.id &&
        state.draft.reviewId === reviewId
      ) {
        if (state.draft.phase === "read") {
          try {
            await commit((s) => ({
              ...s,
              draft: s.draft ? { ...s.draft, phase: "practice" } : null,
            }));
          } catch {
            toast(t("saveError"));
            return;
          }
        }
        navigate("/practice");
        return;
      }
      // F4: a question review opens in its own deterministic order (or only
      // the repair subset). A sealed review is not reopened; its sealing
      // result is shown instead. Non-review drafts keep the lesson order and
      // store no questionIds, exactly as before.
      const order = reviewId
        ? reviewQuestionOrder(state, reviewId, localDate())
        : undefined;
      if (reviewId && !order) {
        const review = state.reviews.find((r) => r.id === reviewId);
        const sealedId = review
          ? reviewOutcome(state, review, localDate()).sealedSessionId
          : undefined;
        if (sealedId) {
          navigate(`/result?id=${encodeURIComponent(sealedId)}`);
          return;
        }
      }
      if (
        state.draft &&
        !(await confirm({
          title: "Yarım kalan çalışmayı değiştirelim mi?",
          description: t("draftConfirm"),
          confirmLabel: "Yeni çalışmayı aç",
        }))
      )
        return;
      try {
        await commit((s) => ({
          ...s,
          draft: {
            lessonId: lesson.id,
            phase: "practice",
            index: 0,
            questionCount: order?.questionIds.length ?? lesson.questions.length,
            ...(order ? { questionIds: order.questionIds } : {}),
            responses: [],
            selected: null,
            checked: false,
            hint: false,
            confidence: "medium",
            note: s.notes["lesson:" + lesson.id] ?? "",
            startedAt: Date.now(),
            reviewId,
          },
        }));
        navigate("/practice");
      } catch {
        toast(t("saveError"));
      }
    } finally {
      startLock.current = false;
    }
  };
  const path = route.split("?")[0];
  const navKey =
    path === "/cheatsheets"
      ? "cheatsheets"
      : path === "/sources" || path === "/library"
        ? "courses"
        : path === "/topic"
          ? new URLSearchParams(route.split("?")[1]).get("mode") === "questions"
            ? "questions"
            : "courses"
          : path === "/lesson"
            ? "courses"
            : path === "/practice" || path === "/result"
              ? "questions"
              : path === "/study"
                ? state.draft?.phase === "read"
                  ? "courses"
                  : "questions"
                : (routes.find((v) => v.route === path)?.key ?? "today");
  const updateCallback = useState(
    () => (ready: boolean, applyFn?: () => void) => {
      setUpdateReady(ready);
      if (applyFn) setApply(() => applyFn);
    },
  )[0];
  return (
    <div className={zen ? "app-shell zen" : "app-shell"} data-compact={mobile || undefined}>
      {zen && (
        <button type="button" className="zen-exit secondary" onClick={() => setZen(false)} aria-keyshortcuts="F Escape">
          <Minimize2 size={16} aria-hidden="true" /> Odaktan çık
        </button>
      )}
      {confirmationDialog}
      {contentReady && <ExamDeadlineWatcher />}
      {contentReady && <TrophyToasts />}
      {/* The worker registers after the full content, as it did when the
          content was part of startup, so its precache does not compete with
          the first lesson download on a slow connection. */}
      {contentReady && webHosted && navigator.serviceWorker && <WebUpdates onReady={updateCallback} />}
      <a
        className="skip-link"
        inert={mobile && menu}
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        {t("skipToContent")}
      </a>
      <aside
        id="app-navigation"
        className={`sidebar ${menu ? "menu-open" : ""}`}
        aria-label={t("mainNavigation")}
        inert={mobile && !menu}
        aria-hidden={mobile && !menu || undefined}
      >
        <div className="brand-row">
          <a className="brand" href="#/today" onClick={() => setMenu(false)}>
            <img
              className="brand-symbol"
              src={`${import.meta.env.BASE_URL}icon.svg`}
              width={40}
              height={40}
              alt=""
            />
            <span>
              ÖSYM <span>Mania</span>
            </span>
          </a>
          {mobile && (
            <button type="button" className="icon-button" aria-label={t("close")} onClick={closeMenu}>
              <X aria-hidden="true" />
            </button>
          )}
        </div>
        <nav aria-label={t("mainNavigation")}>
          {routes
            .filter((v) => v.key !== "settings")
            .map(({ route: r, key, Icon }) => (
              <button
                className={navKey === key ? "nav-item active" : "nav-item"}
                aria-current={navKey === key ? "page" : undefined}
                key={key}
                onClick={() => navigate(r)}
              >
                <Icon size={20} />
                <span>{t(key)}</span>
              </button>
            ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="local-note">
            <span className="tiny-dot" />
            <span>{t("localFirst")}</span>
          </div>
          <button
            className={navKey === "settings" ? "nav-item active" : "nav-item"}
            aria-current={navKey === "settings" ? "page" : undefined}
            onClick={() => navigate("/settings")}
          >
            <Settings2 size={20} />
            {t("settings")}
          </button>
          <span className="sidebar-version">{APP_VERSION} alpha</span>
        </div>
      </aside>
      {menu && (
        <div
          className="menu-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}
      <div className="main-shell" inert={mobile && menu} aria-hidden={mobile && menu || undefined}>
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label={menu ? t("close") : t("openMenu")}
            aria-expanded={menu}
            aria-controls="app-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          {mobile && (
            <a className="mobile-brand" href="#/today">
              <img src={`${import.meta.env.BASE_URL}icon.svg`} width={30} height={30} alt="" />
              ÖSYM Mania
            </a>
          )}
          <div className="topbar-status">
            <button
              type="button"
              className="zen-toggle text-button"
              aria-pressed={zen}
              aria-keyshortcuts="F"
              title="Zen odak modu (F)"
              onClick={() => setZen(!zen)}
            >
              <Maximize2 size={14} aria-hidden="true" /> Odak
            </button>
            <span
              className={`save-status ${status === "error" ? "error" : ""}`}
              role="status"
            >
              {status === "saved" ? (
                <Check size={13} />
              ) : status === "error" ? (
                <AlertCircle size={14} />
              ) : (
                <span className="saving-dot" />
              )}
              <span className="save-label">{t(
                status === "saved"
                  ? "saved"
                  : status === "saving"
                    ? "saving"
                    : "saveError",
              )}</span>
            </span>
            <span className="connection">
              {online ? <Wifi size={15} /> : <WifiOff size={15} />}
              <span>{t(online ? "online" : offlineAvailable ? "offline" : "noConnection")}</span>
            </span>
            {mobile && (
              <a className="icon-button settings-shortcut" href="#/settings" aria-label={t("settings")}>
                <Settings2 aria-hidden="true" />
              </a>
            )}
          </div>
        </header>
        {status === "error" && (
          <div className="error-banner" role="alert">
            <p>{t("saveError")}</p>
            <button className="secondary" onClick={retry}>
              {t("retry")}
            </button>
          </div>
        )}
        {updateReady && path !== "/settings" && (
          <div className="update-banner">
            <span>{t("updateReady")}</span>
            <button
              className="primary"
              disabled={status !== "saved"}
              onClick={() => {
                if (status === "saved") apply();
              }}
            >
              {t("applyUpdate")}
            </button>
            <button
              className="text-button"
              onClick={() => navigate("/settings?section=updates")}
            >
              {t("updates")}
            </button>
          </div>
        )}
        <main
          id="main-content"
          tabIndex={-1}
          className={`main-content ${["/study", "/lesson", "/practice"].includes(path) ? "study-main" : ""}`}
        >
          <RouteBoundary resetKey={route}>
          {path === "/today" ? (
            <Today
              offlineAvailable={offlineAvailable}
              start={(l, r) => {
                void start(l, r);
              }}
              navigate={navigate}
            />
          ) : path === "/academy" ? (
            <Academy episodeId={new URLSearchParams(route.split("?")[1]).get("id")} />
          ) : path === "/foundations" ? (
            <Foundations key={route} route={route} navigate={navigate} />
          ) : path === "/courses" ? (
            <Courses
              key={route}
              showWorkshops={new URLSearchParams(route.split("?")[1]).get("workshops") === "1"}
              start={(l) => {
                void start(l);
              }}
            />
          ) : path === "/cheatsheets" ? (
            <Cheatsheets
              key={route}
              navigate={navigate}
              topicId={
                new URLSearchParams(route.split("?")[1]).get("topic") ??
                undefined
              }
            />
          ) : path === "/topic" ? (
            <Topic
              id={new URLSearchParams(route.split("?")[1]).get("id") ?? ""}
              mode={
                new URLSearchParams(route.split("?")[1]).get("mode") ===
                "questions"
                  ? "questions"
                  : "theory"
              }
              reviewStage={
                ([3, 7, 21].includes(
                  Number(
                    new URLSearchParams(route.split("?")[1]).get("review"),
                  ),
                )
                  ? Number(
                      new URLSearchParams(route.split("?")[1]).get("review"),
                    )
                  : undefined) as ReviewStage | undefined
              }
              navigate={navigate}
              practice={(lesson) => {
                void start(lesson, undefined, true);
              }}
            />
          ) : path === "/questions" ? (
            <Courses
              mode="questions"
              start={(l) => {
                void start(l, undefined, true);
              }}
            />
          ) : path === "/lesson" ? (
            <Theory
              id={new URLSearchParams(route.split("?")[1]).get("id") ?? ""}
              workshop={new URLSearchParams(route.split("?")[1]).get("workshop") ?? undefined}
              practice={(l) => {
                void start(l, undefined, true);
              }}
              navigate={navigate}
            />
          ) : path === "/calendar" ? (
            <Calendar
              navigate={navigate}
              start={(l, r) => {
                void start(l, r);
              }}
            />
          ) : path === "/mistakes" ? (
            <Mistakes
              start={(l) => {
                void start(l, undefined, true);
              }}
              navigate={navigate}
            />
          ) : path === "/sources" || path === "/library" ? (
            <Courses
              start={(lesson) => {
                void start(lesson);
              }}
            />
          ) : path === "/exams" ? (
            <Exams
              navigate={navigate}
              resultId={
                new URLSearchParams(route.split("?")[1]).get("result") ??
                undefined
              }
            />
          ) : path === "/world" ? (
            <World navigate={navigate} />
          ) : path === "/settings" ? (
            <Settings
              updateReady={updateReady}
              focusUpdates={new URLSearchParams(route.split("?")[1]).get("section") === "updates"}
              applyUpdate={() => {
                if (status === "saved") apply();
                else toast(t("restartPending"));
              }}
            />
          ) : path === "/study" && state.draft?.phase === "read" ? (
            <Theory
              id={state.draft.lessonId}
              practice={(l) => {
                void start(l, state.draft?.reviewId, true);
              }}
              navigate={navigate}
            />
          ) : path === "/study" || path === "/practice" ? (
            <Study navigate={navigate} />
          ) : path === "/result" ? (
            <Result
              id={new URLSearchParams(route.split("?")[1]).get("id") ?? ""}
              navigate={navigate}
              start={(l) => {
                void start(l, undefined, true);
              }}
            />
          ) : (
            <Today
              offlineAvailable={offlineAvailable}
              start={(l) => {
                void start(l);
              }}
              navigate={navigate}
            />
          )}
          </RouteBoundary>
        </main>
        <footer className="app-footer">{t("footer")}</footer>
      </div>
    </div>
  );
}
