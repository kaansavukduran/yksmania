import type { GuideSection, WorkedExample } from "./guides/types";
import { family, person } from "./sectionFigures/biologyFiguresPedigree";
import { txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { cell } from "./sectionFigures/mathFigures060TytKit";

export const autosomalPedigreeTitle = "Soy ağacında kesin aleli ve olasılığı ayır";
export const autosomalPedigreeExampleTitle = "Etkilenmiş ebeveynden gelen alel";

export function childrenOfAffected(partner: "AA" | "Aa") {
  return [...partner].map((allele) => allele + "a");
}

const father = v(-2, 3), mother = v(2, 3);
const deniz = v(-2, 0), efe = v(2, 0);
const pedigree = [
  ...family(father, mother, [deniz, efe]),
  ...person({ at: father, sex: "e", on: true, label: "Baba" }),
  ...person({ at: mother, sex: "k", on: false, label: "Anne" }),
  ...person({ at: deniz, sex: "k", on: true, label: "Deniz" }),
  ...person({ at: efe, sex: "e", on: false, label: "Efe" }),
];

export const autosomalPedigreeFigure: FigureDef = {
  caption: "Dolu sembol özelliği gösterir. Önce a alelinin kesin geçtiği kişileri bul. Sonra iki olası eş genotipini karşılaştır.",
  alt: "Dolu kare baba ve boş daire anne. İki çocukları var, dolu daire Deniz ve boş kare Efe. Sonraki iki adım Deniz’in iki olası eş genotipiyle çocuk sonuçlarını gösterir.",
  steps: ["Aileyi oku", "Eş AA ise", "Eş Aa ise"],
  draw: (_, step) => {
    if (step === 0) return {
      els: pedigree,
      readout: [
        "Baba ve Deniz aa. Anne a alelini Deniz’e verdiği için Aa.",
        "Efe babasından kesin a alır. Özellik görünmediği için annesinden A almış olmalı, yani Aa.",
      ],
    };
    const partner = step === 1 ? "AA" : "Aa";
    const genotypes = childrenOfAffected(partner);
    return {
      els: [
        txt(v(3, 1.72), `Deniz aa × eş ${partner}`, "n", { bold: true }),
        ...genotypes.flatMap((genotype, index) =>
          cell(index * 3, 0, 3, 1.75, genotype, genotype === "aa" ? "warn" : "c", { small: false })),
      ],
      readout: [
        `Eş ${partner}. İki eş olası sonuç: ${genotypes.join(" ve ")}.`,
        `Her çocuk Deniz’den a alır. Özelliği gösterme olasılığı ${step === 1 ? "0" : "1/2"}.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: autosomalPedigreeExampleTitle,
  prompt: "Tam ifade gösteren otozomal çekinik modelde baba ve kızı Deniz etkilenmiş, anne ve oğlu Efe etkilenmemiş. Anne ve Efe’nin genotipleri nedir? Deniz’in etkilenmemiş bir eşle olan her çocuğu a alelini taşır mı?",
  strategy: "Dolu sembollere aa yaz. Her ebeveynin çocuğuna yalnız bir alel verdiğini izle.",
  steps: [
    { label: "Anneden gelen a’yı bul", explanation: "Deniz aa olduğundan annesinden a almış olmalı. Anne etkilenmemiş olduğuna göre diğer aleli A, genotipi Aa.", figureTitle: autosomalPedigreeTitle },
    { label: "Efe’nin kesin alelini izle", explanation: "Baba aa olduğundan Efe’ye a verir. Efe etkilenmemiş, o hâlde annesinden A almıştır. Efe Aa.", figureTitle: autosomalPedigreeTitle },
    { label: "Deniz’in iki eş durumuna bak", explanation: "Deniz her çocuğa a verir. Eş AA ise çocuklar Aa olur. Eş Aa ise çocukların yarısı Aa, yarısı aa olabilir.", figureTitle: autosomalPedigreeTitle },
  ],
  answer: "Anne Aa, Efe Aa. İki eş durumunda da her çocuk a aleli taşır.",
  check: "A aleliyle a birlikte bulunduğunda özellik görülmez. aa olduğunda iki alel de çekiniktir.",
  pitfall: "Özelliği göstermeyen eşi kesin AA saymak veya bir a aleli taşımayı özelliği göstermekle karıştırmak.",
};

export const autosomalPedigreeSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: autosomalPedigreeTitle,
  figureTitle: autosomalPedigreeTitle,
  paragraphs: [
    "Otozomal çekinik okul modelinde aa özelliği gösterir. Görünüşü normal olan bir kişi AA veya Aa olabilir. Ebeveynlerden biri aa ise her çocuğuna a verir.",
    "Ağaçtaki bağlı kişilerden kesin alelleri işaretle. Eş hakkında yeterli bilgi yoksa AA ve Aa’yı ayrı dene. İkisi de aynı sonucu veriyorsa o sonuç kesindir.",
  ],
  table: {
    headers: ["Eş", "Çocuk genotipleri", "Özelliği gösterme olasılığı"],
    rows: [["AA", childrenOfAffected("AA")[0], "0"], ["Aa", childrenOfAffected("Aa").join(", "), "1/2"]],
    layout: "table",
  },
  summary: "aa ebeveyn her çocuğa a verir. Eş AA ise çocuk Aa. Eş Aa ise Aa ve aa eş olasılıklıdır.",
  appendSection: true,
  examples: [example],
};
