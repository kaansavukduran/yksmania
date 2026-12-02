import type { ReactNode } from "react";
import type { RecallEntry } from "./guides/types";
import "./recallGroups.css";

export function RecallGroups({
  items,
  renderItem,
}: {
  items: RecallEntry[];
  renderItem: (item: RecallEntry, index: number) => ReactNode;
}) {
  const groups = new Map<string, RecallEntry[]>();
  const regular: RecallEntry[] = [];
  for (const item of items) {
    if (!item.group) {
      regular.push(item);
      continue;
    }
    const group = groups.get(item.group);
    if (group) group.push(item);
    else groups.set(item.group, [item]);
  }
  return <>
    {regular.map(renderItem)}
    {[...groups].map(([title, entries]) => (
      <details className="recall-group" key={title}>
        <summary>{title} <span className="muted small">({entries.length})</span></summary>
        {entries.map(renderItem)}
      </details>
    ))}
  </>;
}
