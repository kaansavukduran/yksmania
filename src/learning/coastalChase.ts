export const coastalChaseTitle = "Sahil yolunda otobüs bisikletliye ne zaman yetişir?";
export const minuteLimit = 24;
export const km = (value: number) => String(value).replace(".", ",");
export const clock = (minute: number) => "08." + String(minute).padStart(2, "0");

// The clock starts at 08.00. Distances are in km and time is in whole minutes.
export function coastalChase(busStart: number, bikeStart: number, minute: number) {
  if (![busStart, bikeStart, minute].every(v => Number.isInteger(v) && v >= 0) ||
      busStart > 6 || bikeStart > 8 || minute > minuteLimit) throw new RangeError("COASTAL_TIME");
  const bus = { start: busStart, origin: 0, rate: 0.5 };
  const bike = { start: bikeStart, origin: 3, rate: 0.25 };
  const vehicle = ({ start, origin, rate }: typeof bus) => {
    const elapsed = Math.max(0, minute - start);
    return {
      start, origin, elapsed, position: origin + elapsed * rate, end: origin + (minuteLimit - start) * rate,
      phase: minute < start ? "bekliyor" : minute === start ? "şimdi kalkıyor" : elapsed + " dk yolda",
    };
  };
  // If the bus reaches the initial marker first, the bicycle is still at rest.
  const atBike = busStart + bike.origin / bus.rate;
  const meeting = atBike <= bikeStart ? atBike
    : (bike.origin + bus.rate * busStart - bike.rate * bikeStart) / (bus.rate - bike.rate);
  const where = (meeting - busStart) * bus.rate;
  const coach = vehicle(bus);
  const cyclist = vehicle(bike);
  const gap = cyclist.position - coach.position;
  const reading = gap === 0 ? "Aynı konumdalar."
    : (gap > 0 ? "Bisikletli" : "Otobüs") + " " + km(Math.abs(gap)) + " km önde.";
  const solution = meeting <= bikeStart
    ? `Otobüs 3 ÷ 0,5 = 6 dakikada bisikletlinin başlangıç noktasına gelir. Saat ${clock(meeting)} olduğunda bisikletli ${meeting === bikeStart ? "tam yola çıkıyor" : "hâlâ bekliyor"}. Grafikte kesişim yatay parçanın ${meeting === bikeStart ? "ucunda" : "üzerinde"}.`
    : `İki araç da yoldayken 0,5 × (t − ${busStart}) = 3 + 0,25 × (t − ${bikeStart}). Dörtle çarpınca 2t − ${2 * busStart} = 12 + t − ${bikeStart}. Buradan t = ${meeting} dakika. Otobüs ${meeting - busStart}, bisikletli ${meeting - bikeStart} dakika yol aldı.`;
  return { minute, coach, cyclist, gap, meeting, where, reading, solution };
}

export type Chase = ReturnType<typeof coastalChase>;

export const portQuestion = {
  prompt: "Başka bir yolda minibüs 0. kilometreden 09.00’da, bisikletli 2. kilometreden 09.02’de aynı yöne çıkıyor. Dakikada sırasıyla 600 ve 200 metre gidiyorlar. İlk kez saat kaçta yan yana gelirler?",
  options: [
    { text: "09.05", why: "İkisi de 09.00’da çıksaydı 2 000 m fark 5 dakikada kapanırdı. Bisikletlinin beklediği iki dakikada minibüsün aldığı yolu çıkar." },
    { text: "09.04", why: "09.02’de minibüs 1 200 m, bisikletli 2 000 m konumunda. Kalan 800 m, dakikada 400 m kapanır. İki dakika sonra ikisi de 2 400 m konumunda." },
    { text: "09.02", why: "Bisikletli yeni yola çıkarken minibüs 1 200 m ilerledi. Hâlâ 800 m ara var. Aynı yönde gittikleri için sürat farkını kullan." },
  ],
  correct: 1,
} as const;

export const coastalChaseSupplement = {
  title: coastalChaseTitle, figureTitle: coastalChaseTitle, appendSection: true as const,
  paragraphs: [
    "Saat 08.00’de otobüs iskelenin önünde, bisikletli ise 3 km ileride. İkisi de kalkış saatine kadar bekliyor, sonra sahil boyunca sağa gidiyor. Otobüsün sürati 30 km/sa, bisikletlininki 15 km/sa. Bir dakikada sırasıyla 0,5 km ve 0,25 km yol alıyorlar.",
    "Grafikte t, saat 08.00’den beri geçen dakika sayısı. Bekleyen aracın çizgisi yatay. Hareket süresini bulmak için t’den aracın beklediği dakikaları çıkar. İki çizginin kesiştiği anda araçların iskeleye uzaklıklarını karşılaştır.",
  ],
  summary: "Kesişimde zaman da konum da aynıdır. Araçlardan biri bekliyorsa o sırada konumu sabit kalır. Hesapladığın anın her iki hareket denklemi için de geçerli olup olmadığını kontrol et.",
};
