export const digestionPathTitle = "Dört iş, dört farklı soru";
export const lipidDigestionTitle = "Yağ damlası ile yağ molekülünü ayrı izle";
export const dentalArchTitle = "Üst çenede diş gruplarını say";
export const mouthStructuresTitle = "Diş, dil, damak ve yutağın yerini bul";
export const toothSectionTitle = "Dişin görünen tacı ile canlı pulpasını ayır";

export const digestionOverviewSupplements = [
  { title: digestionPathTitle, figureTitle: digestionPathTitle, paragraphs: [] },
  {
    title: lipidDigestionTitle,
    figureTitle: lipidDigestionTitle,
    paragraphs: ["Safra tuzları bir büyük damlanın küçük damlalar hâlinde dağılmasını kolaylaştırır. Sekiz eş damla örneğinde her yarıçap ilk damlanın yarısıdır. Hacimleri topladığında yağ miktarı korunur. Artan toplam yüzey, lipazın yağa ulaşabileceği alanı genişletir. Lipazın ayrı adımında molekülün iki bağı kesilebilir. Monoaçilgliserol, gliserole bir yağ asidinin bağlı kaldığı üründür."],
    summary: "Safra yağ damlalarını dağıtır ve eğitici örnekte yüzey iki katına çıkar. Lipaz yağ molekülünün bağlarını hidroliz eder.",
    appendSection: true as const,
  },
  {
    title: mouthStructuresTitle,
    figureTitle: mouthStructuresTitle,
    paragraphs: ["Dişlerin, damağın, küçük dilin ve yutak girişinin yerini gör. Dil ve yanak hareketleri besinin dişlere yönelmesine ve tükürükle karışmasına yardım eder. Tükürükteki amilaz nişasta sindiriminin başlangıcına katkı verir."],
    summary: "Dişler besini küçültür, dil onu tükürükle karıştırır ve yutağa yöneltir.",
    appendSection: true as const,
  },
  {
    title: dentalArchTitle,
    figureTitle: dentalArchTitle,
    paragraphs: ["Önden arkaya doğru sırayı takip et. Tam erişkin diziliminde yarım çenede 2 kesici, 1 köpek, 2 küçük azı ve 3 büyük azı vardır. Aynı dizilim üst ve alt çenelerin iki yanında sayıldığında 32 dişe ulaşır. Üçüncü azının çıkışı veya diş kaybı kişiye göre değişebilir."],
    summary: "Tam erişkin dizilimi yarım çenede 8, tek çenede 16, iki çenede 32 diştir.",
    appendSection: true as const,
  },
  { title: toothSectionTitle, figureTitle: toothSectionTitle, paragraphs: [] },
];
