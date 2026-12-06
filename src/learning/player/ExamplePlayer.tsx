import { lazy, Suspense, useId, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, TriangleAlert } from "lucide-react";
import { StepPlayer } from "../../ui/interactive";
import type { LessonGuide } from "../guides/types";
import type { AuthoredLesson } from "../authored/types";
import { typeset } from "../../domain/typeset";
import { authoredExample, exampleMode, exampleSteps, type ExampleMode } from "./adapters";

const SectionFigure = lazy(() =>
  import("../sectionFigures/registry").then((m) => ({ default: m.SectionFigure })),
);

const kickers: Record<ExampleMode, string> = {
  reveal: "Birlikte çöz",
  choose: "Sıradaki adımı sen seç",
  commit: "Önce sen çöz",
};

/** Bir çözümlü örnek: tam, sönümlü (aday seçmeli) ya da önce cevap isteyen. */
function ExampleCard({ guide, index, authored }: { guide: LessonGuide; index: number; authored?: AuthoredLesson }) {
  const id = useId();
  const example = guide.examples[index];
  const mode = exampleMode(index, guide.examples.length);
  const written = authoredExample(authored, example.title);
  const steps = useMemo(() => exampleSteps(guide.examples, index, mode, written), [guide.examples, index, mode, written]);
  const [done, setDone] = useState(false);
  const [own, setOwn] = useState("");
  const [committed, setCommitted] = useState(mode !== "commit");
  const player = useRef<HTMLDivElement>(null);
  const figures = example.steps.map((step) =>
    step.figureTitle ? (
      <Suspense fallback={null}>
        <SectionFigure guideId={guide.id} title={step.figureTitle} />
      </Suspense>
    ) : undefined,
  );
  return (
    <article className="player-example" aria-labelledby={`${id}-title`}>
      <p className="ix-kicker">{kickers[mode]}</p>
      <h3 id={`${id}-title`}>{typeset(example.title)}</h3>
      {example.scopeNote && <p className="muted small">{example.scopeNote}</p>}
      <p className="example-prompt">{typeset(example.prompt)}</p>
      <p>
        <strong>Nasıl başlayalım?</strong> {typeset(example.strategy)}
      </p>
      {!committed ? (
        <div className="player-commit">
          <label htmlFor={`${id}-own`}>Çözümü görmeden önce kendi cevabını yaz</label>
          <textarea id={`${id}-own`} rows={2} maxLength={400} value={own} onChange={(e) => setOwn(e.target.value)} />
          <button
            type="button"
            className="primary"
            disabled={!own.trim()}
            onClick={() => {
              setCommitted(true);
              requestAnimationFrame(() => player.current?.querySelector<HTMLElement>(".ix-step-next")?.focus());
            }}
          >
            <Eye size={17} aria-hidden="true" />
            Cevabımı verdim, çözümü aç
          </button>
          {!own.trim() && <p className="small muted">Cevabın puanlanmaz; çözümle kendin karşılaştırırsın.</p>}
        </div>
      ) : (
        <div ref={player}>
          {mode === "commit" && own.trim() && (
            <p className="player-own-answer small">
              <strong>Senin cevabın:</strong> {own.trim()}
            </p>
          )}
          <StepPlayer
            key={`${guide.id}-${index}-${mode}-${written ? "a" : "d"}`}
            title="Çözüm adımları"
            steps={steps}
            mode={mode === "reveal" ? "reveal" : "choose"}
            answer={typeset(example.answer)}
            figures={figures}
            labels={{ choose: "Sıradaki adım hangisi?" }}
            onStep={(revealed) => setDone(revealed >= steps.length)}
          />
          {done && (
            <div className="player-conclusion">
              <p>
                <strong>Kontrol:</strong> {typeset(example.check)}
              </p>
              <aside className="player-pitfall" aria-label="Tuzak">
                <TriangleAlert size={18} aria-hidden="true" />
                <p>
                  <strong>Tuzak:</strong> {typeset(example.pitfall)}
                </p>
              </aside>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

/** Çözümlü örnekler sahnesi: örnekler tek tek, kendi küçük sayfalayıcısıyla. */
export function ExamplePlayer({ guide, authored }: { guide: LessonGuide; authored?: AuthoredLesson }) {
  const [index, setIndex] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const count = guide.examples.length;
  if (!count) return null;
  function go(next: number) {
    if (next < 0 || next >= count) return;
    setIndex(next);
    requestAnimationFrame(() => {
      const heading = box.current?.querySelector<HTMLElement>(".player-example h3");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "nearest" });
    });
  }
  return (
    <div className="player-examples" ref={box}>
      <p className="small muted">
        İlk örnek adım adım açılır. Sonrakilerde sıradaki adımı sen seçersin; son örnekte önce kendi cevabını verirsin.
      </p>
      <ExampleCard key={index} guide={guide} index={index} authored={authored} />
      <nav className="player-example-nav" aria-label="Çözümlü örnekler">
        <button type="button" className="secondary" disabled={index === 0} onClick={() => go(index - 1)}>
          <ArrowLeft size={17} aria-hidden="true" />
          Önceki örnek
        </button>
        <span className="small muted" aria-live="polite">
          Örnek {index + 1} / {count}
        </span>
        <button type="button" className="secondary" disabled={index === count - 1} onClick={() => go(index + 1)}>
          Sonraki örnek
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
