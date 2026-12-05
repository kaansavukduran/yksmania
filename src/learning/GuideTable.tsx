import { useId } from "react";
import { typeset } from "../domain/typeset";

export function GuideTable({
  title,
  table,
  idPrefix,
  caption,
  regionLabel,
  focusable = true,
  formatText = typeset,
}: {
  title: string;
  table: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
    rowHeaders?: true;
  };
  idPrefix?: string;
  caption?: string;
  regionLabel?: string;
  focusable?: boolean;
  formatText?: (text: string) => string;
}) {
  const localId = useId();
  const prefix = idPrefix ?? localId;
  return (
    <div className="guide-table" role="region" tabIndex={focusable ? 0 : undefined} aria-label={regionLabel ?? `${typeset(title)} tablosu`}>
      <table role="table">
        {caption && <caption>{formatText(caption)}</caption>}
        <thead role="rowgroup">
          <tr role="row">
            {table.headers.map((header, index) => (
              <th scope="col" role="columnheader" id={`${prefix}-col-${index}`} key={index}>
                {formatText(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {table.rows.map((row, rowIndex) => {
            const rowHeader = table.rowHeaders ? `${prefix}-row-${rowIndex}` : undefined;
            return (
              <tr role="row" key={rowIndex}>
                {row.map((cell, index) => {
                  const column = `${prefix}-col-${index}`;
                  if (rowHeader && index === 0) {
                    return (
                      <th scope="row" role="rowheader" id={rowHeader} headers={column} key={index}>
                        {formatText(cell)}
                      </th>
                    );
                  }
                  return (
                    <td role="cell" headers={rowHeader ? `${column} ${rowHeader}` : column} key={index}>
                      <span className="guide-table-cell-label" aria-hidden="true" data-column-label={formatText(table.headers[index])} />
                      <span className="guide-table-cell-value">{formatText(cell)}</span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
