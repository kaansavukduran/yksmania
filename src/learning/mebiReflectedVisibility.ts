import type { GuideSection, WorkedExample } from "./guides/types";

export const reflectedVisibilityTitle = "Topu görmek için ışığın iki yolu";
export const reflectedVisibilityExampleTitle = "Aydınlık top, kapalı ışık yolu";

export const reflectedVisibilityCases = [
  { label: "Lamba açık, yol açık", lamp: true, obstacle: false, result: "Işık göze ulaşır" },
  { label: "Lamba kapalı", lamp: false, obstacle: false, result: "Topa ışık gelmez" },
  { label: "Araya engel koy", lamp: true, obstacle: true, result: "Gözün yolu kapalı" },
] as const;

export const reflectedVisibilitySection: GuideSection = {
  title: reflectedVisibilityTitle,
  figureTitle: reflectedVisibilityTitle,
  paragraphs: [
    "Mat top kendi ışığını üretmez. Yanan lambadan çıkan ışığın bir bölümü topa gelir. Top ışığın bir kısmını soğurur, bir kısmını çeşitli yönlere yansıtır. Yansıyan ışığın göze gelen kısmı topu görmemizi sağlar.",
    "Lambayı kapat ve iki ışık yoluna bak. Başka bir kaynak yoksa topa doğrudan ışık gelmez. Sonra lambayı açıp top ile gözün arasına opak engel koy. Top aydınlanır ama göz topu göremez.",
    "Gerçek siyah bir yüzey görünür ışığın büyük bölümünü soğurabilir. Yansıyan miktar küçük de olsa yüzeyi görebiliriz. Bütün ışığı soğuran ideal yüzey, bu durumda çevresinden gelen ışığın kesilmesiyle silüet olarak seçilebilir.",
    "Aynı ortamda yansımadan önce ve sonra ışığın hızı ve frekansı aynı kalır. Bir yüzey farklı renkleri farklı oranlarda yansıtırsa gözümüze gelen renklerin karışımı değişebilir.",
  ],
};

export const reflectedVisibilityExample: WorkedExample = {
  title: "Top aydınlandığı hâlde neden görünmüyor?",
  prompt: "Lamba topu aydınlatıyor. Top ile göz arasına, topun gözden görünen bölümünü tamamen kapatan opak levha konuyor. Yalnız çizilen ışık yollarını hesaba katarsak gözlemci topu görür mü?",
  strategy: "Lambadan topa ve toptan göze giden yolları ayrı denetle.",
  steps: [
    { label: "Birinci yol", explanation: "Lambadan topa giden yol açık olduğundan top aydınlanır." },
    { label: "İkinci yol", explanation: "Topun yansıttığı ışığın göze giden yolu levhayla kesilir.", figureTitle: reflectedVisibilityExampleTitle },
  ],
  answer: "Hayır. Top aydınlanır ama toptan göze ışık ulaşmaz.",
  check: "Levha kaldırıldığında yansıyan ışık göze ulaşabilir. Lambaya dokunmak gerekmez.",
  pitfall: "Cismi aydınlatmayı, gözlemcinin onu görebilmesi için tek koşul saymak.",
};
