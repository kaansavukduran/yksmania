import { useState } from "react";
import { gasClaims, gasEvidence, gasRecords, gasSource, verdicts, type Claim, type Verdict } from "./gasRecords";
import "./gasRecords.css";

type Evidence = ReturnType<typeof gasEvidence>;
const ink = "#2a3851";

function Plate({ evidence }: { evidence: Evidence }) {
  return <svg viewBox="0 0 364 246" role="img" aria-label={evidence.comparison}>
    <rect x="1" y="1" width="362" height="244" rx="14" fill="#f7f0dc" />
    {gasRecords.map((r, i) => <g key={r.id} transform={`translate(0 ${45 + i * 78})`}>
      <rect x="16" y="-22" width="44" height="44" rx="14" fill={evidence.visible[i] ? ink : "#d8d2bf"} />
      <text x="38" y="7" textAnchor="middle" fontSize="20" fontWeight="700" fill={evidence.visible[i] ? "#fff" : ink}>{r.id}</text>
      {!evidence.visible[i] ? <rect x="75" y="-25" width="270" height="50" rx="12"
        stroke="#897e68" strokeWidth="2" strokeDasharray="7 6" fill="none" /> :
        <g data-record={r.id}>
          <rect x="74" y="-19" width="108" height="38" rx="8" stroke={ink} strokeWidth="2" fill="#ecf6f4" />
          {r.id === "II" && <g fill="#333945" stroke={ink} strokeWidth="2">
            <polygon points="83,11 88,-6 102,-12 112,3 106,13" />
            <polygon points="113,10 119,-5 134,-11 143,8 134,14" />
            <polygon points="143,9 149,-11 165,-8 172,11 155,14" />
          </g>}
          {r.id === "III" && <path d="M85 9L97 -9L109 9L121 -9L133 9L145 -9L157 9L169 -9"
            fill="none" stroke="#62798b" strokeWidth="8" strokeLinejoin="round" />}
          <path d="M182 0H209" fill="none" stroke={ink} strokeWidth="3" />
          <polygon points="202,-6 213,0 202,6" fill={ink} />
          <rect x="218" y="-24" width="46" height="48" rx="11" fill="#fffdf6" stroke={ink} strokeWidth="2" />
          {r.gas ? <g fill="#80c7c5" stroke="#155967" strokeWidth="2">
            <circle cx="235" cy="9" r="7" /><circle cx="249" cy="0" r="5" /><circle cx="234" cy="-10" r="4" />
          </g> : <line x1="229" y1="0" x2="253" y2="0" stroke={ink} strokeWidth="3" />}
          <text x="307" y="7" textAnchor="middle" fontSize="21" fontWeight="700" fill={ink}>{r.gas ? "Var" : "Yok"}</text>
        </g>}
    </g>)}
  </svg>;
}

function Ledger({ evidence }: { evidence: Evidence }) {
  return <div className="gas-ledger">
    <div>
      <Plate evidence={evidence} />
      <p>Solda tüpün içeriği, sağda soğutma sonrası ek gaz kaydı var. Kabarcık sayısı gaz miktarını göstermez.</p>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {evidence.rows.map(r => <p key={r.id}>
        <strong>{r.id} · {r.solid}</strong>{r.grains > 0 && ` (${r.grains} grain)`}<br />
        {r.gas ? "Gaz toplandı." : "Gaz toplanmadı."} (s. {r.pages})
      </p>)}
      {evidence.visible[0] && <p>Lavoisier, I ile II’de kömür ekleme dışında aynı işlemleri uyguladığını bildirir.</p>}
      <p>Grain, kaynakta kullanılan kütle birimidir.</p>
    </div>
  </div>;
}

function RecordsSheet() {
  const pair = gasEvidence(true, false, 0);
  const all = gasEvidence(true, true, 1);
  return <figure className="gas-records" data-mode="sheet">
    <figcaption>Bir kontrol, bir karşı örnek</figcaption>
    <Ledger evidence={all} />
    <p><strong>Kontrol.</strong> {pair.why}</p>
    <p><strong>Karşı örnek.</strong> {all.why}</p>
    <p><strong>Yöntemin sınırı.</strong> {gasEvidence(true, true, 2).why}</p>
    <p>{gasSource}</p>
  </figure>;
}

export default function GasRecordsFigure({ reference = false }: { reference?: boolean }) {
  const [control, showControl] = useState(false);
  const [iron, showIron] = useState(false);
  const [claim, select] = useState<Claim>(0);
  const [choice, choose] = useState<Verdict>();
  const [checked, check] = useState(false);
  if (reference) return <RecordsSheet />;
  const evidence = gasEvidence(control, iron, claim);
  const reset = () => { choose(undefined); check(false); };
  return <figure className="gas-records" data-mode="lesson">
    <figcaption>II’de kömürle gaz toplandı. Bu kayıt tek başına neyi gösterir?</figcaption>
    <fieldset>
      <legend>II’nin yanına kayıt ekle veya çıkar</legend>
      <button type="button" className="secondary" aria-pressed={control} onClick={() => { showControl(!control); reset(); }}>I · Katı yok</button>
      <button type="button" className="secondary" aria-pressed={iron} onClick={() => { showIron(!iron); reset(); }}>III · Demir</button>
    </fieldset>
    <Ledger evidence={evidence} />
    <fieldset>
      <legend>Bir iddiayı seç</legend>
      {([0, 1, 2] as const).map(i => <button key={i} type="button" className="secondary"
        aria-pressed={claim === i} onClick={() => { select(i); reset(); }}>{gasClaims[i]}</button>)}
    </fieldset>
    <fieldset>
      <legend>Yalnız açık kayıtlar bu iddia için ne söylüyor?</legend>
      {verdicts.map(v => <button key={v} type="button" className="secondary" aria-pressed={choice === v}
        onClick={() => { choose(v); check(false); }}>{v}</button>)}
    </fieldset>
    <button type="button" className="primary" disabled={!choice || checked} onClick={() => check(true)}>Çıkarımı kontrol et</button>
    <p role="status">{checked && <>
      <strong>{choice === evidence.verdict ? "Doğru." : "Yeniden düşün."}</strong> {evidence.why}
    </>}</p>
  </figure>;
}
