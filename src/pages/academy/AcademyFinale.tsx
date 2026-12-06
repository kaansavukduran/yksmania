import { useEffect, useId, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Aion, type AionCue } from "../../components/Aion";
import { useApp } from "../../store";
import { academyEpisodeHref } from "../../learning/academyJourney";
import { finaleQuestions, regionProgress, type RoadRegion } from "../../learning/academyRoad";
import { SectionFigureView } from "../../learning/sectionFigures/figureKit";
import { MicroQuiz, type MicroQuizResult } from "../../ui/interactive";
import { describeCourse, questionsHref } from "./course";

/**
 * Bölge sınavı: bölgenin kendi bölüm görevlerinden beş soru, tek seferde ve
 * tekrar hakkı olmadan. Hiçbir şey kaydedilmez; puan, XP ya da ustalık
 * kanıtı oluşmaz. Gerçek alıştırma için klasik soru setine yönlendirir.
 */
export function AcademyFinale({ region }: { region: RoadRegion }) {
  const { state } = useApp();
  const progress = regionProgress(region, state.explorations);
  const questions = finaleQuestions(region);
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<(MicroQuizResult | undefined)[]>([]);
  const [cue, setCue] = useState<AionCue>({ action: "wave", token: 1 });
  const tableCaption = useId();
  const finished = questions.length > 0 && questions.every((_, index) => results[index]);
  const missed = questions.filter((_, index) => results[index] && !results[index]!.correct);
  const weakest = missed[0] ?? questions[0];
  const topic = weakest ? describeCourse(weakest.episode).topic : undefined;

  const allCorrect = finished && missed.length === 0;
  useEffect(() => {
    if (!finished) return;
    setCue((value) => ({ action: allCorrect ? "happy" : "think", token: value.token + 1 }));
  }, [finished, allCorrect]);

  function record(index: number, result: MicroQuizResult) {
    setResults((current) => {
      const next = [...current];
      next[index] = result;
      return next;
    });
  }

  return (
    <>
      <a href="#/academy" className="back-link academy-back">
        Hikâye haritası
      </a>
      <header className="academy-hero panel">
        <div>
          <p className="small muted">
            {region.title} · {region.place}
          </p>
          <h1>Bölge sınavı · {region.place}</h1>
          <p>{region.stake}</p>
          <p>
            Bu, isteğe bağlı bir hikâye alıştırmasıdır. Puan, XP ya da ustalık kaydı oluşturmaz;
            sonuç yalnız bu ekranda kalır.
          </p>
        </div>
        <div className="academy-mascot">
          <Aion size={112} cue={cue} />
        </div>
      </header>
      {!progress.complete ? (
        <section className="panel academy-stage" aria-labelledby="finale-locked">
          <h2 id="finale-locked">Henüz açılmadı</h2>
          <p>
            Bölge sınavı, {region.title} bölgesindeki bütün duraklar bitince açılır. Kalan durak:{" "}
            {progress.total - progress.done}.
          </p>
          <a href="#/academy">Bölüm haritasına dön</a>
        </section>
      ) : (
        <>
          <section className="panel academy-stage road-finale-quiz" aria-labelledby="finale-questions" key={round}>
            <h2 id="finale-questions">{questions.length} soru, tek deneme</h2>
            <p>
              Sorular bu bölgenin bölümlerinden geliyor. Her soruda bir seçim yaparsın; gerekçesi hemen
              görünür. {region.rival} bu kez kendi sorularıyla karşında.
            </p>
            <ol className="road-finale-list">
              {questions.map((question, index) => {
                const { table, figure, title } = question.episode.challenge;
                return (
                  <li key={question.episode.id}>
                    {figure && <SectionFigureView def={figure} title={title} />}
                    {table && (
                      <div
                        className="academy-table-scroll"
                        role="region"
                        aria-labelledby={`${tableCaption}-${index}`}
                        tabIndex={0}
                      >
                        <table className="academy-table">
                          <caption id={`${tableCaption}-${index}`}>{table.caption}</caption>
                          <thead>
                            <tr>
                              {table.columns.map((column) => (
                                <th key={column} scope="col">{column}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map(([header, ...cells]) => (
                              <tr key={header}>
                                <th scope="row">{header}</th>
                                {cells.map((cell, cellIndex) => (
                                  <td key={table.columns[cellIndex + 1]}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <MicroQuiz
                      prompt={question.prompt}
                      options={question.options}
                      answer={question.answer}
                      reasons={question.reasons}
                      retry={1}
                      allowRestart={false}
                      labels={{ kicker: `${index + 1}. soru · ${question.episode.title}` }}
                      onResult={(result) => record(index, result)}
                    />
                  </li>
                );
              })}
            </ol>
          </section>
          <p role="status" className="sr-only">
            {finished ? "Bölge sınavı bitti. Sonuç aşağıda." : ""}
          </p>
          {finished && (
            <section className="panel academy-stage" aria-labelledby="finale-result">
              <h2 id="finale-result">
                Bölge sınavı bitti
              </h2>
              <p>
                {questions.length - missed.length} / {questions.length} soru doğru. Bu yalnız hikâye
                alıştırması; kayda geçmez.
              </p>
              {missed.length > 0 ? (
                <>
                  <p>Yeniden bakmaya değer duraklar:</p>
                  <ul className="road-revisit">
                    {missed.map(({ episode }) => (
                      <li key={episode.id}>
                        <a href={academyEpisodeHref(episode.id)}>{episode.title}</a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>{region.rival} bu bölgeden çekildi. Yine de klasik sorular gerçek ölçüdür.</p>
              )}
              <div className="academy-actions">
                {topic && (
                  <a className="academy-next" href={questionsHref(topic)}>
                    Gerçek ustalık için Soruları aç
                  </a>
                )}
                <a href="#/academy">Bölüm haritasına dön</a>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setResults([]);
                    setRound((value) => value + 1);
                  }}
                >
                  <RotateCcw size={16} aria-hidden="true" /> Bölge sınavını baştan al
                </button>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
