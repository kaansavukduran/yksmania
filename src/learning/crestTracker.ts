import type { WorkedExample } from "./guides/types";

export const crestTrackerTitle = "Tepe geçerken işaretli nokta neden durur?";
export type WaveWay = "sağa" | "sola";
export type WaveHeight = 3 | 6;
export const beadX = 60;
const wavelength = 120, period = 4, speed = wavelength / period;
const clean = (n: number) => Math.abs(n) < 1e-10 ? 0 : n;
const fmt = (v: number) => v.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export function crestTracker(frame: number, way: WaveWay, amplitude: WaveHeight) {
  if (!Number.isInteger(frame) || frame < 0 || frame > 8 || ![3, 6].includes(amplitude))
    throw new RangeError("Bu gözlem için kare veya genlik aralık dışında.");
  const time = frame * period / 8;
  const velocity = way === "sağa" ? speed : -speed;
  // The two starting crests are exactly one wavelength apart, giving the same initial profile.
  const crestX = (way === "sağa" ? 30 : 150) + velocity * time;
  const phase = (x: number) => 2 * Math.PI * (x - crestX) / wavelength;
  const height = (x: number) => clean(amplitude * Math.cos(phase(x)));
  const beadY = height(beadX);
  const beadSpeedY = clean(amplitude * 2 * Math.PI * velocity / wavelength * Math.sin(phase(beadX)));
  const vertical = beadSpeedY === 0 ? "0 cm/s" :
    (beadSpeedY > 0 ? "yukarı" : "aşağı") + " yaklaşık " + fmt(Math.abs(beadSpeedY)) + " cm/s";
  const reason = !beadSpeedY
    ? (beadY > 0 ? "Tepe" : "Çukur") + " işaretten geçiyor. İşaret yön değiştirirken bir an duruyor. Dalga ilerlemeyi sürdürüyor."
    : !beadY ? "İşaret denge çizgisinden geçerken düşey sürati en büyük değerinde. Yatay konumu değişmiyor."
    : "İşaret " + (beadSpeedY > 0 ? "yukarı" : "aşağı") + " gidiyor. " +
      (beadY * beadSpeedY > 0 ? "Dengeden uzaklaşırken yavaşlıyor." : "Dengeye yaklaşırken hızlanıyor.");
  return {
    time, velocity, crestX, amplitude, beadY, beadSpeedY, height, reason,
    instant: fmt(time) + " s",
    crest: "Tepe " + crestX + " cm konumunda. Hızı " + way + " " + speed + " cm/s.",
    bead: "İşaret x = " + beadX + " cm’de. Düşey konumu " + fmt(beadY).replace("-", "−") + " cm. Düşey hızı " + vertical + ".",
  };
}

const example: WorkedExample = {
  title: "Tepeyi taşıyan boya mı?",
  prompt: "Gergin bir yayda sağa ilerleyen enine dalganın genliği 6 cm. Yayın 60 cm çizgisindeki halkasını boyadın. Başta bir tepe 30 cm çizgisinde, boya denge çizgisinde. Bir saniye sonra bu tepe 60 cm çizgisine geliyor. Boyanın o andaki hızı ile tepenin hızı aynı mı?",
  strategy: "İki görüntüyü karşılaştır. Boyalı halkanın yerini ve tepenin yerini ayrı ayrı izle.",
  steps: [
    { label: "İlk kare", expression: "Tepe 30 cm, boya 60 cm", explanation: "Tepe sağa ilerlerken boyalı halka denge çizgisinden yukarı geçiyor." },
    { label: "Bir saniye sonra", expression: "Tepe 60 cm, boya 60 cm", explanation: "Halka hâlâ aynı yatay konumda. Denge çizgisinin 6 cm üstünde yön değiştirirken bir an duruyor." },
    { label: "Hızları karşılaştır", expression: "Tepe sağa 30 cm/s, boya 0 cm/s", explanation: "Şeklin en yüksek yeri ilerlemeyi sürdürür. Sonraki anlarda tepeyi başka halkalar oluşturur." },
  ],
  answer: "Hızlar farklı. Boya bir an dururken tepe sağa ilerliyor.",
  check: "1,5 s anında tepe 75 cm çizgisindedir. Boyalı halka 60 cm çizgisinde aşağı iniyor.",
  pitfall: "Bir anda aynı yerde görünmelerinden dolayı tepenin hep aynı halkayla taşındığını sanmak.",
};

export const crestTrackerSupplement = {
  title: crestTrackerTitle, figureTitle: crestTrackerTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Yayı yatay ger ve bir halkasını boya. Bu ideal enine dalgada her halka kendi yatay konumunda yukarı aşağı titreşir. Tepe ise o anda en yukarıda olan yerdir. Denge çizgisinden en büyük uzaklığa genlik denir.",
    "İlk karede dalganın yönünü değiştir. Yayın biçimi aynı kalırken işaretli halkanın düşey hızı nasıl değişiyor? İşaretin yönünü tek bir fotoğraftan anlamak için dalganın hangi yana ilerlediğini de bilmen gerekir.",
    "Aynı yayda gerilimi ve periyodu sabit tut. Genliği iki katına çıkarınca halka aynı sürede iki kat yol alır. Bu küçük titreşimler modelinde tepe yine aynı hızla ilerler.",
  ],
  summary: "Halka denge çizgisinden geçerken en hızlıdır. Tepe ve çukurda düşey hızı anlık sıfır olur. Dalga tepesi yatayda bir periyotta bir dalga boyu ilerler. Burada periyot 4 s, dalga boyu 120 cm.",
};
