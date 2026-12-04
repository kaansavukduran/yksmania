import { A, C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const tasteEpitheliumFigure = mk({
  caption: "Tat tomurcuğunun şematik kesiti. Yüzeydeki tat açıklığını ve daha derindeki duyu siniri bağlantısını ayrı incele.",
  alt: "Bir epitel tabakasının içinde oval tat tomurcuğu. İçindeki uzun hücreler üstteki küçük tat açıklığına yakınlaşır. Alt kısımda dallanan duyu siniri lifleri hücrelere temas eder.",
  h: 335,
  steps: ["Tat açıklığı", "Duyu siniri bağlantısı"],
  draw: (_value, step) => {
    const els: El[] = [
      R(45, 101, 355, 229, { tone: "a", fill: "a", thin: true }),
      L(45, 229, 355, 229, { tone: "muted", dash: true }),
      S([[185, 102], [159, 142], [148, 181], [168, 216], [198, 225], [231, 215], [250, 180], [238, 144], [215, 102]], { tone: "b", fill: "b", bold: true }),
      L(188, 101, 211, 101, { tone: "ink", thin: true }),
      T(125, 64, "Ağız yüzeyi", "c", { tone: "muted" }),
    ];
    for (const dir of [-1, 1]) {
      for (const shift of [12, 26]) {
        els.push(S([[200 + dir * 5, 110], [200 + dir * shift, 150], [200 + dir * (shift + 4), 183], [200 + dir * (shift - 4), 215]], { tone: "b", open: true, thin: true }));
        els.push(C(200 + dir * (shift + 5), 171, 3.2, { tone: "b", fill: "b" }));
      }
    }
    els.push(
      S([[200, 314], [201, 275], [200, 238], [188, 221]], { open: true, tone: "c", bold: step === 1 }),
      S([[201, 275], [227, 253], [226, 221]], { open: true, tone: "c", bold: step === 1 }),
      ...lead(247, 182, 327, 170, "Tat tomurcuğu", "b", true),
    );
    if (step === 0) {
      els.push(A(201, 52, 201, 92, "warn"), ...lead(211, 101, 309, 91, "Tat açıklığı", "warn", true));
    } else {
      els.push(...lead(224, 250, 317, 261, "Duyu siniri", "c", true));
    }
    return { els, readout: [step === 0
      ? "Çözünmüş maddeler tat açıklığına ulaşır. Tat hücrelerinin yüzeye bakan uçları açıklığa yakındır."
      : "Tat hücreleri duyu siniri liflerine bilgi iletir. Liflerin bağlantısı tomurcuğun dokuya bakan dip tarafındadır."] };
  },
});

const regions = [
  { name: "Matriks", point: [139, 103], detail: "Hücreler arasındaki matriks, lifleri ve liflerin çevresindeki temel maddeyi içerir." },
  { name: "Kollajen lif", point: [173, 138], detail: "Kollajen lif çekmeye karşı dayanıklılık sağlar. Uzun, kalın eğriyle gösterilir." },
  { name: "Elastik lif", point: [311, 111], detail: "Elastik lif gerilmenin ardından eski biçime dönmeye katkı sağlar. İnce ve dalgalı çizgiyi izle." },
  { name: "Fibroblast", point: [181, 213], detail: "İğ biçimli fibroblast, lifler ve temel maddenin bileşenlerini üretir." },
  { name: "Makrofaj", point: [324, 223], detail: "Düzensiz şekilli makrofaj, hücre artıklarını ve yabancı parçacıkları içine alabilir." },
  { name: "Yağ hücresi", point: [302, 165], detail: "Yuvarlak yağ hücresi enerji depolar. Büyük yağ damlası çekirdeği kenara iter." },
  { name: "Kılcal damar", point: [252, 70], detail: "Kan damardan geçer. Hücrelerin çevresindeki matriks, kılcal damar ile hücreler arasındaki madde alışverişine ortam sağlar." },
] as const;

export const connectiveMatrixFigure = mk({
  caption: "Gevşek bağ dokusu şeması. Hücreleri, lifleri, damar ve matriksi seçerek karşılaştır.",
  alt: "Açık matriks içinde iki farklı lif çizgisi, iğ şeklinde fibroblast, girintili makrofaj, büyük yuvarlak yağ hücresi ve içinde alyuvarlar olan kılcal damar bulunur.",
  h: 288,
  picks: regions.map(({ name, detail }) => ({ label: name, title: name, detail: [detail] })),
  draw: (_value, _step, pick) => {
    const els: El[] = [
      R(77, 48, 377, 258, { tone: "muted", fill: "muted", thin: true }),
      S([[82, 170], [112, 152], [173, 138], [219, 154], [269, 142], [332, 132], [371, 144]], { open: true, tone: "a", bold: true }),
      S([[83, 129], [114, 108], [139, 126], [178, 103], [207, 118], [244, 94], [277, 109], [311, 111], [338, 94], [371, 107]], { open: true, tone: "c" }),
      S([[144, 229], [159, 213], [184, 201], [219, 192], [204, 211], [183, 225]], { tone: "b", fill: "b" }),
      C(183, 213, 5, { tone: "b", fill: "b" }),
      S([[310, 211], [321, 207], [331, 213], [345, 208], [348, 221], [341, 234], [328, 240], [313, 232], [303, 224]], { tone: "warn", fill: "warn" }),
      C(326, 224, 5, { tone: "warn", fill: "warn" }),
      C(301, 164, 24, { tone: "b", fill: "b" }),
      C(306, 181, 4, { tone: "b", fill: "b" }),
      R(126, 57, 341, 84, { tone: "warn", fill: "warn" }),
    ];
    for (const x of [181, 235, 289]) els.push(C(x, 70, 6, { tone: "warn", fill: "warn" }));
    const labelY = (index: number) => 45 + 35 * index;
    const region = regions[pick];
    if (region) {
      const [x, y] = region.point;
      els.push(L(x, y, 380, labelY(pick), { tone: "ink", thin: true }), C(x, y, 3, { tone: "ink", fill: "ink" }));
    }
    regions.forEach(({ name }, index) => els.push(T(389, labelY(index), name, "e", { pick: index, bold: index === pick })));
    return { els, readout: [region?.detail ?? "Bir yapıyı seç. Hücre içi yapılar ile liflerin bulunduğu hücre dışı alanı ayrı izle."] };
  },
});
