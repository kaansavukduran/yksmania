import type { WorkedExample } from "./guides/types";

export const mirrorSeatTitle = "Aynada lambayı hangi koltuktan görürsün?";
export const stops = ["A", "B", "C", "D", "E"] as const;
export const mirror = { left: 85, right: 205, y: 190 };
export const screen = { left: 142, right: 168, y: 153 };
export const source = { x: 50, y: 42 };
export type RayPoint = { x: number; y: number };
const crossesScreen = (from: RayPoint, to: RayPoint) => {
  const x = from.x + (to.x - from.x) * (screen.y - from.y) / (to.y - from.y);
  return x >= screen.left && x <= screen.right ? { x, y: screen.y } : null;
};

export function mirrorSeat(index: number, opaque: boolean) {
  if (!Number.isInteger(index) || !stops[index]) throw new RangeError("Koltuk seçimi");
  const eye = { x: 92 + 42 * index, y: 116 };
  // Unfold the path by reflecting the lamp across the mirror.
  const imageY = 2 * mirror.y - source.y;
  const x = source.x + (eye.x - source.x) * (imageY - mirror.y) / (imageY - eye.y);
  const point = { x, y: mirror.y };
  const onMirror = x >= mirror.left && x <= mirror.right;
  const before = opaque && crossesScreen(source, point);
  const after = opaque && crossesScreen(point, eye);
  const hit = before || (onMirror && after) || null;
  const reason = before ? "before" : !onMirror ? "outside" : after ? "after" : "visible";
  const angle = Math.atan2(point.x - source.x, mirror.y - source.y);
  const text = {
    outside: "Gerekli yansıma noktası aynanın solunda kalıyor. Burada ışığı göze yönlendirecek bir ayna yok.",
    before: "Perde ışığı aynaya ulaşmadan kesiyor. Aynadan göze giden yol açık olsa bile görüntü görünmez.",
    after: "Işık aynaya ulaşıyor. Perde yansıyan ışığın göze giden yolunu kapatıyor.",
    visible: "Işık önce aynaya, sonra göze ulaşıyor. Lambanın görüntüsü aynada görünüyor.",
  }[reason];
  return { eye, point, onMirror, hit, reason, angle, text, opaque, seat: stops[index] };
}

const example: WorkedExample = {
  title: "Perdenin iki yanında",
  prompt: "Opak perde varken C ve E koltuklarından aynada lamba görünmüyor. İki durumda da ışık aynaya ulaşamadığı için mi?",
  strategy: "Lambadan başlayıp o koltuk için gereken yolu izle. Perdeyle ilk karşılaşmanın hangi tarafta kaldığını bul.",
  steps: [
    { label: "C koltuğu", explanation: "C için ışık aynaya kadar gidebilir. Perde aynadan göze dönen kolu keser." },
    { label: "E koltuğu", explanation: "E için perde bu kez aynaya gelen kolun üzerindedir. O noktadan göze yansıyacak ışık yoktur." },
    { label: "Engeli kaldır", explanation: "Perdeyi kaldırınca iki yol da açılır. Koltukların ve aynanın yeri değişmedi." },
  ],
  answer: "Hayır. C için yansımadan sonra, E için yansımadan önce yol kesilir.",
  check: "A koltuğunda perdeyi kaldır. Gerekli nokta aynanın dışında kaldığı için görüntü hâlâ görünmez.",
  pitfall: "Aynanın bir parçasını görmek, lambanın görüntüsünü de görebileceğin anlamına gelmez.",
};

export const mirrorSeatSupplement = {
  title: mirrorSeatTitle, figureTitle: mirrorSeatTitle, appendSection: true as const,
  paragraphs: [
    "Sahnedeki lambanın kendisine değil, aynadaki görüntüsüne bakıyorsun. Lambadan çıkan ışığın gözünle buluşması için aynanın doğru noktasına düşmesi gerekir.",
    "Aynaya dik çizgiye normal denir. Gelen ve yansıyan ışınlar bu çizginin iki yanında eşit açı yapar. Bir koltuk seçince bu koşul, ışığın aynaya değmesi gereken tek noktayı belirler.",
    "Önce B ve C koltuklarını karşılaştır. Perdeyi kaldırmadan önce hangi yolun kapandığını tahmin et. Ardından A koltuğunu dene. Perdeyi kaldırmak her zaman işe yarıyor mu?",
  ],
  examples: [example],
  summary: "Gözden geriye doğru da izleyebilirsin. Lambanın ayna arkasındaki simetriğiyle gözü birleştir. Doğru aynanın sınırları içinde kesişmeli. Gerçek ışığın lambadan aynaya, aynadan göze uzanan iki kolu da açık olmalı.",
};
