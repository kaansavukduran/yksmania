import { useState } from "react";

export function FloorLine({ stage }: { stage: number }) {
  const steps = [0, 0, 4, 6][stage];
  const x = (n: number) => 26 + (n + 5) * 32;
  const end = -4 + steps;
  return (
    <svg
      className="story-graphic"
      viewBox="0 0 310 132"
      role="img"
      aria-label={
        steps === 0
          ? "Başlangıç eksi dört. Sayılar sağa doğru büyüyor."
          : "Eksi dörtten sağa " + steps + " adım. Durak " + end + "."
      }
    >
      <g stroke="currentColor" strokeWidth={1.5} fill="none">
        <path d="M10 76H300l-7 -6m7 6-7 6" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={"M" + x(i - 5) + " 69v14"} />
        ))}
      </g>
      {Array.from({ length: 9 }, (_, i) => (
        <text key={i} x={x(i - 5)} y={105}>
          {i - 5}
        </text>
      ))}
      <circle cx={x(-4)} cy={76} r={5} fill="var(--accent)" />
      {Array.from({ length: steps }, (_, i) => (
        <path
          key={i}
          d={"M" + x(-4 + i) + " 66q16 -36 32 0l-7 -4m7 4 1 -8"}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
        />
      ))}
      {steps > 0 && (
        <circle
          cx={x(end)}
          cy={76}
          r={7}
          strokeWidth={3}
          stroke="currentColor"
          fill="none"
        />
      )}
      <text x="155" y="24">
        {stage === 0
          ? "−4 − (−6)"
          : stage === 1
            ? "−4 + 6"
            : steps + " adım → " + end}
      </text>
    </svg>
  );
}

export function Trays({ stage }: { stage: number }) {
  const group = (
    y: number,
    total: number,
    filled: number,
    label: string,
    second = 0,
  ) => (
    <g>
      <text x={34} y={y + 22}>
        {label}
      </text>
      {Array.from({ length: total }, (_, i) => (
        <rect
          key={i}
          x={68 + (i * 228) / total}
          y={y}
          width={228 / total}
          height={32}
          fill={
            i < filled
              ? "var(--accent)"
              : i < filled + second
                ? "currentColor"
                : "none"
          }
          fillOpacity={i < filled ? 0.55 : 0.8}
          stroke="currentColor"
        />
      ))}
    </g>
  );
  return (
    <svg
      className="story-graphic"
      viewBox={"0 0 310 " + (stage === 3 ? 156 : 110)}
      role="img"
      aria-label={
        [
          "Eşit uzunluktaki iki şeritte dörtte üç ve altıda bir boyalı.",
          "Üstte dörtte üç, on ikide dokuz olarak bölündü.",
          "Altta altıda bir, on ikide iki oldu.",
          "Dokuz dilime iki dilim eklendi. Bir dilim boş.",
        ][stage]
      }
    >
      {stage >= 1 ? group(8, 12, 9, "9/12") : group(8, 4, 3, "3/4")}
      {stage >= 2 ? group(57, 12, 2, "2/12") : group(57, 6, 1, "1/6")}
      {stage === 3 && group(106, 12, 9, "11/12", 2)}
    </svg>
  );
}

// Only compare the printed choices. Nothing here reads the key or the explanation.
function Difference({ text, other }: { text: string; other: string }) {
  const words = text.split(/(\s+)/);
  const mirror = other.split(/(\s+)/);
  let first = 0,
    tail = 0;
  while (first < words.length && words[first] === mirror[first]) first++;
  while (
    tail < Math.min(words.length, mirror.length) - first &&
    words.at(-1 - tail) === mirror.at(-1 - tail)
  )
    tail++;
  const last = words.length - tail;
  return (
    <strong>
      {words.slice(0, first).join("")}
      <mark>{words.slice(first, last).join("")}</mark>
      {words.slice(last).join("")}
    </strong>
  );
}

export function Contrast({ items }: { items: string[] }) {
  const [selected, select] = useState<string[]>([]);
  return (
    <fieldset className="story-compare">
      <legend>İki seçeneği karşılaştır</legend>
      {items.map((label) => (
        <button
          type="button"
          key={label}
          className="secondary"
          aria-pressed={selected.includes(label)}
          onClick={() =>
            select((old) =>
              old.includes(label)
                ? old.filter((x) => x !== label)
                : [...old.slice(-1), label],
            )
          }
        >
          {label}
        </button>
      ))}
      {selected.length === 2 && (
        <div aria-live="polite">
          <p>
            Altı çizili kısımları karşılaştır. Bu işaretler doğruluk bilgisi
            vermez.
          </p>
          <div className="story-pair">
            <Difference text={selected[0]} other={selected[1]} />
            <Difference text={selected[1]} other={selected[0]} />
          </div>
        </div>
      )}
    </fieldset>
  );
}
