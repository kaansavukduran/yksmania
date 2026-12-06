import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { createStoreCore, type SaveStatus } from "../src/store";
import { initialState, type AppState } from "../src/domain/model";
import { loadState, saveState } from "../src/domain/storage";

// Settles every queued microtask, but never runs a macrotask (timer, I/O):
// whatever is visible after this was queued synchronously with the event.
async function microtasks() {
  for (let i = 0; i < 20; i++) await Promise.resolve();
}
function harness(save?: (s: AppState) => Promise<void>) {
  const saves: AppState[] = [];
  const published: AppState[] = [];
  const statuses: SaveStatus[] = [];
  const timers = new Map<number, () => void>();
  let nextTimer = 0;
  let fail = false;
  const core = createStoreCore({
    save:
      save ??
      (async (s) => {
        if (fail) throw new DOMException("Synthetic disk full", "QuotaExceededError");
        saves.push(s);
      }),
    publishState: (s) => published.push(s),
    publishStatus: (s) => statuses.push(s),
    setTimer: (fn) => {
      timers.set(++nextTimer, fn);
      return nextTimer;
    },
    clearTimer: (h) => void timers.delete(h as number),
  });
  core.load(initialState());
  return {
    core,
    saves,
    published,
    statuses,
    status: () => statuses.at(-1),
    runTimers: () => {
      const due = [...timers.values()];
      timers.clear();
      due.forEach((fn) => fn());
    },
    pendingTimers: () => timers.size,
    setFail: (v: boolean) => (fail = v),
  };
}
const defaults = { value: 0, mode: "a" };

describe("coalesced exploration writes", () => {
  it("writes a discrete change at once, as before", async () => {
    const h = harness();
    h.core.explorationStore.set("lab", defaults, { value: 3 });
    expect(h.published.at(-1)!.explorations.lab).toEqual({ value: 3, mode: "a" });
    await microtasks();
    expect(h.saves).toHaveLength(1);
    expect(h.saves[0].explorations.lab.value).toBe(3);
    expect(h.status()).toBe("saved");
  });

  it("re-renders only subscribers during a drag and writes at most once per window plus the final value on release", async () => {
    const h = harness();
    let renders = 0,
      other = 0;
    h.core.explorationStore.subscribe("lab", () => renders++);
    h.core.explorationStore.subscribe("other", () => other++);
    h.core.pointerDown(1);
    const published = h.published.length;
    for (let i = 1; i <= 60; i++) h.core.explorationStore.set("lab", defaults, { value: i });
    await microtasks();
    expect(renders).toBe(60);
    expect(other).toBe(0);
    expect(h.saves).toHaveLength(0);
    expect(h.published.length).toBe(published);
    expect(h.status()).toBe("saving");
    h.runTimers(); // one coalesced write per window
    await microtasks();
    expect(h.saves.map((s) => s.explorations.lab.value)).toEqual([60]);
    // A finished mid-gesture write never reports "saved" while the gesture runs.
    expect(h.status()).toBe("saving");
    for (let i = 61; i <= 120; i++) h.core.explorationStore.set("lab", defaults, { value: i });
    h.core.pointerUp(1);
    // The final value is queued synchronously with the release event.
    expect(h.published.at(-1)!.explorations.lab.value).toBe(120);
    await microtasks();
    expect(h.saves.map((s) => s.explorations.lab.value)).toEqual([60, 120]);
    expect(h.status()).toBe("saved");
    expect(h.pendingTimers()).toBe(0);
  });

  it("loses no update when two keys change within one window", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("a", defaults, { value: 1 });
    h.core.explorationStore.set("b", defaults, { value: 2 });
    h.core.explorationStore.set("a", defaults, { mode: "z" });
    h.core.pointerUp(1);
    await microtasks();
    expect(h.saves).toHaveLength(1);
    expect(h.saves[0].explorations).toEqual({
      a: { value: 1, mode: "z" },
      b: { value: 2, mode: "a" },
    });
  });

  it("keeps the value when the component unmounts mid-gesture", async () => {
    const h = harness();
    const unsubscribe = h.core.explorationStore.subscribe("lab", () => {});
    h.core.pointerDown(7);
    h.core.explorationStore.set("lab", defaults, { value: 42 });
    unsubscribe();
    h.core.pointerUp(7);
    await microtasks();
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(42);
  });

  it("a non-exploration update during a pending write carries the exploration and the answer", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 9 });
    void h.core.update((s) => ({ ...s, notes: { ...s.notes, n: "cevap" } }));
    await microtasks();
    expect(h.saves).toHaveLength(1);
    expect(h.saves[0].explorations.lab.value).toBe(9);
    expect(h.saves[0].notes.n).toBe("cevap");
    expect(h.published.at(-1)!.explorations.lab.value).toBe(9);
    // Nothing stale remains to be written afterwards.
    h.runTimers();
    h.core.pointerUp(1);
    await microtasks();
    expect(h.saves).toHaveLength(1);
    expect(h.status()).toBe("saved");
  });

  it("a commit during a pending write includes the exploration", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 5 });
    await h.core.commit((s) => ({ ...s, unlocked: ["x"] }));
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(5);
    expect(h.saves.at(-1)!.unlocked).toEqual(["x"]);
    h.core.pointerUp(1);
    await microtasks();
    expect(h.saves).toHaveLength(1);
  });

  it("keeps last writer wins for the same key across windows", async () => {
    const order: number[] = [];
    let release: () => void = () => {};
    const h = harness(
      (s) =>
        new Promise<void>((resolve) => {
          order.push(s.explorations.lab.value as number);
          // The first write is slow; later writes queue behind it.
          if (order.length === 1) release = resolve;
          else resolve();
        }),
    );
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 1 });
    h.runTimers();
    h.core.explorationStore.set("lab", defaults, { value: 2 });
    h.runTimers();
    h.core.explorationStore.set("lab", defaults, { value: 3 });
    h.core.pointerUp(1);
    await microtasks();
    release();
    await microtasks();
    expect(order).toEqual([1, 2, 3]);
    expect(h.core.state.explorations.lab.value).toBe(3);
    expect(h.status()).toBe("saved");
  });

  it("surfaces a failed final write and never reports it as saved; retry writes the last value", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 11 });
    h.setFail(true);
    h.core.pointerUp(1);
    await microtasks();
    expect(h.status()).toBe("error");
    expect(h.statuses).not.toContain("saved");
    h.setFail(false);
    h.core.retry();
    await microtasks();
    expect(h.status()).toBe("saved");
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(11);
  });

  it("a failed mid-gesture write shows the error", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 1 });
    h.setFail(true);
    h.runTimers();
    await microtasks();
    expect(h.status()).toBe("error");
    h.setFail(false);
    h.core.explorationStore.set("lab", defaults, { value: 2 });
    h.core.pointerUp(1);
    await microtasks();
    expect(h.status()).toBe("saved");
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(2);
  });

  it("flushes on release (hidden page, blur) without a pointerup", async () => {
    const h = harness();
    h.core.pointerDown(1);
    h.core.explorationStore.set("lab", defaults, { value: 8 });
    h.core.release();
    await microtasks();
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(8);
    // Later changes are discrete again and written at once.
    h.core.explorationStore.set("lab", defaults, { value: 9 });
    await microtasks();
    expect(h.saves.at(-1)!.explorations.lab.value).toBe(9);
  });

  it("the released value is in IndexedDB for the next reader", async () => {
    await loadState(); // the app's connection is open, as in the browser
    const h = harness(saveState);
    h.core.pointerDown(1);
    for (let i = 0; i < 30; i++)
      h.core.explorationStore.set("idb-lab", defaults, { value: i });
    h.core.pointerUp(1);
    await microtasks(); // the reader's next step runs after this event
    const loaded = await loadState();
    expect(loaded.explorations["idb-lab"]).toEqual({ value: 29, mode: "a" });
  });
});
