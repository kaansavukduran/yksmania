import type { AcademyEpisode } from "./academyEpisodes";
import { silverMassTitle } from "./mebiMolQuantities";
import { yieldLossTitle } from "./mebiStructureYield";

export const academyTytChemistryYield = [
  {
    id: "az-gorunen-malzemelerin-duellosu",
    lessonId: "sinirlayici-bilesen",
    title: "Az Görünen Malzemelerin Düellosu",
    place: "Kimya Atölyesi börek hattı",
    hook: "Hangi girenin önce tükendiğini katsayıyla karşılaştır.",
    scene: [
      { speaker: "Kaptan", text: "Üç mol azottan daha az madde olamaz. Kesin önce o biter." },
      { speaker: "Aion", text: "Hidrojen üçer üçer kullanılıyor. İkisini kendi katsayısına bölelim." },
    ],
    method: "Tam tepkime kabulünde her giren için başlangıç molünü kendi katsayısına böl. En küçük oran tepkimenin ilerleme miktarıdır. Tüketilen molü o ilerlemeyle katsayıyı çarparak bul.",
    activity: { figureTitle: "Küçük mol tek başına sınırlayıcı değildir", instructions: "Bir girenin başlangıç miktarını değiştir. İki ham mol ile iki katsayıya bölünmüş molü ayrı karşılaştır." },
    example: { question: "N₂ + 3H₂ → 2NH₃ için 3 mol N₂ ve 6 mol H₂ var. Hangisi önce biter?", steps: ["Azot için 3 ÷ 1 = 3, hidrojen için 6 ÷ 3 = 2.", "H₂ önce biter. İki mol N₂ kullanılır ve bir mol N₂ artar."] },
    challenge: {
      title: "İkinci Börek Vardiyası",
      question: "N₂ + 3H₂ → 2NH₃ için 4 mol N₂ ve 9 mol H₂ var. Tam tepkime sonunda kaç mol NH₃ oluşur?",
      answers: [
        { label: "8 mol", feedback: "8 mol ürün için 12 mol H₂ gerekir. Eldeki H₂ yalnız 9 mol." },
        { label: "6 mol", correct: true, feedback: "9 ÷ 3 = 3, 4 ÷ 1 = 4. İlerleme 3 mol, ürün 3 × 2 = 6 mol." },
        { label: "3 mol", feedback: "3 mol tepkime ilerlemesi. Bir ilerleme birimi başına iki mol ürün oluşur." },
      ],
    },
    ending: "Kaptan malzemeleri sayılarına göre değil, kullanılma hızlarına göre raflara dizdi.",
  },
  {
    id: "katinin-kayip-kutlesi",
    lessonId: "kati-kutlesi-degisimi",
    title: "Katının Kayıp Kütlesi",
    place: "Kimya Atölyesi açık tartı",
    hook: "Ölçülen katıyı sistemin toplamından ayır.",
    scene: [
      { speaker: "Terazi", text: "Toz hafifledi. Demek ki kütle ortadan kayboldu." },
      { speaker: "Aion", text: "Terazi yalnız katıyı görüyor. Çıkan ya da katıya bağlanan gazı da izle." },
    ],
    method: "Kütle korunur. Tartılan katının kütlesi değişebilir. Gaz çıkışı katıdan kütle götürebilir. Dışarıdan gelen gaz katı ürüne bağlanırsa katı kütlesi artabilir.",
    activity: { figureTitle: "Terazinin kapsamı ilk denklemindir", instructions: "Hangi maddelerin teraziye dahil olduğunu belirle. Gaz ayrıldığında tartılan kütle ile toplam kütleyi karşılaştır." },
    example: { question: "20 g katı tamamen ayrışarak 9 g gaz ve bir katı ürün veriyor. Katı ürün kaç gram?", steps: ["Toplam 20 g korunur.", "Katı ürün 20 − 9 = 11 g."] },
    challenge: {
      title: "Tartının İkinci Fişi",
      question: "12 g metal tamamen oksitleniyor ve tartılan tek katı ürün 20 g oluyor. Katıya bağlanan oksijen kütlesi kaçtır?",
      answers: [
        { label: "12 g", feedback: "Bu başlangıçtaki metalin kütlesi. Gazdan katıya eklenen kısmı bul." },
        { label: "20 g", feedback: "20 g ürünün tamamı. Bunun içinde başlangıçtaki metal de var." },
        { label: "8 g", correct: true, feedback: "Ürün = metal + bağlanan oksijen. Oksijen 20 − 12 = 8 g." },
      ],
    },
    ending: "Terazi yeni fişine önce ölçtüğü kabı yazdı.",
  },
  {
    id: "firinin-verim-fisi",
    lessonId: "yuzde-verim",
    title: "Fırının Verim Fişi",
    place: "Kimya Atölyesi teslim tezgâhı",
    hook: "Ölçülen ürünü mümkün olan ürünle aynı birimde karşılaştır.",
    scene: [
      { speaker: "Fırıncı", text: "Beklenen 50 gramdı, 40 gram teslim ettim. Verimi 50’yi 40’a bölerek yazdım." },
      { speaker: "Aion", text: "Elde edilen miktar paydada olursa eksik teslimat yüzde yüzden büyük görünür." },
    ],
    method: "Yüzde verim = 100 × gerçek ürün miktarı ÷ teorik ürün miktarı. İki miktar aynı maddeye ve birime ait olmalı. Teorik miktar denklem ve sınırlayıcı girenden bulunur.",
    activity: { figureTitle: "Yüzdeyi doğru yönde kur", instructions: "Gerçek ürün miktarını değiştir. Teorik üst sınırın ve yüzdelik payın ne zaman eşitlendiğini bul." },
    relatedActivity: {
      figureTitle: yieldLossTitle,
      instructions: "İki fırın aynı miktarı teslim etti. Ayırmadan önce oluşan miktarlara bakınca fark nerede ortaya çıkıyor?",
    },
    example: { question: "50 g teorik ürün yerine 40 g elde edildi. Yüzde verim kaç?", steps: ["Miktarlar aynı birimde. 40 ÷ 50 = 0,80.", "0,80 × 100 = %80."] },
    challenge: {
      title: "İkinci Teslim",
      question: "Teorik olarak 0,80 mol ürün oluşabilir. Ölçülen ürün 0,60 mol. Yüzde verim kaçtır?",
      answers: [
        { label: "%75", correct: true, feedback: "0,60 ÷ 0,80 = 0,75. Yüzle çarpınca %75." },
        { label: "%25", feedback: "Bu eksik kalan pay. Ölçülen ürünün teorik üründeki payı soruluyor." },
        { label: "%60", feedback: "0,60 mol bir miktardır. 0,80 mol teorik miktarla oranlanmalıdır." },
      ],
    },
    ending: "Fırıncı teslim fişinde beklenenle teslim edileni yan yana bıraktı.",
  },
  {
    id: "kirec-torbasinin-saf-payi",
    lessonId: "safsizlik-problemleri",
    title: "Kireç Torbasının Saf Payı",
    place: "Kimya Atölyesi numune deposu",
    hook: "Denkleme girecek saf kütleyi toplam numuneden bul.",
    scene: [
      { speaker: "Depocu", text: "Torba 100 gram. Demek ki 100 gramının tamamı aynı madde." },
      { speaker: "Aion", text: "Etiket yüzdeyi söylüyor. Tepkimeye girmeyen kısmı önce ayır." },
    ],
    method: "Saf kütle = toplam numune kütlesi × yüzde saflık ÷ 100. Hesap yalnız ilgili saf tür üzerinden kurulur. Safsızlığın tepkimeye girmediği belirtilmeli. Verim varsa ürün üzerinde ayrıca uygulanır.",
    activity: { figureTitle: "Numune bütün, saf kısım paydır", instructions: "Saflık oranını değiştir. Torbanın toplamı sabitken saf kütle ve safsızlık nasıl değişiyor?" },
    example: { question: "50 g numune kütlece %80 CaCO₃ içeriyor. Saf CaCO₃ kaç gram?", steps: ["%80 = 0,80.", "50 × 0,80 = 40 g CaCO₃."] },
    challenge: {
      title: "İkinci Torba",
      question: "80 g numunede 60 g CaCO₃, kalan kısmında tepkimeye girmeyen madde var. Numunenin kütlece CaCO₃ yüzdesi kaçtır?",
      answers: [
        { label: "%25", feedback: "Bu 20 g safsızlığın 80 g içindeki oranı. Saf kısım 60 g." },
        { label: "%60", feedback: "60 gram saf maddenin kütlesi. Yüzdeyi bulmak için 80 grama böl." },
        { label: "%75", correct: true, feedback: "60 ÷ 80 × 100 = %75." },
      ],
    },
    ending: "Depocu torba etiketine toplam kütlenin yanına saf kütleyi yazdı.",
  },
  {
    id: "izotop-kefelerinin-oylamasi",
    lessonId: "atom-kutlesi-hesaplari",
    title: "İzotop Kefelerinin Oylaması",
    place: "Kimya Atölyesi atom terazisi",
    hook: "Ortalamanın her izotopun bolluğuna nasıl bağlı olduğunu bul.",
    scene: [
      { speaker: "Terazi", text: "İki izotop varsa oyları kesin eşit. Basit ortalamayı aldım." },
      { speaker: "Aion", text: "Her türün oy sayısı örnekteki atom payı kadar." },
    ],
    method: "Ortalama atom kütlesi, izotop kütlelerinin atom sayısı paylarıyla ağırlıklı toplamıdır. Yüzdeleri 100’e böl. Ortalama en bol izotopa yaklaşır ve izotop kütlelerinin dışında kalmaz.",
    activity: { figureTitle: "Atom bolluğu ağırlığı belirler", instructions: "Bollukları değiştir. Ortalama kütlenin hangi izotopa yaklaştığını izle ve uçlarda kontrol et." },
    relatedActivity: {
      figureTitle: silverMassTitle,
      instructions: "Terazi gerçek gümüş ölçümlerini getiriyor. Önce iki izotopu, sonra ikisinin arasında kalan doğal ortalamayı seç.",
    },
    example: { question: "20 u izotopu %75, 22 u izotopu %25. Ortalama atom kütlesi nedir?", steps: ["20 × 0,75 = 15, 22 × 0,25 = 5,5.", "Toplam 20,5 u. Daha bol 20 u izotopuna yakın."] },
    challenge: {
      title: "İkinci Numunenin Tartısı",
      question: "10 u izotopu atomların %20’si, 11 u izotopu %80’i. Ortalama atom kütlesi nedir?",
      answers: [
        { label: "10,5 u", feedback: "Bu iki izotop eşit sıklıktaysa çıkar. Burada 11 u izotopu daha bol." },
        { label: "10,8 u", correct: true, feedback: "10 × 0,20 + 11 × 0,80 = 2 + 8,8 = 10,8 u." },
        { label: "11,8 u", feedback: "Ortalama 10 u ile 11 u arasında olmalı. Yüzdeleri 0,20 ve 0,80 kullan." },
      ],
    },
    ending: "Terazi her izotopun oyunu atom sayısına göre kaydetti.",
  },
  {
    id: "iki-gazin-bilet-denetimi",
    lessonId: "tepkimeli-karisim",
    title: "İki Gazın Bilet Denetimi",
    place: "Kimya Atölyesi gaz sayım hattı",
    hook: "Karışım toplamı ve ölçülen ürünle iki bilinmeyeni çöz.",
    scene: [
      { speaker: "Biletçi", text: "İki mol karışım var. İki gazdan birer mol yazıp kapıyı açayım." },
      { speaker: "Aion", text: "Toplam tek bilgi. Üretilen CO₂’yi sayınca ikinci bir denklem elde edersin." },
    ],
    method: "Bileşen miktarlarına x ve y de. Bir denklemi toplam molle kur. İkinci denklemde her türün bir molünden ölçülen ürünün kaç mol çıktığını kullan. Bulduğun miktarlar sıfır veya pozitif olmalı ve iki denklemi de sağlamalı.",
    activity: { figureTitle: "İki bilinmeyene iki bağımsız bilgi", instructions: "Karışım toplamı ve ürün ölçümünü ayrı oku. Çözümün her iki bilgiyi aynı anda sağladığı noktayı bul." },
    example: { question: "CH₄ ve C₂H₆ toplamı 2 mol, tam yanmada oluşan CO₂ 3 mol. Her gazdan kaç mol var?", steps: ["x + y = 2. Bir CH₄ bir, bir C₂H₆ iki CO₂ üretir: x + 2y = 3.", "İkinci denklemden birincisini çıkar: y = 1. O zaman x = 1."] },
    challenge: {
      title: "İkinci Sayım",
      question: "CH₄ ve C₂H₆ toplamı 3 mol. Tam yanmada 4 mol CO₂ oluşuyor. C₂H₆ miktarı kaç moldür?",
      answers: [
        { label: "2 mol", feedback: "C₂H₆ 2 mol olsaydı yanında 1 mol CH₄ olurdu. Bu toplam 5 mol CO₂ üretirdi." },
        { label: "3 mol", feedback: "Karışımın tamamı C₂H₆ olsaydı 6 mol CO₂ oluşurdu." },
        { label: "1 mol", correct: true, feedback: "x + y = 3 ve x + 2y = 4. Fark y = 1 mol C₂H₆." },
      ],
    },
    ending: "Biletçi iki ölçümle yolcuları saydı. Gazlara eşit bilet kesmeyi bıraktı.",
  },
] satisfies AcademyEpisode[];
