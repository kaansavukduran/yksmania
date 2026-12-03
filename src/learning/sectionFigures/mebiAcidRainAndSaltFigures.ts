import { acidRainEffects, acidRainEffectsTitle, cleanerLabelSafetyTitle, cleanerSafety, saltIonMotionTitle, saltPhases, saltUses, saltUsesTitle } from "../mebiAcidRainAndSalts";
import { acidDepositionTitle } from "../mebiAcidDeposition";
import { ball, txt, v, vec, type El, type FigureDef, type V } from "./figureKit";
import { mebiAcidDepositionFigure } from "./mebiAcidDepositionFigure";
import { box, pad } from "./physicsFigures058Kit";

const rainEffects: FigureDef = {
  caption: "Asit birikiminin ulaştığı ortamı değiştir. Temas yolu ve etkisi birlikte değişir.",
  alt: "İlk kutu asit birikimini, ikinci kutu temas yolunu, üçüncü kutu seçili yüzeydeki olası etkiyi gösterir.",
  steps: acidRainEffects.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, route, result, detail } = acidRainEffects[step];
    return {
      els: [
        box(0.78, 3.03, 7.22, 3.94, "warn"),
        box(0.78, 1.54, 7.22, 2.45, "b"),
        box(0.78, 0.05, 7.22, 0.96, "a"),
        txt(v(4, 3.485), "Asit birikimi", "c", { small: true, bold: true }),
        txt(v(4, 1.995), route, "c", { small: true }),
        txt(v(4, 0.505), result, "c", { small: true, bold: true }),
        txt(v(4, 4.23), label, "n", { small: true }),
        vec(v(4, 2.98), v(4, 2.54), { tone: "ink", thin: true }),
        vec(v(4, 1.49), v(4, 1.05), { tone: "ink", thin: true }),
        ...pad(-0.05, 4.65, 8.05, -0.3),
      ],
      readout: [detail],
    };
  },
};

const cleanerLabels: FigureDef = {
  caption: "Ürünü saklamadan atığı ayırmaya kadar her adımda gereken bilgiyi kontrol et.",
  alt: "Seçilen temizlik adımının yanında bir güvenlik kontrolü görünür. Etiket, yüzey, ürünleri ayrı tutma ve atık adımları vardır.",
  steps: cleanerSafety.map(({ label }) => label),
  draw: (_value, step) => {
    const { label, action, outcome, detail } = cleanerSafety[step];
    return {
      els: [
        box(0, 0, 2.35, 0.9, "b"), box(3, 0, 5.55, 0.9, step === 2 ? "warn" : "a"),
        txt(v(1.175, 0.45), action, "c", { small: true, bold: true }),
        txt(v(4.275, 0.45), outcome, "c", { small: true, bold: true }),
        txt(v(1.175, 1.2), label, "n", { small: true }),
        vec(v(2.43, 0.45), v(2.91, 0.45), { tone: "ink" }),
        ...pad(-0.35, 1.78, 5.92, -0.36),
      ],
      readout: [detail],
    };
  },
};

const crystalPositions: V[] = [v(0.9, 1.68), v(2.1, 1.68), v(3.3, 1.68), v(0.9, 0.58), v(2.1, 0.58), v(3.3, 0.58)];
const liquidPositions: V[] = [v(0.73, 1.5), v(1.75, 1.85), v(3.2, 1.62), v(1.18, 0.64), v(2.53, 0.56), v(3.6, 0.7)];

const saltMotion: FigureDef = {
  caption: "Üç hâli karşılaştır. Yön okları yük taşıyan iyonların sıvı veya çözeltide yer değiştirebildiğini gösterir.",
  alt: "Eşit sayıda artı ve eksi iyon. Katıda örgü içinde, eriyik ve çözeltide dağılmış konumlarda gösterilir. Çözeltide su ayrı bir arka alanla işaretlenir.",
  steps: saltPhases.map(({ label }) => label),
  draw: (_value, step) => {
    const phase = saltPhases[step];
    const els: El[] = [box(0, 0, 4.42, 2.38, step === 2 ? "b" : "muted", step === 2)];
    const positions = phase.mobile ? liquidPositions : crystalPositions;
    positions.forEach((pos, i) => {
      const positive = i % 2 === 0;
      els.push(ball(pos, 0.22, positive ? "a" : "c"), txt(pos, positive ? "+" : "−", "c", { small: true, bold: true }));
      if (phase.mobile) {
        const sign = positive ? 1 : -1;
        els.push(vec(v(pos[0] + 0.28 * sign, pos[1]), v(pos[0] + 0.61 * sign, pos[1]), { tone: "ink", thin: true }));
      }
    });
    els.push(txt(v(2.21, 2.66), phase.label, "n", { small: true, bold: true }));
    els.push(txt(v(2.21, -0.33), phase.mobile ? "Hareketli iyonlar akım taşır" : "İyonlar örgüde kalır", "s", { small: true }));
    els.push(...pad(-0.38, 3.13, 4.8, -0.85));
    return { els, readout: [phase.detail] };
  },
};

const saltUseCards: FigureDef = {
  caption: "Formülü seç. Günlük ad ile suda davranışı, örnek kullanımdan ayrı oku.",
  alt: "Seçili tuzun formülü sol kutuda, günlük adı ve sulu ortam bilgisi sağ kutudadır. Örnek kullanımlar aşağıda yazılıdır.",
  steps: saltUses.map(({ formula }) => formula),
  draw: (_value, step) => {
    const salt = saltUses[step];
    return {
      els: [
        box(0, 0, 1.65, 1, "a"), box(2.32, 0, 5.87, 1, "b"),
        txt(v(0.825, 0.5), salt.formula, "c", { bold: true }),
        txt(v(4.095, 0.68), salt.name, "c", { small: true, bold: true }),
        txt(v(4.095, 0.24), salt.class, "c", { small: true }),
        vec(v(1.74, 0.5), v(2.24, 0.5), { tone: "ink" }),
        ...pad(-0.35, 1.35, 6.22, -0.36),
      ],
      readout: [salt.use],
    };
  },
};

export const mebiAcidRainAndSaltFigures: Record<string, Record<string, FigureDef>> = {
  "hayatimizda-asit-baz": {
    [acidDepositionTitle]: mebiAcidDepositionFigure,
    [acidRainEffectsTitle]: rainEffects,
    [cleanerLabelSafetyTitle]: cleanerLabels,
  },
  "asit-baz-tuz-ozellikleri": {
    [saltIonMotionTitle]: saltMotion,
    [saltUsesTitle]: saltUseCards,
  },
};
