import { useState } from "react";
import type { ExamSession } from "../domain/examModel";
import type { AppState } from "../domain/model";
import { blankAnalysis, difficultyOutcome, errorSignals, topicGroups, topicHeat } from "../domain/examAutopsy";
import "./examAutopsy.css";

const fmt = (x: number) => x.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const pct = (x: number) => `%${Math.round(x * 100)}`;

/**
 * Deneme otopsisi: konu ısı tablosu, zorluk × sonuç, boş analizi ve hata
 * türleri. Kayıtlı denemeden türetilir; eski denemeler de aynı analizi alır.
 * Sıralama seçimi yalnız görünüm durumudur.
 */
export function ExamAutopsy({
  session,
  sessions,
  explorations,
}: {
  session: ExamSession;
  sessions: AppState["sessions"];
  explorations: AppState["explorations"];
}) {
  const [sort, setSort] = useState<"lost" | "order">("lost");
  const groups = topicGroups(topicHeat(session), sort);
  const bands = difficultyOutcome(session);
  const blanks = blankAnalysis(session, sessions);
  const errors = errorSignals(session, explorations);
  const easy = bands.find((b) => b.id === "kolay");
  const hard = bands.find((b) => b.id === "zor");
  return (
    <section className="panel exam-autopsy" aria-labelledby="exam-autopsy-title">
      <h2 id="exam-autopsy-title">Deneme otopsisi</h2>
      <div className="exam-autopsy-block">
        <div className="exam-autopsy-head">
          <h3>Konu konu doğruluk</h3>
          <div className="segmented exam-autopsy-sort" role="group" aria-label="Konu tablosu sıralaması">
            <button type="button" aria-pressed={sort === "lost"} className={sort === "lost" ? "active" : ""} onClick={() => setSort("lost")}>
              Kayıp nete göre
            </button>
            <button type="button" aria-pressed={sort === "order"} className={sort === "order" ? "active" : ""} onClick={() => setSort("order")}>
              Deneme sırasıyla
            </button>
          </div>
        </div>
        <p className="small muted">Renk koyulaştıkça doğruluk düşer. Kayıp net = yanlış × 1,25 + boş.</p>
        <div className="exam-table-wrap" tabIndex={0} role="region" aria-label="Konu doğruluk tablosu">
          <table className="exam-heat">
            <thead>
              <tr>
                <th scope="col">Konu</th>
                <th scope="col">Soru</th>
                <th scope="col">D</th>
                <th scope="col">Y</th>
                <th scope="col">B</th>
                <th scope="col">Doğruluk</th>
                <th scope="col">Kayıp net</th>
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.subjectId}>
                <tr className="exam-heat-subject">
                  <th scope="rowgroup" colSpan={6}>
                    {group.subject}
                  </th>
                  <td>{fmt(group.lost)}</td>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.key}>
                    <th scope="row">{row.topic}</th>
                    <td>{row.total}</td>
                    <td>{row.correct}</td>
                    <td>{row.wrong}</td>
                    <td>{row.blank}</td>
                    <td className="exam-heat-cell" style={{ ["--heat" as string]: String(1 - row.accuracy) }}>
                      {pct(row.accuracy)}
                    </td>
                    <td>{fmt(row.lost)}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
      <div className="exam-autopsy-block">
        <h3>Zorluk ve sonuç</h3>
        <div className="exam-table-wrap" tabIndex={0} role="region" aria-label="Zorluk ve sonuç tablosu">
          <table>
            <thead>
              <tr>
                <th scope="col">Zorluk</th>
                <th scope="col">Doğru</th>
                <th scope="col">Yanlış</th>
                <th scope="col">Boş</th>
              </tr>
            </thead>
            <tbody>
              {bands.map((band) => (
                <tr key={band.id}>
                  <th scope="row">{band.label}</th>
                  <td>{band.correct}</td>
                  <td>{band.wrong}</td>
                  <td>{band.blank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          {easy && easy.wrong + easy.blank > 0
            ? `Kolay sorulardan ${easy.wrong + easy.blank} tanesini kaçırdın (${easy.wrong} yanlış, ${easy.blank} boş); en hızlı net buradadır.`
            : easy
              ? "Kolay soruların hepsini doğru yaptın."
              : "Bu denemede kolay işaretli soru yok."}
          {hard && ` Zor sorularda ${hard.correct}/${hard.total} doğru.`}
        </p>
      </div>
      <div className="exam-autopsy-block">
        <h3>Boş bıraktıkların</h3>
        <p className="small">
          {blanks.blank === 0
            ? "Boş soru yok."
            : `${blanks.blank} boş sorunun ${blanks.attempted} tanesi daha önce çalıştığın konulardan${
                blanks.mastered ? `, ${blanks.mastered} tanesi ustalaştığın konulardan` : ""
              }.`}
          {blanks.attempted > 0 && " Bildiğin konuda boş, çoğunlukla süre ya da özgüven işaretidir."}
        </p>
        {blanks.topics.length > 0 && <p className="small muted">Çalışılmış konular: {blanks.topics.slice(0, 6).join(", ")}</p>}
      </div>
      <div className="exam-autopsy-block">
        <h3>Hata türleri</h3>
        {errors.wrong === 0 ? (
          <p className="small muted">Bu denemede yanlış yok.</p>
        ) : (
          <ul className="exam-error-types">
            {errors.fastWrong !== null && (
              <li>
                <strong>{errors.fastWrong}</strong> hızlı yanlış: soru başı payın üçte birinden kısa sürede. Dikkat hatası olabilir.
              </li>
            )}
            {errors.slowWrong !== null && (
              <li>
                <strong>{errors.slowWrong}</strong> yavaş yanlış: payın 1,5 katından uzun sürede. Yöntem ya da bilgi eksiği olabilir.
              </li>
            )}
            {errors.tags.map((tag) => (
              <li key={tag.id}>
                <strong>{tag.count}</strong> {tag.label} (senin etiketin)
              </li>
            ))}
            <li>
              <strong>{errors.untagged}</strong> yanlışın nedeni seçilmedi. Onarım kuyruğuna alınca Yanlışlarım'da etiketleyebilirsin.
            </li>
          </ul>
        )}
        {errors.fastWrong === null && errors.wrong > 0 && (
          <p className="small muted">Bu kayıtta soru başına süre yok; hızlı ve yavaş yanlış ayrımı yapılamaz.</p>
        )}
        <p className="small muted">Cevap değişiklikleri kaydedilmediği için doğrudan yanlışa dönen yanıtlar ayrıca gösterilmez.</p>
      </div>
    </section>
  );
}
