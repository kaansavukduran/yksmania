import { useEffect, useRef, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, XCircle } from "lucide-react";
import "./ix.css";

export type FeedbackTone = "correct" | "wrong" | "partial" | "info";

export type FeedbackProps = {
  tone: FeedbackTone;
  /** Kısa sonuç cümlesi: "Doğru.", "Yanlış: doğru cevap C." */
  title: string;
  /** Açıklama paragrafları. */
  body?: string | readonly string[];
  /** Bileşenlerin kendi eklediği ek içerik (örneğin bir düğme). */
  children?: ReactNode;
  id?: string;
  /**
   * Bandı göründüğü anda odaklar. Onay düğmesi ekrandan kalktığında klavye
   * odağı sayfanın başına düşmesin diye kullanılır.
   */
  focusOnMount?: boolean;
};

const ICON = { correct: CheckCircle2, wrong: XCircle, partial: AlertCircle, info: Info } as const;

/**
 * Sonuç bandı. Anlam simge, başlık metni ve kenar rengiyle birlikte verilir;
 * role="status" ile ekran okuyucuya bir kez okunur.
 */
export function Feedback({ tone, title, body, children, id, focusOnMount }: FeedbackProps) {
  const Icon = ICON[tone];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (focusOnMount) ref.current?.focus({ preventScroll: false });
  }, [focusOnMount]);
  const paragraphs = body === undefined ? [] : typeof body === "string" ? [body] : body;
  return (
    <div ref={ref} id={id} className={`ix-feedback is-${tone}`} role="status" tabIndex={focusOnMount ? -1 : undefined}>
      <Icon size={20} aria-hidden="true" />
      <span className="ix-feedback-title">{title}</span>
      {(paragraphs.length > 0 || children) && (
        <div className="ix-feedback-body">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {children}
        </div>
      )}
    </div>
  );
}
