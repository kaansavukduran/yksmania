import type { AcademyEpisode } from "./academyEpisodes";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const branches = [
  { name: "A", y: 1.6, parent: 2.4 },
  { name: "C", y: 0, parent: 2.4 },
  { name: "B", y: -1.6, parent: 0.8 },
];

const familyTree: FigureDef = {
  caption: "Düğümler ortak atayı gösterir. Dal uzunluklarında zaman ölçeği yoktur.",
  alt: "Ağacın solundaki kök B dalına ve ikinci bir düğüme ayrılır. İkinci düğümün uçları A ve C’dir.",
  maxHeight: 225,
  draw: () => ({
    els: [
      seg(v(-0.4, -0.4), v(0.8, -0.4), { tone: "ink" }),
      seg(v(0.8, -1.6), v(0.8, 0.8), { tone: "ink" }),
      seg(v(0.8, 0.8), v(2.4, 0.8), { tone: "ink" }),
      seg(v(2.4, 0), v(2.4, 1.6), { tone: "ink" }),
      ball(v(0.8, -0.4), 0.1, "a"),
      ball(v(2.4, 0.8), 0.1, "a"),
      ...branches.flatMap(({ name, parent, y }) => [
        seg(v(parent, y), v(4.5, y), { tone: "ink" }),
        txt(v(4.9, y), name, "e", { bold: true }),
      ]),
    ],
  }),
};

export const academyTytClassification = [
  {
    id: "yarasanin-ucus-dosyasinda-kok",
    lessonId: "canlilarin-siniflandirilmasi",
    title: "Yarasanın Uçuş Dosyasında Kök",
    place: "BİYO-KAOS akrabalık mahkemesi",
    hook: "Soy ağacında yakınlığı iki dalın birleştiği düğümden oku.",
    scene: [
      { speaker: "Mikro-Bot", text: "Yarasa ve serçe uçuyor. İkisini en yakın akraba olarak işaretledim." },
      { speaker: "Aion", text: "Aynı işi yapmak bir ipucu. Soy ağacında ortak atayı nerede gördün?" },
    ],
    method: "Soy ağacında dalların birleştiği düğüm ortak atayı temsil eder. Daha yakın ortak ata, bu modele göre daha yakın akrabalık gösterir. Yaprakların kâğıttaki yan yanalığı veya üstte olması tek başına kanıt değildir.",
    activity: { figureTitle: "Soy ağacını merdiven gibi okuma", instructions: "İki ucu seç. Dalları geriye doğru izle ve ikisinin ilk birleştiği düğümü bul." },
    example: { question: "Verilen ağaçta P ve R’nin ortak atası yakın, Q ile ikisinin ortak atası daha eski. Hangi çift daha yakın?", steps: ["P ve R dalları önce birleşiyor.", "Bu ağaçta P ve R daha yakın akrabadır."] },
    challenge: {
      title: "İkinci Akrabalık Dosyası",
      question: "Şekilde verilen soy ağacına hangi çıkarım uyar?",
      figure: familyTree,
      answers: [
        { label: "A ve B daha yakın", feedback: "B’nin dalı daha eski düğümde birleşiyor. İlk düğüme bak." },
        { label: "A ve C daha yakın", correct: true, feedback: "A ve C daha yakın ortak atayı paylaşıyor. Ağacı ters çevirmek bu düğümü değiştirmez." },
        { label: "Üçü de birbirine eşit yakın", feedback: "Ağaç A ve C için ayrıca daha yakın bir ortak ata gösteriyor." },
      ],
    },
    ending: "Mikro-Bot uçuştan tanıklık aldı. Akrabalık kararını ağacın düğümüne yazdı.",
  },
  {
    id: "hucre-kapisinda-kapsit-karti",
    lessonId: "virusler",
    title: "Hücre Kapısında Kapsit Kartı",
    place: "BİYO-KAOS yapı müzesi",
    hook: "Virüs parçacığının yapılarını hücre organellerinden ayır.",
    scene: [
      { speaker: "Müze görevlisi", text: "Dış kılıfı gördüm. İç tarafa bir çekirdek ve ribozom çiziyorum." },
      { speaker: "Aion", text: "Protein kılıfı başka, organel başka. Modelde gerçekten bulunan parçaları işaretle." },
    ],
    method: "Virüs parçacığında genetik materyal ve onu saran protein kapsit bulunur. Bazılarında ayrıca zarf vardır. Virüsler hücresel yapıya ve kendi ribozomlarına sahip değildir.",
    activity: { figureTitle: "Genom, kapsid ve zarfı katman katman oku", instructions: "Genetik materyali ve protein kapsiti ayrı göster. Zarfın hangi modelde eklendiğini karşılaştır." },
    example: { question: "Protein kapsit hangi yapıdan farklıdır?", steps: ["Kapsit, genetik materyalin çevresindeki protein kılıftır.", "Ribozom protein senteziyle ilgili hücresel yapıdır. Kapsit ribozom değildir."] },
    challenge: {
      title: "İkinci Müze Kartı",
      question: "Basit bir virüs parçacığı modelinde nükleik asidin çevresindeki protein kılıfın adı nedir?",
      answers: [
        { label: "Ribozom", feedback: "Ribozom protein senteziyle ilgili hücresel yapıdır. Kılıfın adı farklıdır." },
        { label: "Ribozomal RNA", feedback: "Bu protein kılıf adı değildir. Soruda kapsayan protein tabakası isteniyor." },
        { label: "Kapsit", correct: true, feedback: "Kapsit, virüsün genetik materyalini çevreleyen protein kılıftır." },
      ],
    },
    ending: "Müze görevlisi kapsiti doğru standa taşıdı. Hücre organellerini ayrı vitrinde bıraktı.",
  },
  {
    id: "uc-ust-alemin-gise-karti",
    lessonId: "bakteri-ve-arke",
    title: "Üç Üst Âlemin Gişe Kartı",
    place: "BİYO-KAOS mikro âlem arşivi",
    hook: "Çekirdek zarı bilgisinin neyi ayırdığını ve neyi ayıramadığını bul.",
    scene: [
      { speaker: "Arşivci", text: "Çekirdek zarı yoksa hepsi bakteri. Tek çekmece yeter." },
      { speaker: "Aion", text: "Arkelerde de zarlı çekirdek yok. Üst âlemi ayırmak için başka kanıtlar gerekir." },
    ],
    method: "Bakteriler ve arkeler prokaryot hücre yapısına sahiptir. İkisinde de zarlı çekirdek yoktur. Moleküler ve biyokimyasal farklar nedeniyle ayrı üst âlemlerdir. Zarlı çekirdeğin yokluğu tek başına ikisinden birini seçtirmez.",
    activity: { figureTitle: "Arke çeşitliliği: metanojen, halofil ve termofil", instructions: "Üç yaşam çevresini karşılaştır. Tek bir ortam özelliğinin bütün arkeleri tanımlayıp tanımlayamayacağını değerlendir." },
    example: { question: "Bir örnekte zarlı çekirdek bulunmuyor. Arkeler neden olasılıklar arasında kalır?", steps: ["Arke hücresi de prokaryottur.", "Zarlı çekirdek yokluğu arkeleri bakterilerden ayırmaz."] },
    challenge: {
      title: "İkinci Üst Âlem Kartı",
      question: "Zarlı çekirdeği olmayan hücresel bir örnek için yalnız bu gözlemle hangi sonuç desteklenir?",
      answers: [
        { label: "Kesin bakteridir", feedback: "Arke de zarlı çekirdek taşımaz. Bu bilgi bakteriyi kesinleştirmez." },
        { label: "Bakteri ve arke olasılıkları açık", correct: true, feedback: "İki üst âlemin hücreleri de prokaryottur. Ayrım için başka veri gerekir." },
        { label: "Kesin ökaryottur", feedback: "Okul sınıflamasında zarlı çekirdek, ökaryot hücre yapısının temel niteliğidir." },
      ],
    },
    ending: "Arşivci çekirdek gözlemini kaydetti. Üst âlem adını ek kanıt gelene kadar boş bıraktı.",
  },
  {
    id: "tatli-su-otobusunun-kofulu",
    lessonId: "protista",
    title: "Tatlı Su Otobüsünün Kofulu",
    place: "BİYO-KAOS gölet durağı",
    hook: "Kofulun dışarı verdiği maddenin hücreye niçin girdiğini izle.",
    scene: [
      { speaker: "Mikro-Bot", text: "Koful suyu dışarı veriyor. Su kesin içeri giremiyor sanmıştım." },
      { speaker: "Aion", text: "Tatlı su, hücre içinden daha seyreltik olabilir. Önce suyun net geçiş yönüne bak." },
    ],
    method: "Tatlı suda yaşayan bazı tek hücreli ökaryotlarda su osmozla net olarak hücre içine girebilir. Kontraktil koful fazla suyu toplayıp dışarı vererek iç koşulların düzenlenmesine yardım eder.",
    activity: { figureTitle: "Tatlı suda kontraktil koful neden çalışır?", instructions: "Su girişini ve kofulun boşalmasını ayrı izle. Ortam değişince modelin ne öngördüğünü oku." },
    example: { question: "Hücreye fazla su girerken kontraktil kofulun görevi ne?", steps: ["Önce su içeri girer.", "Koful biriken fazla suyun dışarı taşınmasına yardım eder."] },
    challenge: {
      title: "İkinci Gölet Gözlemi",
      question: "Tatlı su örneğinde bir protistin kontraktil kofulu düzenli olarak boşalıyor. Kofulun en doğrudan işlevi hangisidir?",
      answers: [
        { label: "Fazla suyu uzaklaştırmak", correct: true, feedback: "Bu koful, biriken suyun hücre dışına verilmesine yardım eder." },
        { label: "Amino asitleri birbirine bağlamak", feedback: "Protein senteziyle ilgili iş ribozomlarda gerçekleşir. Bu gözlem su çıkışıyla ilgili." },
        { label: "Işıkla glikoz üretmek", feedback: "Bu fotosentez işlevine işaret eder. Kontraktil koful fazla suyu toplar ve boşaltır." },
      ],
    },
    ending: "Mikro-Bot otobüsün su kapısını giriş ve çıkış olarak iki okla işaretledi.",
  },
] satisfies AcademyEpisode[];
