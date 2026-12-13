import { useState } from "react";
import { tileChoices, tileWall } from "./factorTiles";
import { ModelNumber } from "./ModelNumber";
import "./factorTiles.css";

type Wall = ReturnType<typeof tileWall>;

function Mosaic({ wall }: { wall: Wall }) {
  const { columns, height, label, n, remainder, missing } = wall;
  const width = columns + Number(remainder > 0);
  const unit = Math.min(54, 282 / width, 176 / height);
  const x = 192 - width * unit / 2;
  const y = 49;
  const bottom = y + height * unit;
  const edge = x + columns * unit;
  return <>
    <svg role="img" aria-label={label} viewBox={"0 0 350 " + (bottom + 16)} strokeLinejoin="round">
      <g fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d={"M" + x + " 41v-7H" + edge + "v7"} />
        <path d={"M" + (x - 6) + " " + y + "h-7V" + bottom + "h7"} />
      </g>
      <g textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor">
        <text x={(x + edge) / 2} y="24">{columns}</text>
        <text x={x - 29} y={(y + bottom) / 2} dy=".34em">{height}</text>
      </g>
      {Array.from({ length: n + missing }, (_, i) => {
        const left = x + Math.floor(i / height) * unit;
        const top = bottom - (i % height + 1) * unit;
        const kind = i >= n ? "empty" : i >= n - remainder ? "extra" : "full";
        return <g key={i} data-tile={kind} className="factor-tile"
          style={{ transform: "translate(" + left + "px," + top + "px) scale(" + (unit / 40) + ")" }}>
          {kind === "empty"
            ? <rect x="3" y="3" width="34" height="34" rx="2" stroke="currentColor" strokeDasharray="5 4" strokeWidth="2" fill="none" />
            : <g stroke="#23344a" strokeWidth="1.5">
              <rect x="1" y="1" width="38" height="38" rx="2" fill={kind === "extra" ? "#ffad65" : "#88d6d5"} />
              {kind === "extra"
                ? <path d="M6 23L23 6M8 32L32 8M17 34L34 17" strokeWidth="3" />
                : <>
                  <path d="M20 5Q20 20 35 20Q20 20 20 35Q20 20 5 20Q20 20 20 5Z" fill="#fef3cd" />
                  <path d="M6 6L10 10M30 10L34 6M6 34L10 30M30 30L34 34" />
                </>}
            </g>}
        </g>;
      })}
    </svg>
    <p className="factor-equation"><strong>{wall.equation}</strong></p>
  </>;
}

function WorkedTiles() {
  return <figure className="factor-tiles">
    <figcaption>16 karoyla kare nasıl oluşur?</figcaption>
    <div className="factor-comparison">
      {[3, 4].map(h => {
        const wall = tileWall(16, h, [1, 2, 3]);
        return <div key={h}>
          <Mosaic wall={wall} />
          <p>{wall.label}</p>
        </div>;
      })}
    </div>
    <p>1 × 16, 2 × 8 ve 4 × 4 olmak üzere üç farklı düzen var. Kareyi iki yönde ölçtüğünde de 4 bulursun.
      O yüzden beş farklı pozitif bölen sayarsın. Bunlar 1, 2, 4, 8 ve 16.</p>
    <p>13 karoda ise 2 ve 3 sıra denemelerinin ikisinde de bir karo artar. 4 × 4 için en az 16 karo gerekir.
      Geriye yalnız 1 × 13 kaldığı için 13 asaldır.</p>
  </figure>;
}

export default function FactorTilesFigure({ reference = false }: { reference?: boolean }) {
  const [wall, setWall] = useState(() => tileWall(13, 2, [1]));
  const [choice, choose] = useState<typeof tileChoices[number]>();
  if (reference) return <WorkedTiles />;
  const { n, height, sides, seen, found, remainder, divisors } = wall;
  const selectCount = (count: number) => {
    if (count !== n) setWall(tileWall(count, 1, []));
  };
  const max = sides.length;
  return <figure className="factor-tiles">
    <figcaption>Kaç sıra yaparsan hiç karo artmaz?</figcaption>
    <p>Tek sıra her zaman işe yarar. İlk çifti senin için yazdık. Yeni bir sayı seçince yine tek sıradan başla.</p>
    <ModelNumber label="Karo sayısı" value={n} min={1} max={50} onChange={selectCount} />
    <fieldset>
      <legend>Kısa kenar kaç karo olsun?</legend>
      {sides.map(side => <button type="button" key={side} className="secondary" aria-pressed={height === side}
        onClick={() => setWall(tileWall(n, side, seen))}>{side} sıra</button>)}
    </fieldset>
    <Mosaic wall={wall} />
    <div aria-live="polite" aria-atomic="true">
      <p>{wall.label} {remainder
        ? "Çizgili karolar kalanı, kesik çizgiler eksik yerleri gösterir."
        : "Kalan sıfır. Seçtiğin sıra sayısı bir bölen."}</p>
      <p><strong>{wall.verdict}</strong></p>
      <p>Bulduğun çiftler · {found.map(pair => pair.join(" × ")).join(", ")}</p>
      {divisors
        ? <p>Farklı pozitif bölenler ({divisors.length}) · {divisors.join(", ")}{height === wall.columns && !remainder && n > 1
          ? ". Karenin iki kenarı eşit olduğu için " + height + " yalnız bir kez sayılır." : ""}</p>
        : <p>Dene · {sides.filter(side => !seen.includes(side)).join(", ")} sıra</p>}
    </div>
    <details>
      <summary>Neden en fazla {max} sıra?</summary>
      <p>Yüksekliği kısa kenar seçtik. {max + 1} sıra kurmak için en az {max + 1} sütun gerekir.
        Bunun için {max + 1} × {max + 1} = {(max + 1) ** 2} karo gerekir. Elinde {n} karo var.
        Yatay ve dikey kenarı değiştirirsen aynı çifti yeniden sayarsın.</p>
    </details>
    <fieldset className="factor-transfer">
      <legend>25’in bileşik olduğunu hangi yükseklikte kanıtlayabilirsin?</legend>
      {tileChoices.map(option => <button type="button" key={option.height} className="secondary"
        aria-pressed={choice === option} onClick={() => choose(option)}>{option.height} sıra</button>)}
    </fieldset>
    {choice && <Mosaic wall={tileWall(25, choice.height, [1])} />}
    <p role="status">{choice?.reason}</p>
  </figure>;
}
