import type { WorkedExample } from "./guides/types";

export const grainSortTitle = "Önce elek mi, mıknatıs mı?";
export const grains = {
  demir: { diameter: 3, magnetic: true },
  ahşap: { diameter: 3, magnetic: false },
  cam: { diameter: 8, magnetic: false },
} as const;
export type Grain = keyof typeof grains;
const mixture: Grain[] = ["demir", "ahşap", "cam"];
export const sortTools = ["Mıknatıs", 1, 5, 10] as const;
type Tool = typeof sortTools[number];
export const toolName = (tool: Tool) => tool === "Mıknatıs" ? tool : tool + " mm elek";
export const grainNames = (kinds: Grain[]) => kinds.length ? kinds.map(k => "2 " + k).join(", ") : "boş";
export const grainKey = mixture.map(k => "2 " + k + " (" + grains[k].diameter + " mm)").join(", ");

export type SortTrial = { first?: 5 | "Mıknatıs"; tool?: Tool };
function split(input: Grain[], tool: Tool) {
  const keep = (kind: Grain) => tool === "Mıknatıs" ? grains[kind].magnetic : grains[kind].diameter > tool;
  return { held: input.filter(keep), free: input.filter(k => !keep(k)) };
}
export function grainSort({ first, tool }: SortTrial) {
  const previous = first && split(mixture, first);
  const saved = previous?.held ?? [];
  const input = previous?.free ?? mixture;
  if (!tool) return { saved, input, result: null };
  const { held, free } = split(input, tool);
  const separated = held.length > 0 && free.length > 0;
  const magnet = tool === "Mıknatıs";
  let why: string;
  if (separated) {
    why = magnet
      ? "Demir mıknatısa çekildi. Diğer bilyeler yerinde kaldı."
      : "Cam bilyelerin çapı 5 mm’den büyük. Onlar üstte kaldı, 3 mm çapındakiler geçti.";
  } else if (magnet) {
    why = "Demir zaten ayrıldı. Mıknatıs ahşapla camı ayıramaz. Çaplarını karşılaştır.";
  } else if (tool === 5) {
    why = "Demir ve ahşap aynı çapta. İkisi de geçti. Bu ikisini çaplarına göre ayıramazsın.";
  } else {
    why = held.length
      ? "1 mm açıklıktan en küçük bilye bile geçemez. Hepsi üstte kaldı."
      : "10 mm açıklıktan bütün bilyeler geçti. Ayrı bir grup oluşmadı.";
  }
  return { saved, input, result: {
    held, free, separated, magnet, why,
    complete: separated && saved.length > 0,
    left: magnet ? "Çekilen" : "Üstte kalan",
    right: magnet ? "Kalan" : "Geçen",
  }};
}

export const grainSortExample: WorkedExample = {
  title: "Geri dönüşüm hattında tek elek yeter mi?",
  prompt: "Kuru bir karışımda 4 mm çaplı demir ve plastik kürelerle 9 mm çaplı cam küreler var. 6 mm açıklıklı elek ve mıknatısla üç ayrı grup nasıl elde edilir?",
  strategy: "Önce hangi özelliğin tek başına bir grubu ayırabildiğini bul. İkinci aracı yalnız karışık kalan gruba uygula.",
  steps: [
    { label: "Açıklığı karşılaştır", expression: "4 mm < 6 mm < 9 mm", explanation: "Cam eleğin üzerinde kalır. Demir ve plastik alttaki kaba birlikte geçer." },
    { label: "Geçenleri ayır", explanation: "Alttaki iki tür aynı çaptadır. Mıknatıs demiri çeker, plastik kapta kalır." },
    { label: "Sırayı tersine çevir", explanation: "Önce demiri çekersen eleğe plastikle cam gelir. Açıklık iki çapın arasındadır. Yalnız plastik geçer." },
  ],
  answer: "İki sıra da işe yarar. Üç malzemeyi ayırmak için iki farklı özellikten yararlandık.",
  check: "Üç grupta da tek tür küre var ve başlangıçtaki her küre bir grupta yer alıyor.",
  pitfall: "Eleği tekrar kullanmak aynı çaptaki demir ve plastiği ayırmaz. Daha dar bir açıklık da ikisini birden tutar.",
};

export const grainSortNote = {
  title: grainSortTitle,
  figureTitle: grainSortTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir geri dönüşüm hattına üç tür bilye geldi. Her malzemeyi ayrı bir kutuya göndereceksin. İlk araç hangilerini birlikte bırakır? İkinci aracı o gruba göre seç.",
    "Elek açıklığı iki komşu tel arasındaki boşluktur. Kürenin çapı boşluktan küçükse küre geçer. Mıknatıs ise bu karışımdaki demiri çeker. Bilyeler kuru, birbirine yapışmayan düzgün kürelerdir.",
  ],
  summary: "Üç tür bilyeden cam 8 mm, demir ve ahşap 3 mm çapında. 5 mm açıklıklı elek camı tutar. Mıknatıs geçenlerden demiri çeker ve ahşap kalır. Önce demiri çekip ardından camla ahşabı elemek de aynı üç grubu verir.",
  examples: [grainSortExample],
};
