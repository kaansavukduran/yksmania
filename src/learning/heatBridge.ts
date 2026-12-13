import { thermalContact } from "./heatTemperature";

export const heatBridgeTitle = "Isı akışı durunca sıcaklıklar hep eşit mi olur?";
export const heatBridgeNote = {
  title: heatBridgeTitle, figureTitle: heatBridgeTitle, appendSection: true as const,
  paragraphs: [
    "Aynı metalden, eşit kütleli iki blok düşün. Isı sığaları eşit. Biri kaç derece soğursa diğeri o kadar ısınır. Dışarıya enerji kaçmıyor, bloklar hâl değiştirmiyor. Aralarındaki tek enerji aktarım yolu metal köprü.",
    "Sıcaklıkları farklıyken köprüye ideal bir yalıtkan yerleştir. Aktarım durur. Yalıtkanı çekince ok yeniden beliriyorsa arada hâlâ sıcaklık farkı var. Isıl dengeye ulaştıklarında ise köprü açık kalsa da net ısı aktarımı olmaz.",
  ],
  summary: "A 70 °C, B 20 °C. A soğurken B ısınır. A 60 °C ve B 30 °C iken araya yalıtkan girerse bu fark korunur. Yalıtkanı çekersek iki blok da 45 °C’ye gelir. Denge sıcaklığı burada tam ortada, çünkü ısı sığaları eşit.",
};

export type Bridge = { a: number; b: number; step: number; insulated: boolean };
export const startBridge: Bridge = { a: 70, b: 20, step: 0, insulated: false };
export const bridgeSteps = 5;
export function heatBridge({ a, b, step, insulated }: Bridge) {
  if (![a, b].every(t => t >= 10 && t <= 90 && t % 10 === 0) ||
    !Number.isInteger(step) || step < 0 || step > bridgeSteps) throw new RangeError("Deney aralığını kontrol et.");
  const contact = thermalContact(5, 5, a, b, step / bridgeSteps);
  const delta = contact.temperatureA - contact.temperatureB;
  const flow = insulated ? 0 : Math.sign(delta);
  const direction = flow > 0 ? "A’dan B’ye" : "B’den A’ya";
  const reason = !delta
    ? "Sıcaklıklar eşit. Yalıtkan olmasa da net ısı aktarımı olmaz."
    : insulated ? "Yalıtkan aktarımı kesti. Sıcaklıklar farklı, yalıtkanı çekince aktarım yeniden başlar."
    : direction + " ısı aktarımı var. " + (flow > 0 ? "A" : "B") + " daha sıcak.";
  const reading = "A " + contact.temperatureA + " °C, B " + contact.temperatureB + " °C. Fark " + Math.abs(delta) + " °C.";
  const energy = Math.abs(contact.energyA);
  return { ...contact, flow, reading, reason, energy };
}
