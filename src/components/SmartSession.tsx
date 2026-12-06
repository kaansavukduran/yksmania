import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { useApp } from "../store";
import { beginExam } from "../domain/exams";
import { openMistakeIds, smartSessionSpec, SMART_QUESTIONS, type SmartMinutes } from "../domain/smartSession";
import { localDate } from "../domain/scheduler";
import { weakestTopics, type WeakReason } from "../domain/mastery";
import { lessonTopic } from "../domain/studyPlan";
import type { AppState } from "../domain/model";
import "./smartSession.css";

/*
 * Bugün ekranında tek tıkla oturum: 15/30/60 dk karma pratik ya da düşük
 * enerjili günler için 5 dk kurtarma. Oturum öğrenme denemesi olarak açılır;
 * kendisi kanıt üretmez, yalnız yardımsız cevaplar sayılır.
 *
 * F4: seçim ustalığa bağlıdır (smartSessionSpec). Her sorunun neden
 * seçildiği tek kısa satırla, konu adı verilmeden gösterilir (karma
 * pratikte konu etiketi gizli kalır). Sorular Sınavlar ekranında çözülür;
 * cevap geri bildirimi orada aynen kalır.
 */
export type SmartReason = "open-mistake" | "fading" | "confident-wrong" | "low-accuracy" | "not-independent" | "mix";
export const SMART_REASON_LABEL: Record<SmartReason, string> = {
  "open-mistake": "Açık hata: daha önce kaçırdığın soru",
  fading: "Solan konu: tekrarının günü geçti",
  "confident-wrong": "Zayıf konu: emin olup kaçırdığın sorular var",
  "low-accuracy": "Zayıf konu: son cevaplarda yardımsız doğru az",
  "not-independent": "Zayıf konu: henüz yardımsız oturmadı",
  mix: "Karışım: dersler arası pekiştirme",
};
const WEAK_ORDER: WeakReason[] = ["fading", "confident-wrong", "low-accuracy", "not-independent"];

/** Her soru için tek neden: önce açık hata, sonra konunun ustalık nedenleri. */
export function smartReasons(
  state: AppState,
  items: readonly { id: string; lessonId: string }[],
  day: string,
): SmartReason[] {
  const mistakes = new Set(openMistakeIds(state));
  const weak = new Map(weakestTopics(state, day, Number.MAX_SAFE_INTEGER).map((w) => [w.topicId, w.reasons]));
  return items.map((item) => {
    if (mistakes.has(item.id)) return "open-mistake";
    const reasons = weak.get(lessonTopic[item.lessonId] ?? "") ?? [];
    return (WEAK_ORDER.find((r) => reasons.includes(r)) as SmartReason | undefined) ?? "mix";
  });
}

export function SmartSession({ navigate }: { navigate: (r: string) => void }) {
  const { state, commit, toast, today } = useApp();
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const blocked = !!state.examDraft;
  const running = state.examDraft && /:smart-/.test(state.examDraft.id) ? state.examDraft : undefined;
  // Yalnız açılınca hesaplanır: koşan akıllı oturumun soruları, yoksa 15 dk seçiminin önizlemesi.
  const why = useMemo(() => {
    if (!open) return undefined;
    const items = running?.items ?? smartSessionSpec(state, 15, today)?.items ?? [];
    return { running: !!running, reasons: smartReasons(state, items, today) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, running?.id, state.sessions, state.reviews, state.examSessions, state.topicProgress, today]);
  async function start(m: SmartMinutes) {
    const spec = smartSessionSpec(state, m, localDate());
    if (!spec) return toast("Bu oturum için uygun soru bulunamadı.");
    setBusy(true);
    try {
      await commit((s) => beginExam(s, spec, Date.now(), "learning"));
      navigate("/exams");
    } catch {
      toast("Oturum başlatılamadı. Kayıtların korundu; yeniden dene.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="panel smart-session" aria-labelledby="smart-heading">
      <h2 id="smart-heading">
        <Zap size={18} aria-hidden="true" /> Akıllı oturum
      </h2>
      <p className="small muted">
        Süreni seç: önce açık hataların, sonra zayıf ve solmaya başlayan konularından dersleri karıştıran sorular gelir; konu etiketi
        soru sırasında gizlidir. Enerjin düşükse 5 dakikalık kurtarma turuyla yalnız 3 kolay soru çöz.
      </p>
      <div className="smart-buttons" role="group" aria-label="Oturum süresi">
        <button type="button" className="secondary" disabled={blocked || busy} onClick={() => void start(5)}>
          5 dk kurtarma · {SMART_QUESTIONS[5]} soru
        </button>
        {([15, 30, 60] as const).map((m) => (
          <button type="button" key={m} className="primary" disabled={blocked || busy} onClick={() => void start(m)}>
            {m} dk · {SMART_QUESTIONS[m]} soru
          </button>
        ))}
      </div>
      {blocked && <p className="small muted">Önce devam eden denemeyi bitir ya da Sınavlar’dan sürdür.</p>}
      {(running || !blocked) && (
        <details className="smart-why" onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>{running ? "Bu oturumdaki sorular neden seçildi" : "Sorular neden seçiliyor"}</summary>
          {why && (
            <>
              {!why.running && <p className="small muted">15 dakikalık oturum bugün şu sırayla gelir:</p>}
              {why.reasons.length ? (
                <ol className="smart-why-list">
                  {why.reasons.map((r, i) => (
                    <li key={i}>
                      <span className="muted">Soru {i + 1}:</span> {SMART_REASON_LABEL[r]}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="small muted">Henüz uygun soru yok.</p>
              )}
            </>
          )}
        </details>
      )}
    </section>
  );
}
