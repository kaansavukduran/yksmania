import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Brain, SkipForward } from "lucide-react";
import { FlipCard, Feedback, type RecallRating } from "../../ui/interactive";
import type { RecallCard } from "./adapters";

/*
 * Hatırlama okuma değil geri getirmedir: öğrenci önce kısa cevabını yazar ya
 * da düşünüp “Hazırım” der, sonra kart çevrilir ve kendini değerlendirir.
 * Serbest metin puanlanmaz. Değerlendirme yalnız bu oturumun durumudur; öğrenme
 * kanıtı, XP ya da kayıt değildir.
 */
export function RetrievalCard({
  card,
  kicker = "Okuduğunu hatırla",
  onRate,
}: {
  card: RecallCard;
  kicker?: string;
  onRate?: (key: string, rating: RecallRating) => void;
}) {
  const id = useId();
  const [typed, setTyped] = useState("");
  const [committed, setCommitted] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const focusRating = useRef(false);
  useEffect(() => {
    if (!committed || !focusRating.current) return;
    focusRating.current = false;
    // Kart denetimli olarak çevrildi; odak değerlendirmeye geçer.
    requestAnimationFrame(() =>
      root.current?.querySelector<HTMLButtonElement>(".ix-flip-rating")?.focus({ preventScroll: true }),
    );
  }, [committed]);
  return (
    <div ref={root} className={`player-retrieval${committed ? " is-committed" : ""}`}>
      <FlipCard
        id={id}
        front={card.prompt}
        back={card.answer}
        labels={{ kicker: card.group ?? kicker }}
        flipped={flipped}
        onFlip={setFlipped}
        onRate={(rating) => onRate?.(card.key, rating)}
      />
      {committed ? (
        typed.trim() && (
          <p className="player-own-answer small">
            <strong>Senin cevabın:</strong> {typed.trim()}
          </p>
        )
      ) : (
        <div className="player-commit">
          <label htmlFor={`${id}-own`} className="small">
            Kısa cevabın (isteğe bağlı, puanlanmaz)
          </label>
          <textarea
            id={`${id}-own`}
            rows={2}
            maxLength={400}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
          />
          <button
            type="button"
            className="primary"
            onClick={() => {
              focusRating.current = true;
              setFlipped(true);
              setCommitted(true);
            }}
          >
            <Brain size={17} aria-hidden="true" />
            Hazırım, kartı çevir
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Kartları tek tek sorar. Her kart değerlendirildikten sonra sıradakine
 * geçilir; son karttan sonra `onDone` çağrılır.
 */
export function RecallDeck({
  cards,
  label,
  onRate,
  onDone,
}: {
  cards: readonly RecallCard[];
  label: string;
  onRate: (key: string, rating: RecallRating) => void;
  onDone: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [rated, setRated] = useState<Record<string, boolean>>({});
  const box = useRef<HTMLDivElement>(null);
  const card = cards[index];
  if (!card) return null;
  const last = index === cards.length - 1;
  function next() {
    if (last) {
      onDone();
      return;
    }
    setIndex(index + 1);
    requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("textarea, .player-commit button")?.focus());
  }
  return (
    <div className="player-deck" ref={box}>
      <p className="player-deck-count small muted" aria-live="polite">
        {label} · Kart {index + 1} / {cards.length}
      </p>
      <RetrievalCard
        key={card.key}
        card={card}
        kicker={label}
        onRate={(key, rating) => {
          setRated((value) => ({ ...value, [key]: true }));
          onRate(key, rating);
        }}
      />
      <div className="player-deck-actions">
        {rated[card.key] ? (
          <button type="button" className="primary" onClick={next}>
            {last ? "Turu bitir" : "Sıradaki kart"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="text-button" onClick={next}>
            <SkipForward size={16} aria-hidden="true" />
            {last ? "Değerlendirmeden bitir" : "Bu kartı geç"}
          </button>
        )}
      </div>
    </div>
  );
}

/** Ders sonu özeti: yalnız bu oturumdaki öz değerlendirmelerin sayısı. */
export function RoundSummary({ knew, unsure, forgot }: { knew: number; unsure: number; forgot: number }) {
  const total = knew + unsure + forgot;
  return (
    <Feedback
      tone="info"
      title="Hatırlama turu bitti."
      body={
        total
          ? `Bildim: ${knew} · Emin değilim: ${unsure} · Bilemedim: ${forgot}.`
          : "Kartları değerlendirmeden geçtin."
      }
    />
  );
}
