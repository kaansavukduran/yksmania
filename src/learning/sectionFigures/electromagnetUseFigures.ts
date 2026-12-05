import { bellCycleTitle, bellPhases, electromagneticConversionTitle, electromagnetUses, electromagnetUsesTitle } from "../electromagnetUses";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function box(left: number, bottom: number, right: number, top: number, tone: Tone): El {
  return poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone, fill: tone });
}

function coil(x: number, y: number, tone: Tone): El[] {
  return Array.from({ length: 5 }, (_, index) =>
    circle(v(x + (index - 2) * .19, y), .15, { tone }),
  );
}

function bell(index: number) {
  const phase = bellPhases[index];
  const position = phase.arm ? 1.58 : .87;
  const contact: Tone = phase.contactClosed ? "a" : "warn";
  return {
    els: [
      txt(v(0, 2.05), "Tokmak ve kontak", "c", { bold: true }),
      box(1.36, -.03, 2.76, .55, "muted"),
      ...coil(2.06, .27, phase.current ? "a" : "muted"),
      txt(v(-1.74, .28), phase.current ? "Bobinde akım var" : "Bobin akımsız", "c", { small: true }),
      circle(v(.93, .16), .07, { tone: "ink", fill: "ink" }),
      seg(v(.93, .16), v(position - .06, 1.1), { tone: "a", bold: true }),
      ...(phase.current ? [vec(v(1.05, .7), v(1.55, .7), { tone: "c" })] : []),
      circle(v(position, 1.15), .14, { tone: "warn", fill: "warn" }),
      circle(v(2.05, 1.03), .33, { tone: "muted" }),
      poly([v(-.8, 1.13), v(-.62, 1.25), v(-.43, 1.04), v(-.25, 1.25), v(-.07, 1.04), v(.1, 1.25), v(position - .16, 1.15)], { tone: "b", open: true }),
      txt(v(-.45, 1.55), "Yay", "c", { small: true, tone: "b" }),
      txt(v(2.55, 1.03), "Zil", "c", { small: true }),
      seg(v(-2.52, -.65), v(-.85, -.65), { tone: contact }),
      circle(v(-.8, -.65), .055, { tone: contact }),
      seg(v(-.75, -.65), v(.72, phase.contactClosed ? -.65 : -.12), { tone: contact, bold: true }),
      circle(v(.78, -.65), .055, { tone: contact }),
      seg(v(.83, -.65), v(2.52, -.65), { tone: contact }),
      txt(v(0, -1.2), phase.contactClosed ? "Kontak kapalı" : "Kontak açık", "c", { bold: true }),
    ],
    readout: [phase.detail],
  };
}

function soundWave(x: number): El {
  const samples = Array.from({ length: 37 }, (_, index) =>
    v(x + index * .055, .55 * Math.sin(index * Math.PI / 9)),
  );
  return poly(samples, { open: true, tone: "b" });
}

function audio(microphone: boolean) {
  const direction = microphone ? -1 : 1;
  return {
    els: [
      txt(v(-2.34, 1.44), "Elektrik sinyali", "c", { small: true }),
      txt(v(2.25, 1.44), "Ses dalgası", "c", { small: true }),
      txt(v(0, 1.44), "Bobin ve zar", "c", { small: true, bold: true }),
      soundWave(-3.3),
      ...coil(-.31, 0, "a"),
      poly([v(.2, -.78), v(.57, -.37), v(.68, 0), v(.57, .37), v(.2, .78)], { open: true, tone: "ink" }),
      ...[.8, 1.13, 1.55].map((radius) => poly(
        Array.from({ length: 13 }, (_, index) => {
          const angle = ((index - 6) * Math.PI) / 28;
          return v(1.4 + radius * Math.cos(angle), radius * Math.sin(angle));
        }),
        { open: true, tone: "b" },
      )),
      vec(v(-direction * 2, -.98), v(direction * 2, -.98), { tone: "c", bold: true }),
      txt(v(0, -1.36), microphone ? "Sesten elektrik sinyaline" : "Elektrik sinyalinden sese", "c", { small: true }),
    ],
    readout: [microphone ? electromagnetUses[4].step : electromagnetUses[3].step],
  };
}

function rotatingCoil(motor: boolean) {
  const objects = motor ? [
    box(-1.42, -.58, 1.42, .58, "a"),
    circle(v(0, 0), .12, { tone: "ink" }),
    circle(v(0, 0), .04, { tone: "ink", fill: "ink" }),
    txt(v(.02, .87), "Dönme ekseni", "c", { small: true }),
    vec(v(-1.05, .12), v(-1.05, .91), { tone: "warn", bold: true }),
    vec(v(1.05, -.12), v(1.05, -.91), { tone: "warn", bold: true }),
    txt(v(-1.4, 1.02), "F₁", "c", { bold: true }),
    txt(v(1.4, -1.03), "F₂", "c", { bold: true }),
    txt(v(0, -1.46), "Kuvvet çifti mili döndürür", "c", { small: true }),
  ] : [
    poly([v(-1.65, .64), v(-1.1, 1.09), v(0, 1.35), v(1.1, 1.09), v(1.65, .64)], { open: true, tone: "muted", smooth: true }),
    seg(v(0, -.64), v(0, .94), { tone: "muted", dash: true }),
    vec(v(0, -.64), v(.87, .93), { tone: "a", bold: true }),
    circle(v(0, -.64), .09, { tone: "ink", fill: "ink" }),
    txt(v(0, -1.27), "Akım arttığında ibre daha çok sapar", "c", { small: true }),
  ];
  return [
    box(-3.08, -.6, -2.32, .6, "warn"),
    box(2.32, -.6, 3.08, .6, "b"),
    txt(v(-2.7, 0), "N", "c", { bold: true }),
    txt(v(2.7, 0), "S", "c", { bold: true }),
    ...objects,
  ];
}

function maglev(): El[] {
  return [
    box(-3.18, .83, 3.18, 1.12, "muted"),
    txt(v(0, 1.51), "Çelik kılavuz ray", "c", { bold: true }),
    poly([v(-1.75, .64), v(-2.03, .17), v(-2.03, -.78), v(2.03, -.78), v(2.03, .17), v(1.75, .64)], { open: true, tone: "a" }),
    ...coil(-1.56, .22, "a"),
    ...coil(1.56, .22, "a"),
    ...[-1.56, 1.56].map(x => vec(v(x, .38), v(x, .75), { tone: "warn", bold: true })),
    txt(v(0, .18), "Çekim", "c", { small: true }),
    txt(v(0, -.35), "Araç", "c"),
    txt(v(0, -1.29), "Bobin akımı hava aralığını denetler", "c", { small: true }),
  ];
}

export const electromagnetUseFigures = {
  [electromagnetUsesTitle]: {
    alt: "Altı düzeneğin giriş ve çıkışını karşılaştıran öğretim çizimleri. Seçili düzeneğin parçaları ve etkisi adlandırılır.",
    caption: "Bir düzenek seç. Şemadaki parçaları ve ürettiği değişimi tabloda karşılaştır.",
    steps: electromagnetUses.map(item => item.name),
    draw: (_unused, step) => {
      const draw = [
        () => rotatingCoil(false),
        maglev,
        () => bell(0).els,
        () => audio(false).els,
        () => audio(true).els,
        () => rotatingCoil(true),
      ][step];
      const use = electromagnetUses[step];
      return { els: draw(), readout: [use.step + ". Çıkış: " + use.output + "."] };
    },
  },
  [electromagneticConversionTitle]: {
    alt: "Hoparlör ve dinamik mikrofon için elektrik sinyali, bobin, zar ve ses. Ok seçilen dönüştürme yönünü gösterir.",
    caption: "Ok enerji ve sinyal dönüşümünün yönünü belirtir. İki düzeneğin parçaları benzer olabilir.",
    steps: ["Hoparlör", "Dinamik mikrofon"],
    draw: (_unused, step) => audio(step === 1),
  },
  [bellCycleTitle]: {
    alt: "Düğme basılıyken elektrikli zilin kolu ve seri kontağı. Üç adımda bobin akımı, tokmak ve kontak birlikte değişir.",
    caption: "İlk vuruşun ardından kontak açılır. Yayın geri getirdiği kolla çevrim yeniden başlar.",
    steps: bellPhases.map(phase => phase.label),
    draw: (_unused, step) => bell(step),
  },
} satisfies Record<string, FigureDef>;
