import { parallelogram032, trapezoid032 } from "./geometryExpansion032Model";

export const frameFamilyTitle = "Tek dik açı dikdörtgeni garanti eder mi?";
export const frameKiteTitle = "Dik köşegenleri paralel kenarlardan ayır";
export const frameSquareTitle = "Mafsalları kilitleyerek kareyi kur";

export type FrameMode = "family" | "kite" | "square";
export type Lock = "bases" | "sides" | "right" | "equal";
export type Locks = Record<Lock, boolean>;
const loose = { bases: false, sides: false, right: false, equal: false };
const paired = { ...loose, bases: true, sides: true };
export const frameModes = {
  family: {
    title: frameFamilyTitle, start: { ...loose, right: true },
    prompt: "A köşesini dik tut. Önce alt ve üst kenarı, sonra yan kenarları birbirine paralel yap. Dikdörtgen hangi adımda oluştu?",
    summary: "A açısı 90° iken karşı kenarların hiçbiri paralel olmayabilir. İki çift de paralel olunca komşu açıların toplamı 180° olur. Bu durumda tek dik açı diğer üçünü de dik yapar. Kenarları 6 ve 4 cm olan dikdörtgenin alanı 24 cm² olur.",
    paper: [{ ...loose, right: true }, { ...paired, right: true }],
  },
  kite: {
    title: frameKiteTitle, start: { ...loose, equal: true },
    prompt: "İki komşu kenar çifti eşit uzunluktaysa deltoid elde edersin. Köşegenlerin dik oluşu, bir çift karşı kenarın paralel olmasını gerektirir mi? AB ile DC’yi paralel yapıp yeniden ölç.",
    summary: "İlk çizimde AB = AD = 6 cm ve BC = CD. Köşegenler dik olsa da karşı kenarlar paralel değil. İkinci çizimde AB ∥ DC, tabanlar 6 ve 4,5 cm. Yükseklik 6 cm. Yamuğun alanı (6 + 4,5) × 6 ÷ 2 = 31,5 cm².",
    paper: [{ ...loose, equal: true, right: true }, { ...loose, equal: true, right: true, bases: true }],
  },
  square: {
    title: frameSquareTitle, start: paired,
    prompt: "Karşı kenarlar paralel kalsın. Yan kolu tabanla eşitle ve A açısını değiştir. Hangi anda hem dikdörtgen hem eşkenar dörtgen elde ettin?",
    summary: "Dört kenar 6 cm olunca çevre 24 cm. A açısı 60° ise yükseklik 3√3 cm, alan 18√3 cm². A açısını 90° yapınca yükseklik 6 cm, alan 36 cm² olur. İki durumda çevre aynıdır.",
    paper: [{ ...paired, equal: true }, { ...paired, equal: true, right: true }],
  },
};

export function frameNote(mode: FrameMode) {
  const { title, prompt, summary } = frameModes[mode];
  return { title, figureTitle: title, paragraphs: [
    "A ve B masaya sabit. Üst kenar ve sağ kol uzayıp kısalabiliyor. Paralellik kilidini kaldırdığında üst sağ köşe o yönde içeri çekilir. Bu derste en az bir çift karşı kenarı paralel olan her dörtgen yamuk sayılır.",
    prompt,
  ], summary, appendSection: true as const };
}

const near = (x: number, y: number) => Math.abs(x - y) < 1e-8;
export const frameNumber = (value: number) => (near(value, Math.round(value * 100) / 100) ? "= " : "≈ ") +
  value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export function jointedFrame(locks: Locks, setting: number) {
  if (!Number.isInteger(setting) || setting < 60 || setting > 120) throw new RangeError("Açı 60° ile 120° arasında olmalı.");
  const angle = locks.right ? 90 : setting;
  const length = locks.equal ? 6 : 4;
  const radians = angle * Math.PI / 180;
  const dx = angle === 90 ? 0 : length * Math.cos(radians);
  const h = length * Math.sin(radians);
  // Relative to A, C = u·AB + v·AD. Both coordinates stay positive and u + v > 1.
  const u = locks.sides ? 1 : .75, v = locks.bases ? 1 : .75;
  const points = locks.bases ? (locks.sides ? parallelogram032(6, h, dx) : trapezoid032(6, 6 * u, h, dx)).points :
    [{ x: 0, y: 0 }, { x: 6, y: 0 }, { x: u * 6 + v * dx, y: v * h }, { x: dx, y: h }];
  const [, B, C, D] = points;
  const bc = Math.hypot(C.x - B.x, C.y), cd = Math.hypot(C.x - D.x, C.y - D.y);
  const bases = near(C.y, D.y);
  const sides = near((C.x - B.x) * D.y, C.y * D.x);
  const parallelogram = bases && sides;
  const rectangle = parallelogram && angle === 90;
  const rhombus = parallelogram && near(length, 6);
  const kite = (near(6, length) && near(bc, cd)) || (near(6, bc) && near(cd, length));
  const square = rhombus && rectangle;
  const families = [bases || sides ? "yamuk" : "", parallelogram ? "paralelkenar" : "",
    rectangle ? "dikdörtgen" : "", kite ? "deltoid" : "", rhombus ? "eşkenar dörtgen" : "", square ? "kare" : ""].filter(Boolean);
  const perpendicular = near(C.x * (D.x - B.x) + C.y * D.y, 0);
  const area = (B.x * C.y + C.x * D.y - C.y * D.x) / 2;
  return {
    points, bases, sides, angle, length, bc, cd, h, area, perimeter: 6 + bc + cd + length, perpendicular,
    families, ac: Math.hypot(C.x, C.y), bd: Math.hypot(B.x - D.x, D.y),
    reason: square ? "Dört eş kenar ve dört dik açı var. Kare hem dikdörtgen hem eşkenar dörtgendir."
      : rectangle ? "İki çift paralel kenar ve bir dik açı diğer açıları da dik yapar. Komşu kenarlar farklı uzunlukta."
      : rhombus ? "Dört kenar eşit. A dik olmadığı için bu şekil kare olamaz."
      : parallelogram ? "İki çift karşı kenar da paralel. A dik değil, komşu kenarlar da eşit değil."
      : kite ? "AB = AD ve BC = CD. Köşegenler dik, ama hiçbir karşı kenar çifti paralel değil."
      : bases || sides ? "Yalnız bir çift karşı kenar paralel. Bu, yamuk için yeterli. Paralelkenar için ikinci çift de gerekli."
      : angle === 90 ? "A açısı dik, ama hiçbir karşı kenar çifti paralel değil. Tek dik açı yetmedi."
      : "Karşı kenarlarda paralel çift yok. İki çift eş komşu kenar da yok.",
  };
}
