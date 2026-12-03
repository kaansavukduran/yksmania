import type { AcademyEpisode } from "./academyEpisodes";
import { priceStandTitle } from "./priceStand";
import { txt, v, type FigureDef } from "./sectionFigures/figureKit";

const queueTimes = [12, 4, 9, 4, 6, 24, 5];
const timesCard: FigureDef = {
  caption: "Yedi kişinin bekleme süresi, gişeye geliş sırasıyla yazılmış.",
  alt: "Bekleme süreleri dakika olarak " + queueTimes.join(", ") + ".",
  maxHeight: 155,
  draw: () => ({
    els: queueTimes.map((time, i) =>
      txt(v(i % 4 * 1.1, i < 4 ? 1 : 0), String(time), "c", { bold: true }),
    ),
  }),
};

export const academyTytCountingFinish = [
  {
    id: "sirali-sahne-biletleri",
    lessonId: "tyt-mat-permutasyon-kaynak-032",
    title: "Sıralı Sahne Biletleri",
    place: "Sayılar Karnavalı sahne kuyruğu",
    hook: "Oyuncu bir koltuğa oturunca kalan seçenekleri yeniden say.",
    scene: [
      { speaker: "Sunucu", text: "Her koltuk için beş oyuncu seçeneği yazdım." },
      { speaker: "Aion", text: "İlk seçilen ikinci koltuğa tekrar oturamaz. Her dolu koltuk bir seçeneği azaltır." },
    ],
    method: "n farklı öğeden r tanesi tekrar olmadan sıraya dizilirse ilk yere n, sonra n − 1 seçenek gelir. r yerin seçenek sayılarını çarp. Yer değişince sonuç değişiyorsa sıralama yapılmıştır.",
    activity: { figureTitle: "Her dolan yuva bir seçeneği eksiltir", instructions: "Yuvaları sırayla doldur. Hangi seçeneğin ne zaman düştüğünü gözle." },
    relatedActivity: {
      figureTitle: priceStandTitle,
      instructions: "Sahne arkasındaki tezgâhta ucuz bilet öne konuyor. Ön orta bileti değiştir ve sol sütun için kaç çift kaldığını say.",
    },
    example: { question: "Dört oyuncudan baş ve yardımcı iki rol kaç biçimde atanır?", steps: ["Baş rol için 4, yardımcı için 3 seçenek.", "4 × 3 = 12 rol dağıtımı. İki oyuncu yer değiştirirse dağıtım değişir."] },
    challenge: {
      title: "Üç Ayrı Rol",
      question: "Beş oyuncudan baş rol, yardımcı ve sunucu rolleri kaç farklı biçimde verilir?",
      answers: [
        { label: "10", feedback: "10 üç kişilik grupları sayar. Rollerin kendi sırası var." },
        { label: "125", feedback: "5³ aynı kişiye birden çok rol verebilir. Her atamadan sonra kalan sayı azalmalı." },
        { label: "60", correct: true, feedback: "Üç farklı rol için 5 × 4 × 3 = 60." },
      ],
    },
    ending: "Sunucu her oyuncuyu bir kez seçti. Atama kâğıdında roller ayrı yazıldı.",
  },
  {
    id: "etiketsiz-ikiz-maskeler",
    lessonId: "tyt-mat-tekrarli-permutasyon-kaynak-033",
    title: "Etiketsiz İkiz Maskeler",
    place: "Sayılar Karnavalı maske rafı",
    hook: "Birbirinin aynısı iki maskenin yer değiştirmesiyle oluşan tekrarları çıkar.",
    scene: [
      { speaker: "Rafçı", text: "İki aynı maskeye geçici etiket yapıştırıp sıraladım. Sonra etiketleri söktüm." },
      { speaker: "Aion", text: "Etiketler sökülünce bazı diziler aynı göründü. Her tekrar grubundan bir dizi say." },
    ],
    method: "n öğeyi geçici olarak ayırt edince n! sıralama oluşur. Bir türden k özdeş öğenin kendi aralarında k! yer değişimi görünüşü değiştirmez. Her özdeş grup için toplamı o grubun faktöriyeline böl.",
    activity: { figureTitle: "Etiketleri silince aynı kalan dizileri bir say", instructions: "Etiketleri gizle. Görselde eşleşen sıralamaları aynı gruba say." },
    example: { question: "AAB harfleri kaç farklı sıraya dizilir?", steps: ["Etiketli olarak 3! = 6 sıra var.", "İki A’nın yer değişimi görünmez. 6 ÷ 2! = 3."] },
    challenge: {
      title: "Çift Renk",
      question: "AAABB harflerinin tamamıyla kaç farklı dizi oluşur?",
      answers: [
        { label: "120", feedback: "5!, üç A ve iki B’yi birbirinden farklı varsayar. Görünmeyen yer değişimleri çıkarılmalı." },
        { label: "10", correct: true, feedback: "5! ÷ (3! × 2!) = 120 ÷ 12 = 10 farklı dizi." },
        { label: "20", feedback: "Üç A’yı hesaba kattın. İki B’nin 2! yer değişimi de diziyi değiştirmez." },
      ],
    },
    ending: "Rafçı maske sayısını aynen tuttu. Birbirinin aynısı dizileri listeden ayıkladı.",
  },
  {
    id: "kulup-yedek-secimi",
    lessonId: "tyt-mat-kombinasyon-kaynak-034",
    title: "Kulübün Zorunlu Üyesi",
    place: "Sayılar Karnavalı kulüp masası",
    hook: "Zorunlu üyenin yerini doldurup yalnız boş kalan yerleri say.",
    scene: [
      { speaker: "Sekreter", text: "Üç kişilik bir ekipte Ece zaten listede. Yine de altı kişiden üçü seçtim." },
      { speaker: "Aion", text: "Ece bir yeri doldurdu. Kalan kişilerden iki yer için grup seçmelisin." },
    ],
    method: "Kombinasyonda seçilen kişilerin sırası önemli değildir. Zorunlu kişiyi gruba koy ve boş yer sayısını azalt. Yasak kişiyi aday listesinden çıkar. Kalan adaylardan kalan yer kadar seç.",
    activity: { figureTitle: "Zorunlu kişiyi sabitle, yasak kişiyi listeden çıkar", instructions: "Önce sabit üyenin yerini doldur. Aday ve boş yer sayısını yeniden yaz." },
    example: { question: "Beş kişiden üçü seçilecek ve Ece zorunlu. Kaç ekip var?", steps: ["Ece seçildi. Dört kişiden iki boş yeri doldur.", "C(4, 2) = 4 × 3 ÷ 2 = 6."] },
    challenge: {
      title: "Yedi Aday",
      question: "Yedi kişiden üç kişilik ekip kurulacak. Ece zorunlu, Can seçilemez. Kaç ekip kurulur?",
      answers: [
        { label: "10", correct: true, feedback: "Ece sabit, Can aday değil. Kalan beş kişiden iki kişi seçilir: C(5, 2) = 10." },
        { label: "15", feedback: "Bu altı kişiden iki seçim. Can aday listesinden çıkmalı." },
        { label: "20", feedback: "Beş kişiden iki seçimde sıra önemli değil. 5 × 4’ü 2’ye böl." },
      ],
    },
    ending: "Sekreter şartları listenin başına yazdı. Her ekip bir kez kaydedildi.",
  },
  {
    id: "pascal-cadirinin-katsayisi",
    lessonId: "tyt-mat-binom-kaynak-035",
    title: "Pascal Çadırının Katsayısı",
    place: "Sayılar Karnavalı Pascal çadırı",
    hook: "x’in belirli kuvvetini veren parantez seçimlerini say.",
    scene: [
      { speaker: "Hokkabaz", text: "(x + 1)⁴ için x² terimini yalnız bir yerden çıkardım." },
      { speaker: "Aion", text: "Dört parantezden herhangi ikisinden x seçebilirsin. Diğerlerinden 1 gelir." },
    ],
    method: "(x + 1)ⁿ açılımında xᵏ terimi, n parantezin k tanesinden x ve kalanlardan 1 seçince oluşur. Her seçim aynı xᵏ terimini verir. Katsayı C(n, k) olur.",
    activity: { figureTitle: "Pascal satırını üstteki iki komşudan kur", instructions: "n’inci satırda k’ncı yeri incele. O hücreyi üst satırdaki iki seçimle kur." },
    example: { question: "(x + 1)⁴ açılımında x² katsayısı nedir?", steps: ["Dört parantezden ikisinden x, öbür ikisinden 1 seç.", "C(4, 2) = 6 aynı x² terimi." ] },
    challenge: {
      title: "Beş Parantez",
      question: "(x + 1)⁵ açılımında x³ teriminin katsayısı nedir?",
      answers: [
        { label: "10", correct: true, feedback: "Beş parantezden üçü x verir. C(5, 3) = 10." },
        { label: "5", feedback: "5 katsayısı x’i bir parantezden seçmeye karşılık gelir. Üç x seç." },
        { label: "60", feedback: "Parantezlerin seçilme sırasını da saydın. Aynı üç parantez için 3! sırayı bir say." },
      ],
    },
    ending: "Hokkabaz üç x için üç renkli kart kullandı. Her parantez grubuna bir işaret koydu.",
  },
  {
    id: "olasilik-yazi-carki",
    lessonId: "tyt-mat-olasilik-kaynak-036",
    title: "Olasılık Çarkının Yazıları",
    place: "Sayılar Karnavalı olasılık standı",
    hook: "Tam bir sonuç ile en az bir sonucu ayrı say.",
    scene: [
      { speaker: "Çarkçı", text: "İki atışta en az bir yazı için yalnız bir yazılı dizileri işaretledim." },
      { speaker: "Aion", text: "İki yazı da en az bir yazı demektir. ‘Tam bir’ deseydi iki yazıyı dışarıda bırakırdık." },
    ],
    method: "Eş olasılıklı sonuçlarda olasılık uygun sonuç sayısının tüm sonuç sayısına oranıdır. ‘En az bir’ bir veya daha çoğunu içerir. Hiç olmayan durumun tümleyenini kullanabilirsin. ‘Tam bir’ yalnız bir kez olanları sayar.",
    activity: { figureTitle: "En az biri ve tam biri ayır", instructions: "Ağaçta tek yazılı yolları seç. En az bir şartına geçince eklenen yolu bul." },
    example: { question: "İki adil atışta en az bir yazı gelme olasılığı?", steps: ["Yalnız TT, yazısızdır. Dört eş olasılıklı sonuçtan birini çıkar.", "3/4 kalır."] },
    challenge: {
      title: "Üç Atış",
      question: "Bağımsız üç adil para atışında tam bir yazı gelme olasılığı nedir?",
      answers: [
        { label: "7/8", feedback: "Bu en az bir yazı. İki ve üç yazılı sonuçları da içerir." },
        { label: "1/8", feedback: "Bir sıralama saydın. Yazı birinci, ikinci veya üçüncü atışta gelebilir." },
        { label: "3/8", correct: true, feedback: "YTT, TYT ve TTY uygun. Sekiz eş olasılıklı diziden üçü." },
      ],
    },
    ending: "Çarkçı iki koşulu ayrı kartlara yazdı. Sonuç dizilerini yeniden saydı.",
  },
  {
    id: "ortanca-bilet-kuyrugu",
    lessonId: "veri-analizi",
    title: "Ortanca Bilet Kuyruğu",
    place: "Sayılar Karnavalı süre panosu",
    hook: "Süreleri sıraya dizip orta konumu bul.",
    scene: [
      { speaker: "Gişeci", text: "Listede dördüncü yazan değeri ortanca aldım." },
      { speaker: "Aion", text: "Ortanca, geliş sırasının değil, küçükten büyüğe sıralanmış değerlerin ortası." },
    ],
    method: "Ölçümleri küçükten büyüğe sırala. Tek sayıda ölçümde ortadaki değer ortancadır. Çift sayıda ölçümde ortadaki iki değerin aritmetik ortalaması alınır. Tekrarlar da ayrı gözlemlerdir.",
    activity: { figureTitle: "Ortancayı yazılış sırası belirlemez", instructions: "Ölçümlerin yazıldığı sırayı, sıralandıktan sonraki konumla karşılaştır." },
    example: { question: "10, 7, 3, 9, 5 dakika için ortanca kaçtır?", steps: ["Sıra 3, 5, 7, 9, 10.", "Ortadaki üçüncü değer 7 dakika."] },
    challenge: {
      title: "Yedi Bekleme Süresi",
      question: "Panodaki yedi bekleme süresinin ortancası kaç dakika?",
      figure: timesCard,
      answers: [
        { label: "4", feedback: "4 geliş sırasındaki dördüncü ölçüm. Önce bütün süreleri sırala." },
        { label: "6", correct: true, feedback: "Sıra 4, 4, 5, 6, 9, 12, 24. Dördüncü süre 6 dakika." },
        { label: "9", feedback: "9, küçükten büyüğe dizince beşinci ölçüm. Yedi değerde ortanca dördüncü sırada." },
      ],
    },
    ending: "Gişeci iki pano astı. İlk pano geliş sırasını, ikinci pano bekleme sırasını gösterdi.",
  },
] satisfies AcademyEpisode[];
