import { useState } from "react";
import { movePlayer, openingRoster, players, readRoster, setOperations, stations, type SetOperation, type Station } from "./rehearsalSets";
import "./rehearsalSets.css";

const rows = [
  { zone: 1, label: "Yalnız A" }, { zone: 3, label: "A ve B" },
  { zone: 2, label: "Yalnız B" }, { zone: 0, label: "Hiçbiri" },
] as const;
const x = (i: number) => 122 + i * 60;
const y = (i: number) => 61 + i * 38;

export function RehearsalBoard({ roster, operation }: { roster: readonly Station[]; operation: SetOperation }) {
  const { marks, notation } = readRoster(roster, operation);
  const alt = players.map((name, i) => name + " " + stations[roster[i]].toLocaleLowerCase("tr")).join(", ");
  return <svg viewBox="0 0 348 210" role="img" aria-label={"Prova panosu. " + alt + ". Sonuç " + notation}
    fontSize="17" fontWeight="650" fill="#243a36">
    <rect x="2" y="2" width="344" height="206" rx="12" fill="#e9dfc5" stroke="#51483b" strokeWidth="3"/>
    {players.map((name,i) => <text key={name} x={x(i)} y="26" textAnchor="middle">{name}</text>)}
    {rows.map(({ zone, label }, row) => <g key={zone}>
      <text x="13" y={y(row) + 6}>{label}</text>
      <rect x="96" y={y(row)-13} width="233" height="26" rx="6" fill={row % 2 ? "#c7bea9" : "#d3cbb8"}/>
      {players.map((name, i) => <rect key={name} x={x(i)-4} y={y(row)-3} width="8" height="6" rx="2" fill="#766c57"/>)}
    </g>)}
    {players.map((name,i) => {
      const row = rows.findIndex(entry => entry.zone === roster[i]);
      return <g key={name} className="rehearsal-token" data-player={name} data-zone={roster[i]} data-in-result={marks[i]}
        style={{ transform: "translate(" + x(i) + "px," + y(row) + "px)" }}>
        <rect x="-14" y="-10" width="28" height="21" rx="4" fill="#6c6252"/>
        <rect x="-14" y="-12" width="28" height="21" rx="4" fill={marks[i] ? "#146859" : "#fff9e7"} stroke="#34453c" strokeWidth="2"/>
        {marks[i] ? <path d="m-7 -1 5 5 9 -10" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/> :
          <line x1="-5" x2="5" y1="-2" y2="-2" stroke="#565547" strokeWidth="2"/>}
      </g>;
    })}
  </svg>;
}

function Transfer() {
  const [answer, setAnswer] = useState("");
  const options = [
    ["Yalnız ritimdekiler", "İki provaya da gelmeyen Suna da koronun dışında kalıyor."],
    ["Ritimdekiler ve iki provaya da gelmeyenler", "Bu başlangıçta her iki grupta da Bora var. Ritimdekilerin hepsini alırsan Bora’yı da seçmiş olursun."],
    ["Yalnız ritimdekiler ve iki provaya da gelmeyenler", "Doğru. Evren bu üç kişiden oluşuyor. Koroda olmayanlar Cem ve Suna."],
  ];
  return <fieldset><legend>Yeni prova</legend>
    <p>Bora iki provaya da geliyor. Cem yalnız ritimde. Suna hiçbirinde yok. Bu üç kişilik evrende koronun tümleyeni kimleri kapsar?</p>
    {options.map(([label]) => <button className="secondary" type="button" key={label}
      aria-pressed={label === answer} onClick={() => setAnswer(label)}>{label}</button>)}
    <p role="status">{options.find(([label]) => label === answer)?.[1]}</p>
  </fieldset>;
}

export default function RehearsalSetsFigure({ reference }: { reference?: boolean }) {
  const [roster, setRoster] = useState(openingRoster);
  const [chosen, setChosen] = useState(1);
  const [operation, setOperation] = useState<SetOperation>("intersection");
  const shown = reference ? movePlayer(openingRoster, 1, 1) : roster;
  const selected = setOperations.find(item => item.key === operation)!;
  const { names, notation } = readRoster(shown, operation);
  return <figure className="rehearsal-sets" data-mode={reference ? "solved" : "try"}>
    <figcaption>{reference ? "Can yalnız koroda kaldığında" : "Koro ve ritim provaları"}</figcaption>
    <p>A koro, B ritim grubu. Sütunundaki kart kişinin hangi grupta olduğunu gösterir. İşleme giren kartta onay işareti var.</p>
    <RehearsalBoard roster={shown} operation={operation}/>
    {!reference && <>
      <fieldset><legend>Kimin kartını taşıyacaksın?</legend>
        {players.map((name, index) => <button className="secondary" type="button" key={name}
          aria-pressed={index === chosen} onClick={() => setChosen(index)}>{name}</button>)}
      </fieldset>
      <fieldset><legend>{players[chosen]} hangi provaya geliyor?</legend>
        {stations.map((label, station) => <button className="secondary" type="button" key={label}
          aria-pressed={shown[chosen] === station} onClick={() => setRoster(old => movePlayer(old, chosen, station as Station))}>{label}</button>)}
      </fieldset>
      <fieldset><legend>Panoda kimler işaretlensin?</legend>
        {setOperations.map(item => <button type="button" className="secondary" key={item.key}
          aria-pressed={item.key === operation} onClick={() => setOperation(item.key)}>{item.symbol} · {item.label}</button>)}
      </fieldset>
    </>}
    <div className="rehearsal-reading" role="status" aria-atomic="true">
      <p>{selected.symbol} = {notation} · {names.length} kişi</p><p>{selected.rule}</p>
    </div>
    {reference ? <p>Önce kesişimde Can vardı. Can ritimden ayrılınca ortak kimse kalmadı. Birleşimde hâlâ Ada, Can ve Ece var. Nil iki provanın da dışında.</p> : <Transfer/>}
  </figure>;
}
