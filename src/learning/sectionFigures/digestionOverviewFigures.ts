import type { El, Tone } from "./figureKit";
import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";

const digestionStages = [
  {
    title: "Ağızdan giriş",
    label: "Besinin alınması",
    readout: "Dişler besini fiziksel parçalara ayırır. Dil ve tükürükle oluşan lokma yutaktan yemek borusuna ilerler.",
  },
  {
    title: "Lümende sindirim",
    label: "Salgılar ve lümen",
    readout: "Mide ve ince bağırsakta besinler işlenir. Karaciğerin safrası ve pankreas sıvısı kanallarla duodenuma ulaşır.",
  },
  {
    title: "Epitelden emilim",
    label: "Kan ve lenf",
    readout: "Sindirim ürünlerinin çoğu ince bağırsakta epitelden kan veya lenf yollarına geçer. Ürünün türü hangi yola gideceğini etkiler.",
  },
  {
    title: "Artığın uzaklaşması",
    label: "Kolon ve rektum",
    readout: "Emilmeden kalan içerik çekumdan kolona, rektuma ve anüse ilerler. Kalın bağırsakta su ve iyonların emilimi de sürer.",
  },
] as const;

export const digestionPathFigure = mk({
  caption: "Ağızdan anüse sindirim yolu ve yardımcı organlar önden şemada gösterilir. Salgı kanalı ile lokmanın geçtiği boşluk ayrı izlenir.",
  alt: "Önde ağız, yutak, yemek borusu, mide, ince bağırsak ve etrafında kolon altta rektum ve anüs. Karaciğer ile pankreas yandan kanal gönderir. Dört adımda giriş, sindirim, emilim ve artık yolu vurgulanır.",
  h: 438,
  steps: digestionStages.map(({ title }) => title),
  draw: (_value, step) => {
    const tone = (index: number): Tone => step === index ? "a" : "muted";
    const els: El[] = [
      S([[129, 54], [153, 40], [174, 52], [177, 67], [159, 81], [132, 69]], { tone: tone(0), fill: tone(0), bold: step === 0 }),
      S([[163, 70], [178, 103], [182, 154], [184, 178]], { tone: tone(0), open: true, bold: true }),
      S([[185, 150], [204, 130], [243, 126], [275, 148], [282, 178], [269, 202], [247, 213], [225, 226], [192, 223], [183, 209], [202, 191], [204, 178]], { tone: tone(1), fill: tone(1), bold: step === 1 }),
      S([[95, 149], [124, 136], [160, 138], [179, 151], [173, 171], [135, 192], [102, 194], [93, 181]], { tone: tone(1), fill: tone(1) }),
      C(144, 186, 10, { tone: tone(1), fill: tone(1) }),
      S([[185, 220], [210, 227], [247, 222], [264, 218], [252, 236], [212, 237], [181, 235]], { tone: tone(1), fill: tone(1) }),
      S([[137, 246], [210, 256], [242, 271], [203, 283], [144, 277], [129, 295], [187, 304], [242, 304], [230, 324], [158, 324], [134, 345], [170, 356]], { tone: tone(2), open: true, bold: true }),
      S([[111, 359], [101, 329], [101, 279], [108, 230], [143, 224], [207, 236], [270, 230], [280, 263], [280, 320], [264, 350], [229, 350], [211, 369], [210, 407]], { tone: tone(3), open: true, bold: true }),
      S([[110, 359], [111, 374], [124, 384]], { tone: tone(3), open: true, thin: true }),
      T(319, 34, digestionStages[step].label, "e", { tone: "a", bold: true }),
    ];
    if (step === 0) {
      els.push(...lead(148, 58, 345, 83, "Ağız", "a", true));
      els.push(...lead(166, 76, 343, 132, "Yutak", "a", true));
      els.push(...lead(181, 120, 344, 176, "Yemek borusu", "a", true));
      els.push(C(143, 71, 6, { tone: "b", fill: "b" }));
      els.push(...lead(143, 72, 164, 105, "Tükürük bezi", "b", true, "w"));
    } else if (step === 1) {
      els.push(A(150, 187, 182, 221, "b", { bold: true }));
      els.push(A(226, 228, 183, 224, "b", { bold: true }));
      els.push(...lead(250, 162, 346, 127, "Mide", "a", true));
      els.push(...lead(124, 162, 129, 89, "Karaciğer", "a", true, "w"));
      els.push(...lead(145, 188, 158, 123, "Safra kesesi", "b", true, "w"));
      els.push(...lead(242, 230, 342, 215, "Pankreas", "a", true));
      els.push(...lead(184, 222, 343, 271, "Duodenum", "b", true));
    } else if (step === 2) {
      els.push(...lead(185, 302, 338, 252, "İnce bağırsak", "a", true));
      els.push(A(235, 302, 315, 292, "c", { bold: true }), T(330, 292, "Kana", "e", { tone: "c", bold: true }));
      els.push(A(231, 325, 315, 351, "b", { bold: true }), T(330, 351, "Lenfe", "e", { tone: "b", bold: true }));
    } else {
      els.push(...lead(109, 351, 103, 326, "Çekum", "a", true, "w"));
      els.push(...lead(115, 375, 112, 390, "Apandis", "a", true, "w"));
      els.push(...lead(276, 295, 347, 255, "Kolon", "a", true));
      els.push(...lead(217, 368, 343, 346, "Rektum", "a", true));
      els.push(...lead(210, 408, 341, 401, "Anüs", "a", true));
    }
    return { els, readout: [digestionStages[step].readout] };
  },
});

export const lipidDigestionFigure = mk({
  caption: "Bir yağ damlasını iki ölçekte izle. Damlacık şeması toplam yağ hacmini, molekül şeması bağ değişimini gösterir.",
  alt: "İlk adımda bir büyük yağ damlası. İkinci adımda sekiz küçük damlacık. Üçüncü adımda tek trigliseritin temsili yapısından iki yağ asidi ayrılır ve bir monoaçilgliserol kalır.",
  h: 312,
  steps: ["Büyük damla", "Safra ile dağılma", "Lipazla bağların hidrolizi"],
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(C(150, 154, 64, { tone: "warn", fill: "warn", bold: true }));
      els.push(...lead(200, 155, 275, 147, "Bir büyük damla", "warn", true));
      return { els, readout: ["Yağ molekülleri aynı fazda toplanır. Lipaz damlanın çevresindeki yüzeyde etkili olabilir."] };
    }
    if (step === 1) {
      for (const y of [102, 202]) {
        for (const x of [74, 167, 260, 353]) els.push(C(x, y, 32, { tone: "warn", fill: "warn", bold: true }));
      }
      els.push(T(243, 276, "Toplam yağ hacmi aynı", "c", { tone: "warn", bold: true }));
      return { els, readout: ["Bir küre sekiz eş damlaya ayrılırsa yarıçaplar yarıya, toplam alan iki katına çıkar. Örnek dağılımda trigliserit bağları henüz kesilmez."] };
    }
    els.push(L(113, 82, 113, 222, { tone: "b", bold: true }));
    for (const y of [104, 150, 197]) els.push(C(113, y, 5, { tone: "b", fill: "b" }));
    const acid = (x: number, y: number) => S([[x, y], [x+22, y-7], [x+46, y+7], [x+70, y-7], [x+91, y]], { tone: "warn", open: true, bold: true });
    els.push(acid(113, 150), acid(308, 103), acid(308, 193));
    els.push(T(165, 253, "Monoaçilgliserol", "c", { tone: "b", bold: true }));
    els.push(T(350, 251, "İki yağ asidi", "c", { tone: "warn", bold: true }));
    return { els, readout: ["Pankreatik lipaz çoğu trigliseritten iki yağ asidi ayırır. Geriye bir yağ asidi bağlı monoaçilgliserol kalır. Bu adım kimyasal bağların hidrolizidir."] };
  },
});

const toothGroups = [
  { name: "Kesici dişler", count: 2, explanation: "Öndeki iki kesici yiyecekten parça kesmeye yardım eder." },
  { name: "Köpek dişi", count: 1, explanation: "Kesicilerin yanındaki tek sivri köpek dişi parça koparmaya yardım eder." },
  { name: "Küçük azılar", count: 2, explanation: "İki küçük azı besinin ezilmesini ve öğütülmesini destekler." },
  { name: "Büyük azılar", count: 3, explanation: "Arkaya doğru geniş yüzeyli üç büyük azı bulunur. Son diş üçüncü azıdır." },
] as const;
const toothPositions = [[18, 71], [43, 74], [70, 87], [94, 108], [117, 140], [135, 175], [150, 213], [160, 252]] as const;
const toothGroupForPosition = toothGroups.flatMap((group, index) => Array.from({ length: group.count }, () => index));

export const dentalArchFigure = mk({
  caption: "Üst çenenin ağız içinden görünümünü gösteren şema. Orta çizginin iki yanında aynı dört diş grubu görünür. Tam erişkin dizilim örneğidir.",
  alt: "At nalı biçiminde üst diş kemeri. Orta çizginin her yanında önden arkaya iki kesici, bir köpek dişi, iki küçük azı ve üç büyük azı yer alır.",
  h: 344,
  steps: toothGroups.map(({ name }) => name),
  draw: (_value, step) => {
    const els: El[] = [
      S([[112, 251], [113, 181], [141, 112], [185, 64], [266, 42], [347, 64], [391, 112], [419, 181], [420, 251]], { tone: "muted", open: true, bold: true }),
      S([[153, 245], [179, 143], [221, 108], [266, 103], [312, 108], [353, 143], [379, 245]], { tone: "muted", open: true }),
      L(266, 53, 266, 276, { tone: "muted", dash: true }),
      T(266, 178, "Damak", "c", { tone: "muted", bold: true }),
    ];
    toothPositions.forEach(([offset, y], index) => {
      const group = toothGroupForPosition[index];
      const emphasis = group === step;
      const tone: Tone = emphasis ? "a" : "muted";
      for (const side of [-1, 1]) {
        const x = 266 + side * offset;
        if (group === 0) {
          els.push(S([[x-10, y-8], [x+9, y-8], [x+10, y+8], [x-10, y+8]], { tone, fill: tone, bold: emphasis }));
        } else if (group === 1) {
          els.push(S([[x-9, y-10], [x+9, y-10], [x+12, y+2], [x, y+13], [x-12, y+2]], { tone, fill: tone, bold: emphasis }));
        } else {
          const width = group === 2 ? 12 : 16;
          els.push(S([[x-width, y-10], [x+width, y-10], [x+width, y+11], [x-width, y+11]], { tone, fill: tone, bold: emphasis }));
          els.push(L(x-6, y, x+6, y, { tone }));
          if (group === 3) els.push(L(x, y-6, x, y+6, { tone }));
        }
      }
    });
    const group = toothGroups[step];
    els.push(T(266, 311, `Her yarım çenede ${group.count}`, "c", { tone: "a", bold: true }));
    return { els, readout: [group.explanation, "Tam dizilimde 8 diş bir yarım çeneye, 16 diş bir çeneye karşılık gelir."] };
  },
});

export const mouthStructuresFigure = mk({
  caption: "Ağız önden şeması. Yiyeceğin dişler, dil, damak ve yutakla ilişkisini bu çizimde takip et.",
  alt: "Dudakların içinde diş dizisi, üst arka bölümde damak ve küçük dil, ortada yutak açıklığı, altta geniş dil görünür.",
  h: 320,
  draw: () => {
    const els: El[] = [
      S([[65, 145], [89, 73], [161, 52], [223, 70], [275, 124], [274, 179], [233, 241], [169, 266], [98, 246], [69, 207]], { tone: "warn", fill: "warn", bold: true }),
      S([[79, 145], [100, 97], [161, 72], [219, 86], [257, 128], [256, 183], [222, 223], [170, 243], [110, 228], [82, 198]], { tone: "a", fill: "a" }),
      S([[113, 140], [139, 110], [170, 102], [201, 112], [226, 140], [214, 167], [122, 168]], { tone: "muted", fill: "muted" }),
      S([[162, 111], [181, 111], [182, 136], [172, 149], [164, 135]], { tone: "b", fill: "b" }),
      S([[96, 203], [133, 162], [194, 159], [234, 190], [225, 218], [172, 239], [127, 230]], { tone: "warn", fill: "warn", bold: true }),
      ...lead(216, 87, 322, 57, "Damak", "a", true),
      ...lead(174, 137, 322, 105, "Küçük dil", "b", true),
      ...lead(206, 145, 320, 158, "Yutak girişi", "muted", true),
      ...lead(193, 202, 321, 212, "Dil", "warn", true),
      ...lead(158, 250, 321, 266, "Alt dudak", "warn", true),
    ];
    for (const [x, y] of [[109, 100], [128, 88], [150, 83], [172, 83], [195, 89], [218, 102]]) {
      els.push(C(x, y, 8, { tone: "ink", fill: "muted" }));
    }
    els.push(...lead(155, 83, 123, 36, "Üst dişler", "ink", true, "w"));
    return { els, readout: ["Dişler ve çene besini parçalar. Dil ile yanaklar tükürükle karışmasına ve lokmanın yutağa yönelmesine yardım eder."] };
  },
});
