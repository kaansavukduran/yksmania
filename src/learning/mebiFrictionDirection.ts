import type { WorkedExample } from "./guides/types";

export const frictionDirectionTitle = "Tekerlek ve ayakta sürtünmenin yönü";
export const frictionDirectionSolutionTitle = "Sağa giden frenli tekerlekte sürtünme sola";

export const frictionDirectionModes = [
  { name: "Çekiş yapan tekerlek", wheel: true, groundForce: 1, from: "Tekerleğin yere değen bölümü" },
  { name: "Frenli tekerlek", wheel: true, groundForce: -1, from: "Tekerleğin yere değen bölümü" },
  { name: "Yürürken itiş adımı", wheel: false, groundForce: 1, from: "Ayağın yere değen bölümü" },
  { name: "Durmak için basılan adım", wheel: false, groundForce: -1, from: "Ayağın yere değen bölümü" },
] as const;

const example: WorkedExample = {
  title: "Fren yaparken araç hâlâ sağa gidiyor",
  prompt: "Sağa giden bir araç kaymadan dönen tekerleğinde fren yapıyor. Yerin frenlenen tekerleğe yatay yönde uyguladığı kuvvet nereye doğrudur?",
  strategy: "Aracın gidiş yönünü ayrı, frenin lastiğin temas noktasındaki kayma eğilimini ayrı oku.",
  steps: [
    { label: "Temas noktasını seç", expression: "Fren tekerleğin dönüşünü azaltır", explanation: "Araç sağa gitmeye devam ederken temas noktası yere göre sağa kaymaya eğilim gösterir." },
    { label: "Kayma eğiliminin tersine bak", expression: "Zemin → tekerlek: sola", explanation: "Kayma olmadığı sürece bu kuvvet statik sürtünmedir.", figureTitle: frictionDirectionSolutionTitle },
  ],
  answer: "Yerin frenlenen tekerleğe uyguladığı statik sürtünme sola doğrudur.",
  check: "Frenli örnekte hız sağa ve sürtünme sola. Çekiş yapan tekerlekte ikisi sağa olabilir.",
  pitfall: "Sürtünmenin yönünü temas koşulunu incelemeden cismin gidişine göre seçmek.",
};

export const frictionDirectionSupplement = {
  title: frictionDirectionTitle,
  figureTitle: frictionDirectionTitle,
  paragraphs: [
    "Aynı sağ yönlü hareketi dört durumda izle. Dönen lastik kaymıyorsa ve ayak yere yapışarak adım alıyorsa temas bölgesinde statik sürtünme etkili olabilir. Yönü belirlemek için sürtünme olmasaydı iki yüzeyin birbirine göre hangi yönde kaymaya başlayacağını düşün.",
    "Çekiş sırasında tekerlek yeri geriye doğru iter, yer tekerleği ileri sürter. Fren sırasında tekerleğin dönüşü azalır ve lastiğin yere göre ileri kayma eğilimine karşı yer lastiği geriye sürter.",
    "Yürürken itiş adımında ayak yeri geriye iter, yer kişiyi öne doğru sürter. Durmaya hazırlanırken öndeki ayak temas ettiğinde yer kişiye geriye doğru sürtünme uygulayabilir.",
  ],
  summary: "Yönü hareketten değil, temas yüzeylerinin göreli kayma eğiliminden belirle.",
  examples: [example],
  appendSection: true as const,
};
