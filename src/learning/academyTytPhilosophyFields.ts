import { facadeFigureTitle } from "./facadeTeaching";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytPhilosophyFields = [
  {
    id: "siyah-kugunun-karsi-raporu",
    lessonId: "bilim-felsefesi",
    title: "Siyah Kuğunun Karşı Raporu",
    place: "Felsefe Meydanı sınama kurulu",
    hook: "Evrensel bir iddiayı hangi gözlemin çürütebileceğini önceden söyle.",
    scene: [
      { speaker: "Gözlemci", text: "Yirmi beyaz kuğu saydım. Sonraki kuğunun fikrini sormaya gerek yok!" },
      { speaker: "Aion", text: "İddia bütün kuğuları kapsıyor. Hangi tek gözlem ona ters düşer?" },
    ],
    method: "Yanlışlanabilirlik, bir iddianın hangi gözlemle çelişeceğinin belirlenebilmesidir. ‘Bütün X’ler Y’dir.’ iddiası, uygun biçimde doğrulanmış bir X’in Y olmamasıyla çelişir. Uyumlu sonlu örnekler evrensel iddiayı tek başına kesinleştirmez.",
    activity: { figureTitle: "Yanlışlanabilirlik ve riskli sınama", instructions: "Yanlışlanabilirlik satırını seç. Bir iddiayla uyuşmayacak olası gözlemin neden sınamada işe yaradığını açıkla." },
    example: { question: "‘Bu torbadaki tüm boncuklar kırmızıdır.’ iddiasına hangi bulgu ters düşer?", steps: ["İddia torbadaki her boncuk için geçerli olduğunu söylüyor.", "Torbada kırmızı olmayan bir boncuğun doğrulanması iddiayla çelişir."] },
    challenge: {
      title: "İkinci Sınama Fişi",
      question: "Bir öğrenci ‘Bu parkta gözlenen bütün ördeklerin ayakları turuncudur.’ diyor. Hangi bulgu iddiaya doğrudan karşı örnektir?",
      answers: [
        { label: "Parkta turuncu ayaklı bir ördek görülmesi", feedback: "Bu gözlem iddiayla uyumlu. İddiayı zorlayacak örneği ara." },
        { label: "Parkta turuncu ayaklı olmayan bir ördeğin güvenilir biçimde görülmesi", correct: true, feedback: "Park ve ördek koşulu sağlanıyor. Renk, iddianın öngördüğüne ters." },
        { label: "Başka bir parkta siyah ayaklı bir martı görülmesi", feedback: "Gözlem hem başka yerde hem başka türe ait. İddianın kapsamına girmiyor." },
      ],
    },
    ending: "Gözlemci raporda iddiayı sınayan örneğe kendi satırını açtı.",
  },
  {
    id: "iki-cemberin-tasan-kenari",
    lessonId: "din-felsefesi",
    title: "İki Çemberin Taşan Kenarı",
    place: "Felsefe Meydanı ilişki çizimi",
    hook: "Tanrı ile evren için özdeşlik, içerme ve aşma iddialarını ayır.",
    scene: [
      { speaker: "Çemberci", text: "İki kartta da evren sözcüğü var. Aynı şemayı üstlerine yapıştırıyorum." },
      { speaker: "Aion", text: "‘Özdeştir’ ve ‘içerir ama aşar’ farklı ilişkiler kuruyor. Sözcüklere göre çizgileri oku." },
    ],
    method: "Bu dersin kavram ayrımında panteizm Tanrı ve evrenin özdeşliğiyle, panenteizm ise evrenin Tanrı’da olması ve Tanrı’nın evreni aşmasıyla açıklanır. İki terimi karşılaştırırken varlıklar arasında kurdukları ilişkiye bakılır.",
    activity: { figureTitle: "Panteizm ve panenteizmde ilişkiyi çiz", instructions: "İki şemayı değiştir. Her birinde özdeşlik veya içerme ilişkisini kendi sözlerinle göster." },
    example: { question: "Bir görüşte Tanrı evrenle özdeş kabul ediliyor. Şemadaki iki ad ayrı alanlar mı gösterir?", steps: ["Özdeşlik iki adın aynı varlığa uygulandığını ifade eder.", "Çizimde ayrı bir dış alan varsaymak gerekmez."] },
    challenge: {
      title: "İkinci Çember Kartı",
      question: "Bir görüş evrenin Tanrı’da yer aldığını ve Tanrı’nın evrenden daha kapsamlı olduğunu savunuyor. Bu tanım hangi yaklaşıma uyar?",
      answers: [
        { label: "Panteizm", feedback: "Bu dersteki panteizm özdeşlik olarak verildi. Soruda evreni aşan bir alan anlatılıyor." },
        { label: "Panenteizm", correct: true, feedback: "Evrenin içerilmesi ile Tanrı’nın evreni aşması birlikte belirtilmiş." },
        { label: "Konuyu yalnız gözlem sayısına indirgeme", feedback: "Verilen sav, iki kavram arasında belirli bir ilişki kuruyor." },
      ],
    },
    ending: "Çemberci ilişki değiştiğinde çizgiyi de yeniden çizdi.",
  },
  {
    id: "gerekce-mutfaginin-iki-menusu",
    lessonId: "ahlak-felsefesi",
    title: "Gerekçe Mutfağının İki Menüsü",
    place: "Felsefe Meydanı ahlak masası",
    hook: "Olanı anlatan bir cümle ile yapılması gerekeni savunan bir cümleyi ayır.",
    scene: [
      { speaker: "Aşçı", text: "Sıranın uzun olduğunu yazdım. Tarif otomatik olarak adil oldu!" },
      { speaker: "Aion", text: "İlk cümle durumu anlatıyor. Adil düzen için hangi ilkeyi öneriyorsun?" },
    ],
    method: "Betimleyici yargı bir olay veya durumu anlatır. Normatif yargı bir eylemin nasıl olması gerektiğini savunur. Betimleyici bir öncülden normatif sonuç çıkarırken kullanılan değeri veya ilkeyi belirtmek gerekir.",
    activity: { figureTitle: "Betimleyici yargı ile normatif yargı", instructions: "İleri ile olgu cümlesinden gereklilik cümlesine geç. Aradaki ilkeyi aç ve karşı örneğin onu nasıl sınadığını incele." },
    example: { question: "‘Kantin on dakika sonra kapanır.’ ve ‘Sıradakilere eşit sıra hakkı verilmelidir.’ nasıl ayrılır?", steps: ["İlk cümle zamanla ilgili olguyu anlatır.", "İkinci cümle, davranışın nasıl olması gerektiğine dair ilke öne sürer."] },
    challenge: {
      title: "İkinci Mutfak İlkesi",
      question: "Hangi ifade doğrudan bir norm, yani nasıl davranılması gerektiğine dair bir ilke ileri sürer?",
      answers: [
        { label: "Sırada on kişi bulunuyor.", feedback: "Bu cümle sayılabilir bir durumu bildirir." },
        { label: "Tezgâh öğleden önce açıldı.", feedback: "Bu cümle bir olayın zamanını bildirir." },
        { label: "Sıra kuralı bütün öğrencilere eşit uygulanmalıdır.", correct: true, feedback: "Cümle bir eylemin nasıl yapılması gerektiğini savunuyor." },
      ],
    },
    ending: "Aşçı sayaç fişinin yanında paylaşım gerekçesine yer açtı.",
  },
  {
    id: "kural-kapisi-uc-muhur",
    lessonId: "siyaset-felsefesi",
    title: "Kural Kapısının Üç Mührü",
    place: "Felsefe Meydanı ortak karar kapısı",
    hook: "Bir kuralın nasıl çıkarıldığı, kabul edilmesi ve haklı bulunması için ayrı kanıt ara.",
    scene: [
      { speaker: "Kapıcı", text: "Kâğıdın mührü var. Herkesin neden haklı bulduğunu düşünmeye gerek kalmadı." },
      { speaker: "Aion", text: "Usul, kabul ve gerekçe ayrı sorular. Her biri için farklı bir fiş aç." },
    ],
    method: "Yasallık yürürlükteki kurallara ve usule uygunluğu sorar. Toplumsal kabul insanların bir düzene fiilen nasıl yaklaştığıyla ilgilidir. Normatif meşruiyet tartışması, yetki veya kuralın hangi ilkeyle haklı gösterildiğini araştırır.",
    activity: { figureTitle: "Meşruiyet, yasallık ve kabulü farklı oku", instructions: "Aynı kararın üç kartını aç. Hangi kartta usul, fiilî destek veya gerekçe aranıyor?" },
    example: { question: "Bir yönetmelik yetkili kurul tarafından usulüne göre çıkarılıyor. Bu bilgi doğrudan hangi soruya yanıt verir?", steps: ["Verilen kanıt yetkili kurul ve usuldür.", "Bunlar öncelikle yasallık ve usule uygunlukla ilgilidir."] },
    challenge: {
      title: "İkinci Ortak Karar",
      question: "Öğrenciler bir kuralın yürürlükte ve çoğunlukça desteklendiğini biliyor. Şimdi ‘Hangi ilke bu kuralı haklı gösterir?’ diye soruyorlar. Bu üçüncü soru neyi araştırır?",
      answers: [
        { label: "Sosyal kabul oranını", feedback: "Çoğunluk desteği zaten verildi. Soru gerekçeyi arıyor." },
        { label: "Normatif meşruiyeti", correct: true, feedback: "Bir ilkeye dayanarak kuralın haklı gösterilmesini soruyor." },
        { label: "Toplantının kaç dakika sürdüğünü", feedback: "Süre ölçülebilir bilgi olur. Haklılık ilkesi hakkında yanıt vermez." },
      ],
    },
    ending: "Kapıcı üç mührü üç farklı sorunun üzerine bastı.",
  },
  {
    id: "resmin-iki-ayri-gozu",
    lessonId: "sanat-felsefesi",
    title: "Resmin İki Ayrı Gözü",
    place: "Felsefe Meydanı gezici sergi",
    hook: "Estetik yargının gerekçesinin izleyiciye mi, eserin niteliğine mi dayandığını bul.",
    scene: [
      { speaker: "Sergici", text: "Biri anısını, diğeri resmin biçimini anlattı. İkisine aynı gerekçe kartını veriyorum." },
      { speaker: "Aion", text: "İki kişi aynı resmi seçebilir. Düşüncelerini dayandırdıkları ölçütleri karşılaştır." },
    ],
    method: "Öznel bir estetik gerekçe izleyicinin duygu ve deneyimine dayanabilir. Eser merkezli gerekçeler oran, kompozisyon veya teknik özellikleri öne çıkarabilir. Burada öncelik, hangi ölçütün kullanıldığını saptamaktır.",
    activity: { figureTitle: "Öznel ve nesnel güzellik ölçütleri", instructions: "Bir yorum seç. Gerekçeyi izleyici deneyimi ve eserin biçimsel özelliği olarak ayır." },
    relatedActivity: { figureTitle: facadeFigureTitle, instructions: "İki cephenin açıklıklarını karşılaştır. Pencerelerin düzenini ve bu düzenden çıkardığın estetik yorumu ayrı ayrı söyle." },
    example: { question: "‘Bu resim çocukluğumu hatırlattığı için beni etkiliyor.’ yargısı neye dayanır?", steps: ["Gerekçe izleyicinin kişisel anısıdır.", "Bu nedenle yorum öznel deneyimi öne çıkarır."] },
    challenge: {
      title: "İkinci Sergi Kartı",
      question: "Bir izleyici bir resmi yalnız kendi anılarıyla, bir diğeri renklerin resim içindeki dengesiyle değerlendiriyor. İkinci izleyici neyi ölçüt alıyor?",
      answers: [
        { label: "Eserin biçimsel özelliğini", correct: true, feedback: "Renklerin resim içindeki dengesi, eserin düzenine ilişkin bir ölçüttür." },
        { label: "Yalnız kendi kişisel anılarını", feedback: "Kişisel anılar ilk izleyicinin gerekçesidir." },
        { label: "Eserin hangi fiyata satıldığını", feedback: "Verilenler fiyat değil renk dengesi hakkında." },
      ],
    },
    ending: "Sergici güzellik oylamasının yanına iki farklı gerekçe kartı koydu.",
  },
] satisfies AcademyEpisode[];
