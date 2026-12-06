import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Ban, Clock, ListChecks, Timer } from "lucide-react";
import type { StrictPlan } from "../domain/examStrict";
import "./examStrict.css";

const minutes = (seconds: number) => {
  const m = Math.floor(seconds / 60),
    s = seconds % 60;
  return `${m} dakika${s ? ` ${s} saniye` : ""}`;
};

/**
 * Sınav modu başlangıç onayı: süre, bölüm bölüm soru sayısı, yeni ve daha
 * önce görülmüş soru sayısı ve kurallar. Başlat'a basılmadan hiçbir şey
 * kaydedilmez.
 */
export function ExamStrictStart({
  title,
  plan,
  busy,
  error,
  onStart,
  onCancel,
}: {
  title: string;
  plan: StrictPlan;
  busy: boolean;
  error: string;
  onStart: () => void;
  onCancel: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: false });
  }, []);
  const total = plan.items.length;
  return (
    <section className="exam-strict-start" aria-labelledby="exam-strict-title">
      <button className="text-button back-link" onClick={onCancel} disabled={busy}>
        <ArrowLeft size={17} aria-hidden="true" />
        Sınavlara dön
      </button>
      <header className="page-heading">
        <div>
          <span className="eyebrow">Sınav modu · gerçek sınav provası</span>
          <h1 id="exam-strict-title" ref={heading} tabIndex={-1}>
            {title}
          </h1>
          <p className="exam-strict-facts">
            <span>
              <ListChecks size={18} aria-hidden="true" />
              {total} soru
            </span>
            <span>
              <Timer size={18} aria-hidden="true" />
              {minutes(plan.durationSeconds)}
            </span>
          </p>
        </div>
      </header>
      <div className="exam-strict-grid">
        <section className="panel exam-strict-sections" aria-labelledby="exam-strict-dist">
          <h2 id="exam-strict-dist">Bölümler ve sorular</h2>
          <div className="exam-table-wrap" tabIndex={0} role="region" aria-label="Sınav modu soru dağılımı">
            <table>
              <thead>
                <tr>
                  <th scope="col">Bölüm</th>
                  <th scope="col">Soru</th>
                  <th scope="col">Yeni</th>
                  <th scope="col">Görülmüş</th>
                </tr>
              </thead>
              {plan.blocks.map((block) => (
                <tbody key={block.id}>
                  {plan.blocks.length > 1 && (
                    <tr className="exam-strict-block">
                      <th scope="rowgroup" colSpan={4}>
                        {block.label} · {block.count} soru
                      </th>
                    </tr>
                  )}
                  {block.sections.map((section) => (
                    <tr key={section.label}>
                      <th scope="row">{section.label}</th>
                      <td>
                        {section.count}
                        {section.count < section.wanted && <span className="exam-strict-short"> / {section.wanted}</span>}
                      </td>
                      <td>{section.fresh}</td>
                      <td>{section.seen}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr>
                  <th scope="row">Toplam</th>
                  <td>{total}</td>
                  <td>{plan.fresh}</td>
                  <td>{plan.seen}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="exam-strict-honesty" role="note">
            {plan.seen === 0
              ? `${total} sorunun hepsi daha önce hiç görmediğin sorulardan seçildi.`
              : `${total} sorunun ${plan.fresh} tanesi yeni, ${plan.seen} tanesi daha önce gördüğün sorulardan; görülmüşlerden en uzun süredir görmediklerin seçildi. Görülmüş sorular neti olduğundan yüksek gösterebilir.`}
          </p>
          {plan.reusedSections.length > 0 && (
            <p className="small muted">
              Bankada tam bir görülmemiş set olmayan bölümler: {plan.reusedSections.join(", ")}.
            </p>
          )}
          {plan.shortSections.length > 0 && (
            <p className="small muted">
              Resmî soru sayısına ulaşmayan bölümler: {plan.shortSections.join(", ")}. Süre soru sayısına göre ölçeklendi.
              Sonuç bir YKS puanı veya sıralama tahmini değildir.
            </p>
          )}
        </section>
        <section className="panel exam-strict-rules" aria-labelledby="exam-strict-rules-title">
          <h2 id="exam-strict-rules-title">Kurallar</h2>
          <ul>
            <li>
              <Ban size={17} aria-hidden="true" />
              <span>İpucu, çözüm ve doğru-yanlış bilgisi sınav bitene kadar kapalı.</span>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <span>Süre duraklatılamaz. Uygulamayı kapatsan da süre işler; süre dolunca kâğıdın otomatik teslim edilir.</span>
            </li>
            <li>
              <ListChecks size={17} aria-hidden="true" />
              <span>Yanıtını değiştirebilir, boş bırakabilir, soruyu işaretleyip sonra dönebilirsin. Yanlış, doğrunun dörtte birini götürür.</span>
            </li>
          </ul>
          <p className="small muted">
            Sonuç yardımsız kanıt olarak kaydedilir. Öğrenme denemesi ise ipucu ve çözümle, süre dolsa da açık kalır.
          </p>
          {error && (
            <p role="alert" className="exam-error">
              {error}
            </p>
          )}
          <div className="exam-dialog-actions">
            <button className="secondary" onClick={onCancel} disabled={busy}>
              Vazgeç
            </button>
            <button className="primary" onClick={onStart} disabled={busy}>
              Sınavı başlat <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
