import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const carbonChainHybridizationTitle = "Karbonları tek tek seç ve bağları say";
export const carbonChainHybridizationExampleTitle = "Bir zincirde üç hibritleşme türü";

const bondOrders = [2, 1, 1, 3] as const;
const hybrids = { 2: "sp", 3: "sp²", 4: "sp³" } as const;
const groupText = ["C", "CH", "CH₂", "CH₃", "CH₄"];

export function carbonChainCounts(orders: readonly (1 | 2 | 3)[]) {
  const atoms = Array.from({ length: orders.length + 1 }, (_, i) => {
    const neighbors = Number(i > 0) + Number(i < orders.length);
    const hydrogen = 4 - ((orders[i - 1] ?? 0) + (orders[i] ?? 0));
    if (hydrogen < 0) throw new RangeError("Karbonun bağ derecesi toplamı dördü aşamaz.");
    const regions = neighbors + hydrogen;
    return { hydrogen, regions, hybrid: hybrids[regions as keyof typeof hybrids] };
  });
  return {
    atoms,
    sigma: orders.length + atoms.reduce((count, atom) => count + atom.hydrogen, 0),
    pi: orders.reduce((count, order) => count + order - 1, 0),
  };
}

const chain = carbonChainCounts(bondOrders);
const positions = [-5.3, -2.65, 0, 2.65, 5.3];

export const carbonChainHybridizationFigure: FigureDef = {
  caption: "Her adımda bir karbonu seç. Çizgiler açık formüldeki bağ sırasını, alt satır seçili karbonun elektron bölgelerini gösterir.",
  alt: "Beş karbonlu zincir. Birinci ile ikinci karbon arasında çift bağ, üçüncüye ve dördüncüye tek bağ, dördüncü ile beşinci arasında üçlü bağ var. Hidrojen sayısı her karbonun üstünde.",
  steps: [...positions.map((_, i) => `${i + 1}. karbon`), "Zincirin bağ toplamı"],
  draw: (_, step) => {
    const els: El[] = [];
    bondOrders.forEach((order, index) => {
      for (let line = 0; line < order; line++) {
        const y = (line - (order - 1) / 2) * 0.19;
        els.push(seg(v(positions[index] + 0.22, y), v(positions[index + 1] - 0.22, y), { tone: "muted", thin: true }));
      }
    });
    chain.atoms.forEach(({ hydrogen }, index) => {
      const x = positions[index];
      els.push(
        ball(v(x, 0), index === step ? 0.2 : 0.14, index === step ? "b" : "ink"),
        txt(v(x, 0.23), groupText[hydrogen], "n", { bold: true }),
        txt(v(x, -0.26), String(index + 1), "s", { small: true }),
      );
    });
    const atom = chain.atoms[step];
    return {
      els,
      readout: atom
        ? [`${step + 1}. karbon ${atom.regions} elektron bölgesi, ${atom.hybrid} hibritleşmesi.`, "Aynı komşuya giden çift veya üçlü bağ, elektron bölgesi sayımında bir bölgedir."]
        : [`Toplam ${chain.sigma} σ ve ${chain.pi} π bağı.`, "Her bağlı atom çifti bir σ bağı verir. Çift bağ bir, üçlü bağ iki π bağı ekler."],
    };
  },
};

const example: WorkedExample = {
  title: carbonChainHybridizationExampleTitle,
  prompt: "H₂C=CH–CH₂–C≡CH zincirinde karbonları soldan sağa say. Her birinin hibritleşmesi ve bütün zincirde σ ile π bağı sayısı nedir?",
  strategy: "Her karbonun doğrudan bağlı olduğu atomları say. Sonra molekülün tüm bağlarına ayrı bak.",
  steps: [
    { label: "Çift bağın uçlarına bak", explanation: "Birinci ve ikinci karbonda üçer bağlı komşu var. Çift bağ tek bölge sayılır. İki karbon da sp².", figureTitle: carbonChainHybridizationTitle },
    { label: "Ortayı ve üçlü bağın uçlarını ayır", explanation: "Ortadaki CH₂ iki karbona ve iki hidrojene bağlı, sp³. Üçlü bağı taşıyan iki karbonun ikişer komşusu var, sp.", figureTitle: carbonChainHybridizationTitle },
    { label: "Zincirdeki bütün bağları say", explanation: "Dört C–C ve altı C–H bağı birer σ verir. Çift bağ bir, üçlü bağ iki π verir. Toplam 10 σ ve 3 π.", figureTitle: carbonChainHybridizationTitle },
  ],
  answer: "Sıra sp², sp², sp³, sp, sp. Toplam 10 σ ve 3 π bağı.",
  check: "Ortadaki karbonun dört bölgesi var. Üçlü bağın iki ucunda toplam iki sp karbon var.",
  pitfall: "Üçlü bağın üç çizgisini üç ayrı komşu saymak.",
};

export const carbonChainHybridizationSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: carbonChainHybridizationTitle,
  figureTitle: carbonChainHybridizationTitle,
  paragraphs: [
    "Bu karbon zincirinde her karbonun doğrudan bağlı olduğu atomları say. Dört bölge sp³, üç bölge sp², iki bölge sp ile eşleşir.",
    "σ ve π toplamında bütün molekülü tara. İki atom arasındaki ilk bağ σ’dır. İkinci ve üçüncü çizgi birer π bağı ekler.",
  ],
  table: {
    headers: ["Karbon", "Bölge", "Hibritleşme"],
    rows: chain.atoms.map(({ regions, hybrid }, i) => [String(i + 1), String(regions), hybrid]),
    layout: "table",
  },
  summary: "Yerel hibritleşme her karbonun komşularından, σ ve π toplamı molekülün tüm bağlarından okunur.",
  appendSection: true,
  examples: [example],
};
