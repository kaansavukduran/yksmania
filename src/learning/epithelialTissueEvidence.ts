export const tasteEpitheliumTitle = "Tat tomurcuğunda yüzey ve sinir bağlantısı";
export const secretoryEpitheliumTitle = "Salgı epiteli: bağırsak bezinin iç boşluğu";
export const coveringEpitheliumTitle = "Örtü epiteli: yüzey boyunca tek sıra";
export const connectiveMatrixTitle = "Bağ dokusunun hücreleri aynı işi yapmaz";

export const tasteEpitheliumSupplement = {
  title: tasteEpitheliumTitle,
  figureTitle: tasteEpitheliumTitle,
  paragraphs: ["Tat tomurcuğu, epitelin içine yerleşen özel hücrelerden oluşur. Hücrelerin yüzeye bakan uçları tat açıklığına yakınlaşır. Ağız sıvısındaki maddeler burada tat reseptörlerini uyarabilir. Hücreler, dipte temas eden duyu siniri liflerine bilgi aktarır."],
  summary: "Tat açıklığı yüzeye, duyu siniri bağlantısı doku içine bakar.",
  appendSection: true as const,
};

export const epithelialTissueSupplements = [
  tasteEpitheliumSupplement,
  {
    title: secretoryEpitheliumTitle,
    figureTitle: secretoryEpitheliumTitle,
    paragraphs: ["Kalın bağırsak bezleri enine kesildiğinde koyu mor halkalar hâlinde görünür. Halkanın ortasındaki açık alan bezin iç boşluğudur. Mukus üreten hücreler bu iç boşluğa açılan epitelin parçasıdır. Bu sabit mikrografta salgının hareketini izleyemeyiz."],
    summary: "Bez kesitindeki mor halkayı epitel oluşturur. Halkanın ortasındaki açık alan bezin iç boşluğudur.",
    appendSection: true as const,
  },
  {
    title: coveringEpitheliumTitle,
    figureTitle: coveringEpitheliumTitle,
    paragraphs: ["Rahim iç yüzeyinden alınan bu kesitte açık boşluğa bakan uzun hücreleri izle. Birbirine yakın koyu çekirdekler yüzey boyunca uzanır. Alt taraftaki daha seyrek çekirdekler bağ dokusundadır. Fotoğrafta bir bez kesiti de bulunur. Örtü düzenini görmek için üst kenara odaklan."],
    summary: "Görselin üst sınırında koyu çekirdekler yüzey boyunca sıralanır. Alttaki seyrek çekirdekler bağ dokusundadır.",
    appendSection: true as const,
  },
  { title: connectiveMatrixTitle, figureTitle: connectiveMatrixTitle, paragraphs: [] },
];
