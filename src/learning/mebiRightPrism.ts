import type { GuideSection, WorkedExample } from "./guides/types";

export const rightPrismTitle = "Dik prizmada üç farklı ışın yolu";
export const rightPrismSolutionTitle = "İki tam yansımayla geliş yönüne dön";

export const rightPrismReadings = [
  {
    label: "Dik dönme",
    observation: "Bir tam yansımadan sonra çıkış yönü gelişe diktir.",
  },
  {
    label: "Geldiği yöne dönüş",
    observation: "İki tam yansımadan sonra ışın geliş yönüne ters ve paralel çıkar.",
  },
  {
    label: "Demetin üstüyle altı yer değiştirir",
    observation: "Demet aynı yöne çıkar. Üstten giren ışın alttan çıkar.",
  },
];

export const rightPrismSection: GuideSection = {
  title: rightPrismTitle,
  figureTitle: rightPrismTitle,
  paragraphs: [
    "Dik ikizkenar cam prizmaya bir ışın dik girerse ilk temasın doğrultusu değişmez. Hipotenüse 45° ile geldiğinde, cam–hava sınır açısı yaklaşık 41,8° olduğundan camın içinde tam yansır.",
    "Prizmanın yüzeyleri ve giriş yönü değişince, ışın bir dönüşte 90° sapabilir veya iki tam yansımadan sonra geldiği yöne dönebilir. Üçüncü biçimde camın içine giriş ve çıkışta kırılma olur. İki paralel ışın aynı genel yönde çıkar ama dizilişleri tersine döner.",
    "Periskop ve dürbünlerde prizmalar, görüntüyü taşıyan ışığın yönünü değiştirir. Geri yansıtan optik düzenekler, yoldaki işaretin ya da bisiklet reflektörünün ışık kaynağının yakınına ışık döndürmesini sağlar.",
  ],
};

export const rightPrismExample: WorkedExample = {
  title: "Dik prizmada iki dönüş",
  prompt: "Camdan havaya sınır açısı yaklaşık 41,8°. Bir ışın dik ikizkenar prizmanın iki iç yüzeyine de 45° ile geliyor. İki yüzeyde hangi olay gerçekleşir ve ışın bu düzende hangi yönde çıkar?",
  strategy: "Her yüzeyde 45° ile sınır açısını karşılaştır. Okun yönünü iki temas sonrasında izle.",
  steps: [
    { label: "Birinci yüzey", expression: "45° > 41,8°", explanation: "İlk yüzey ışını camın içinde geri çevirir." },
    { label: "İkinci yüzey", expression: "İkinci geliş açısı da 45°", explanation: "Işın ikinci kez tam yansır ve giriş ışınına ters yönde çıkar.", figureTitle: rightPrismSolutionTitle },
  ],
  answer: "İki yüzeyde de tam iç yansıma gerçekleşir. Işın geliş doğrultusuna paralel ve ters yönde çıkar.",
  check: "Şekilde giriş ve çıkış farklı noktalardadır. Yönleri birbirine terstir.",
  pitfall: "45°’yi camın dışındaki açı sanmak.",
};
