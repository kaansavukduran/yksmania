import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  initialState,
  type AppState,
  type Settings,
  type Text,
} from "./domain/model";
import { loadState, saveState } from "./domain/storage";
import { localise, translate } from "./i18n";
import { localDate } from "./domain/scheduler";
export type SaveStatus = "saved" | "saving" | "error";
export type ExplorationValues = Record<string, string | number | boolean>;
/**
 * Keşif kayıtları için anahtar bazlı abonelik. Bir anahtar değişince yalnız
 * ona abone bileşenler yeniden çizilir. Sürekli bir işaretçi hareketinde
 * kalıcı yazım en çok EXPLORATION_WRITE_INTERVAL ms'de bir yapılır; hareket
 * bittiği anda son değer eşzamanlı olarak yazım kuyruğuna girer.
 */
export type ExplorationStore = {
  get: (id: string) => ExplorationValues | undefined;
  subscribe: (id: string, listener: () => void) => () => void;
  set: (
    id: string,
    defaults: ExplorationValues,
    changes: ExplorationValues,
  ) => void;
};
type Store = {
  state: AppState;
  today: string;
  update: (fn: (s: AppState) => AppState) => Promise<void>;
  commit: (fn: (s: AppState) => AppState) => Promise<void>;
  setSetting: <K extends keyof Settings>(
    key: K,
    value: Settings[K],
  ) => Promise<void>;
  status: SaveStatus;
  retry: () => void;
  t: (k: string) => string;
  l: (v: Text) => string;
  toast: (message: string) => void;
  /** useExploration için; testlerdeki sahte sağlayıcılarda bulunmayabilir. */
  explorationStore?: ExplorationStore;
};
/** Coalescing window for exploration writes during a pointer gesture. */
export const EXPLORATION_WRITE_INTERVAL = 300;

/**
 * DOM-free store core. `current` is always the newest state. React's copy
 * (`publishState`) and IndexedDB (`save`) follow it immediately for every
 * change, except exploration changes made while a pointer is down: those
 * re-render only their subscribers, are written at most once per interval and
 * are written and published synchronously when the gesture ends (`settle`).
 */
export function createStoreCore(options: {
  save: (state: AppState) => Promise<void>;
  publishState: (state: AppState) => void;
  publishStatus: (status: SaveStatus) => void;
  interval?: number;
  setTimer?: (fn: () => void, ms: number) => unknown;
  clearTimer?: (handle: unknown) => void;
}) {
  const {
    save,
    publishState,
    publishStatus,
    interval = EXPLORATION_WRITE_INTERVAL,
    setTimer = (fn, ms) => setTimeout(fn, ms),
    clearTimer = (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
  } = options;
  let current = initialState();
  let loaded = false;
  let queue: Promise<void> = Promise.resolve();
  let generation = 0;
  let okGeneration = 0;
  // Exploration changes in `current` not yet handed to `save`.
  let pending = false;
  let timer: unknown;
  // The current gesture produced exploration changes React has not seen.
  let gestureDirty = false;
  const pointers = new Set<number>();
  const listeners = new Map<string, Set<() => void>>();
  function setCurrent(next: AppState) {
    const prev = current;
    current = next;
    if (prev.explorations === next.explorations) return;
    for (const [id, set] of listeners)
      if (prev.explorations[id] !== next.explorations[id])
        for (const listener of [...set]) listener();
  }
  function persist(next: AppState) {
    const n = ++generation;
    publishStatus("saving");
    const task = queue.catch(() => {}).then(() => save(next));
    queue = task;
    task.then(
      () => {
        if (n !== generation) return;
        okGeneration = n;
        // Unwritten exploration changes, or a gesture still producing them,
        // keep the indicator at "saving": never "saved" before the last value.
        if (!pending && !gestureDirty) publishStatus("saved");
      },
      () => {
        if (n === generation) publishStatus("error");
      },
    );
    return task;
  }
  // Every write of `current` (or of a state derived from it) covers pending
  // exploration changes.
  function clearPending() {
    pending = false;
    if (timer !== undefined) clearTimer(timer);
    timer = undefined;
  }
  function publish() {
    clearPending();
    publishState(current);
    return persist(current);
  }
  function update(fn: (s: AppState) => AppState) {
    const next = fn(current);
    clearPending();
    setCurrent(next);
    publishState(next);
    return persist(next);
  }
  // Terminal actions become visible only after IndexedDB confirms the write.
  // Rebase the pure transformation if an ordinary draft/settings edit arrived.
  async function commit(fn: (s: AppState) => AppState) {
    for (;;) {
      const before = current;
      const next = fn(before);
      await persist(next);
      if (current !== before) continue;
      // `next` derives from `current`, so the write covered pending changes.
      clearPending();
      setCurrent(next);
      publishState(next);
      return;
    }
  }
  function retry() {
    clearPending();
    publishState(current);
    void persist(current).catch(() => {});
  }
  /** Flush point: queue the last value now, publish it, settle the status. */
  function settle() {
    if (pending) void publish().catch(() => {});
    if (!loaded) return;
    publishState(current);
    if (pointers.size || !gestureDirty) return;
    gestureDirty = false;
    if (okGeneration === generation) publishStatus("saved");
  }
  const explorationStore: ExplorationStore = {
    get: (id) => current.explorations[id],
    subscribe(id, listener) {
      let set = listeners.get(id);
      if (!set) listeners.set(id, (set = new Set()));
      set.add(listener);
      return () => {
        set.delete(listener);
        if (!set.size && listeners.get(id) === set) listeners.delete(id);
      };
    },
    set(id, defaults, changes) {
      setCurrent({
        ...current,
        explorations: {
          ...current.explorations,
          [id]: { ...defaults, ...current.explorations[id], ...changes },
        },
      });
      if (!pointers.size) {
        // Discrete change (click, key, programmatic): written within this
        // event, exactly as before.
        void publish().catch(() => {});
        return;
      }
      gestureDirty = true;
      if (!pending) {
        pending = true;
        publishStatus("saving");
      }
      if (timer === undefined)
        timer = setTimer(() => {
          timer = undefined;
          if (!pending) return;
          // Write without re-rendering the whole tree mid-gesture.
          pending = false;
          void persist(current).catch(() => {});
        }, interval);
    },
  };
  return {
    get state() {
      return current;
    },
    load(state: AppState) {
      loaded = true;
      setCurrent(state);
    },
    update,
    commit,
    retry,
    settle,
    explorationStore,
    pointerDown(id: number) {
      pointers.add(id);
    },
    pointerUp(id: number) {
      pointers.delete(id);
      if (!pointers.size) settle();
    },
    hasPointer: (id: number) => pointers.has(id),
    /** Gesture abandoned (blur, hidden page): end it and flush. */
    release() {
      pointers.clear();
      settle();
    },
  };
}
export type StoreCore = ReturnType<typeof createStoreCore>;

const Context = createContext<Store | null>(null);
export function Provider({ children }: { children: ReactNode }) {
  const [today, setToday] = useState(localDate);
  const [state, setState] = useState<AppState | null>(null);
  const [fatal, setFatal] = useState(false);
  const [status, setStatus] = useState<SaveStatus>("saved");
  const [message, setMessage] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const core = useRef<StoreCore | null>(null);
  core.current ??= createStoreCore({
    save: saveState,
    publishState: setState,
    publishStatus: setStatus,
  });
  useEffect(() => {
    const refreshDay = () => setToday(localDate());
    const timer = setInterval(refreshDay, 60000);
    window.addEventListener("focus", refreshDay);
    document.addEventListener("visibilitychange", refreshDay);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refreshDay);
      document.removeEventListener("visibilitychange", refreshDay);
    };
  }, []);
  // Gesture tracking and the flush points of coalesced exploration writes.
  // Capture listeners on window run before the target's own handlers.
  useEffect(() => {
    const c = core.current!;
    const down = (e: PointerEvent) => c.pointerDown(e.pointerId);
    const up = (e: PointerEvent) => c.pointerUp(e.pointerId);
    // A lost pointerup must not leave a gesture open.
    const move = (e: PointerEvent) => {
      if (e.buttons === 0 && c.hasPointer(e.pointerId)) c.pointerUp(e.pointerId);
    };
    const settle = () => c.settle();
    const release = () => c.release();
    const hidden = () => {
      if (document.visibilityState === "hidden") c.release();
    };
    const capture = { capture: true, passive: true } as const;
    window.addEventListener("pointerdown", down, capture);
    window.addEventListener("pointerup", up, capture);
    window.addEventListener("pointercancel", up, capture);
    window.addEventListener("pointermove", move, capture);
    window.addEventListener("change", settle, true);
    window.addEventListener("focusout", settle, true);
    window.addEventListener("blur", release);
    window.addEventListener("pagehide", release);
    window.addEventListener("hashchange", settle);
    window.addEventListener("popstate", settle);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("pointerdown", down, capture);
      window.removeEventListener("pointerup", up, capture);
      window.removeEventListener("pointercancel", up, capture);
      window.removeEventListener("pointermove", move, capture);
      window.removeEventListener("change", settle, true);
      window.removeEventListener("focusout", settle, true);
      window.removeEventListener("blur", release);
      window.removeEventListener("pagehide", release);
      window.removeEventListener("hashchange", settle);
      window.removeEventListener("popstate", settle);
      document.removeEventListener("visibilitychange", hidden);
      c.release();
    };
  }, []);
  useEffect(() => {
    let live = true;
    loadState()
      .then((s) => {
        if (live) {
          core.current!.load(s);
          setState(s);
        }
      })
      .catch(() => {
        if (live) setFatal(true);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const api = useMemo(() => {
    const c = core.current!;
    return {
      update: c.update,
      commit: c.commit,
      setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) =>
        c.update((s) => ({ ...s, settings: { ...s.settings, [key]: value } })),
      retry: c.retry,
      toast: (m: string) => {
        setMessage(m);
        clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setMessage(""), 4500);
      },
      explorationStore: c.explorationStore,
    };
  }, []);
  // A stable value: consumers re-render only for state, day or status.
  const value = useMemo<Store | null>(
    () =>
      state && {
        state,
        today,
        status,
        t: translate,
        l: localise,
        ...api,
      },
    [state, today, status, api],
  );
  if (fatal)
    return (
      <main className="boot">
        <h1>YKSMania</h1>
        <p>{translate("loadError")}</p>
        <button onClick={() => location.reload()}>{translate("retry")}</button>
      </main>
    );
  if (!value)
    return (
      <main className="boot" aria-busy="true">
        YKSMania · {translate("loading")}
      </main>
    );
  return (
    <Context.Provider value={value}>
      {children}
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
    </Context.Provider>
  );
}
export function useApp() {
  const value = useContext(Context);
  if (!value) throw Error("Missing provider");
  return value;
}
