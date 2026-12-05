import { useState } from "react";
import { GuideTable } from "./GuideTable";
import type { GuideSection } from "./guides/types";

export const enderunFieldChoicesTitle = "Enderun’un temel çalışma alanlarını ayır";
export const enderunFieldChoicesSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/tarih/tek/files/basic-html/page353.html";
export const enderunFieldChoicesKey = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/tarih/tek/files/basic-html/page443.html";

const fields = [
  { title: "Siyaset", central: true, detail: "Yönetim için görevli yetiştirdi." },
  { title: "Sağlık", central: false, detail: "Sarayda sağlık hizmeti vardı. Enderun görevli yetiştirdi." },
  { title: "Ticaret", central: false, detail: "Alım ve satım ticaret alanına girer. Buradaki temel görev saray eğitimiydi." },
  { title: "Askerlik", central: true, detail: "Askerî görevler için kadro yetiştirdi." },
  { title: "Sosyal hayat", central: false, detail: "Saray yaşamı eğitime eşlik ederdi. Üç ana alan görevle ilgilidir." },
  { title: "Eğitim", central: true, detail: "Türkçe ve saray adabıyla birlikte uygulamalı görev eğitimi verilirdi." },
  { title: "Ekonomi", central: false, detail: "Hazine ve hesap mali işlere girer. Enderun görevli yetiştirdi." },
];

export function EnderunFieldChoices() {
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const allCorrect = fields.every(({ title, central }) => selected.includes(title) === central);
  return (
    <figure className="section-figure" data-section-figure={enderunFieldChoicesTitle} aria-label={enderunFieldChoicesTitle}>
      <figcaption>Enderun için üç temel çalışma alanı seç. Her alanı ayrı işaretleyebilirsin.</figcaption>
      <div className="guide-table" role="group" aria-label="Enderun çalışma alanları">
        <table role="table">
          <caption>Alan ve seçim</caption>
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Alan</th>
              <th scope="col" role="columnheader">İşaret</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {fields.map(({ title }) => {
              const on = selected.includes(title);
              return (
                <tr key={title} role="row">
                  <th scope="row" role="rowheader">{title}</th>
                  <td role="cell">
                    <button type="button" className={`secondary sf-pick${on ? " is-on" : ""}`}
                      aria-label={`Seç: ${title}`} aria-pressed={on}
                      onClick={() => {
                        setSelected((current) => current.includes(title) ? current.filter((value) => value !== title) : [...current, title]);
                        setChecked(false);
                      }}>
                      {on && <span aria-hidden="true">✓ </span>}Seç
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button className="secondary" type="button" disabled={selected.length !== 3} onClick={() => setChecked(true)}>
        Seçimleri kontrol et
      </button>
      <div aria-live="polite">
        {checked && (
          <>
            <p className="sf-pick-card">
              {allCorrect ? "Üç alan da doğru eşleşti." : "Seçimlerini gerekçelerle karşılaştırıp yeniden dene."}
            </p>
            <GuideTable title="Alanların gerekçeleri" caption="Alanların gerekçeleri" table={{
              headers: ["Alan", "Gerekçe"],
              rows: fields.map(({ title, detail }) => [title, detail]),
              rowHeaders: true,
            }} />
          </>
        )}
      </div>
      <p className="small">
        <a href={enderunFieldChoicesSource} target="_blank" rel="noopener noreferrer">OGM etkinliği · s. 200</a>
        {" · "}
        <a href={enderunFieldChoicesKey} target="_blank" rel="noopener noreferrer">OGM yanıt kaydı · s. 260</a>
      </p>
    </figure>
  );
}

export const enderunFieldChoicesSupplement = {
  title: "Yönetici ve şehzade yetiştirme yolları",
  figureTitle: enderunFieldChoicesTitle,
  paragraphs: [
    "Enderun’da Türkçe, saray adabı ve çeşitli görevler birlikte öğrenilirdi. OGM kaydı yönetim, askerlik ve eğitim işlevlerini öncelikli alanlar olarak gösterir. Şehzadelerin sancakta yönetim tecrübesi kazanması ayrı bir eğitim uygulamasıydı.",
  ],
  summary: "Enderun devlet ve saray için görevli yetiştirirdi. Şehzadeler için sancakta yönetim deneyimi ayrı bir yoldu.",
  table: {
    headers: ["Ayrım", "Kayıt"],
    rows: [
      ["Dil", "Eğitim dili Türkçeydi."],
      ["Öğrenci", "Devşirme ile alınan bazı çocuklar burada yetişirdi."],
      ["Görev", "Devletin idari ve askerî kadrosu için sarayda eğitim verilirdi."],
      ["Ders", "İslami bilgiler, dil, askerlik, siyaset ve teknik dersler."],
    ],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
};
