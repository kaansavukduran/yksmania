export const upperEpidermisTitle = "Mikroskopta üst epidermis ve kütikula";
export const lowerEpidermisTitle = "Mikroskopta alt epidermis ve stomalar";
const stomaSection = "Stoma: iki hücre ve aralarındaki açıklık";

export const leafEpidermisSupplements = [
  { title: stomaSection, figureTitle: stomaSection, paragraphs: [] },
  {
    title: upperEpidermisTitle,
    figureTitle: upperEpidermisTitle,
    appendSection: true as const,
    paragraphs: [
      "Kesitte yaprağın üst yüzeyi fotoğrafın alt kenarına bakıyor. Uca yakın tek sıra iri hücre üst epidermistir. Hücrelerin dışındaki kesintisiz ince şerit kütikulayı gösterir. İçeri doğru uzanan uzun hücreler palizat parankimasına aittir.",
      "Epidermis canlı hücrelerden oluşur ve genç organları dış etkilerden korur. Kütikula, yüzeydeki hücrelerin oluşturduğu kütin ve mum içeren hücre dışı örtüdür. Işığın içeri ulaşmasına izin verir ve su kaybını sınırlar. Görüntüdeki boya rengi dokunun canlı yapraktaki rengini göstermez.",
    ],
    summary: "Üst epidermis hücre dizisidir. Kütikula hücrelerin dışındaki koruyucu örtüdür.",
  },
  {
    title: lowerEpidermisTitle,
    figureTitle: lowerEpidermisTitle,
    appendSection: true as const,
    paragraphs: [
      "Bu kesitte en alttaki hücre sırası alt epidermistir. Sıradaki dar açıklıkların üstünde yaprağın iç hava boşlukları görülür. Bunlar yaprak içi ile dış hava arasındaki yolu gösterir. Bir stomanın iki bekçi hücresiyle gözenek ilişkisini yüzey görünümünde incele.",
      "Bekçi hücreleri çoğu bitkide kloroplast taşır. Sıradan epidermis hücrelerinde kloroplast genellikle bulunmaz. Yüzen bir yaprakta havayla temas eden üst yüzde stoma bulunabilir. Batık yapraklarda stoma çoğu kez bulunmaz ya da işlevsizdir. Karasal türlerde dağılım türe ve yaprağa göre değişir.",
    ],
    summary: "Stoma açıklığı yaprağın iç hava boşluklarını dış havaya bağlar. Açıklığın yapraktaki yeri yaşam biçimiyle ilişkilidir.",
  },
];
