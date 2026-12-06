import { useEffect, useRef } from "react";
import { useApp } from "../store";
import { finishExam, isStrictExam } from "../domain/exams";

/*
 * Sahibin kararı (21 Kasım 2026): resmî süre dolsa da öğrenme denemesi
 * otomatik bitmez; yalnız öğrenci "Denemeyi bitir" dediğinde kaydedilir. Bu
 * izleyici o denemelere dokunmaz.
 *
 * Tek istisna öğrencinin açıkça seçtiği sınav modudur (isStrictExam): orada
 * süre bağlayıcıdır. Mutlak bitiş anında, öğrenci hangi ekranda olursa olsun
 * kâğıt teslim edilir. Uygulama kapalıyken süre dolduysa açılışta hemen,
 * bitiş anı resmî süre olarak teslim edilir. Ekran tiki kayıt yazmaz.
 */
export function ExamDeadlineWatcher() {
  const app = useApp();
  const draft = app.state?.examDraft;
  const strict = !!draft && isStrictExam(draft);
  const id = draft?.id;
  const deadline = draft?.deadline;
  const latest = useRef(app);
  latest.current = app;
  useEffect(() => {
    if (!strict || !id || deadline === undefined) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let done = false;
    const submit = () => {
      if (done) return;
      done = true;
      const { commit, toast } = latest.current;
      void commit((s) => (s.examDraft?.id === id ? finishExam(s, id, deadline) : s))
        .then(() => toast?.("Sınav süresi doldu. Yanıtların teslim edildi; sonucun Sınavlar'da."))
        .catch(() => {
          done = false;
        });
    };
    const arm = () => {
      clearTimeout(timer);
      const wait = deadline - Date.now();
      if (wait <= 0) submit();
      // Uzun süreler tarayıcı sınırını aşmasın diye en çok bir dakikada bir yeniden kurulur.
      else timer = setTimeout(arm, Math.min(wait, 60_000));
    };
    arm();
    window.addEventListener("focus", arm);
    document.addEventListener("visibilitychange", arm);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", arm);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [strict, id, deadline]);
  return null;
}
