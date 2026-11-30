import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytParagraphConstruction = [
  {
    id: "gemi-gunlugunun-karisan-sayfalari",
    lessonId: "paragrafta-siralama",
    title: "Gemi Günlüğünün Karışan Sayfaları",
    place: "Türkçe İskelesi rota masası",
    hook: "Önce gönderme yapan iki cümleyi eşleştir, ardından metni sırala.",
    scene: [
      { speaker: "Kaptan", text: "Üç sayfayı en kısa olan başa gelecek diye dizdim. Günlük yarın başlıyor!" },
      { speaker: "Aion", text: "‘Bu hazırlıktan sonra’ hangi hazırlığı arıyor? Önce iki bağı bul." },
    ],
    method: "Girişin kendi dayanağı olmalı. ‘Bu nedenle’ ve ‘daha sonra’ gibi ifadeleri önceki adıma bağla. İki cümlenin sırası belli olunca onları bir blok yap. Son sıralamayı başladıktan bittiği yere kadar oku.",
    activity: { figureTitle: "Zorunlu çiftlerden küçük bloklar kur", instructions: "Gönderme yapan cümleyi ve onun öncülünü seç. Oluşan çifti bir arada tut." },
    example: { question: "I. Sonra tepsiyi fırına sürdü. II. Hamuru tepsiye dizdi. İki cümle hangi sırada?", steps: ["Sonra, tamamlanmış bir ilk adım gerektirir.", "Önce hamur dizilir, sonra tepsi sürülür. II, I."] },
    challenge: {
      title: "İkinci Gemi Günlüğü",
      question: "I. Ardından kuruyan çizgileri renklendirdi. II. Çizer önce taslağı kalemle oluşturdu. III. Taslağın üzerine mürekkep çekti. En tutarlı sıra hangisidir?",
      answers: [
        { label: "II, III, I", correct: true, feedback: "Taslak kurulur, üzerine mürekkep çekilir, kuruma sonrası çizgiler renklenir." },
        { label: "I, II, III", feedback: "Ardından, önceki bir adım ister. Ayrıca kuruyan çizgilerin kaynağı henüz anlatılmadı." },
        { label: "III, I, II", feedback: "III, henüz oluşturulmamış bir taslağa gönderme yapıyor." },
      ],
    },
    ending: "Kaptan kuruyan çizgileri günlüğün başına değil mürekkepten sonraya aldı.",
  },
  {
    id: "metin-koprusunun-eksik-tahtasi",
    lessonId: "paragrafta-cumle-ekleme",
    title: "Metin Köprüsünün Eksik Tahtası",
    place: "Türkçe İskelesi geçiş köprüsü",
    hook: "Eklenecek cümlenin iki komşuyla da doğru ilişkisini kur.",
    scene: [
      { speaker: "Marangoz", text: "Köprünün biri iyi oturdu. Diğer ucu boşta, ama geçerler!" },
      { speaker: "Aion", text: "Cümle de iki yana bağlanmalı. Sonraki gönderme, eklenen bilginin neresine tutunuyor?" },
    ],
    method: "Cümle eklerken önceki cümleden verilen bir bilgiyi sürdür ve sonraki cümlenin dayanağını hazırla. Üç cümleyi yeni sırasıyla oku. Bağlantı yalnız bir tarafta kuruluyorsa başka yer dene.",
    activity: { figureTitle: "İki bağı aynı anda sınayan üçlü kur", instructions: "Eklenecek cümleyle önceki ve sonraki arasındaki iki bağı ayrı test et." },
    example: { question: "‘Takım önce ölçümleri topladı.’ ve ‘Böylece eğilim kolayca görüldü.’ arasına nasıl bir adım gelebilir?", steps: ["Ölçümlerden görülebilir bir düzen kurulması gerekir.", "‘Topladıkları değerleri bir çizgi grafiğine aktardılar.’ iki cümleye bağlanır."] },
    challenge: {
      title: "İkinci Geçiş Tahtası",
      question: "‘Gözlemciler kuşların konumunu kaydetti. [Boşluk] Bu harita, gözlem noktalarını karşılaştırmayı kolaylaştırdı.’ Boşluğa hangi cümle uygun?",
      answers: [
        { label: "O gün yalnız yürüyüş parkurunu onardılar.", feedback: "Kuş konumlarından haritaya geçişi sağlamıyor." },
        { label: "Sonra ölçtükleri konumları bir haritada işaretlediler.", correct: true, feedback: "Konumları önceki cümleden alır ve ‘bu harita’ya bir öncül verir." },
        { label: "Bir sonraki gözlem ay sonunda başladı.", feedback: "Zamanı değiştiriyor, haritanın nereden geldiğini açıklamıyor." },
      ],
    },
    ending: "Marangoz iki ucu birden oturttu. Sonraki cümlenin haritası artık boşlukta asılı kalmadı.",
  },
  {
    id: "boslugun-iki-anahtari",
    lessonId: "paragrafta-bosluk-doldurma",
    title: "Boşluğun İki Anahtarı",
    place: "Türkçe İskelesi sessiz salon",
    hook: "Boşluğun öncesindeki gerekçeyi ve sonrasındaki sonucu birlikte oku.",
    scene: [
      { speaker: "Anahtarcı", text: "Cümle kısa diye boşluğa sığdı. Anlamına bakmadım!" },
      { speaker: "Aion", text: "Anahtarın iki dişi var. Hem önceki nedene hem sonraki sonuca oturmalı." },
    ],
    method: "Ortadaki boşluk, önceki ve sonraki cümleye bağlanır. Önce beklenen ilişkiyi belirle: neden, karşıtlık, açıklama veya örnek. Seçeneği yerleştirince bütün metni yeniden oku.",
    activity: { figureTitle: "Ortadaki boşluk iki yana aynı anda bağlanır", instructions: "Boşluk çevresinde ilişkiyi değiştir. Hangi seçeneğin iki bağlantıyı da kurduğunu söyle." },
    example: { question: "‘Günlerdir yağmur yağmadı. [Boşluk] Bu yüzden suyu dikkatli kullanıyorlar.’ Araya ne tür bilgi gelir?", steps: ["Yağış azlığı ile tasarruf arasında bir sonuç ilişkisi var.", "Su miktarının düştüğünü belirten cümle iki yanı bağlayabilir."] },
    challenge: {
      title: "İkinci Kapı Boşluğu",
      question: "‘Çay çok sıcaktı. [Boşluk] Biraz sonra içilecek kadar ılıdı.’ Boşluğa hangisi en uygun?",
      answers: [
        { label: "Bardağın içine tekrar kaynar su ekledi.", feedback: "Bu eylemin çayı ılıtmaya uygun bir ara adım olması beklenmez." },
        { label: "Çayı hemen bitirdi.", feedback: "Son cümlede ılıyan içecek kalması gerekiyor." },
        { label: "Bardağı masada bir süre bekletti.", correct: true, feedback: "Beklemek ilk ısı ile son ılıklık arasında tutarlı bir geçiş kurar." },
      ],
    },
    ending: "Anahtarcı kapıyı metni baştan sona okuyarak açtı.",
  },
] satisfies AcademyEpisode[];
