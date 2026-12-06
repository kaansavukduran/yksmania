import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useApp } from "../store";
import { subjectById } from "../domain/content";
import {
  completionDate,
  completionDates,
  setTopicCompletion,
  studyPlan,
  studyTopics,
  topicResults,
  type StudyMode,
} from "../domain/studyPlan";
import type { Session } from "../domain/model";
import { repeatName } from "../domain/learningReviews";
import { reviewStages } from "../domain/model";
import { independentCorrect, addDays, formatDate } from "../domain/scheduler";
import { dateTR } from "./DateInput";
import { THEORY_DEADLINE } from "../domain/model";
import { capacityPlan, dailyPack } from "../domain/planCapacity";
import { manualTheoryBacklog } from "../domain/todayPack";

const VISIBLE_PENDING = 3;
const longDate = (day: string) =>
  formatDate(day, "tr", { day: "numeric", month: "long", year: "numeric" });

/**
 * Dürüst hız (F6): kapasite planını öğrenci diliyle söyler. Hedefe bu günlük
 * dakikayla yetişilip yetişilmediğini, yetişilmiyorsa iki seçeneği (gereken
 * dakika ya da bu hızla ulaşılan tarih) verir. Kaçırılan gün borç olmaz.
 */
export function PlanPace({ navigate }: { navigate: (route: string) => void }) {
  const { state, today } = useApp();
  const capacity = useMemo(
    () => capacityPlan(state, today),
    [state.topicProgress, state.sessions, state.reviews, state.theoryReviewCompletions, state.examSessions, state.settings, today],
  );
  const backlog = useMemo(
    () => manualTheoryBacklog(state, dailyPack(state, today), today),
    [state.topicProgress, state.sessions, state.reviews, state.theoryReviewCompletions, state.examSessions, state.settings, today],
  );
  const minutes = capacity.dailyMinutes;
  const finish = capacity.finishDate ? longDate(capacity.finishDate) : null;
  const deadline = longDate(capacity.deadline);
  const dateEditable = state.settings.examDate < THEORY_DEADLINE;
  const minutesLink = (
    <button className="text-button" onClick={() => navigate("/calendar")}>
      Günlük dakikayı değiştir
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
  return (
    <div className="panel plan-pace">
      {capacity.status === "on-track" ? (
        <p>
          <strong>Günde {minutes} dakikayla hedefe yetişiyorsun.</strong> Bu
          hızla son yeni konuya {finish} civarında başlarsın. Hedef: {deadline}.
        </p>
      ) : capacity.status === "over-capacity" &&
        capacity.requiredDailyMinutes === null ? (
        <>
          <p>
            <strong>
              {finish
                ? `Günde ${minutes} dakikayla son yeni konuya ${finish} civarında başlarsın.`
                : `Günde ${minutes} dakikayla plandaki bütün konular iki yıldan uzun sürer.`}
            </strong>{" "}
            {deadline} hedefi bu konu sayısı için dar kalıyor. Günlük süreyi
            artırmak bitişi öne çeker; hedef tarihi sınav tarihine göre
            ayarlamak da bir seçenek.
          </p>
          {minutesLink}
        </>
      ) : capacity.status === "over-capacity" ? (
        <>
          <p>
            <strong>
              Günde {minutes} dakika, {deadline} hedefine yetmiyor.
            </strong>{" "}
            İki dürüst seçenek var:
          </p>
          <ul className="plan-pace-options">
            <li>
              Günde en az {capacity.requiredDailyMinutes} dakika ayırmak.
              {minutesLink}
            </li>
            <li>
              {finish
                ? `Günde ${minutes} dakikayla devam edip son yeni konuya ${finish} civarında başlamak.`
                : `Günde ${minutes} dakikayla devam etmek; plandaki bütün konular iki yıldan uzun sürer.`}
              {dateEditable && (
                <button className="text-button" onClick={() => navigate("/settings")}>
                  Hedef tarihi değiştir
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </li>
          </ul>
        </>
      ) : capacity.status === "overdue" ? (
        <p>
          {finish
            ? `Hedef tarih geçti. Günde ${minutes} dakikayla son yeni konuya ${finish} civarında başlarsın.`
            : `Hedef tarih geçti. Günde ${minutes} dakikayla plandaki bütün konular iki yıldan uzun sürüyor.`}
        </p>
      ) : capacity.status === "unavailable" ? (
        <p>
          Uygun gün yok. Takvim’den müsait günlerini düzenle.{" "}
          <button className="text-button" onClick={() => navigate("/calendar")}>
            Takvimi aç
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </p>
      ) : (
        <p>{capacity.message}</p>
      )}
      {backlog > 0 && (
        <p className="plan-pace-backlog">
          Elle işaretlediğin eski konulardan {backlog} konu tekrarı bekliyor ve
          bugünün süresini dolduruyor; bu yüzden yeni konu bugün başlamıyor.
          Tekrarları sırayla yap ya da gerçekten çalışmadığın konuların
          işaretini geri al.{" "}
          <button className="text-button" onClick={() => navigate("/calendar")}>
            Tekrarları takvimde gör
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </p>
      )}
      {capacity.status !== "complete" && (
        <p className="small muted">
          Kaçırılan gün sonraki günlere yığılmaz; plan her gün bugünden yeniden
          kurulur.
        </p>
      )}
    </div>
  );
}

export function TopicCompletion({
  id,
  mode,
  compact = false,
}: {
  id: string;
  mode: StudyMode;
  compact?: boolean;
}) {
  const { state, commit, toast } = useApp();
  const [busy, setBusy] = useState(false);
  const anchor = completionDate(state, id, mode);
  const done = !!anchor;
  const auto = completionDate({ ...state, topicProgress: {} }, id, mode);
  const toggle = async () => {
    if (busy || auto) return;
    setBusy(true);
    try {
      await commit((s) => setTopicCompletion(s, id, mode, !done));
    } catch {
      toast(
        "Çalışma kaydı kaydedilemedi. Önceki durum korundu; tekrar deneyebilirsin.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className={compact ? "topic-completion compact" : "topic-completion"}>
      <button
        className={done ? "secondary completed-topic" : "secondary"}
        aria-pressed={done}
        disabled={busy || !!auto}
        onClick={() => {
          void toggle();
        }}
      >
        {done && <Check size={18} />}
        {busy
          ? "Kaydediliyor…"
          : auto
            ? "Soru oturumuyla kaydedildi"
            : done
              ? "Çalışma kaydını geri al"
              : mode === "theory"
                ? "Konuyu çalıştım"
                : "Kaynağımdaki soruları çalıştım"}
      </button>
      {!compact && (
        <p className="small muted">
          {auto
            ? "Bu kayıt tamamlanmış soru oturumuna bağlıdır. Oturumu sonuç ekranından geri alabilirsin."
            : "Kendi çalışma bildirimin planı ve yüzdeleri günceller. Doğru cevap, ustalık veya XP kaydı oluşturmaz."}
        </p>
      )}
      {!compact && mode === "theory" && anchor && (
        <p className="small topic-repeat-targets">
          İlk çalışma 1. gün.{" "}
          {reviewStages.map((stage) => (
            <span key={stage}>
              {repeatName(stage)} ({stage}. gün):{" "}
              {dateTR(addDays(anchor, stage - 1))}{" "}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

function PlannedTopicRow({
  topic,
  mode,
  completedDate,
  scheduledDate,
  result,
  detailed = false,
  hidden = false,
  navigate,
}: {
  hidden?: boolean;
  topic: (typeof studyTopics)[number];
  mode: StudyMode;
  completedDate?: string;
  scheduledDate?: string | null;
  result?: Session;
  detailed?: boolean;
  navigate: (route: string) => void;
}) {
  const subject = subjectById(topic.subjectId);
  const correct =
    result?.responses.filter((response) => response.correct).length ?? 0;
  const assisted =
    result?.responses.filter((response) => response.assisted).length ?? 0;
  return (
    <li
      className={completedDate ? "planned-topic is-complete" : "planned-topic"}
      hidden={hidden}
    >
      <button
        className="ready-topic"
        onClick={() => navigate(`/topic?id=${topic.id}&mode=${mode}`)}
      >
        <span>
          <small>
            {topic.order}. konu · {subject?.exam} {subject?.name.tr}
          </small>
          <strong>{topic.title}</strong>
          <small
            className={completedDate ? "topic-state completed" : "topic-state"}
          >
            {completedDate ? (
              <>
                <Check size={15} aria-hidden="true" />
                {mode === "theory" ? "Konu tamamlandı" : "Sorular tamamlandı"}
              </>
            ) : mode === "theory" && result ? (
              "Konu henüz işaretlenmedi"
            ) : (
              "Çalışılacak"
            )}
          </small>
          {result && (
            <>
              <span className="topic-score">
                Son sonuç: {result.responses.length} soruda {correct} doğru ·{" "}
                {result.responses.length - correct} yanlış
              </span>
              {assisted > 0 && (
                <small>
                  {independentCorrect(result)} bağımsız doğru · {assisted}{" "}
                  soruda ipucu kullanıldı
                </small>
              )}
              <small>Soru tarihi: {dateTR(result.date)}</small>
            </>
          )}
          {mode === "questions" && completedDate && !result && (
            <small>Kendi kaynağında çalışıldı; soru sonucu kaydedilmedi.</small>
          )}
          {detailed && (
            <small>
              {completedDate
                ? `Çalışıldı: ${dateTR(completedDate)}`
                : scheduledDate
                  ? dateTR(scheduledDate)
                  : "Tarih atanamadı"}
            </small>
          )}
        </span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      {(result || (!detailed && mode === "theory" && completedDate)) && (
        <div className="planned-topic-actions">
          {result && (
            <button
              className="text-button"
              onClick={() =>
                navigate(`/result?id=${encodeURIComponent(result.id)}`)
              }
            >
              Sonucu gör
            </button>
          )}
          {!detailed && mode === "theory" && (
            <TopicCompletion id={topic.id} mode="theory" compact />
          )}
        </div>
      )}
    </li>
  );
}

export function DailyStudyPlans({
  navigate,
}: {
  navigate: (route: string) => void;
}) {
  const { state, today } = useApp();
  const [expanded, setExpanded] = useState({ theory: false, questions: false });
  // Only the next three pending topics show by default; work touched today
  // always stays visible. The rest of the list opens on request.
  const [more, setMore] = useState({ theory: false, questions: false });
  const results = useMemo(() => topicResults(state), [state.sessions]);
  const plans = useMemo(
    () => [
      studyPlan(state, "theory", today),
      studyPlan(state, "questions", today),
    ],
    [state.topicProgress, state.sessions, state.settings, today],
  );
  return (
    <section className="daily-study-plans" aria-label="Bugünün çalışma yolu">
      <h2>Bugünün çalışma yolu</h2>
      <PlanPace navigate={navigate} />
      <div className="daily-plan-grid">
        {plans.map((plan) => {
          const completed = completionDates(state, plan.mode);
          const scheduled = new Map(
            plan.scheduled.map((v) => [v.topic.id, v.day]),
          );
          const pendingToday = new Set(plan.items.map(({ topic }) => topic.id));
          const touched = (id: string) =>
            completed.get(id) === today || results.get(id)?.date === today;
          const dailyTopics = studyTopics.filter(
            (topic) => pendingToday.has(topic.id) || touched(topic.id),
          );
          let pendingSeen = 0;
          const folded = new Set(
            dailyTopics
              .filter((topic) => !touched(topic.id) && pendingSeen++ >= VISIBLE_PENDING)
              .map((topic) => topic.id),
          );
          const listId = `planned-topics-${plan.mode}`;
          return (
            <section
              className="panel daily-plan"
              key={plan.mode}
              aria-label={plan.mode === "theory" ? "Konu planı" : "Soru planı"}
            >
              <div className="section-heading">
                <h3>{plan.mode === "theory" ? "Konu anlatımı" : "Sorular"}</h3>
                <span className="small muted">
                  Hedef: {dateTR(plan.deadline)}
                </span>
              </div>
              <progress
                aria-label={
                  plan.mode === "theory"
                    ? "Çalışılmış konular"
                    : "Soru çalışılmış konular"
                }
                value={plan.done}
                max={plan.total}
              />
              <p className="plan-equation">
                <strong>{plan.remaining}</strong> kalan konu ·{" "}
                <strong>{plan.days}</strong> uygun gün
              </p>
              <p className="small muted">
                {plan.done}/{plan.total} konu çalışıldı.
              </p>
              {plan.status === "complete" ? (
                <p className="plan-status">Bu çalışma listesini tamamladın.</p>
              ) : plan.status === "overdue" ? (
                <p className="plan-status" role="status">
                  {plan.mode === "theory"
                    ? "28/02/2027 konu bitirme hedefi geçti; kalan konuları serbestçe çalışmaya devam edebilirsin."
                    : "Hedef tarihi geçti; kalan soruları serbestçe çalışabilir, sınav tarihini Ayarlar’dan değiştirebilirsin."}
                </p>
              ) : plan.status === "unavailable" ? (
                <p className="plan-status" role="status">
                  Hedefe kadar uygun gün yok. Takvim’den müsait günlerini
                  düzenle.
                </p>
              ) : plan.closed ? (
                <p className="plan-status">
                  Bugün müsait değil olarak seçildi; bu güne yeni konu atanmadı.
                </p>
              ) : (
                <>
                  <p className="plan-today-target">
                    Sıradaki <strong>{plan.target} konu</strong> · bugün{" "}
                    {plan.doneToday} tamamlandı
                  </p>
                </>
              )}
              {dailyTopics.length > 0 && (
                <ol className="planned-topics" id={listId} aria-label="Bugünün konuları">
                  {dailyTopics.map((topic) => (
                    <PlannedTopicRow
                      key={topic.id}
                      topic={topic}
                      mode={plan.mode}
                      completedDate={completed.get(topic.id)}
                      result={results.get(topic.id)}
                      hidden={!more[plan.mode] && folded.has(topic.id)}
                      navigate={navigate}
                    />
                  ))}
                </ol>
              )}
              {folded.size > 0 && (
                <button
                  type="button"
                  className="text-button plan-more"
                  aria-expanded={more[plan.mode]}
                  aria-controls={listId}
                  onClick={() =>
                    setMore((v) => ({ ...v, [plan.mode]: !v[plan.mode] }))
                  }
                >
                  {more[plan.mode]
                    ? "Daha az göster"
                    : `Sıradaki ${folded.size} konuyu da göster`}
                </button>
              )}
              <details
                className="plan-full-order"
                onToggle={(e) => {
                  const opened = e.currentTarget.open;
                  setExpanded((v) => ({ ...v, [plan.mode]: opened }));
                }}
              >
                <summary>Tüm çalışma sırası ve tarihler ({plan.total})</summary>
                {expanded[plan.mode] && (
                  <ol className="planned-topics">
                    {studyTopics.map((topic) => (
                      <PlannedTopicRow
                        key={topic.id}
                        topic={topic}
                        mode={plan.mode}
                        completedDate={completed.get(topic.id)}
                        scheduledDate={scheduled.get(topic.id)}
                        result={results.get(topic.id)}
                        detailed
                        navigate={navigate}
                      />
                    ))}
                  </ol>
                )}
              </details>
            </section>
          );
        })}
      </div>
    </section>
  );
}
