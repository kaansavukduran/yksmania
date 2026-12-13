import type { WorkedExample } from "./guides/types";
import { frictionDuringIncrease, frictionMass, kineticFriction, maximumAppliedForce, staticThreshold } from "./newtonFrictionThreshold";

export const cargoSlideTitle = "Aynı itişte iki kasa neden farklı davranır?";
export const cargoMoments = [0.5, 1] as const;
export type CargoTime = typeof cargoMoments[number];
export type CargoStart = "rest" | "glide";
export const cargoWeight = frictionMass * 10;
export const cargoNumber = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 3 });

export function cargoSlide(force: number, start: CargoStart, time: CargoTime) {
  if (!Number.isInteger(force) || force < 0 || force > maximumAppliedForce || !cargoMoments.includes(time)) {
    throw new RangeError("İtiş veya gözlem anı deney aralığının dışında.");
  }
  // A new trial for each setting. Even the maximum deceleration leaves the moving box at 1 m/s after 1 s.
  const initialSpeed = start === "rest" ? 0 : 5;
  const trial = frictionDuringIncrease(force);
  const sliding = start === "glide" || trial.startsSliding;
  const friction = start === "glide" ? kineticFriction : trial.friction;
  const net = force - friction;
  const acceleration = net / frictionMass;
  const speed = initialSpeed + acceleration * time;
  const position = (initialSpeed + speed) * time / 2;
  const state = !sliding ? "Duruyor" : net < 0 ? "Sağa kayarken yavaşlıyor"
    : net === 0 ? "Sağa sabit hızla kayıyor" : "Sağa kayarken hızlanıyor";
  const reason = start === "glide"
    ? "Kasa baştan beri sağa kayıyor. Kinetik sürtünme sola " + kineticFriction + " N."
    : sliding ? "İtiş " + staticThreshold + " N sınırını aştı. Kayma başlayınca sürtünme " + kineticFriction + " N oldu."
    : force === staticThreshold ? "Statik sürtünme tam sınırında. Kasa bu itişi hâlâ dengeleyebilir."
    : force === 0 ? "Kayma eğilimi yok. Statik sürtünme sıfır."
    : "Statik sürtünme itişi dengeliyor. Büyüklüğü " + force + " N, üst sınırı " + staticThreshold + " N.";
  return { start, force, time, sliding, friction, net, speed, position, state, reason };
}

const cargoExample: WorkedExample = {
  title: "Aynı depoda iki kasa",
  prompt: "Özdeş iki kasadan biri duruyor, diğeri sağa 5 m/s hızla kayıyor. Her birini sağa 20 N ile itiyorsun. Yatay zeminde statik sürtünme en çok 25 N, kinetik sürtünme 20 N. Bir saniye sonra hangi kasa yer değiştirmiş olur?",
  strategy: "İlk hıza bakıp her kasa için sürtünme türünü seç. Sonra kuvvetler dengeliyse hangi hızın korunacağını düşün.",
  steps: [
    { label: "Duran kasa", expression: "20 N < 25 N", explanation: "Statik sürtünme 20 N olur. İtişi dengeler ve kasa durmaya devam eder." },
    { label: "Kayan kasa", expression: "20 N sağa, 20 N sola", explanation: "Kinetik sürtünme ile itiş dengelenir. Kasa sağa 5 m/s hızla kaymayı sürdürür." },
    { label: "Konumları oku", expression: "1 s sonunda 0 m ve 5 m", explanation: "Yalnız ikinci kasa yer değiştirdi. İki kasada da hız değişmedi." },
  ],
  answer: "Başta kayan kasa 5 m sağa gider. Duran kasa yerinde kalır.",
  check: "Yarım saniye sonra kayan kasa 2,5 m ilerlemiştir. Sonraki yarım saniyede bir 2,5 m daha gider.",
  pitfall: "Net kuvvet sıfırsa hızın sıfır olduğunu düşünmek. Sıfır olan ivmedir. Hız başlangıçtaki değerini korur.",
};

export const cargoSlideSupplement = {
  title: cargoSlideTitle, figureTitle: cargoSlideTitle, appendSection: true as const, examples: [cargoExample],
  paragraphs: [
    "Depoda 5 kg’lık bir kasayı yatay zeminde sağa doğru itiyorsun. Düşeyde kasa dengede. Ağırlık 50 N, zeminin yukarı doğru uyguladığı destek kuvveti de 50 N.",
    "Kasa dururken itişi 24 N, 25 N ve 26 N yap. İlk iki denemede statik sürtünme itişi dengeler. Bu yüzeyde 25 N üst sınırdır. Onu aşınca kasa kayar ve sürtünme 20 N olur.",
    "Şimdi itişi 20 N’de tut. Başlangıçta duran kasayla sağa kaymakta olan kasayı karşılaştır. Net kuvvet ikisinde de sıfırken kasalardan biri nasıl ilerleyebilir?",
  ],
  summary: "Duran kasada statik sürtünme gerektiği kadar artar ve en çok 25 N olur. Sağa kayma sürerken kinetik sürtünme sola 20 N. Dengelenmiş kuvvetlerde hız değişmez.",
};
