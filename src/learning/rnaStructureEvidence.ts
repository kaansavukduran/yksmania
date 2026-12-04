import type { GuideSection } from "./guides/types";

export const rnaRolesTitle = "tRNA eşleştirir, rRNA ribozomun işine katılır";
export const trnaStructureTitle = "tRNA’nın iki işlevsel ucunu bul";

const rnaTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["RNA", "Öne çıkan rol", "Modelde nerede?"],
  rows: [
    ["mRNA", "Kodonları taşıyan okunabilir kopya", "Ribozomun okuduğu iplik"],
    ["tRNA", "Antikodonu ile eşleşip uygun amino asidi taşır", "Kodonun karşısında, amino asit diğer uçta"],
    ["rRNA", "Ribozomun yapısına katılır ve peptit bağının oluşmasına yardım eder", "Ribozomun küçük ve büyük alt birimleri"],
  ],
};

export const rnaStructureSupplements = [
  {
    title: rnaRolesTitle,
    table: rnaTable,
    paragraphs: ["Hangi RNA bilgi satırını taşır? mRNA’nın kodonları okunur. Hangi RNA yapı taşını taşır? tRNA uygun amino asidin ribozoma ulaşmasına yardım eder. Okumanın yapıldığı ribozomun içinde rRNA ve proteinler bulunur. Bu üç çeşit, protein sentezini anlamak için kullanılan başlıca RNA örnekleridir."],
    summary: "mRNA kodonları taşır. tRNA amino asidi getirir. rRNA ribozomun yapısında ve peptit bağının oluşmasında görev alır.",
  },
  {
    title: trnaStructureTitle,
    figureTitle: trnaStructureTitle,
    appendSection: true as const,
    paragraphs: ["Önce aynı tRNA’nın iki boyutlu yonca şemasına bak. Eşleşen bazların bulunduğu çift kısımlar sapları, eşleşmeyen kısımlar döngüleri oluşturur. Antikodon döngüsü mRNA’daki bir kodonu okuyan üç baz içerir. Amino asit ise tRNA’nın 3′ CCA ucuna bağlanır.", "Uzaydaki katlanma modeline geçtiğinde iki işlevsel ucun birbirinden uzak kaldığını izle. Çizimde şekil değişir. Aynı RNA’nın görevli uçlarının ilişkisi korunur. tRNA amino asidi taşır, amino asidin eşlendiği kodon mRNA üzerinde kalır."],
    summary: "Antikodon ve 3′ CCA ucu aynı tRNA’da ayrı yerlerdir. Kodon eşleşmesi ile amino asit bağlanması iki farklı iştir.",
  },
];
