import type { AcademyEpisode } from "./academyEpisodes";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const mapScale = 50_000;
const mapDistance = 3;
const groundKilometres = (mapScale * mapDistance) / 100_000;
const sketch: FigureDef = {
  caption: "Şema, kâğıt haritada okunan değerleri gösteriyor.",
  alt: "A ve B noktalarını birleştiren bir çizgi var. Çizginin harita üzerindeki uzunluğu 3 santimetre, ölçek 1 bölü 50 000.",
  maxHeight: 220,
  draw: () => ({
    els: [
      seg(v(0, 0), v(mapDistance, 0), { tone: "b", bold: true }),
      ball(v(0, 0), 0.08, "a"),
      ball(v(mapDistance, 0), 0.08, "a"),
      txt(v(0, 0.25), "A", "n", { bold: true }),
      txt(v(mapDistance, 0.25), "B", "n", { bold: true }),
      txt(v(mapDistance / 2, 0.35), `${mapDistance} cm`, "n"),
      txt(v(mapDistance / 2, -0.45), "Ölçek 1 : 50 000", "c"),
    ],
    readout: [],
  }),
};

export const academyFoundationsVerbal = [
  {
    id: "manset-canavari",
    lessonId: "temel-tr-sozcuk-cumle-paragraf",
    foundation: true,
    title: "Manşet Canavarı",
    place: "Temel İnşa okul gazetesi",
    hook: "Bir sözcüğe takılıp kalan dizgicinin paragrafı anlamasına yardım et.",
    scene: [
      {
        speaker: "Aion",
        text: "Gazetenin dizgi makinesi üç cümleden yalnız ‘masa’ sözcüğünü seçti ve başlığa ‘Masa!’ yazdı.",
      },
      {
        speaker: "Dizgici",
        text: "Metin masadan söz ediyor. Peki niçin söz ediyor? Üç cümleyi birlikte okumalıyım.",
      },
    ],
    method:
      "Sözcük tek başına bir kavramı karşılayabilir. Cümle bir yargı bildirir. Paragrafta birden çok yargı, ortak bir düşünceyi geliştirebilir. Ana düşünceyi seçerken yargının parçanın tamamıyla ilişkisini denetle.",
    activity: {
      figureTitle: "Paragraf bir düşüncedir",
      instructions:
        "Parçadaki cümleleri sırayla incele. Hangi cümlenin bir ayrıntı verdiğini, hangi düşüncenin bütünü kapsadığını söyle.",
    },
    example: {
      question:
        "Masa düzenli tutulur. Malzemeler her seferinde aynı yere konur. Böylece grup çalışması daha hızlı hazırlanır. Ortak düşünce nedir?",
      steps: [
        "İlk iki cümle düzenli tutma ve malzemeleri yerleştirme davranışını anlatıyor.",
        "Son cümle davranışın sonucunu veriyor. Düzenli bir çalışma alanı hazırlığı kolaylaştırır.",
      ],
    },
    challenge: {
      title: "Gazetenin Yeni Manşeti",
      question:
        "İki ekip bitkilerin boyunu ölçüyor. İkisi de aynı cetveli kullanıyor ve ölçümleri günün aynı saatinde yapıyor. Böylece sonuçları yan yana koyabiliyorlar. Parçanın ana düşüncesi nedir?",
      answers: [
        {
          label: "Ölçümleri karşılaştırmak için koşulları aynı tutmak gerekir.",
          correct: true,
          feedback:
            "Cetvel ve saat ayrıntıları, iki grubun ölçümlerini karşılaştırma amacına bağlanıyor.",
        },
        {
          label: "Bütün bitkiler günün aynı saatinde büyür.",
          feedback:
            "Metin ölçüm saatini anlatıyor. Bitkilerin ne zaman büyüdüğüne ilişkin yargı yok.",
        },
        {
          label: "En önemli iş cetvelin boyunu ölçmektir.",
          feedback:
            "Cetvel karşılaştırma için kullanılan bir araç. Ölçülen şey bitkinin boyu.",
        },
      ],
    },
    ending:
      "Gazete manşeti düzeltti. ‘Masa!’ tek başına kayıp eşya ilanına ayrıldı.",
  },
  {
    id: "ek-bavulu",
    lessonId: "temel-tr-kok-ek-aktif-okuma",
    foundation: true,
    title: "Ek Bavulu",
    place: "Temel İnşa sözcük istasyonu",
    hook: "Kökü bulan gişeye bavuldaki yapım ve çekim parçalarını doğru sırayla teslim et.",
    scene: [
      {
        speaker: "Aion",
        text: "Bavulda ‘simitçilerden’ yazıyor. Görevli ‘-den’ çıkınca sözcüğün kökünü bulduğunu sanıyor.",
      },
      {
        speaker: "Dil Bekçisi",
        text: "Küçükten büyüğe kur. Simit, simitçi, simitçiler, simitçilerden.",
      },
    ],
    method:
      "Kök, sözcüğün anlamla ilişkili en küçük parçasıdır. Yapım eki yeni bir sözcük oluşturabilir. Çekim eki sayı, durum ve benzeri ilişkileri gösterir. Ekleri çıkarırken kalan parçanın anlamla ilişkisini kontrol et.",
    activity: {
      figureTitle: "Kök ve ekler",
      instructions:
        "Kökü ve ekleri sırayla aç. Bir ek yeni bir kavram oluşturduğunda değişen anlamı oku.",
    },
    example: {
      question: "Simitçilerden sözcüğünün parçaları nelerdir?",
      steps: [
        "Kök simit. -çi gelince simitçi, yani simitle ilgili bir kişi adı oluşur.",
        "-ler çoğul bildirir. -den ayrılma ilişkisini gösterir.",
      ],
    },
    challenge: {
      title: "Yolcu Bavulu",
      question:
        "‘Yolculardan’ sözcüğünün anlamla ilgili en küçük parçası hangisidir?",
      answers: [
        {
          label: "Yolcu",
          feedback:
            "Yolcu anlamlı bir sözcük. Ancak yol köküne -cu yapım eki eklenerek kurulmuş.",
        },
        {
          label: "Yol",
          correct: true,
          feedback:
            "Yol + cu + lar + dan. Kök yol. -cu yeni sözcük, -lar ve -dan çekim ilişkileri kurar.",
        },
        {
          label: "Yolcular",
          feedback:
            "Bunun içinde -lar çoğul eki de var. Kökü bulmak için bir basamak daha geriye git.",
        },
      ],
    },
    ending:
      "Aion bavulu doğru sırayla kapattı. Gişe artık sözcüklerin yalnız son parçasını okumuyor.",
  },
  {
    id: "pusula-arizasi",
    lessonId: "temel-cog-yon-olcek-koordinat",
    foundation: true,
    title: "Pusula Arızası",
    place: "Temel İnşa harita masası",
    hook: "Kâğıttaki birkaç santimetreyi gerçek mesafeye çevirip kayıp pusulayı bul.",
    scene: [
      {
        speaker: "Haritacı",
        text: "B noktası haritada 5 cm uzakta. Çantayı alıp beş santimetre yürüdüm. Pusula hâlâ ortada yok.",
      },
      {
        speaker: "Aion",
        text: "Ölçek bir kısaltma. Aynı birimde harita uzunluğunu ölçek paydasıyla çarp.",
      },
    ],
    method:
      "1 : n ölçeğinde haritadaki 1 cm, gerçekte n cm’ye karşılık gelir. Haritada okuduğun santimetreyi n ile çarp. Sonucu kilometreye çevirmek için 1 km = 100 000 cm eşitliğini kullan.",
    activity: {
      figureTitle: "Ölçek",
      instructions:
        "Harita uzunluğunu değiştir. Payda aynı kaldığında gerçek uzunluğun nasıl değiştiğini gözle.",
    },
    example: {
      question: "1 : 20 000 ölçekli haritada 5 cm gerçekte kaç km?",
      steps: ["5 × 20 000 = 100 000 cm.", "100 000 cm = 1 km."],
    },
    challenge: {
      title: "İki İşaret Arası",
      question:
        "Şemadaki A ve B arasında gerçek kuş uçuşu uzaklık kaç kilometre?",
      figure: sketch,
      answers: [
        {
          label: groundKilometres.toLocaleString("tr-TR") + " km",
          correct: true,
          feedback: "3 × 50 000 = 150 000 cm. 100 000’e bölünce 1,5 km.",
        },
        {
          label: "15 km",
          feedback: "150 000 cm, 1500 metre eder. 1500 metreyi 1000’e böl.",
        },
        {
          label: "0,5 km",
          feedback:
            "0,5 km haritadaki 1 cm’ye karşılık gelir. İki nokta arası 3 cm.",
        },
      ],
    },
    ending:
      "Pusula bulundu. Haritacı bir hattı cetvelle ölçünce artık adımlarını santimetreyle karıştırmıyor.",
  },
  {
    id: "yuzyil-ayarcisi",
    lessonId: "temel-tar-yuzyil-cag",
    foundation: true,
    title: "Yüzyıl Ayarcısı",
    place: "Temel İnşa zaman istasyonu",
    hook: "Saatçi her yüzlük yılın bir yüzyılı bitirdiğini unutunca istasyon numaraları karıştı.",
    scene: [
      {
        speaker: "Aion",
        text: "Saatçi 1453’ü 14. yüzyıla koydu. Son iki rakamı hiç okumamış.",
      },
      {
        speaker: "Zaman Bekçisi",
        text: "Yüzyıllar 1 ile başlar ve 100’le biter. 1401–1500 aynı aralık.",
      },
    ],
    method:
      "Milattan sonra 1–100 yılları birinci, 101–200 yılları ikinci yüzyıldır. Tam yüzlük yıl kendi yüzyılının son yılıdır. Ondan sonraki ilk yıl yeni yüzyılı açar.",
    activity: {
      figureTitle: "Yılı yüzyıla çevir",
      instructions:
        "Bir yüzlük yılın hemen öncesini ve sonrasını karşılaştır. Yüzyıl sınırının hangi yılda değiştiğine bak.",
    },
    example: {
      question: "1453 hangi yüzyıldadır?",
      steps: [
        "İçinde bulunduğu aralık 1401–1500.",
        "Aralığın son yılı 1500. Bu, 15. yüzyıl aralığı.",
      ],
    },
    challenge: {
      title: "Sınır Kapısı",
      question: "1900 ve 1901 yılları sırasıyla hangi yüzyıllardadır?",
      answers: [
        {
          label: "İkisi de 20. yüzyıl",
          feedback:
            "1900 tam yüzlük sınır. Bir önceki aralığın son yılı olarak sayılır.",
        },
        {
          label: "19. ve 20. yüzyıl",
          correct: true,
          feedback: "19. yüzyıl 1801–1900, 20. yüzyıl 1901–2000.",
        },
        {
          label: "İkisi de 19. yüzyıl",
          feedback:
            "1901, 1801–1900 aralığının dışına çıkar ve 20. yüzyılı başlatır.",
        },
      ],
    },
    ending:
      "Saatçi sınır kapısını doğru yıla aldı. Aion 1900 için ‘çıkış’, 1901 için ‘giriş’ bileti bastı.",
  },
  {
    id: "oncul-tamircisi",
    lessonId: "temel-fel-arguman-okuma",
    foundation: true,
    title: "Öncül Tamircisi",
    place: "Temel İnşa mantık atölyesi",
    hook: "Rozet taşıyan herkesin robot olduğunu söyleyen levhayı bir karşı örnekle sına.",
    scene: [
      {
        speaker: "Aion",
        text: "Levha ‘bütün robotlar rozetlidir’ diyor. Görevli arkasına ‘bütün rozetliler robottur’ yazmış.",
      },
      {
        speaker: "Mantık Ustası",
        text: "Yönü ters çevirdin. İlk cümle doğru kalırken ikinciyi yanlış yapan bir örnek bulunabilir mi?",
      },
    ],
    method:
      "Öncül, bir sonucu desteklemek için kullanılan yargıdır. Karşı örnek, genel sonucu geçersiz kılan tek bir durum gösterebilir. Öncüller doğruyken sonuç yine de yanlış olabiliyorsa sonuç zorunlu olarak çıkmaz.",
    activity: {
      figureTitle: "Argümanın haritası",
      instructions:
        "Öncül ve sonuç işaretlerini izle. Bir gerekçe ile ondan çıkarılan iddiayı birbirinden ayır.",
    },
    example: {
      question:
        "‘Bütün kareler dörtgendir. Bu şekil dörtgendir. Öyleyse karedir.’ Sonuç zorunlu mu?",
      steps: [
        "İlk iki yargı verilmiş. Son cümle, bu şeklin kare olduğunu söylüyor.",
        "Kare olmayan bir dikdörtgen de dörtgendir. Bu karşı örnek sonucu zorunlu olmaktan çıkarır.",
      ],
    },
    challenge: {
      title: "Rozet Levhası",
      question:
        "Bütün robotlar rozetli. Pati rozetli. ‘Pati robottur’ sonucuna karşı hangisi örnek olabilir?",
      answers: [
        {
          label: "Pati rozetli ama robot olmayan bir öğrenci olabilir.",
          correct: true,
          feedback:
            "Bu durumda robotların hepsi rozetli kalabilir. Pati rozetli olsa da sonuç yanlış olabilir.",
        },
        {
          label: "Bazı robotlar rozetsizdir.",
          feedback:
            "Bu, verilen öncülü değiştirir. Karşı örnekte öncül doğru kalmalı.",
        },
        {
          label: "Pati rozetli bir robottur.",
          feedback:
            "Bu durum sonucu destekler. Sonucun zorunlu olmadığını göstermek için sonucun yanlış olduğu bir durum ara.",
        },
      ],
    },
    ending:
      "Usta levhayı tamir etti. Aion rozetleri kimlik kartı yerine kullanmayı bıraktı.",
  },
  {
    id: "kavram-fisleri",
    lessonId: "temel-din-kavram-haritasi",
    foundation: true,
    title: "Kavram Fişleri",
    place: "Temel İnşa kavram arşivi",
    hook: "Karışan fişleri bağlamlarına göre yerine koy.",
    scene: [
      {
        speaker: "Aion",
        text: "Arşivci dört fişi tek çekmeceye koymuş. Çekmecede ‘Dürüstlük’ ile ‘Vahiy’ aynı sözcük gibi duruyor.",
      },
      {
        speaker: "Arşivci",
        text: "İlişkili olabilirler ama neyi anlattıklarını ayrı okuyacağım.",
      },
    ],
    method:
      "İslam dinî terminolojisinde vahiy, Allah’ın peygamberlere bildirmesiyle ilişkilidir. İman inanmayı, ibadet kulluk amacıyla yapılan eylemleri anlatır. Ahlak, davranışa yön veren dürüstlük ve sorumluluk gibi ilkeleri de kapsar.",
    activity: {
      figureTitle: "Kavramlar arası ilişki",
      instructions:
        "Fişlerdeki kavramları aç. Her tanımı hangi durumun öne çıkardığını karşılaştır.",
    },
    example: {
      question:
        "Bir kişinin başkasına ait eşyayı bulduğu yerde sahibine ulaştırması hangi ilkeyi örnekler?",
      steps: [
        "Durumda başkasının hakkına dikkat ediliyor.",
        "Davranışı anlatan ilke dürüstlük ve sorumluluk. Burada ahlak boyutu öne çıkıyor.",
      ],
    },
    challenge: {
      title: "Doğru Çekmece",
      question:
        "Bir öğrenci kendisine fazla verilen parayı fark edip geri veriyor. Metinde öne çıkan dürüstlük ilkesi hangi kavramla doğrudan ilişkilidir?",
      answers: [
        {
          label: "Vahiy",
          feedback:
            "Vahiy peygamberlere bildirilen ilahî mesajla ilgili bir kavram. Metin bir davranış ilkesini soruyor.",
        },
        {
          label: "İbadet",
          feedback:
            "Soru bir ibadet örneği istemiyor. Buradaki doğrudan vurgu dürüst davranmak.",
        },
        {
          label: "Ahlak",
          correct: true,
          feedback:
            "Dürüstlük, insanın davranışına yön veren bir ahlak ilkesidir.",
        },
      ],
    },
    ending:
      "Arşivci fişleri ilgili çekmecelere yerleştirdi. Aion sonraki karışıklık için tanımları fişlerin arkasına yazdı.",
  },
] satisfies readonly AcademyEpisode[];
