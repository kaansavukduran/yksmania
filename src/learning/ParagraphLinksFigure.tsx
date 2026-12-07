import { useState } from "react";
import {
  paragraphLinkTitle,
  paragraphPassages,
  readParagraphLinks,
  type ParagraphPassage,
} from "./paragraphLinks";
import "./paragraphLinks.css";

function Passage({
  passage,
  reference,
}: {
  passage: ParagraphPassage;
  reference: boolean;
}) {
  const initial = passage.sentences.map((sentence) => sentence.id);
  const [history, setHistory] = useState<string[][]>([initial]);
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState<string>();
  const [checked, setChecked] = useState(false);
  const order = history[history.length - 1];
  const links = readParagraphLinks(passage, order);
  const link = links[active];
  const answer = reference ? link.source : chosen;
  const reveal = reference || checked;
  const sentence = (id: string) =>
    passage.sentences.find((item) => item.id === id)!;
  const move = (at: number, step: number) => {
    const next = [...order];
    [next[at], next[at + step]] = [next[at + step], next[at]];
    setHistory((previous) => [...previous, next]);
  };
  const evidence = reveal && answer === link.source;
  const result = !reveal
    ? ""
    : !evidence
      ? "Seçtiğin söz bu gönderimi açıklamıyor. Gönderimin bir yer, nesne veya değişiklikten hangisini anlattığına bak."
      : link.introduced
        ? "Gönderim, tanıtılan bilgiye geri dönüyor."
        : "Gönderim önce geldi. Bu sırada okur, sözün hangi bilgiye döndüğünü henüz bilmiyor.";
  const from = answer ? order.indexOf(answer) : -1;
  const to = order.indexOf(link.target);
  const x = (i: number) => 30 + 70 * i;
  return (
    <figure
      data-section-figure={paragraphLinkTitle}
      className="paragraph-links"
    >
      <figcaption>{passage.title}</figcaption>
      {!reference && (
        <fieldset>
          <legend>Hangi gönderimi izleyeceksin?</legend>
          {links.map((item, index) => (
            <button
              key={item.target}
              type="button"
              aria-pressed={active === index}
              onClick={() => {
                setActive(index);
                setChosen(undefined);
                setChecked(false);
              }}
            >
              {sentence(item.target).phrase}
            </button>
          ))}
        </fieldset>
      )}
      <table>
        <caption>
          {reference
            ? "Gönderim ve dayanağı, paragraf sırasıyla"
            : "Paragraf sırası. Gönderimin dayandığı sözü seç."}
        </caption>
        <thead>
          <tr>
            <th scope="col">Sıra</th>
            <th scope="col">Cümle</th>
          </tr>
        </thead>
        <tbody>
          {order.map((id, i) => {
            const item = sentence(id);
            return (
              <tr key={id}>
                <th scope="row">
                  {i + 1} · {id}
                </th>
                <td>
                  {item.start}
                  {id === link.target || (reference && id === answer) ? (
                    <mark>{item.phrase}</mark>
                  ) : reference ? (
                    item.phrase
                  ) : (
                    <button
                      className="paragraph-phrase"
                      type="button"
                      aria-pressed={id === answer}
                      onClick={() => {
                        setChosen(id);
                        setChecked(false);
                      }}
                    >
                      {item.phrase}
                    </button>
                  )}
                  {item.end}
                  {!reference && (
                    <div className="paragraph-move">
                      <button
                        type="button"
                        aria-label={id + " cümlesini önceye taşı"}
                        disabled={i === 0}
                        onClick={() => move(i, -1)}
                      >
                        ↑ Önceye
                      </button>
                      <button
                        type="button"
                        aria-label={id + " cümlesini sonraya taşı"}
                        disabled={i === order.length - 1}
                        onClick={() => move(i, 1)}
                      >
                        ↓ Sonraya
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <svg
        viewBox="0 0 270 73"
        role="img"
        aria-label={
          from < 0
            ? "Cümle sırası: " + order.join(", ")
            : `Seçilen söz ${from + 1}. sırada, gönderim ${to + 1}. sırada. Cümle sırası: ${order.join(", ")}.`
        }
      >
        {from >= 0 && (
          <g fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d={`M${x(from)} 34 V12 H${x(to)} V30 m-5 -6 5 7 5 -7`} />
          </g>
        )}
        {order.map((id, i) => (
          <g key={id}>
            <circle
              cx={x(i)}
              cy="49"
              r="14"
              className={
                id === answer || id === link.target ? "linked-node" : ""
              }
            />
            <text x={x(i)} y="54" textAnchor="middle">
              {id}
            </text>
          </g>
        ))}
      </svg>
      {!reference && (
        <div className="paragraph-actions">
          <button
            type="button"
            disabled={!chosen}
            onClick={() => setChecked(true)}
          >
            Seçtiğim bağı kontrol et
          </button>
          <button
            type="button"
            disabled={history.length < 2}
            onClick={() => setHistory((previous) => previous.slice(0, -1))}
          >
            Son taşımayı geri al
          </button>
        </div>
      )}
      <div role="status" aria-live="polite">
        {reveal && (
          <>
            <p>
              <strong>{result}</strong> {evidence && link.reason}
            </p>
            {evidence && (
              <p>
                Tanıtılan söz {link.sourcePosition}. sırada, gönderim{" "}
                {link.targetPosition}. sırada. İki gönderimden{" "}
                {links.filter((item) => item.introduced).length} tanesi kendi
                dayanağından sonra geliyor.
              </p>
            )}
          </>
        )}
      </div>
    </figure>
  );
}

export function ParagraphLinksFigure({
  reference = false,
}: {
  reference?: boolean;
}) {
  const [index, setIndex] = useState(0);
  return (
    <div>
      {!reference && (
        <div
          className="paragraph-actions"
          role="group"
          aria-label="Paragraf seçimi"
        >
          {paragraphPassages.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}
      <Passage
        key={index}
        passage={paragraphPassages[index]}
        reference={reference}
      />
    </div>
  );
}
