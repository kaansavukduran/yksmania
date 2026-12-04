import { ball, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const stages = [
  { label: "Akson ucu", readout: "Gönderen akson ucundaki kesecikler haberci molekülleri taşır. İmpuls akson ucuna ulaşır." },
  { label: "Salınma", readout: "Haberci molekülleri kesecikten salınır ve iki hücre arasındaki boşlukta difüzyonla yayılır." },
  { label: "Bağlanma", readout: "Haberci uygun reseptöre bağlanır. Alıcı hücrenin yanıtı reseptöre ve hücreye bağlıdır." },
  { label: "Geri alım", readout: "Bu örnekte haberci gönderen uca geri alınır. Bazı haberciler enzimle yıkılabilir veya aralıktan uzaklaşabilir." },
] as const;

export const chemicalSynapseFigure: FigureDef = {
  caption: "Özgün şema, ölçekli değil. Dört adımda gönderen akson ucundan alıcı hücre zarına kimyasal iletimi izle.",
  alt: "Üstte kesecikler taşıyan gönderen akson ucu, ortada sinaptik aralık ve altta reseptörleri olan alıcı zar var. Haberci molekülleri adımlarda kesecikte, aralıkta, reseptörde veya geri alım yolunda görülür.",
  steps: stages.map(stage => stage.label),
  draw: (_value, step) => {
    const els: El[] = [
      poly([v(1.6, 3.7), v(1.6, 2.8), v(2.2, 2.2), v(5.8, 2.2), v(6.4, 2.8), v(6.4, 3.7)], { tone: "a", fill: "a", bold: true }),
      seg(v(1.2, 0), v(6.8, 0), { tone: "b", bold: true }),
      seg(v(1.2, -0.19), v(6.8, -0.19), { tone: "b", thin: true }),
      txt(v(4, 4.18), "Gönderen akson ucu", "c", { bold: true, small: true }),
      txt(v(6.8, 1.38), "Aralık", "e", { small: true }),
      txt(v(4, -0.68), "Alıcı hücre zarı", "c", { bold: true, small: true }),
      txt(v(4, -1.03), " ", "c"),
    ];
    for (const x of [3, 5]) {
      els.push(poly([v(x - 0.26, 0.51), v(x - 0.16, 0.22), v(x + 0.16, 0.22), v(x + 0.26, 0.51)], { tone: "b", open: true, bold: true }));
    }
    if (step < 2) {
      els.push(ball(v(4, step === 0 ? 3.02 : 2.6), 0.37, "a"));
    }
    const messengerPositions = [
      [v(3.87, 3.04), v(4.13, 3.04), v(4, 2.89)],
      [v(3.55, 1.48), v(4, 1.68), v(4.45, 1.38)],
      [v(3, 0.4), v(5, 0.4), v(4, 1.45)],
      [v(4, 1.07), v(4, 1.46), v(4, 1.86)],
    ];
    for (const p of messengerPositions[step]) els.push(ball(p, 0.095, "warn"));
    if (step === 0) els.push(vec(v(2.65, 3.55), v(3.2, 3.25), { tone: "ink" }));
    if (step === 1) els.push(vec(v(4, 2.12), v(4, 1.79), { tone: "ink" }));
    if (step === 3) els.push(vec(v(4.43, 1.27), v(4.43, 2.08), { tone: "ink" }));
    return { els, readout: [stages[step].readout] };
  },
};
