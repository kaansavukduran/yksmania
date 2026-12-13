import { relations, type Relation, type Scene, type SensePair } from "./sensePairs";

// Two illustrated dictionary leaves. All vignettes share a 112 × 88 drawing area.
function Vignette({ scene }: { scene: Scene }) {
  switch (scene) {
    case "pot":
      return <>
        <ellipse cx="54" cy="77" rx="37" ry="5" fill="#dac6a1" />
        <path d="M76 35Q113 24 96 48Q91 55 77 55" fill="none" stroke="#663830" strokeWidth="7" />
        <path d="M37 42Q22 42 16 28L4 26Q16 57 34 60" fill="#c26138" />
        <path d="M35 27C14 40 20 68 39 75H72C91 66 95 42 76 27Z" fill="#d87942" />
        <path d="M28 63Q87 68 78 29Q101 52 72 74H39Z" fill="#98442d" stroke="none" />
        <path d="M25 50Q55 57 87 50M25 55Q55 62 87 55" fill="none" stroke="#ffe3a4" strokeWidth="2" />
        <path d="M32 27Q53 8 79 27Q57 33 32 27Z" fill="#efa558" />
        <rect x="49" y="12" width="12" height="7" rx="3" fill="#663830" />
        <path d="M33 44Q34 39 40 36" fill="none" stroke="#ffe4b8" strokeWidth="4" />
        <path d="M12 19C2 12 18 11 11 4M21 20C15 15 24 13 21 9" fill="none" stroke="#7c968b" />
      </>;
    case "stream":
      return <>
        <path d="M2 44Q8 24 24 26Q36 9 53 35Q78 11 88 26Q99 19 110 38V70H2Z" fill="#9bb671" />
        <path d="M43 41Q69 56 37 59T17 81H84Q54 72 78 64T64 41" fill="#4296ac" />
        <path d="M49 48Q65 51 59 56M80 58Q77 60 72 60M25 66L41 65M40 74L50 75" fill="none" stroke="#dcf9f2" strokeWidth="2" />
        <path d="M11 34Q54 16 101 34V56L85 53C82 31 31 31 28 53L11 56Z" fill="#bd8e61" />
        <path d="M24 53C28 26 84 26 89 53M8 34Q55 13 104 34" fill="none" stroke="#714732" strokeWidth="3" />
        <path d="M17 31V42H29M86 32V40H99M41 25L44 34M67 25L65 34M52 24L53 33H60L61 24Z" fill="#ebc286" />
      </>;
    case "glass":
      return <>
        <ellipse cx="56" cy="72" rx="43" ry="9" fill="#98aeb3" />
        <ellipse cx="56" cy="69" rx="44" ry="9" fill="#fffdf6" />
        <ellipse cx="56" cy="68" rx="36" ry="6" fill="none" stroke="#b14126" strokeWidth="3" />
        <path d="M35 11C32 28 46 32 37 53Q32 72 56 72T75 53C66 32 80 28 77 11Z" fill="#d4eeef" />
        <path d="M38 21C49 43 38 48 39 60Q40 68 56 68T73 60C74 48 63 43 74 21Z" fill="#ad4118" />
        <ellipse cx="56" cy="21" rx="18" ry="4" fill="#df8136" />
        <ellipse cx="56" cy="11" rx="21" ry="4" fill="#f8ffff" />
        <path d="M43 20Q51 34 46 48M44 54L44 59" fill="none" stroke="#fff2d9" strokeWidth="3" />
      </>;
    case "water":
      return <>
        <ellipse cx="57" cy="76" rx="45" ry="5" fill="#c6d7cf" />
        <path d="M19 16L26 69Q54 81 84 69L91 16Z" fill="#b7dbe2" />
        <path d="M23 32L29 67Q54 76 81 67L87 32Z" fill="#65bfd4" />
        <ellipse cx="55" cy="32" rx="32" ry="8" fill="#94e1ee" />
        {[26, 48, 64].map((x,i) => <g key={x} transform={`translate(${x} ${i === 1 ? 21 : 10})`}>
          <path d="M0 4L13 0L21 6L8 11Z" fill="white" />
          <path d="M0 4L8 11V27L0 20Z" fill="#cdeff8" />
          <path d="M8 11L21 6V22L8 27Z" fill="#a7d7eb" />
        </g>)}
        <path d="M19 16Q55 33 91 16M32 39L35 61" fill="none" stroke="#ffffff" strokeWidth="3" />
        <path d="M67 49H81M74 42V56M69 44L79 54M69 54L79 44" fill="none" stroke="#165776" />
      </>;
    case "greeting":
      return <>
        <path d="M58 77V5H104V77" fill="#ab754b" />
        <path d="M63 77V10H99V77" fill="#304b56" />
        <path d="M81 20L99 10V77H81Z" fill="#dca76c" />
        <circle cx="86" cy="50" r="2.5" fill="#ffcd6e" />
        <path d="M6 76V54Q19 31 35 53L44 58L52 41L60 45Q53 77 32 67V76Z" fill="#db7b45" />
        <path d="M51 41L51 33L55 34L58 27Q64 25 60 45Z" fill="#edb38d" />
        <path d="M65 77L66 51Q70 41 82 44Q93 44 91 77Z" fill="#508b86" />
        <path d="M67 56L86 66L70 67M90 58L73 62" fill="none" />
        {[10,66].map(x => <g key={x} transform={`translate(${x} 12)`}>
          <path d="M2 12Q7 0 21 9L25 20L21 21Q21 34 8 30L2 22Z" fill="#edb38d" />
          <path d="M2 24Q-6 7 6 4Q21 0 23 11L11 13L10 20L7 19L7 25Z" fill="#443c41" />
          <circle cx="18" cy="17" r="1" />
          <path d={x === 10 ? "M16 24Q18 27 21 24" : "M16 25H21"} fill="none" />
        </g>)}
      </>;
    case "foot":
      return <>
        <ellipse cx="56" cy="76" rx="44" ry="5" fill="#d7c6a4" />
        <path d="M20 6H49V47H22Z" fill="#efb58d" />
        <path d="M20 18H49V44H20Z" fill="#f8f8ea" />
        <path d="M21 25H48M21 30H48" stroke="#b45338" strokeWidth="3" />
        <path d="M17 39Q34 49 49 35Q71 54 91 56Q102 57 101 69H13Z" fill="#de743d" />
        <path d="M13 65L101 65Q104 75 94 75H13Z" fill="#f8f8ea" />
        <path d="M18 49L31 56L38 65M72 65Q75 56 82 55" fill="none" />
        <path d="M46 48L54 43M54 52L62 48M62 56L70 52" fill="none" stroke="#fff1ce" strokeWidth="3" />
      </>;
    case "table":
      return <>
        <path d="M6 69L54 81L108 67L60 57Z" fill="#d9c9aa" stroke="none" />
        {[54,15,89,51].map((x,i) => <g key={x} transform={`translate(${x} ${[17,26,26,37][i]})`}>
          <path d="M0 0H10L8 39L3 40Z" fill={i === 3 ? "#e18435" : "#925431"} />
          <path d="M7 1L6 37" stroke="#6c3822" />
        </g>)}
        <path d="M6 20L57 5L106 20L56 36Z" fill="#eab778" />
        <path d="M6 20L56 36V44L6 28Z" fill="#bb7642" />
        <path d="M56 36L106 20V28L56 44Z" fill="#7f492e" />
        <path d="M27 20L59 10M54 27L79 19" stroke="#b77844" strokeWidth="1" />
      </>;
  }
}

function Clasp({ guess, correct }: { guess: Relation | null; correct: boolean }) {
  return <g transform="translate(176 67)" strokeWidth="2" fill="none" data-guess={guess}>
    <circle r="18" fill="#795a38" />
    <circle r="15" fill={correct ? "#98dfbf" : "#fff1ca"} strokeDasharray={correct ? undefined : "3 3"} />
    {guess === null && <path d="M-5 -4A5 5 0 1 1 2 0L0 2V4M0 8V8.2" />}
    {guess === "separate" && <path d="M-9 0H-4M4 0H9M-4 6L4 -6" />}
    {guess === "related" && <><circle cx="-4" r="6" /><circle cx="4" r="6" /></>}
    {guess === "same" && <path d="M-7 -3H7M-7 3H7" />}
  </g>;
}

export function SenseBook({ pair, choices, guess, correct }: {
  pair: SensePair; choices: (string | null)[]; guess: Relation | null; correct: boolean;
}) {
  const describe = (index: number) => choices[index] ?? "Kanıt seçilmedi";
  // Each leaf has two positions in reading order. The right leaf is mirrored.
  const marks = [pair.left, pair.right].map((usage, i) => {
    const last = choices[i] === usage.clues[1];
    return last !== (i === 1) ? 112 : 0;
  });
  return <svg className="sense-book" role="img" viewBox="0 0 352 136"
    aria-label={`${pair.word}. İlk kanıt: ${describe(0)}. İkinci kanıt: ${describe(1)}. ${correct ? "Doğrulanan ilişki" : "Tahmin"}: ${guess ? relations[guess] : "Seçilmedi"}.`}
    stroke="#293e42" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.6">
    <rect x="2" y="13" width="348" height="118" rx="7" fill="#295958" />
    <path d="M161 13H191V132H161Z" fill="#164547" />
    {[0, 1].map(i => <g key={i}>
      <g transform={i === 1 ? "translate(352 0) scale(-1 1)" : undefined}>
        <path d="M9 14Q108 7 176 17V128Q112 121 9 125Z" fill="#c3a978" />
        <path d="M10 11Q107 3 176 16V125Q88 116 10 121Z" fill="#e3d4b1" />
        <path d="M14 8Q112 1 176 14V123Q113 111 14 117Z" fill="#fff5d9" />
        <path d="M161 12L176 14V123L161 121Z" fill="#e7d5ad" stroke="none" />
        <path d="M25 15Q100 10 151 17M25 110Q99 105 151 111" stroke="#b79761" fill="none" strokeWidth="1" />
        {choices[i] && <path d="M24 6H39V31L31 25L24 31Z" fill="#cc5537" data-bookmark={i}
          transform={`translate(${marks[i]} 0)`} />}
      </g>
      <g transform={`translate(${i === 0 ? 33 : 207} 19)`}><Vignette scene={i === 0 ? pair.left.scene : pair.right.scene} /></g>
    </g>)}
    <Clasp guess={guess} correct={correct} />
  </svg>;
}
