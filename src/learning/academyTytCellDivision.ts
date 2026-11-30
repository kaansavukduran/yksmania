import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytCellDivision = [
  {
    id: "okul-kedisinin-kromozom-yoklamasi",
    lessonId: "mitoz",
    title: "Okul Kedisinin Kromozom Yoklaması",
    place: "BİYO-KAOS mitoz sahnesi",
    hook: "Kromozom sayısı ve DNA miktarını ayrı izle.",
    scene: [
      { speaker: "Mikro-Bot", text: "DNA eşlendi. Kromozom sayısını hemen iki kat yazdım!" },
      { speaker: "Aion", text: "Kardeş kromatitler birlikteyken sentromeri say. Anafazda nelerin ayrıldığına sonra bak." },
    ],
    method: "DNA eşlenince kromozomlar iki kardeş kromatitli olur. Kromatitler sentromer bölgesinde birlikteyken kromozom sayısı eşlenmeyle iki katına çıkmaz. Mitoz tamamlandığında her yavru hücre başlangıçtaki kromozom takımını alır.",
    activity: { figureTitle: "Anafazda ayrılan yapı artık kromozomdur", instructions: "Metafaz ve anafazı karşılaştır. Önce tek bölünen hücreyi, sonra iki yavru hücreyi ayrı say." },
    example: { question: "2n = 6 olan bir hücre metafazda kaç kromozom taşır?", steps: ["DNA eşlenmiş, kardeş kromatitler hâlâ birlikte.", "6 iki kromatitli kromozom vardır. Toplam 12 kromatit sayılabilir."] },
    challenge: {
      title: "İkinci Yoklama Fişi",
      question: "G₁’de 2n = 8 olan bir hücre normal mitozu ve sitokinezi tamamlıyor. Her yavru hücrede kaç kromozom vardır?",
      answers: [
        { label: "4", feedback: "Takım yarılanması mayozla ilgilidir. Mitoz takım sayısını korur." },
        { label: "8", correct: true, feedback: "Kardeş kromatitler iki yavru hücreye ayrılır. Her yavru 8 kromozom alır." },
        { label: "16", feedback: "Tek hücrede kromatitler ayrıldıktan sonraki geçici sayımı, yavru başına sayma." },
      ],
    },
    ending: "Mikro-Bot yoklamanın en üstüne hangi hücreyi saydığını yazdı.",
  },
  {
    id: "tomurcugun-tek-kisilik-bileti",
    lessonId: "eseysiz-ureme",
    title: "Tomurcuğun Tek Kişilik Bileti",
    place: "BİYO-KAOS çoğalma gişesi",
    hook: "Yeni bireyin nasıl ortaya çıktığını gamet ve döllenme açısından oku.",
    scene: [
      { speaker: "Biletçi", text: "Yeni bir hidra görüyorum. Hemen iki gamet bileti kesiyorum." },
      { speaker: "Aion", text: "Yeni birey ana hidradaki çıkıntıdan gelişiyor. Döllenme gördün mü?" },
    ],
    method: "Eşeysiz üremede gamet birleşmesi gerçekleşmeden yeni birey oluşur. Tomurcuklanmada ana birey üzerinde büyüyen çıkıntı yeni bireye dönüşebilir. Bir bakterinin ikiye bölünmesi mitoz değildir.",
    activity: { figureTitle: "İkiye bölünme her canlıda mitoz değildir", instructions: "Bakteri ve çekirdekli hücre örneklerini karşılaştır. Görülen sonuç aynıysa bile hangi mekanizmanın farklı olabileceğini söyle." },
    example: { question: "Ana hidranın üzerinde oluşup büyüyen çıkıntı ayrılarak yeni hidra oluyor. Yöntem nedir?", steps: ["Yeni birey ana gövdede gelişen bir çıkıntıdan oluşuyor.", "Gamet birleşmesi yok ve yöntem tomurcuklanmadır."] },
    challenge: {
      title: "İkinci Çoğalma Kartı",
      question: "Tek ana maya hücresinde küçük bir çıkıntı büyüyüp ayrılıyor. Gamet birleşmesi gözlenmiyor. Bu hangi süreçtir?",
      answers: [
        { label: "Döllenme", feedback: "Döllenme gametlerin birleşmesini gerektirir. Burada ana hücreden çıkıntı oluşuyor." },
        { label: "Parça değişimi", feedback: "Parça değişimi homolog kromozomlar arasındaki olaydır. Burada üreme biçimini tanı." },
        { label: "Tomurcuklanma", correct: true, feedback: "Çıkıntıdan gelişen yeni maya hücresi tomurcuklanmaya örnektir." },
      ],
    },
    ending: "Biletçi tomurcuğun yolunu ana bireyden başlayan tek okla çizdi.",
  },
  {
    id: "kromozom-dansinda-ilk-ayrilis",
    lessonId: "mayoz",
    title: "Kromozom Dansında İlk Ayrılış",
    place: "BİYO-KAOS mayoz dans okulu",
    hook: "İlk bölünmede homologları, ikinci bölünmede kardeş kromatitleri izle.",
    scene: [
      { speaker: "Dansçı", text: "Mayozun ilk turunda kardeşimi bırakıp gidiyorum!" },
      { speaker: "Aion", text: "Anafaz I’de homolog çift ayrılır. Kardeş kromatitlerin sırası ikinci bölünmede." },
    ],
    method: "Mayoz I’de homolog kromozomlar ayrılır ve takım sayısı yarıya iner. Bu aşamada kardeş kromatitler birlikte kalır. Mayoz II’de kardeş kromatitler ayrılır. İki bölünme arasında yeni DNA eşlenmesi yapılmaz.",
    activity: { figureTitle: "Anafaz I: homolog gider, kardeş kalır", instructions: "İki anafazı sırayla aç. Her ilk ayrılışta kardeş kromatitlerin nerede kaldığını göster." },
    example: { question: "2n = 10 olan hücre Mayoz I’i tamamlıyor. Oluşan hücre başına kaç kromozom var?", steps: ["Her homolog çiftten bir kromozom gidiyor.", "Hücre başına 5 iki kromatitli kromozom var."] },
    challenge: {
      title: "İkinci Dans Provası",
      question: "2n = 12 olan hücre Mayoz I’i ve ilk sitokinezi tamamladı. Yavru hücre başına hangi durum doğrudur?",
      answers: [
        { label: "6 iki kromatitli kromozom", correct: true, feedback: "Homologlar ayrıldığı için n = 6. Kardeşler ikinci bölünmeye kadar birlikte." },
        { label: "12 tek kromatitli kromozom", feedback: "İlk bölünmede kardeşler ayrılmaz. Her yavru her homolog çiftten bir tane alır." },
        { label: "6 tek kromatitli kromozom", feedback: "Takım doğru. Kardeş kromatitler Mayoz II’de ayrılacak." },
      ],
    },
    ending: "Dansçı prova kartında homolog ve kardeş eşini iki farklı satıra yazdı.",
  },
  {
    id: "zigot-gisesinin-takim-defteri",
    lessonId: "eseyli-ureme",
    title: "Zigot Gişesinin Takım Defteri",
    place: "BİYO-KAOS döllenme gişesi",
    hook: "Bir hücredeki kromozom takım sayısını hücre sayısından ayır.",
    scene: [
      { speaker: "Gişeci", text: "İki gamet girdi. Zigot iki ayrı haploit hücre olmalı." },
      { speaker: "Aion", text: "Gamet çekirdekleri birleşince tek hücrede iki takım bulunur." },
    ],
    method: "Diploit hayvanların olağan yaşam döngüsünde mayoz haploit gametlerin oluşmasına katkı sağlar. Döllenmede iki haploit takım tek zigotta birleşir. Zigot büyürken mitozla hücre sayısı artar ve hücre başına takım korunur.",
    activity: { figureTitle: "n bir hücre sayısı değildir", instructions: "Gamet ve zigot duraklarını ayrı seç. Her durakta hücre sayısı ile bir hücredeki takım sayısını ayrı oku." },
    example: { question: "Her gamet 7 kromozom taşıyor. Olağan döllenmede zigot kaç kromozom taşır?", steps: ["Her gamet bir takım verir.", "7 + 7 = 14 kromozom."] },
    challenge: {
      title: "İkinci Döllenme Kaydı",
      question: "Bir hayvanda n = 9. Olağan döllenmeden sonra zigotun ve ilk mitozdan oluşan her yavru hücrenin kromozom sayısı nedir?",
      answers: [
        { label: "9 ve 9", feedback: "Gamet sayısını zigota taşıdın. Döllenmede iki takım birleşir." },
        { label: "18 ve 9", feedback: "Zigot için doğru. Mitoz yavru başına takım sayısını yarıya indirmez." },
        { label: "18 ve 18", correct: true, feedback: "Zigot 2n = 18 olur. Mitozdan doğan her hücre de 2n = 18 taşır." },
      ],
    },
    ending: "Gişeci bir hücrede kaç takım olduğunu ve kaç hücre oluştuğunu ayrı kutulara yazdı.",
  },
] satisfies AcademyEpisode[];
