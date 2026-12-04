export const endocrineLocationTitle = "Başlıca endokrin bezleri gövdede bul";
export const pituitaryRoutesTitle = "Hipotalamustan hipofize giden iki yolu izle";
export const pituitaryTargetsTitle = "Hipofiz hormonlarını hedef dokularına bağla";

export const endocrineLocationSupplement = {
  title: endocrineLocationTitle,
  figureTitle: endocrineLocationTitle,
  paragraphs: [
    "Endokrin salgılar, kan dolaşımıyla hedef dokulara ulaşır. Hedef hücre, ilgili hormonu tanıyan reseptörü taşıdığında yanıt verebilir. Örneğin pankreasın adacıklarının salgısı kana, sindirim salgısı ise kanal yoluyla bağırsağa ulaşır.",
    "Şemada baş, boyun, göğüs, üst karın ve pelvis bölgelerine yerleştirilen bezleri seç. Tiroit boynun önünde, paratiroit bezleri çoğunlukla tiroidin arkasındadır. Gövdedeki konumu ile hücredeki etkisi ayrı sorulardır.",
  ],
  summary: "Bezleri bulunduğu bölgeye göre ayır. Tiroit ve paratiroit aynı boyun bölgesinde, farklı yüzeylerdedir. Hormonun hedefini reseptör ilişkisi belirler.",
  appendSection: true as const,
};

export const pituitaryRoutesSupplement = {
  title: pituitaryRoutesTitle,
  figureTitle: pituitaryRoutesTitle,
  paragraphs: [
    "Hipofiz, beyin tabanında hipotalamusa bir sapla bağlıdır. Ön ve arka lob aynı konumda komşudur, hipotalamustan gelen sinyali farklı yollarla alırlar.",
    "Ön loba düzenleyici maddeler portal kan yoluyla ulaşır. Ön lob hücreleri kendi hormonlarını üretir. ADH ve oksitosin ise hipotalamustaki nöronlarda üretilir. Nöron uzantılarıyla arka loba taşınır, burada depolanır ve kana salınır.",
  ],
  summary: "Ön lob, hipotalamustan portal kanla sinyal alır. Arka lob, hipotalamusta yapılan ADH ve oksitosini aksonla alır ve kana salar.",
  appendSection: true as const,
};

export const pituitaryTargetsSupplement = {
  title: pituitaryTargetsTitle,
  figureTitle: pituitaryTargetsTitle,
  paragraphs: [
    "Bir hipofiz hormonunu okurken önce ulaşacağı dokuyu bul. TSH tiroidi, ACTH böbrek üstü bezinin kabuğunu uyarır. Prolaktin ise meme bezinde süt sentezini destekler. Bu örnekler, hedefin bazen başka bir bez, bazen doğrudan yanıt veren bir doku olduğunu gösterir.",
    "FSH ve LH aynı bez grubunu etkileyebilir. Etkilerini hormonun kısaltmasına ve hedef hücreye bakarak ayır. MSH, ders kaynağında hipofiz hormonlarıyla ilgili anlatımda yer alır. Görselde melanositlere giden bu etki hipofizin ara bölgesiyle ilişkilendirilir.",
  ],
  summary: "Hipofiz hormonlarının hedefi ve görevini birlikte oku. TSH tiroit, ACTH böbrek üstü kabuğu, prolaktin meme beziyle ilişkilidir. FSH ve LH eşeysel bezlerde farklı işlevleri düzenler.",
  appendSection: true as const,
};
