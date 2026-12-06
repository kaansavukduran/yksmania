import { useCallback, useSyncExternalStore } from "react";
import { useApp, type ExplorationStore } from "../store";
type Values = Record<string, string | number | boolean>;
type Widen<T> = {
  [K in keyof T]: T[K] extends boolean
    ? boolean
    : T[K] extends number
      ? number
      : string;
};
// Per-key subscription: only components showing this exploration re-render.
function useStoredExploration(store: ExplorationStore, id: string) {
  const subscribe = useCallback(
    (listener: () => void) => store.subscribe(id, listener),
    [store, id],
  );
  const snapshot = () => store.get(id);
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
// Exploration choices are saved separately from scored learning evidence.
// With the real Provider the store coalesces writes during a pointer gesture
// and flushes the last value when it ends. Without it (unit tests that stub
// useApp and call components as plain functions) the original path is used.
// `explorationStore` exists for the whole life of a Provider, so the hook
// order of a component never changes between renders.
export function useExploration<T extends Values>(id: string, defaults: T) {
  const app = useApp();
  const store = app.explorationStore;
  const saved =
    (store
      ? useStoredExploration(store, id)
      : app.state.explorations[id]) ?? {};
  const values = Object.fromEntries(
    Object.entries(defaults).map(([k, v]) => [
      k,
      typeof saved[k] === typeof v ? saved[k] : v,
    ]),
  ) as Widen<T>;
  const set = (changes: Partial<Widen<T>>) => {
    if (store) {
      store.set(id, defaults, changes as Values);
      return;
    }
    void app
      .update((s) => ({
        ...s,
        explorations: {
          ...s.explorations,
          [id]: { ...defaults, ...s.explorations[id], ...changes } as Values,
        },
      }))
      .catch(() => {});
  };
  return [values, set] as const;
}
