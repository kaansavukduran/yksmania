import { paragraphAudienceTitle } from "./paragraphAudienceEvidence";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytParagraphCore = [
  {
    id: "paragraf-gemisine-ilk-binilen-yer",
    lessonId: "paragrafa-giris",
    title: "Paragraf Gemisine İlk Binilen Yer",
    place: "Türkçe İskelesi metin güvertesi",
    hook: "Girişte okurun henüz bilmediği bir şeye yapılan göndermeyi yakala.",
    scene: [
      { speaker: "Kaptan", text: "Gemiyi ‘Bu nedenle güverte boştu.’ diye tanıttım. Denizciler nedeni zaten bilir." },
      { speaker: "Aion", text: "Okur yeni bindi. Bu nedenin hangi cümlede anlatıldığını kontrol et." },
    ],
    method: "Tek başına duran paragrafın girişi konuyu başlatabilir ve sonraki cümleye yer açar. ‘Bu nedenle’ ve ‘buna rağmen’ gibi sözler çoğu zaman önceki bir bilgiyi arar. Bir bağlaç gördüğünde önce bağlandığı öncülü bul.",
    activity: { figureTitle: "Gönderme sözü öncülünü arar", instructions: "İşaretli gönderme sözünü seç ve metinde bağlandığı önceki ifadeyi göster." },
    relatedActivity: { figureTitle: paragraphAudienceTitle, instructions: "Gemideki kitap takas rafı için iki yazı hazırlandı. Metinleri seçip kimin hangi işi yapacağını söyle." },
    example: { question: "‘Buna rağmen fidanlar büyüdü.’ tek başına neden zayıf giriş olabilir?", steps: ["Buna rağmen bir engeli karşısına alır.", "Engel daha önce açıklanmadığı için okur hangi duruma rağmen olduğunu bilemez."] },
    challenge: {
      title: "İkinci Gemi Açılışı",
      question: "Bağımsız bir paragrafın başlangıcında hangisi açıkça önceki bir gerekçeyi arar?",
      answers: [
        { label: "Bazı mahallelerde ortak kitaplıklar vardır.", feedback: "Cümle kendi konusunu tanıtıyor. Söylenmemiş gerekçeye işaret etmiyor." },
        { label: "Bu yüzden toplantı erkene alındı.", correct: true, feedback: "Bu yüzden, önceki bir nedeni gösteriyor. Cümle o nedenin ne olduğunu vermiyor." },
        { label: "Balıkçılar rüzgârı dikkatle izler.", feedback: "Bu cümle tek başına anlaşılır ve konuyu açabilir." },
      ],
    },
    ending: "Kaptan yolcu daha gemiye binmeden ona geçmiş rota notunu okumadı.",
  },
  {
    id: "konu-defterinin-daralan-cercevesi",
    lessonId: "paragrafta-konu",
    title: "Konu Defterinin Daralan Çerçevesi",
    place: "Türkçe İskelesi başlık odası",
    hook: "Metinden konuşulan varlığı ve o varlığın işlenen yönünü çıkar.",
    scene: [
      { speaker: "Başlıkçı", text: "Metinde kütüphane yazıyor. Başlık Dünya Kültürü olsun, hepsini kapsar." },
      { speaker: "Aion", text: "Metin kütüphanenin hangi yönünü anlatıyor? Çerçeveyi okuduklarına göre daralt." },
    ],
    method: "Konu, paragrafın ne hakkında olduğunu kısa biçimde söyler. Varlığı ve ele alınan yönünü birlikte bul. Aşırı geniş başlık paragrafın sınırını, tek ayrıntıya dayanan başlık metnin bütününü kaçırabilir.",
    activity: { figureTitle: "Geniş alan ve özel yön", instructions: "Yukarıdaki geniş alanla aşağıdaki özel yönü karşılaştır. Metnin tamamına uyan sınırı seç." },
    example: { question: "Cümleler hep bisiklet lambasının gece görünürlüğünü anlatıyor. Konu olarak ‘ulaşım’ neden çok geniş?", steps: ["Ulaşım pek çok aracı ve konuyu kapsar.", "Bu metin bisiklet lambasının gece görünürlüğüne odaklanır."] },
    challenge: {
      title: "İkinci Konu Kartı",
      question: "‘Mahalle kütüphanesi pazar günleri de açıldı. Vardiyalı çalışanlar hafta sonu kitap alabiliyor. Görevliler ödünç kitap süresini de hafta sonuna göre ayarladı.’ Parçanın konusu nedir?",
      answers: [
        { label: "Ödünç kitapların sayısı", feedback: "Kitap adedi verilmiyor. Ödünç alma zamanının düzenlenmesine bak." },
        { label: "Bütün kültür kurumlarının tarihi", feedback: "Bu geniş kapsam metnin dışına çıkıyor. Yalnız bir hizmet değişikliği anlatılıyor." },
        { label: "Mahalle kütüphanesinin hafta sonu hizmeti", correct: true, feedback: "Pazar açılışı, hafta sonu erişimi ve ödünç süresi aynı konuya hizmet ediyor." },
      ],
    },
    ending: "Başlıkçı çerçeveyi kütüphanenin hafta sonu kapısına sığdırdı.",
  },
  {
    id: "ana-dusuncenin-kayip-kargosu",
    lessonId: "paragraf",
    title: "Ana Düşüncenin Kayıp Kargosu",
    place: "Türkçe İskelesi kanıt deposu",
    hook: "Yazarın savını ayrıntılardan çıkar ve metindeki sınırını koru.",
    scene: [
      { speaker: "Virgül Ninja", text: "Metinde ‘kitap rafı’ gördüm. Yazarın savı raf satın almak olmalı!" },
      { speaker: "Aion", text: "Raf bir örnek. Cümlelerin birlikte neyi desteklediğini bul." },
    ],
    method: "Konu, ne hakkında konuşulduğunu söyler. Ana düşünce, tüm paragrafın o konu hakkında desteklediği yargıdır. Bir örneği sav sanma. Metnin vermediği ‘her zaman’ veya ‘yalnızca’ koşullarını ekleme.",
    activity: { figureTitle: "Savını hem kapsam hem kanıtla denetle", instructions: "Bir sav seç. Hangi cümlelerin onu desteklediğini ve hangi sözcüğünün kapsamı genişlettiğini göster." },
    example: { question: "Çeşitli örnekler, kısa molanın uzun çalışmada dikkati tazeleyebildiğini anlatıyor. Ana düşünce ne olabilir?", steps: ["Örneklerin ortak katkısını bul.", "Kısa molalar, uzun çalışmada dikkati tazelemeye yardımcı olabilir."] },
    challenge: {
      title: "İkinci Sav Fişi",
      question: "‘Kalabalık rafta kitap bulmak zaman alıyordu. Kitaplık küçük etiketler ve bir arama listesi ekledi. Ziyaretçiler artık istediklerini daha hızlı bulabiliyor.’ Bu parçanın ana düşüncesi nedir?",
      answers: [
        { label: "Basit düzenlemeler, kitaba erişimi kolaylaştırabilir.", correct: true, feedback: "Etiketler ve arama listesi, kitabı daha çabuk bulmayı destekleyen iki örnek." },
        { label: "Her kitaplık daha büyük raf almalıdır.", feedback: "Raf boyutunun değiştiği söylenmiyor. Ana düşünce etiket ve arama düzeninden çıkar." },
        { label: "Ziyaretçiler artık her zaman daha çok kitap okur.", feedback: "Metin bulma hızını anlatıyor. Okunan kitap sayısı ve kesinlik eklenemez." },
      ],
    },
    ending: "Ninja tek raf etiketini geri koydu. Asıl savı bütün kanıtların üstüne yazdı.",
  },
  {
    id: "iki-paragrafli-iskele-bolmesi",
    lessonId: "ikiye-bolme",
    title: "İki Paragraflı İskele Bölmesi",
    place: "Türkçe İskelesi iki yük odası",
    hook: "Bir açıklama bitip başka bir açıklama başlayınca sınırı bul.",
    scene: [
      { speaker: "Bölmeci", text: "Cümle sayısını ikiye böldüm. Dokuz varsa ortadan kırarız!" },
      { speaker: "Aion", text: "İki eşit parça aramıyoruz. İkinci oda neyi anlatıyor, ilk hangi cümle o odaya ait?" },
    ],
    method: "Metin, ilki bir konu yönünü, ikincisi başka bir yönü geliştiren iki bölüm oluşturabilir. Her bölüme ayrı bir soru sor. İkinci bölümün ilk cümlesi, ardından gelen cümlelerin sürdürdüğü yeni odağı açar.",
    activity: { figureTitle: "İki bloğa ayrı birer soru sor", instructions: "İki olası bölümü seç. Her bölümün hangi soruyu yanıtladığını kısa söyle." },
    example: { question: "İlk iki cümle bisikletin bakımı, son iki cümle güvenli sürüş rotası hakkında. Yeni bölüm nerede başlar?", steps: ["Üçüncü cümle bakım açıklamasından rota konusuna döner.", "Dördüncü cümle bu yönü sürdürüyorsa ikinci paragraf üçüncü cümleyle başlar."] },
    challenge: {
      title: "İkinci İskele Bölmesi",
      question: "I. Müze vitrinleri özel camla kaplanır. II. Bu cam eserleri dış etkiden korur. III. Ziyaretçi rotası ise salondaki yön levhalarıyla düzenlenir. IV. Levhalar çıkışa giden yolu gösterir. İkinci paragraf nerede başlar?",
      answers: [
        { label: "II. cümle", feedback: "Bu cam, birinci cümlenin camına gönderme yapıyor. Aynı odak sürüyor." },
        { label: "III. cümle", correct: true, feedback: "Vitrin ve eser korumasından ziyaretçi yönlendirmesine burada geçilir. IV de bu odağı sürdürür." },
        { label: "IV. cümle", feedback: "IV, III’teki levhaları açıklıyor. Yeni odağı başlatan önceki cümledir." },
      ],
    },
    ending: "Bölmeci duvarı kelime sayacına değil konu değişiminin başladığı yere koydu.",
  },
  {
    id: "kacak-cumlenin-iki-komsusu",
    lessonId: "akisi-bozan-cumle",
    title: "Kaçak Cümlenin İki Komşusu",
    place: "Türkçe İskelesi akış kontrolü",
    hook: "Aday cümleyi çıkarınca iki komşu arasındaki bağlantıyı yeniden oku.",
    scene: [
      { speaker: "Kontrolör", text: "Dört cümlede ‘göl’ var. O hâlde hepsi aynı açıklamanın parçası." },
      { speaker: "Aion", text: "Sözcük aynı olabilir. Cümle aynı işi yapıyor mu, öncekiyle sonrakini bağlıyor mu?" },
    ],
    method: "Akış, cümlelerin ortak bir odağı adım adım geliştirmesidir. Geçici olarak şüpheli cümleyi çıkar. İki komşu arasında anlatım daha tutarlıysa cümlenin işlevini tekrar denetle.",
    activity: { figureTitle: "Adayı çıkarıp bağı yeniden kur", instructions: "Bir cümleyi çıkar ve yanındaki iki cümleyi oku. Gönderme ve anlam bağlantısı güçleniyor mu?" },
    example: { question: "Yayın tarihini açıklayan cümleler arasında tek bir cümle yazarın yemek zevkini anlatıyor. Ne denersin?", steps: ["Yemek zevki cümlesini geçici olarak çıkar.", "Diğer açıklamaların yayın tarihini kesintisiz sürdürüp sürdürmediğini oku."] },
    challenge: {
      title: "İkinci Akış Tutanağı",
      question: "I. Göl gözlemcileri her sabah su sıcaklığını ölçer. II. Ölçüm aynı noktadan yapılır. III. Göl kenarında bisiklet yarışları düzenlenir. IV. Böylece günler arasındaki sıcaklıklar karşılaştırılabilir. Akışı hangi cümle bozar?",
      answers: [
        { label: "II. cümle", feedback: "Bu cümle ölçümün karşılaştırılabilir olmasına katkı sağlar." },
        { label: "IV. cümle", feedback: "Böylece, aynı noktadan ölçmenin amacını açıklar. Ölçüm odağı sürüyor." },
        { label: "III. cümle", correct: true, feedback: "Bisiklet yarışı ölçüm düzenini geliştirmiyor. Çıkarılınca II ile IV doğrudan bağlanır." },
      ],
    },
    ending: "Kontrolör ‘göl’ etiketinin tek başına geçiş izni olmadığını kayda yazdı.",
  },
] satisfies AcademyEpisode[];
