import type { AppState } from "../domain/model";

// Published episode IDs at yksmaniaabsurd commit 03a3bffe. Each series is
// contiguous from 01. A legacy completion is archived separately from the new story.
const episodeCounts = {
  fnd: 10,
  "tyt-biyoloji": 12,
  "tyt-cografya": 10,
  "tyt-din": 6,
  "tyt-felsefe": 6,
  "tyt-fizik": 10,
  "tyt-geometri": 10,
  "tyt-kimya": 12,
  "tyt-matematik": 16,
  "tyt-tarih": 10,
  "tyt-turkce": 12,
};

const knownIds = new Set(
  Object.entries(episodeCounts).flatMap(([prefix, count]) =>
    Array.from(
      { length: count },
      (_, index) => `${prefix}-${String(index + 1).padStart(2, "0")}`,
    ),
  ),
);
const archivePrefix = "academy-legacy:";
const archiveKey = (id: string) => archivePrefix + id;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const time = Date.parse(value);
  return (
    Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
  );
}

export type LegacyMark = { id: string; date: string };
export type LegacyPreview = { marks: LegacyMark[]; ignored: number };

export function parseLegacyBackup(text: string): LegacyPreview {
  const data: unknown = JSON.parse(text);
  if (
    !isRecord(data) ||
    data.schemaVersion !== 1 ||
    !isRecord(data.completedEpisodes)
  ) {
    throw new Error("Unsupported Absürd Akademi backup");
  }
  const marks: LegacyMark[] = [];
  let ignored = 0;
  for (const [id, progress] of Object.entries(data.completedEpisodes)) {
    if (
      knownIds.has(id) &&
      isRecord(progress) &&
      isDateKey(progress.lastCompletedAt)
    ) {
      marks.push({ id, date: progress.lastCompletedAt });
    } else {
      ignored++;
    }
  }
  return { marks, ignored };
}

export function pendingLegacyMarks(
  state: AppState,
  marks: readonly LegacyMark[],
) {
  return marks.filter(({ id }) => !state.explorations[archiveKey(id)]);
}

export function mergeLegacyMarks(
  state: AppState,
  marks: readonly LegacyMark[],
): AppState {
  const pending = pendingLegacyMarks(state, marks);
  if (!pending.length) return state;
  const explorations = { ...state.explorations };
  for (const { id, date } of pending)
    explorations[archiveKey(id)] = { completed: true, date };
  return { ...state, explorations };
}

export function archivedLegacyCount(state: AppState) {
  return Object.keys(state.explorations).filter((key) =>
    key.startsWith(archivePrefix),
  ).length;
}
