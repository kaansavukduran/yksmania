import type { GuideSection, WorkedExample } from "./guides/types";

export const litSphereTitle = "Işık yönü kürenin görünen yüzünü değiştirir";
export const litSphereSolutionTitle = "Dik iki yön, yarı aydınlık görünüş";

export function visibleSphereAt(angle: number) {
  const radians = angle * Math.PI / 180;
  const horizontal = Math.cos(radians);
  const vertical = Math.sin(radians);
  return { horizontal, vertical, percent: (1 + horizontal) * 50 };
}

export const litSphereSection: GuideSection = {
  title: litSphereTitle,
  figureTitle: litSphereTitle,
  paragraphs: [
    "Bir küreye uzaktan paralel ışık geldiğinde kaynağa bakan yarım küre doğrudan aydınlanır. Gözlemci de kürenin kendisine bakan yarısını görür. Bu iki yarım kürenin kesişimine bak. Görüntüde aydınlık alanın ne kadar yer kapladığını bu kesişim belirler.",
    "Işık yukarıdan, bakış yandan gelirse ışık yönüyle gözün yönü arasında 90° vardır. Gözün gördüğü dairenin üst yarısı aydınlık, alt yarısı karanlık görünür. Işık gözün arkasından gelirse görünen daire tamamen aydınlıktır. Işık karşı taraftan gelirse göz kürenin karanlık yüzüne bakar.",
    "Üstteki yandan çizimde kaynağın ve gözün yönünü, alttaki dairede gözün gördüğü aydınlık payı karşılaştır. Model, uzaktan bakış ve tek paralel ışık demeti varsayar. Yansıyan ikinci bir ışık kaynağını hesaba katmaz.",
  ],
};

export const litSphereExample: WorkedExample = {
  title: "Topa yandan bakınca hangi yarı aydınlık?",
  prompt: "Uzaktaki bir lamba topa üstten paralel ışınlar gönderiyor. Bir gözlemci topun merkezine yandan ve yatay bakıyor. Topun görünür diskinin ne kadarı doğrudan aydınlık görünür?",
  strategy: "Önce ışık alan yarım küreyi, sonra gözün gördüğü yarım küreyi ayır. Görünür diski ışık-gölge sınırına göre incele.",
  steps: [
    { label: "Işığın geldiği yüzey", explanation: "Yukarıdan gelen ışınlar kürenin üst yarısına doğrudan ulaşır." },
    { label: "Gözün gördüğü yüzey", explanation: "Yatay bakışta üst ve alt yarılar görüntüde eşit alan kaplar. Üst yarıya ışık ulaşır, alt yarıya ulaşmaz.", figureTitle: litSphereSolutionTitle },
  ],
  answer: "Görünür diskin üst yarısı, yani %50’si doğrudan aydınlık görünür.",
  check: "Bakış yönü 90° iken aydınlıkla karanlığı ayıran çizgi diskin merkezinden geçer.",
  pitfall: "Kürenin bir yarısı aydınlık diye her bakış yönünde görüntünün yarısının aydınlık olacağını düşünmek.",
};
