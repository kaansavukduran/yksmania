import type { El } from "./figureKit";
import { A, C, L, S, lead, mk } from "./biologyFigures060Kit";
import { swallowing017 } from "../forge017Biology";

const swallowingScenes = [
  { step: 0, label: "Hava yolu açık", bolus: [92, 150], readout: "Lokma ağızda hazırlanırken hava yolu açıktır. Üst yemek borusu geçişi kapalıdır." },
  { step: 2, label: "Lokma yutaktan geçer", bolus: [256, 233], readout: "Yumuşak damak yükselir, gırtlak korunur ve üst sfinkter gevşer. Lokma yemek borusuna yönelir." },
  { step: 3, label: "Hava yolu yeniden açık", bolus: [271, 303], readout: "Lokma yemek borusundadır. Üst sfinkter kapanır, yumuşak damak ve gırtlak solunuma uygun duruma döner." },
] as const;

export const swallowingPassageFigure = mk({
  caption: "Üç konumda burun, ağız ve yutak. Yöntemi öğrenmek için çizim yandan ve ölçeksizdir.",
  alt: "Burun ve ağız yutakta birleşir. Ön tarafta soluk borusu, arka tarafta yemek borusu vardır. Hava yolu ilk ve son adımda açık. Ortada yumuşak damak yükselir, gırtlak kapağı kapanmaya katılır ve üst yemek borusu geçişi açılır.",
  h: 393,
  steps: swallowingScenes.map(({ label }) => label),
  draw: (_value, step) => {
    const scene = swallowingScenes[step];
    const model = swallowing017(scene.step, true, 4, step === 2 ? 2 : 0);
    const [bx, by] = scene.bolus;
    const els: El[] = [
      S([[53, 78], [108, 61], [164, 67], [214, 91], [247, 119], [252, 199], [254, 227]], { open: true, tone: "muted", bold: true }),
      S([[51, 137], [120, 128], [170, 132], [225, 148], [245, 165]], { open: true, tone: "a", bold: true }),
      S([[57, 171], [119, 181], [173, 167], [209, 170], [224, 199]], { open: true, tone: "warn", bold: true }),
      L(198, 225, 198, 355, { tone: "c", bold: true }),
      L(229, 225, 229, 355, { tone: "c", bold: true }),
      L(254, 225, 254, 355, { tone: "b", bold: true }),
      L(284, 227, 284, 355, { tone: "b", bold: true }),
      C(bx, by, 10, { tone: "warn", fill: "warn", bold: true }),
      ...lead(110, 88, 149, 39, "Burun boşluğu", "muted", true, "w"),
      ...lead(244, 181, 335, 164, "Yutak", "a", true),
      ...lead(212, 300, 157, 328, "Soluk borusu", "c", true, "w"),
      ...lead(270, 309, 338, 330, "Yemek borusu", "b", true),
    ];
    const palate: [number, number] = model.airwayOpen ? [199, 153] : [226, 111];
    els.push(L(168, 132, ...palate, { tone: "a", bold: true }));
    els.push(...lead(...palate, 316, 102, "Yumuşak damak", "a", true));
    const cover: [number, number] = model.airwayOpen ? [188, 202] : [229, 228];
    els.push(L(199, 227, ...cover, { tone: "a", bold: true }));
    els.push(...lead(...cover, 155, 249, "Gırtlak kapağı", "a", true, "w"));
    if (model.airwayOpen) {
      els.push(A(83, 90, 165, 99, "c"));
      els.push(A(211, 273, 211, 313, "c"));
    } else {
      els.push(A(233, 177, 256, 217, "warn"));
    }
    if (model.upperOpen) {
      els.push(L(254, 241, 258, 261, { tone: "b", bold: true }), L(280, 241, 284, 261, { tone: "b", bold: true }));
    } else {
      els.push(L(254, 257, 284, 257, { tone: "b", bold: true }));
    }
    els.push(...lead(273, 254, 332, 249, "Üst sfinkter", "b", true));
    return { els, readout: [scene.readout, model.upperOpen ? "Üst sfinkter açık." : "Üst sfinkter kapalı."] };
  },
});

export const esophagusTransitFigure = mk({
  caption: "Zamanı değiştirerek lokmanın ve kasılma dalgasının aynı anda ilerlemesini izle. Verilen model yolu 20 cm, dalga hızı 4 cm/s.",
  alt: "Dikey yemek borusunun alt ucunda mide vardır. Yuvarlak lokmanın üstünde boru duvarları dar, lokmanın önünde geniştir. Zaman sona erdiğinde alt sfinkter açılır ve lokma mideye geçer.",
  h: 374,
  param: { label: "Modelde geçen süre", min: 0, max: 5, step: 0.5, init: 1.5, unit: " s" },
  draw: (time) => {
    const model = swallowing017(3, true, 4, time);
    const bolusY = model.arrived ? 303 : 62 + model.position * 9.4;
    const wave = 62 + model.position * 9.4;
    const wall = (y: number) => {
      const delta = y - wave;
      if (delta >= -44 && delta < -19) return 14;
      if (delta > 19 && delta < 54) return 41;
      return 33;
    };
    const points = Array.from({ length: 31 }, (_, index) => 34 + index * 7.6);
    const els: El[] = [
      S(points.map(y => [218-wall(y),y]), { tone: "b", open: true, bold: true }),
      S(points.map(y => [218+wall(y),y]), { tone: "b", open: true, bold: true }),
      S([[186, 256], [184, 290], [203, 329], [263, 345], [315, 335], [326, 302], [313, 276], [283, 266], [251, 262]], { tone: "a", fill: "a", bold: true }),
      C(218, bolusY, 12, { tone: "warn", fill: "warn", bold: true }),
      ...lead(195, 62, 321, 58, "Yemek borusu", "b", true),
      ...lead(290, 319, 367, 319, "Mide", "a", true),
      ...lead(218, bolusY, 143, 177, "Lokma", "warn", true, "w"),
    ];
    if (model.lowerOpen) {
      els.push(L(184, 261, 178, 282, { tone: "a", bold: true }), L(251, 261, 265, 278, { tone: "a", bold: true }));
    } else {
      els.push(L(186, 261, 250, 261, { tone: "c", bold: true }));
    }
    els.push(...lead(247, 260, 329, 258, "Alt sfinkter", "c", true));
    if (!model.arrived) {
      els.push(...lead(218 + wall(Math.max(34, wave - 31)), Math.max(34, wave - 31), 336, 125, "Arka duvar daralır", "b", true));
      els.push(...lead(218 + wall(Math.min(263, wave + 34)), Math.min(263, wave + 34), 336, 183, "Ön bölüm gevşer", "b", true));
    }
    return { els, readout: [
      model.lowerOpen ? "Model yolu tamamlandı. Alt sfinkter gevşeyince lokma mideye geçti." : "Kasılma lokmanın arkasında, gevşeme önünde ilerler. Alt sfinkter geçişten önce kapalıdır.",
      `4 cm/s × ${time.toLocaleString("tr-TR")} s = modelde ${model.position} cm ilerleme.`,
    ] };
  },
});
