import { useId, useState } from "react";
import { periodicFamilyData, periodicMapTitle, periodicOrderCases, periodicPeriods, type PeriodicCell } from "../mebiPeriodicTable";
import { poly, txt, v, type El, type FigureDef } from "./figureKit";
import "./periodicTableFigure.css";

const groups = Array.from({ length: 18 }, (_, index) => index + 1);

function PeriodicTable({ selectedGroup }: { selectedGroup?: number }) {
  const key = useId();
  const groupId = (group: number) => `${key}-group-${group}`;
  const renderCell = (cell: PeriodicCell, rowId: string) => (
    <td
      key={`element-${cell.atomicNumber}`}
      headers={cell.group === null ? rowId : `${rowId} ${groupId(cell.group)}`}
      data-highlighted={cell.group === selectedGroup && (selectedGroup !== 1 || cell.atomicNumber > 1)}
      className="periodic-element"
    >
      <span>{cell.atomicNumber}</span><strong>{cell.symbol}</strong>
    </td>
  );
  return (
    <div className="periodic-grid-viewport" tabIndex={0} role="region" aria-label="118 element tablosu. Kaydırarak diğer grupları gör.">
      <table className="periodic-grid">
        <caption className="sr-only">Yedi periyot ve 18 grup. Her kutuda atom numarası ve element sembolü.</caption>
        <thead>
          <tr>
            <th scope="col">Periyot</th>
            {groups.map(group => <th id={groupId(group)} key={group} scope="col">{group}</th>)}
          </tr>
        </thead>
        <tbody>
          {periodicPeriods.map((cells) => {
            const { period } = cells[0];
            const rowId = `${key}-period-${period}`;
            const row = new Map(cells.map(cell => [cell.group, cell]));
            return (
              <tr key={period}>
                <th id={rowId} scope="row">{period}</th>
                {groups.map(group => {
                  const cell = row.get(group);
                  return cell ? renderCell(cell, rowId) : <td key={group} className="periodic-empty" />;
                })}
              </tr>
            );
          })}
        </tbody>
        <tbody>
          {periodicPeriods.slice(5).map((cells, index) => {
            const period = index + 6;
            const rowId = `${key}-series-${period}`;
            return (
              <tr key={period}>
                <th id={rowId} scope="row">{period} {index === 0 ? "· La–Yb" : "· Ac–No"}</th>
                <td colSpan={2} className="periodic-empty" />
                {cells.filter(cell => cell.group === null).map(cell => renderCell(cell, rowId))}
                <td colSpan={2} className="periodic-empty" />
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function PeriodicTableFigure() {
  const [selected, setSelected] = useState<number>();
  const family = periodicFamilyData.find(({ group }) => group === selected);
  return (
    <figure className="section-figure" data-section-figure={periodicMapTitle}>
      <PeriodicTable selectedGroup={selected} />
      <div className="sf-picks" role="group" aria-label="Vurgulanacak element ailesi">
        {periodicFamilyData.map(({ group, older }) => (
          <button
            key={group}
            type="button"
            className={`secondary sf-pick${group === selected ? " is-on" : ""}`}
            aria-pressed={group === selected}
            onClick={() => setSelected(group === selected ? undefined : group)}
          >
            {older} · {group}
          </button>
        ))}
      </div>
      <p className="sf-pick-card" aria-live="polite">
        {family ? <><strong>{family.name}. </strong>{family.detail}</> : "18 grup, 7 periyot ve 118 element. Alttaki 14’er kutu 6. ve 7. periyotların sayısına dahildir."}
      </p>
      <figcaption>
        Her kutuda atom numarası ve sembol var. Bir aile seçerek ilgili elementleri vurgula. {" "}
        <a href="https://iupac.org/what-we-do/periodic-table-of-elements/" target="_blank" rel="noopener noreferrer">IUPAC periyodik tablo</a>
      </figcaption>
    </figure>
  );
}

export const periodicOrderFigure: FigureDef = {
  caption: "İleri ile aynı iki elementi atom ağırlığından atom numarasına göre sırala. Kartların sırasını karşılaştır.",
  alt: "Tellür ve iyot için iki kart üst üste. İlk adımda küçük bağıl atom ağırlığı, ikinci adımda küçük atom numarası üstte yer alır.",
  steps: periodicOrderCases.map(({ label }) => label),
  source: { label: "CIAAW atom ağırlıkları", url: "https://ciaaw.org/atomic-weights.htm" },
  draw: (_value, step) => {
    const { order, values, explanation } = periodicOrderCases[step];
    const els: El[] = [];
    order.forEach((element, index) => {
      const y = 0.9 - index * 1.52;
      const tone = element.symbol === "Te" ? "a" : "b";
      els.push(poly([v(0,y+0.63),v(5.9,y+0.63),v(5.9,y-0.63),v(0,y-0.63)], { tone, fill: tone, thin: true }));
      els.push(txt(v(0.32,y+0.26), `${index + 1}. ${element.symbol} · ${element.name}`, "e", { bold: true }));
      els.push(txt(v(0.32,y-0.28), values(element), "e", { small: true }));
    });
    els.push(txt(v(-0.15,1.79), " ", "c"), txt(v(6.2,-1.52), " ", "c"));
    return { els, readout: [explanation] };
  },
};
