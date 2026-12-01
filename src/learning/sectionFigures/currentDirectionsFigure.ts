import { acMomentNames, currentSnapshot, currentSources } from "../currentDirections";
import { A, C, L, PL, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const resistor = [
  [210, 105], [218, 88], [234, 122], [250, 88], [266, 122],
  [282, 88], [298, 122], [314, 88], [322, 105],
] satisfies [number, number][];

export const currentDirectionsFigure = mk({
  h: 256,
  caption: "Önce pili, ardından alternatif kaynağı seç. Zaman sürgüsüyle aynı direnç üzerindeki akım yönünü ve o andaki ısı aktarımını karşılaştır.",
  alt: "Üstte direnç, altta kaynak bulunan kapalı devre. Üstteki ok dirençten geçen akımın anlık yönünü gösterir. Akım sıfırsa ok yoktur. Alt metin alanında o anda ısı aktarımı olup olmadığı yazılıdır.",
  steps: [...currentSources],
  param: { label: "Örnek an", min: 0, max: 2, step: 1, init: 0 },
  draw: (moment, step) => {
    const alternating = step === 1;
    const { direction, heats } = currentSnapshot(alternating, moment);
    const els: El[] = [
      PL([[210, 105], [72, 105], [72, 195], [235, 195]], { open: true, bold: true }),
      PL([[322, 105], [460, 105], [460, 195], [297, 195]], { open: true, bold: true }),
      PL(resistor, { open: true, bold: true, tone: heats ? "warn" : "muted" }),
      T(266, 149, "Direnç", "c", { bold: true }),
      T(266, 238, alternating ? "Alternatif kaynak" : "Pil örneği", "c"),
    ];
    if (alternating) {
      els.push(C(266, 195, 31, { tone: "b" }), T(266, 195, "∿", "c", { bold: true }));
    } else {
      els.push(L(235, 195, 259, 195, { bold: true }), L(273, 195, 297, 195, { bold: true }),
        L(259, 175, 259, 215, { bold: true }), L(273, 185, 273, 205, { bold: true }));
    }
    if (direction !== 0) els.push(A(266 - direction * 50, 57, 266 + direction * 50, 57, "a", { bold: true }));
    const phase = alternating ? acMomentNames[moment] : undefined;
    const flow = direction === 0 ? "Akım sıfır." : direction > 0 ? "Akım dirençte sağa doğru." : "Akım dirençte sola doğru.";
    return { els, readout: [
      phase ? `${phase}. ${flow}` : flow,
      heats ? "Dirençte ısı açığa çıkar." : "O anda akım dirençte ısı üretmez.",
    ] };
  },
});
