export const boneShapeTitle = "Dört kemik biçimini karşılaştır";
export const skeletonRegionsTitle = "Eksen ve üyeler iskeletini bul";
export const ribAttachmentTitle = "On iki kaburga çiftinin ön bağlantısı";
export const girdleTitle = "Omuz ve kalça kemerlerini karşılaştır";

export const skeletonRegionSupplements = [
  {
    title: boneShapeTitle,
    figureTitle: boneShapeTitle,
    paragraphs: ["Kemiğin biçimini değerlendirirken boy, en ve kalınlık ilişkisine bak. Uyluk, bilek, kürek kemiği ve omurun kesitleri de farklı olabilir. Biçim sınıfı ile sık ve süngerimsi doku dağılımı ayrı özelliklerdir."],
    summary: "Uzun kemikte boy, yassı kemikte yüzey belirgindir. Kısa kemikte boyutlar yakındır. Omurlar düzensiz örneklerdir.",
    appendSection: true as const,
  },
  {
    title: skeletonRegionsTitle,
    figureTitle: skeletonRegionsTitle,
    paragraphs: ["Baş, omurga ve göğüs kafesi merkezdeki eksen iskeletini oluşturur. Üyeler iskeleti kol ve bacakları, bunları gövdeye bağlayan kemerlerle birlikte kapsar. Kemerleri üyelerden ayrı üçüncü grup gibi sayma. Omurgayı boyun, sırt, bel, sağrı ve kuyruk sokumu bölgeleriyle düşün. İlk iki boyun omuru olan atlas ile eksen arasında omurlar arası disk bulunmaz."],
    summary: "Tipik yetişkinde eksen 80, üyeler 126, toplam 206 kemiktir. Omurga omuriliği çevreleyen bir kanal oluşturur.",
    appendSection: true as const,
  },
  {
    title: ribAttachmentTitle,
    figureTitle: ribAttachmentTitle,
    paragraphs: ["Göğüs kafesinin bu sayımında 24 kaburgaya sternumu ekle. Ön bağlantı bakımından önce 7 çifti, sonra 3 çifti ve en alttaki 2 çifti seç. Hareketli kafes, göğüs boşluğunun hacim değiştirmesine katkıda bulunur."],
    summary: "Kaburgalar 7 doğrudan, 3 dolaylı, 2 önde serbest çift olarak sınıflanır. 24 kaburga ve sternum 25 kemiktir.",
    appendSection: true as const,
  },
  {
    title: girdleTitle,
    figureTitle: girdleTitle,
    paragraphs: ["Köprücük ve kürek kemiği omuz kemerini kurar. Üst tarafta pazu ile ön kol kemikleri radius ve ulna, alt tarafta uyluk, diz kapağı, kaval ve baldır kemikleri bulunur. Üyelerin uçlarında bilek, tarak ve parmak kemikleri bulunur. Kalça kemiğinde ilium, oturga ve çatı kemiği birleşir. Kalça kemerinin uylukla eklemini büyütülmüş kesitte takip et."],
    summary: "Omuz kemeri kolu, kalça kemeri bacağı gövdeye bağlar. Pazu başı kürek, uyluk başı kalça kemiğiyle eklem yapar.",
    appendSection: true as const,
  },
];
