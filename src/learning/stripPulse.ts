import type { WorkedExample } from "./guides/types";
import { ebob034Geometry, ebob034Pair, ebob034Timeline } from "./ebobEkokSource034Model";

export const stripPulseTitle = "Şeritlerin ve ritimlerin ortak ölçüsünü bul";
export const initialPulse = { a: 6, b: 9, size: 2, beat: 0 };

export function readPulse({ a, b, size, beat }: typeof initialPulse) {
  if (![a,b,size].every(x => Number.isInteger(x) && x >= 1 && x <= 12))
    throw new RangeError("Ölçüler 1 ile 12 arasında olmalı.");
  const cuts = ebob034Geometry(a, b, size);
  const pair = ebob034Pair(a, b);
  const timeline = ebob034Timeline(a, b, 0, pair.lcm, false, true);
  const events = [...new Set([...timeline.a, ...timeline.b])].sort((x,y) => x - y);
  if (!Number.isInteger(beat) || beat < 0 || beat >= events.length) throw new RangeError("Geçersiz vuruş.");
  const time = events[beat];
  const strips = [a, b].map((length, i) => ({
    label: i ? "B" : "A", length, full: Math.floor(length / size), rem: length % size,
    pulses: (i ? timeline.b : timeline.a).filter(t => t <= time),
  }));
  const cutting = strips.map(s =>
    s.label + " · " + s.length + " cm = " + s.full + " × " + size + " cm + " + s.rem + " cm").join(". ");
  const decision = !cuts.valid ? "Taralı uç artıyor. Bu boy iki şeride birden tam uymuyor."
    : cuts.optimal ? "EBOB " + size + " cm. " + (cuts.separateCuts === 0
      ? "İki şerit zaten aynı boyda. Kesmek gerekmez."
      : "Şeritleri ayrı ayrı kesersen " + cuts.separateCuts + " kesimle " + cuts.ropeParts + " parça elde edersin.")
    : "İki şerit de tam bölündü. Daha uzun bir ortak parça da var.";
  const finished = time === timeline.first;
  const rhythm = time === 0 ? "0. saniyede birlikte başladılar. Yeniden buluşmalarını ara."
    : finished ? "Başlangıçtan sonraki ilk ortak vuruş " + time + ". saniyede. EKOK " + time + "."
    : time + ". saniyede yalnız " + (strips[0].pulses.includes(time) ? "A" : "B") + " çaldı.";
  const history = strips.map(s => s.label + " · " + s.pulses.join(", ") + " sn").join(". ");
  return { strips, size, cutting, decision, cuts, divisors: pair.divisors, period: pair.lcm,
    beat, time, finished, rhythm, history };
}

export const stripPulseExample: WorkedExample = {
  title: "6 ve 9 ile iki farklı ölçüm",
  prompt: "6 ve 9 cm uzunluğunda iki şeridi artıksız eş parçalara ayır. En uzun parça kaç cm olur? Aynı anda çalıp 6 ve 9 saniyede bir vuran iki davul kaç saniye sonra yeniden birlikte çalar?",
  strategy: "Şeritlerin her birine sığan ortak boyu ara. Davullarda iki vuruş aralığının da tam katı olan ilk pozitif süreyi bul.",
  steps: [
    { label: "Bir aday dene", expression: "6 = 3 × 2, 9 = 4 × 2 + 1", explanation: "2 cm ilk şeride uyuyor. İkincinin ucunda kalan 1 cm, bu boyu eler." },
    { label: "En büyük ortak böleni seç", expression: "6 = 2 × 3, 9 = 3 × 3", explanation: "6’nın bölenleri 1, 2, 3, 6. Bunlardan 9’u da bölenler 1 ve 3. En uzun parça 3 cm olur. İki şeritten toplam 5 parça çıkar." },
    { label: "Vuruşları karşılaştır", expression: "A → 6, 12, 18  ·  B → 9, 18", explanation: "0 başlangıç anıdır. İlk ortak pozitif süre 18 saniye. A üç, B iki aralık tamamlar." },
  ],
  answer: "En uzun parça 3 cm, ilk ortak tekrar 18 saniye sonra.",
  check: "6 ÷ 3 ve 9 ÷ 3 tam sayı. 18 ÷ 6 ve 18 ÷ 9 da tam sayı.",
  pitfall: "Şeritleri 18 cm’ye kesmeye çalışmak veya 3 saniyeyi ilk ortak vuruş sanmak.",
};

export const stripPulseSupplement = {
  title: stripPulseTitle, appendSection: true as const, figureTitle: stripPulseTitle, examples: [stripPulseExample],
  paragraphs: [
    "A ve B için seçtiğin sayıları iki ayrı deneyde kullan. İlkinde birim santimetre. Aynı boydaki parçaları uç uca dizdiğinde iki şerit de tam dolmalı. Boyu büyüt. Artıksız çalışan en büyük boyu arıyorsun.",
    "İkinci deneyde birim saniye. İki davulu birlikte başlat. Her davul kendi aralığı kadar bekleyip yeniden çalsın. Başlangıçtan sonraki ilk ortak vuruş, iki aralığın en küçük ortak pozitif katında gerçekleşir. Davullar farklı zamanlarda başlarsa ilk buluşmayı yalnız bu bilgiyle bulamazsın.",
  ],
  summary: "Eş parçanın boyu iki uzunluğu da böler. En büyük ortak boy EBOB’dur. Birlikte başlayan ritimlerde yeniden buluşma süresi iki aralığın da katıdır. İlk pozitif ortak süreyi EKOK verir.",
};
