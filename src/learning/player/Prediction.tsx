import { useEffect, useId, useState } from "react";
import { Eye, Lightbulb } from "lucide-react";
import type { RecallEntry } from "../guides/types";
import { typeset } from "../../domain/typeset";
import { figurePrompt } from "./adapters";

/**
 * Yazılmış bölüm tahmini: önce kendi tahminin, sonra açıklama. Tahmin serbest
 * metindir ve puanlanmaz; öğrenci açıklamayla kendisi karşılaştırır.
 */
export function SectionPrediction({ prediction }: { prediction: RecallEntry }) {
  const id = useId();
  const [guess, setGuess] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <aside className="ix player-predict" aria-labelledby={`${id}-q`}>
      <p className="ix-kicker">Önce tahmin et</p>
      <p id={`${id}-q`} className="ix-prompt">
        {typeset(prediction.prompt)}
      </p>
      {open ? (
        <>
          {guess.trim() && (
            <p className="player-own-answer small">
              <strong>Tahminin:</strong> {guess.trim()}
            </p>
          )}
          <p className="player-predict-answer" role="status">
            {typeset(prediction.answer)}
          </p>
        </>
      ) : (
        <div className="player-commit">
          <label htmlFor={`${id}-g`} className="small">
            Tahminin (isteğe bağlı, puanlanmaz)
          </label>
          <textarea id={`${id}-g`} rows={2} maxLength={400} value={guess} onChange={(e) => setGuess(e.target.value)} />
          <button type="button" className="secondary" onClick={() => setOpen(true)}>
            <Eye size={17} aria-hidden="true" />
            Tahminimi karşılaştır
          </button>
        </div>
      )}
    </aside>
  );
}

/**
 * Sürgülü ya da adımlı figürü olan sahnenin açılışında tek satırlık tahmin
 * çağrısı. Figür tanımı figürle aynı tembel parçadan okunur; tanım yoksa ya
 * da figür bunlardan biri değilse hiçbir şey çizilmez.
 */
export function FigurePrompt({ guideId, title }: { guideId: string; title: string }) {
  const [line, setLine] = useState<{ key: string; text: string | null } | null>(null);
  const key = `${guideId}\u0000${title}`;
  useEffect(() => {
    let live = true;
    import("../sectionFigures/registry").then(
      (m) => {
        if (live) setLine({ key, text: figurePrompt(m.sectionFigureDefinition(guideId, title)) });
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [guideId, title, key]);
  if (!line || line.key !== key || !line.text) return null;
  return (
    <p className="player-figure-prompt">
      <Lightbulb size={17} aria-hidden="true" />
      <span>{line.text}</span>
    </p>
  );
}
