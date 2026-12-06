import { useId, useState } from "react";
import { CircleCheck, CircleHelp, CircleX, Repeat2 } from "lucide-react";
import "./ix.css";
import "./FlipCard.css";

export type RecallRating = "knew" | "unsure" | "forgot";

export type FlipCardLabels = {
  kicker: string;
  flip: string;
  flipBack: string;
  front: string;
  back: string;
  rateLegend: string;
  knew: string;
  unsure: string;
  forgot: string;
  /** `{rating}` ile. */
  rated: string;
};

export const flipCardLabels: FlipCardLabels = {
  kicker: "Hatırla",
  flip: "Kartı çevir",
  flipBack: "Ön yüze dön",
  front: "Soru",
  back: "Cevap",
  rateLegend: "Ne kadar hatırladın?",
  knew: "Bildim",
  unsure: "Emin değilim",
  forgot: "Bilemedim",
  rated: "Değerlendirmen: {rating}.",
};

export type FlipCardProps = {
  front: string;
  back: string;
  /** Ön yüzde küçük ipucu. */
  hint?: string;
  labels?: Partial<FlipCardLabels>;
  id?: string;
  /** Her değerlendirmede çağrılır. Kayıt yazmaz; kanıt olup olmadığına çağıran karar verir. */
  onRate?: (rating: RecallRating) => void;
  onFlip?: (flipped: boolean) => void;
  /** Denetimsiz kullanımda ilk yüz: true ise kart cevap yüzüyle açılır. */
  defaultFlipped?: boolean;
  /**
   * Denetimli kullanım: verilirse görünen yüzü çağıran belirler, çevirme
   * düğmesi yalnız `onFlip` çağırır. Değişiklik aynı geçişle çevrilir.
   */
  flipped?: boolean;
};

const RATINGS: { key: RecallRating; Icon: typeof CircleCheck }[] = [
  { key: "knew", Icon: CircleCheck },
  { key: "unsure", Icon: CircleHelp },
  { key: "forgot", Icon: CircleX },
];

/**
 * Çevrilen hatırlama kartı ve öz değerlendirme. İki yüz aynı ızgara hücresinde
 * durur, kart yüksekliği değişmez; görünmeyen yüz erişilebilirlik ağacından çıkar.
 */
export function FlipCard({ front, back, hint, labels, id, onRate, onFlip, defaultFlipped = false, flipped: controlled }: FlipCardProps) {
  const L = { ...flipCardLabels, ...labels };
  const auto = useId();
  const base = id ?? auto;
  const [own, setOwn] = useState(defaultFlipped);
  const flipped = controlled ?? own;
  const [rating, setRating] = useState<RecallRating | null>(null);

  function flip() {
    const next = !flipped;
    if (controlled === undefined) setOwn(next);
    onFlip?.(next);
  }

  return (
    <section className="ix ix-flip" aria-labelledby={`${base}-k ${base}-f`}>
      <p id={`${base}-k`} className="ix-kicker">
        {L.kicker}
      </p>
      <div className={`ix-flip-card${flipped ? " is-flipped" : ""}`}>
        <div className="ix-flip-face ix-flip-front" aria-hidden={flipped} inert={flipped}>
          <span className="ix-flip-side">{L.front}</span>
          <p id={`${base}-f`} className="ix-flip-text">
            {front}
          </p>
          {hint && <p className="ix-help">{hint}</p>}
        </div>
        <div className="ix-flip-face ix-flip-back" aria-hidden={!flipped} inert={!flipped} aria-live="polite">
          <span className="ix-flip-side">{L.back}</span>
          <p className="ix-flip-text">{back}</p>
        </div>
      </div>
      <div className="ix-actions">
        <button type="button" className="secondary" aria-expanded={flipped} onClick={flip}>
          <Repeat2 size={16} aria-hidden="true" />
          {flipped ? L.flipBack : L.flip}
        </button>
      </div>
      {flipped && (
        <fieldset className="ix-flip-rate ix-reveal">
          <legend>{L.rateLegend}</legend>
          <div className="ix-flip-ratings">
            {RATINGS.map(({ key, Icon }) => (
              <button
                key={key}
                type="button"
                className={`ix-option ix-flip-rating is-${key}${rating === key ? " is-chosen" : ""}`}
                aria-pressed={rating === key}
                onClick={() => {
                  setRating(key);
                  onRate?.(key);
                }}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="ix-option-text">{L[key]}</span>
              </button>
            ))}
          </div>
          {rating && (
            <p className="ix-help" role="status">
              {L.rated.replace("{rating}", L[rating])}
            </p>
          )}
        </fieldset>
      )}
    </section>
  );
}
