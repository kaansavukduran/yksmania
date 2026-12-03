import type { WorkedExample } from "./guides/types";

export const concentricStackTitle = "Üstten bakınca tek kart hangi sırada kaybolur?";
export const stackSizes = [2, 4, 6, 8, 10] as const;

export function stackWithOneHidden(hiddenIndex: number, coverIndex: number) {
  const hidden = stackSizes[hiddenIndex];
  const cover = stackSizes[coverIndex];
  const topDown = stackSizes.filter(radius => radius !== hidden);
  topDown.splice(topDown.indexOf(cover) + 1, 0, hidden);
  return topDown;
}

export function visibleRadii(topDown: readonly number[]) {
  let widest = 0;
  return topDown.filter(radius => {
    if (radius <= widest) return false;
    widest = radius;
    return true;
  });
}

export const concentricStackExample: WorkedExample = {
  title: "Eş merkezli beş kartın tam birini gizle",
  prompt: "Yarıçapları 2, 4, 6, 8 ve 10 cm olan beş kart aynı merkezde üst üste konuyor. Üstten bakıldığında tam bir kart görünmesin. Kaç farklı sıralama kurulabilir?",
  strategy: "Her kartın üstüne bak. Görünür olması için yarıçapı, kendisinden önce görülen kartların hepsinden büyük olmalı.",
  steps: [
    { label: "Görünenleri sırala", explanation: "Görünen dört kartın sırası üstten alta doğru artandır. Aksi halde bunlardan biri de daha geniş bir kartın altında kalır.", figureTitle: concentricStackTitle },
    { label: "Gizli kartı daha geniş kartın altına koy", explanation: "Dört görünen karttan hemen önce gelenin yarıçapı gizli karttan büyük olmalı. Bu ikisi, sıralamayı tek biçimde belirler." },
    { label: "Bir küçük ve bir büyük kart seç", explanation: "Beş karttan iki kart seç. Küçük gizlenir, büyük hemen üstünde durur.", expression: "C(5; 2) = 10" },
  ],
  answer: "10 dizilim",
  check: "2 cm’lik kart 4, 6, 8 veya 10 cm’lik kartın hemen altında olabilir. Kalan yarıçaplar sırasıyla 3, 2 ve 1 seçenek verir.",
  pitfall: "Bir görünen kartın yalnız kenarı görünse de onu görünenler arasında say.",
};
