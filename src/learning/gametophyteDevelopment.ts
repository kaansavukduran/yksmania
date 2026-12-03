export const pollenDevelopmentTitle = "Mikrospordan iki hücreli polen gelişebilir";
export const embryoDevelopmentTitle = "Embriyo kesesini ana hücreden sekiz çekirdeğe izle";

export const pollenDevelopment = [
  { title: "Ana hücre", count: 1, ploidy: "2n", detail: "Başçığın polen keselerinde çok sayıda mikrospor ana hücresi bulunabilir. Model bu hücrelerden birini izliyor." },
  { title: "Mayoz I", count: 2, ploidy: "n", detail: "Homolog kromozomlar ayrılır. İki ürünün çekirdeğinde haploit takım bulunur." },
  { title: "Mayoz II", count: 4, ploidy: "n", detail: "Kardeş kromatitler ayrılır. Bir ana hücreden dört haploit mikrospor oluşur." },
  { title: "Polen mitozu", count: 4, ploidy: "n", detail: "Her mikrosporun mitozu, bir tüp hücresi ile onun içinde bulunan küçük generatif hücreyi oluşturabilir. Polen tanesi sayısı bu adımda artmaz." },
];

export const embryoDevelopment = [
  { title: "Megaspor ana hücresi", nuclei: 1, cells: 1, detail: "Tohum taslağında diploit bir megaspor ana hücresi bulunur." },
  { title: "Mayoz ürünleri", nuclei: 4, cells: 4, detail: "Mayoz dört haploit megaspor verir. Tipik örnekte üçünün gelişimi durur." },
  { title: "İşlevli megaspor", nuclei: 1, cells: 1, detail: "Sağ kalan haploit megaspor büyür. Bu adımda bir çekirdeği ve bir hücre sınırı var." },
  { title: "Birinci mitoz", nuclei: 2, cells: 1, detail: "Mitozdan sonra iki çekirdek oluşur. Sitoplazma iki ayrı hücreye bölünmez." },
  { title: "İkinci mitoz", nuclei: 4, cells: 1, detail: "Aynı sitoplazmada dört haploit çekirdek bulunur. Çekirdek sayısının artması kromozom takımını değiştirmez." },
  { title: "Üçüncü mitoz", nuclei: 8, cells: 1, detail: "Sekiz haploit çekirdek oluşur. Bu adımda yeni hücre sınırları henüz gösterilmez." },
  { title: "Hücreselleşme", nuclei: 8, cells: 7, detail: "Mikropil tarafında yumurta ve iki sinerjit, karşı uçta üç antipod, ortada iki polar çekirdekli merkez hücre bulunur." },
];

export const gametophyteDevelopmentSupplements = [
  {
    title: pollenDevelopmentTitle, figureTitle: pollenDevelopmentTitle,
    paragraphs: ["Çizimde her mikrosporun aynı tip gelişim geçirip iki hücreli bir polen oluşturduğu örnek izlenir. Başçık kesesinde görülen polen tanelerinin hepsi tek bir ana hücreden gelmek zorunda değildir."],
    summary: "Bir ana hücreden dört mikrospor çıkar. Mikrospor başına mitoz, iç hücreleri oluşturur ve polen tanesi sayısını değiştirmez.",
  },
  {
    title: embryoDevelopmentTitle, figureTitle: embryoDevelopmentTitle, appendSection: true as const,
    paragraphs: [
      "Mayoz ürünlerini, sağ kalan megasporu ve onun mitozlarını ayrı ayrı izle. Üç mitozda çekirdek sayısı sırasıyla iki, dört ve sekize çıkar. Sitoplazmanın bölünmediği bu evrelerde tek hücre vardır.",
      "Model tipik Polygonum tipini gösterir. Hücre sınırları oluşunca üç antipod, iki sinerjit, bir yumurta ve bir merkez hücre sayılır. Merkez hücredeki iki polar çekirdek, hücre sayısını sekize çıkarmaz. Bazı türlerde çekirdeklerin birleşme veya hücrelerin kaybolma zamanı farklı olabilir.",
    ],
    summary: "Tipik son görünümde 7 hücre ve 8 çekirdek say. Hücre sınırları oluşurken hücreleri, mitoz sırasında çekirdekleri takip et.",
  },
];
