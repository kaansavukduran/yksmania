import { interpretationBranchesTitle } from "./islamicInterpretationBranches";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytReligionCulture = [
  {
    id: "ters-duran-endulus-karti",
    lessonId: "gonul-cografyamiz",
    title: "Ters Duran Endülüs Kartı",
    place: "Kavram Arşivi harita masası",
    hook: "Tarihî bölgeyi coğrafi konumu ve kurumlarının bağlamıyla tanı.",
    scene: [
      { speaker: "Haritacı", text: "Kurtuba kartı ters dönmüş. Okuyamadığım için onu okyanusun ortasına yapıştırdım." },
      { speaker: "Aion", text: "Kartı çevir. Şehri ve yarımadayı birlikte okuyunca bölgenin izi ortaya çıkıyor." },
    ],
    method: "Endülüs, tarihî olarak İber Yarımadası'ndaki Müslüman yönetim alanları için kullanılan addır. Alanın sınırları dönemlere göre değişmiştir. Kurtuba önemli merkezlerindendir. Tarihî bölgeyi bugünkü tek bir ülke veya idari sınır gibi okuma.",
    activity: { figureTitle: "Endülüs: İber Yarımadası", instructions: "Endülüs kartının konum ve şehir açıklamalarını oku. Şehir adıyla geniş bölgenin adını ayır." },
    example: { question: "Bir kaynak Endülüs'te bir kütüphaneden söz ediyor. Bölgenin geniş coğrafi konumu nasıl ifade edilir?", steps: ["Endülüs tarihî bir bölge adıdır.", "İlgili coğrafi çerçeve İber Yarımadası'dır."] },
    challenge: {
      title: "İkinci Harita Etiketi",
      question: "Bir müze kartı, İber Yarımadası'nda Kurtuba'nın yer aldığı tarihî Müslüman yönetim alanlarını tanıtıyor. Hangi bölge adı aranır?",
      answers: [
        { label: "Maveraünnehir", feedback: "Maveraünnehir Orta Asya bağlamındadır. Verilen yarımada ve şehir başka bir coğrafyayı gösterir." },
        { label: "Endülüs", correct: true, feedback: "İber Yarımadası ve Kurtuba birlikte Endülüs bağlamını verir." },
        { label: "Hicaz", feedback: "Hicaz Arap Yarımadası'ndadır. Soruda İber Yarımadası verilmiş." },
      ],
    },
    ending: "Haritacı tarihî sınırların zamanla değiştiğini kartın arkasına yazdı.",
  },
  {
    id: "iki-eksenli-yorum-cekmececi",
    lessonId: "islam-dusuncesinde-mezhepler",
    title: "İki Eksenli Yorum Çekmecesi",
    place: "Kavram Arşivi yorum masası",
    hook: "Sorunun inançla mı, uygulamayla mı ilgili olduğunu bularak yorumların eksenini ayır.",
    scene: [
      { speaker: "Çekmececi", text: "Bir kartta iki etiket görünce birini sildim. Her kart tek çekmeceye girer." },
      { speaker: "Aion", text: "İki etiket aynı soruya mı cevap veriyor? İnançla uygulamayı ayrı kontrol et." },
      { speaker: "Çekmececi", text: "Bir kartta şehir adı yazıyor. Coğrafya çekmecesine atıyorum." },
      { speaker: "Aion", text: "İklim veya yer şekli uygulamayı nasıl etkilemiş? Önce kartta o bağlantıyı ara." },
    ],
    method: "DKAB dersinde itikadi yorumlar inanç konularına, amelî-fıkhi yorumlar uygulama ve davranış hükümlerine odaklanır. Bazı tarihî sınıflamalarda itikadi ve siyasi yorumlar aynı başlıkta anılır. Bir ekolü anlamak için hangi soruna nasıl yaklaştığına bakılır.",
    activity: { figureTitle: "Birden çok etiket çelişki olmak zorunda değil", instructions: "İleri ile inanç ve fıkıh dallarını aç. İki etiketin aynı kişide hangi farklı konuları anlatabildiğini incele." },
    relatedActivity: { figureTitle: interpretationBranchesTitle, instructions: "İki alt çekmeceyi sırayla aç. Ardından kesik çizginin bağladığı fıkıh kartını incele." },
    example: { question: "Bir yorum ahiret inancını, bir başkası mirasın uygulanışını tartışıyor. Konu eksenleri nedir?", steps: ["Ahiret inancı itikadi alana girer.", "Mirasın uygulama hükümleri fıkhi alana girer."] },
    challenge: {
      title: "İkinci Yorum Fişi",
      question: "Bir metin alışveriş uygulamasının hükmünü ve şartlarını tartışıyor. Konu doğrudan hangi yorum ekseniyle ilişkilidir?",
      answers: [
        { label: "Verilen konudan bağımsız siyasi tarih", feedback: "Metinde belirleyici olan alışverişin hükmü ve uygulanış koşulları." },
        { label: "İtikadi yorum", feedback: "İtikadi eksen inanç esaslarını ele alır. Verilen soru uygulama hakkında." },
        { label: "Amelî-fıkhi yorum", correct: true, feedback: "Gündelik uygulamanın hükmü ve koşulları fıkhi başlıkta ele alınır." },
      ],
    },
    ending: "Çekmececi silgiyi kaldırdı, önce kartın hangi soruyu yanıtladığını yazdı.",
  },
  {
    id: "tezgah-ve-dayanisma-defteri",
    lessonId: "anadoluda-islam",
    title: "Tezgâh ve Dayanışma Defteri",
    place: "Kavram Arşivi çarşı atölyesi",
    hook: "Ahilik örneğinde meslek öğrenimiyle iş ahlakı ve dayanışmanın bağını gör.",
    scene: [
      { speaker: "Çırak", text: "Bir raf dolusu aletimiz var. Aletleri dizmek lonca eğitiminin tamamı olmalı." },
      { speaker: "Aion", text: "Tezgâhtaki beceriyle alışverişte gözetilen hakkı, aynı defterin iki sayfasında oku." },
    ],
    method: "Anadolu'da Ahilik esnaf ve zanaatkâr çevrelerinde meslek eğitimi, iş ahlakı ve dayanışmayı ilişkilendiren tarihî bir örgütlenmedir. Bir örnekte beceri aktarımı, dürüst alışveriş veya ortak destek yönleri birlikte bulunabilir.",
    activity: { figureTitle: "Ahilik: meslek ve dayanışma", instructions: "Usta, kalfa ve çırak hakkındaki açıklamaları aç. İş öğreniminin hangi dayanışma ve sorumluluklarla birleştiğini incele." },
    example: { question: "Usta çırağa yapım tekniğini öğretirken müşterinin hakkını ve doğru tartmayı da anlatıyor. Hangi iki yön birleşiyor?", steps: ["Yapım tekniği meslek eğitimidir.", "Doğru tartmak ve müşteri hakkını gözetmek iş ahlakıyla ilgilidir."] },
    challenge: {
      title: "İkinci Çarşı Fişi",
      question: "Anadolu'daki bir tarihî teşkilat, esnafta çırak yetiştirmeyi, alışverişte dürüstlüğü ve meslektaş dayanışmasını birlikte izliyor. Hangi yapı daha doğrudan anlatılır?",
      answers: [
        { label: "Ahilik", correct: true, feedback: "Mesleki yetişme, iş ahlakı ve dayanışma birlikte Ahilikle ilişkilendirilir." },
        { label: "Yalnız bir konaklama yapısı", feedback: "Soruda barınma yerine esnafın eğitimi ve çalışma ilişkileri var." },
        { label: "Yalnız bir şehir nüfus sayımı", feedback: "Nüfus sayımı bu işlevleri yerine getiren bir esnaf örgütlenmesi değildir." },
      ],
    },
    ending: "Çırak alet rafının yanına müşterinin hakkını hatırlatan ortak bir fiş bıraktı.",
  },
  {
    id: "donen-dosyanin-iki-etiketi",
    lessonId: "islam-dusuncesinde-tasavvufi-yorumlar",
    title: "Dönen Dosyanın İki Etiketi",
    place: "Kavram Arşivi kültür kaydı odası",
    hook: "Sema ve semahın ait oldukları gelenekleri ad benzerliğine bakmadan ayır.",
    scene: [
      { speaker: "Arşivci", text: "İki kayıt da ‘sema’ diye başlıyor. Otomatik sıralayıcı birini ötekinin üstüne yazdı." },
      { speaker: "Aion", text: "Kayıtların gelenek ve erkân satırlarını ayrı oku. Ortak ses, ortak bağlam demek değil." },
    ],
    method: "Ders bağlamında sema Mevlevîlikle, semah Alevi-Bektaşi kültüründe cem erkânıyla ilişkilendirilir. Bir uygulamayı adlandırırken onun gerçekleştiği gelenek ve bağlam kullanılır.",
    activity: { figureTitle: "Semahın bağlamı", instructions: "İki kaydı karşılaştır. Her uygulamanın bağlı olduğu geleneği ve belirtilen tören bağlamını söyle." },
    example: { question: "Mevlevî gelenekteki uygulama için hangi terim kullanılır?", steps: ["Dersin verdiği gelenek Mevlevîliktir.", "Bu bağlamda terim semadır."] },
    challenge: {
      title: "İkinci Kültür Kaydı",
      question: "Bir kaynak Alevi-Bektaşi geleneğinde cem erkânındaki uygulamayı anlatıyor. Ders bağlamında hangi terim uygun?",
      answers: [
        { label: "Sema", feedback: "Ders bu adı Mevlevî uygulaması için kullanır." },
        { label: "Semah", correct: true, feedback: "Verilen cem bağlamında aranan terim semahtır." },
        { label: "Mektep", feedback: "Mektep eğitim kurumuyla ilgilidir, burada bir erkân anlatılıyor." },
      ],
    },
    ending: "Arşivci iki kaydı ayrı etiketleyip kendi yerlerine koydu.",
  },
] satisfies AcademyEpisode[];
