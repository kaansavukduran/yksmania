import { useEffect, useRef } from "react";
import { Flame, ShieldCheck, Star } from "lucide-react";
import type { Streak } from "../domain/streak";
import { MAX_PROTECTIONS } from "../domain/streak";
import { levelOf } from "../domain/levels";
import { animate, duration, easing } from "../motion/motion";
import "./dailyPack.css";

const STATUS: Record<Streak["status"], string> = {
  new: "Bugün henüz kanıt yok · ilk yardımsız doğru seriyi başlatır",
  today: "Seri sürüyor · bugünün kanıtı kaydedildi",
  pending: "Seri sürüyor · bugün henüz kanıt yok",
  rest: "Dinlenme günü · seri bekliyor",
  broken: "Bugün henüz kanıt yok · ilk yardımsız doğru yeni seri başlatır",
};

/** Seri, koruma ve bugünkü durum. Değerler kayıtlardan türetilir. */
export function StreakBadge({ streak }: { streak: Streak }) {
  const lit = streak.status === "today";
  return (
    <div className="streak-badge" data-lit={lit}>
      <p className="streak-main">
        <Flame size={20} aria-hidden="true" className="streak-flame" />
        <strong>{streak.current} gün seri</strong>
        {streak.best > streak.current && <span className="streak-best">En iyi: {streak.best}</span>}
      </p>
      <p className="streak-status">{STATUS[streak.status]}</p>
      <p className="streak-shields">
        <span className="streak-shield-icons" aria-hidden="true">
          {Array.from({ length: MAX_PROTECTIONS }, (_, i) => (
            <ShieldCheck key={i} size={16} data-held={i < streak.protections} />
          ))}
        </span>
        <span>
          {streak.protections}/{MAX_PROTECTIONS} seri koruması
          {streak.protections < MAX_PROTECTIONS && ` · ${streak.repairsToNext} kalıcı onarımla +1`}
        </span>
      </p>
    </div>
  );
}

// The last value shown, kept only in memory: the bar animates when the total
// changed since Today was last on screen, never on a plain revisit.
let lastShownXp: number | undefined;

/** XP seviyesi ve sonraki seviyeye ilerleme. */
export function LevelMeter({ xp }: { xp: number }) {
  const level = levelOf(xp);
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const previous = lastShownXp;
    lastShownXp = xp;
    if (previous === undefined || previous === xp) return;
    const before = levelOf(previous);
    const from = before.level === level.level ? before.progress : 0;
    animate(fill.current, [{ transform: `scaleX(${from})` }, { transform: `scaleX(${level.progress})` }], {
      duration: duration.scene,
      easing: easing.out,
    });
  }, [xp, level.level, level.progress]);
  return (
    <div className="level-meter">
      <p className="level-line">
        <Star size={16} aria-hidden="true" />
        <strong>Seviye {level.level}</strong>
        <span>
          {level.into}/{level.span} XP
        </span>
      </p>
      <span
        className="level-track"
        role="progressbar"
        aria-label={`Seviye ${level.level + 1} için ilerleme`}
        aria-valuemin={0}
        aria-valuemax={level.span}
        aria-valuenow={level.into}
      >
        <span ref={fill} className="level-fill" style={{ transform: `scaleX(${level.progress})` }} />
      </span>
    </div>
  );
}
