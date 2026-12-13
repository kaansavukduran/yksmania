import { useState } from "react";
import { activityPair, filterClues, levels, marks, vitaminCards, type Solubility } from "./activityClues";
import "./activityClues.css";

const x = (i: number) => 106+i*37;
const y = (level: number) => 161-level*38;

export function ActivityPlot({ index }: { index: number }) {
  const row = activityPair(index);
  return <svg viewBox="0 0 320 216" role="img" aria-label={`Sıcaklık sağa doğru artıyor. Etkinlik düzeyleri sırasıyla ${marks.map(m => levels[m.level]).join(", ")}. ${row.label} seçili. ${row.reading}`}>
    <rect width="320" height="216" rx="12" fill="#faf6ec"/>
    <rect x={x(index)-12} y="34" width="61" height="154" rx="8" fill="#f8d9ab"/>
    <g fill="#1b3542" fontFamily="sans-serif" fontSize="17" fontWeight="600">
      <text x="13" y="24">Enzim etkinliği</text>
      {levels.map((level,i) => <g key={level}>
        <text x="80" y={y(i)+6} textAnchor="end">{level}</text>
        <line x1="92" x2="307" y1={y(i)} y2={y(i)} stroke={i ? "#8c9897" : "#1b3542"} strokeDasharray={i ? "3 4" : undefined}/>
      </g>)}
      {marks.slice(1).map((mark,i) => <line key={mark.letter} x1={x(i)} y1={y(marks[i].level)}
        x2={x(i+1)} y2={y(mark.level)} stroke={i === index ? "#ad3c17" : "#386483"} strokeWidth={i === index ? 6 : 3}/>)}
      {marks.map((mark,i) => <g key={mark.letter}>
        <text x={x(i)} y="182" textAnchor="middle">{mark.letter}</text>
        {i === index || i === index+1
          ? <rect x={x(i)-7} y={y(mark.level)-7} width="14" height="14" rx="2" fill="#ad3c17" data-point={mark.letter}/>
          : <circle cx={x(i)} cy={y(mark.level)} r="5" fill="#386483"/>}
      </g>)}
      <text x="160" y="207" textAnchor="middle">Sıcaklık artar →</text>
    </g>
  </svg>;
}

export function ActivityCluesFigure({ reference }: { reference?: boolean }) {
  const [at, choose] = useState(reference ? 3 : 2);
  const [answer, respond] = useState("");
  const row = activityPair(at);
  return <figure className="bio-clues activity-clues" data-mode={reference ? "solved" : "try"}>
    <figcaption>Çizgi yataysa tepkime durmuş mudur?</figcaption>
    <p>Soldan sağa A’dan F’ye sıcaklık artıyor. Düşey eksen tek bir enzimin göreli etkinliğini gösteriyor. Diğer koşullar aynı. Bu temsili çizimde yalnız işaretli noktaları karşılaştır.</p>
    {!reference && <label>İki komşu nokta seç · {row.label}
      <input type="range" aria-label="Sıcaklık aralığı" min="0" max={marks.length-2} step="1"
        value={at} aria-valuetext={row.label} onChange={e => choose(e.currentTarget.valueAsNumber)}/>
    </label>}
    <ActivityPlot index={at}/>
    <div role="status" aria-atomic="true">
      <p>{row.reading} Etkinlik <strong>{row.trend}</strong>. {row.why}</p>
    </div>
    {reference ? <p>D ve E karelerine bak. D’nin solundaki C noktası D ile aynı yükseklikte. İkisi de en yüksek düzeyde, dolayısıyla C–D çizgisinin yatay olması tepkimenin durduğunu göstermez.</p>
    : <fieldset>
      <legend>D’den E’ye inen çizgi, birikmiş ürün miktarının zamanla azaldığını gösterir mi?</legend>
      {["Evet","Hayır"].map(label => <button type="button" className="secondary" key={label}
        aria-pressed={answer === label} onClick={() => respond(label)}>{label}</button>)}
      <div role="status">{answer && <p>{answer === "Hayır"
        ? "Doğru. Yatay eksen sıcaklığı, düşey eksen etkinliği gösteriyor. Ürünün zamanla nasıl değiştiği verilmemiş."
        : "İki ekseni yeniden oku. D ile E farklı zamanları mı, farklı sıcaklıkları mı gösteriyor?"}</p>}</div>
    </fieldset>}
  </figure>;
}

function Mark({ match, x, y }: { match: boolean | null; x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} strokeWidth="3" strokeLinecap="round">
    {match ? <>
      <circle r="14" fill="#126259"/>
      <path d="M-7 0L-2 5L7 -5" stroke="#fff" fill="none"/>
    </> : match === false ? <>
      <line x1="-5" y1="-5" x2="5" y2="5" stroke="#803313"/>
      <line x1="-5" y1="5" x2="5" y2="-5" stroke="#803313"/>
    </> : <line x1="-6" y1="0" x2="6" y2="0" stroke="#53687a"/>}
  </g>;
}

export function VitaminGrid({ group, clue }: { group: Solubility; clue: string }) {
  const { cells, selected } = filterClues(group,clue);
  return <svg viewBox="0 0 320 164" role="img" aria-label={`${group} çözünenler ${cells.filter(c => c.dissolves).map(c => c.name).join(", ")}. ${clue ? clue + " için " + cells.find(c => c.matches)?.name : "Görev seçilmedi"}. Kalan adaylar ${selected.join(", ") || "yok"}.`}>
    <rect width="320" height="164" rx="12" fill="#faf6ec"/>
    <g fill="#1b3542" fontFamily="sans-serif" fontSize="17" fontWeight="600">
      <text x="12" y="60">{group}</text>
      <text x="12" y="99">Görev</text>
      <text x="12" y="143">Kalan</text>
      <line x1="10" y1="115" x2="310" y2="115" stroke="#798a96"/>
      {cells.map((cell,i) => <g key={cell.name} transform={`translate(${96+40*i} 0)`}>
        {cell.both && <rect x="-17" y="9" width="34" height="147" rx="6" fill="#c6e8db" data-candidate={cell.name}/>}
        <text x="0" y="29" textAnchor="middle">{cell.name}</text>
        <Mark match={cell.dissolves} x={0} y={54}/>
        <Mark match={cell.matches} x={0} y={93}/>
        <Mark match={cell.both} x={0} y={137}/>
      </g>)}
    </g>
  </svg>;
}

export function VitaminCluesFigure({ reference }: { reference?: boolean }) {
  const [group, change] = useState<Solubility>("Yağda");
  const [clue, select] = useState(reference ? "Kanın pıhtılaşması" : "");
  const { result, selected } = filterClues(group, clue);
  return <figure className="bio-clues vitamin-clues" data-mode={reference ? "solved" : "try"}>
    <figcaption>İki ipucu hangi vitaminde buluşuyor?</figcaption>
    <p>B harfi B grubunu gösterir. Her vitamin için bir örnek görev kullandık. Tik uyumu, çarpı elenmeyi, çizgi henüz seçilmemiş görevi gösterir.</p>
    {reference ? <p>Yağda çözünen bir vitamin pıhtılaşmada görev alıyor. Hangi sütun iki koşulu da sağlıyor?</p> : <>
      <fieldset><legend>Çözünürlük</legend>
        {(["Yağda","Suda"] as const).map(name => <button type="button" className="secondary" key={name}
          aria-pressed={group === name} onClick={() => change(name)}>{name}</button>)}
      </fieldset>
      <label>Görev
        <select value={clue} aria-label="Görev" onChange={e => select(e.currentTarget.value)}>
          <option value="">Henüz seçilmedi</option>
          {vitaminCards.map(card => <option key={card.name}>{card.clue}</option>)}
        </select>
      </label>
      {clue && <p>Seçtiğin görev · {clue}</p>}
    </>}
    <VitaminGrid group={group} clue={clue}/>
    <div role="status" aria-atomic="true"><p><strong>{selected.length} aday{selected.length ? " · " + selected.join(", ") : ""}.</strong> {result}</p></div>
    {reference && <p>İlk satırda A, D, E ve K kalır. Bu dört sütundan yalnız K’nın ikinci satırında da tik var. K vitamini pıhtılaşmaya katılan bazı proteinlerin işlevine katkı sağlar.</p>}
  </figure>;
}
