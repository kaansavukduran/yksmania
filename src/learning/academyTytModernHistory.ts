import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytModernHistory = [
  {
    id: "anayasa-dosyasinin-kayip-yili",
    lessonId: "devrimler-caginda-devlet-toplum",
    title: "Anayasa Dosyasının Kayıp Yılı",
    place: "Tarih Arşivi değişim odası",
    hook: "Ferman ile anayasanın tarihini ve kurumsal işlevini ayır.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "Anayasa dosyasına 1839 yazdım. Eski evraklar aynı görünüyordu." },
      { speaker: "Aion", text: "1839 Tanzimat Fermanı. Anayasal düzen ve meclis dosyası başka tarih taşıyor." },
    ],
    method: "1839 Tanzimat Fermanı, 1856 Islahat Fermanı ve 1876 Kanun-ı Esasi ayrı belgelerdir. Kanun-ı Esasi Osmanlı anayasal düzeni ve I. Meşrutiyet’le ilişkilidir. Belgenin adını, tarihini ve getirdiği kurumsal değişimi birlikte oku.",
    activity: { figureTitle: "1876 Kanun-ı Esasi: anayasa ve meclis", instructions: "Belge ile meclis ilişkisini modelde aç. 1876 kartının hangi iki kurumu birlikte anlattığını söyle." },
    example: { question: "1876’da ilan edilen anayasal belge nedir?", steps: ["Anayasa ve I. Meşrutiyet ilişkisini bul.", "Belge Kanun-ı Esasi’dir."] },
    challenge: {
      title: "İkinci Arşiv Tarihi",
      question: "Arşiv fişlerinde 1876’da anayasanın ilanı, 1839’da can ve mal güvenliği güvenceleri, 1856’da din farkına dayalı ayrımların giderilmesine yönelik hükümler yazıyor. Tanzimat Fermanı, Islahat Fermanı ve Kanun-ı Esasi için tarihler sırasıyla hangileridir?",
      answers: [
        { label: "1876, 1856, 1839", feedback: "Kanun-ı Esasi dizinin sonundadır. İlk belge 1839 Tanzimat Fermanı." },
        { label: "1839, 1856, 1876", correct: true, feedback: "Tanzimat 1839, Islahat 1856, Kanun-ı Esasi 1876." },
        { label: "1856, 1839, 1876", feedback: "1876 doğru. İlk iki fermanın tarihlerinin sırası ters." },
      ],
    },
    ending: "Kurye belgelere aynı kapağı takmayı bıraktı. Tarihlerle görevleri ayrı kaydetti.",
  },
  {
    id: "denge-masasinin-donen-destegi",
    lessonId: "denge-stratejisi",
    title: "Denge Masasının Dönen Desteği",
    place: "Tarih Arşivi diplomasi masası",
    hook: "Bir devletin bugünkü tehdidinin dünkü tarafıyla aynı olduğunu varsayma.",
    scene: [
      { speaker: "Masa görevlisi", text: "Bir ülke bir kez rakipse aynı sandalyede sonsuza kadar oturur." },
      { speaker: "Aion", text: "Koşullar değişince geçici ortaklıklar kurulabilir. Hangi tehdidin hangi desteği doğurduğunu ara." },
    ],
    method: "Denge siyaseti örnekleri tek değişmez dostluk veya düşmanlıkla açıklanmaz. Tehdit algısı, devletlerin çıkarları ve dönemin koşulları ortaklıkları değiştirebilir. Önce hangi olay karşısında hangi desteğin arandığını belirle.",
    activity: { figureTitle: "Denge: tehdidi, desteği ve bedeli birlikte oku", instructions: "Bir örnek aç. Tehdit, geçici destek ve bunun sonucunda oluşan yeni ilişkiyi ayrı yaz." },
    example: { question: "Daha önce rakip iki devlet başka bir tehdide karşı iş birliği yapıyor. Bu neyi gösterir?", steps: ["Önceki ilişkiye yeni bir tehdit eklenmiş.", "Çıkar ve koşullar değiştiğinde geçici ortaklık kurulabileceğini gösterir."] },
    challenge: {
      title: "İkinci Denge Kaydı",
      question: "Bir devlet bir olayda A’dan, başka bir olayda değişen koşullar nedeniyle B’den destek istiyor. Bu örnek en iyi neyi gösterir?",
      answers: [
        { label: "Desteğin her dönemde aynı devletten geldiğini", feedback: "Verilen iki olayda destek farklı devletlerden istenmiş." },
        { label: "Uluslararası ilişkilerde çıkarların hiç etkili olmadığını", feedback: "Koşulların değişmesi desteğin yönünü etkilemiş." },
        { label: "Denge siyaseti kapsamında ortaklıkların koşullara göre değişebildiğini", correct: true, feedback: "Farklı koşullar farklı destek arayışları yaratmış." },
      ],
    },
    ending: "Görevli masaya sabit dost etiketi yerine olay ve çıkar kartları koydu.",
  },
  {
    id: "borc-defterinin-ikinci-sayfasi",
    lessonId: "degisen-sosyoekonomik-hayat",
    title: "Borç Defterinin İkinci Sayfası",
    place: "Tarih Arşivi hazine masası",
    hook: "Bugünkü nakit ile gelecekte ödenecek borcu tek gelir gibi okuma.",
    scene: [
      { speaker: "Muhasebeci", text: "Borcun parası hazineye girdi. Bütçe kalıcı olarak büyüdü!" },
      { speaker: "Aion", text: "İlk sayfayı okudun. İkinci sayfada geri ödeme yükümlülüğü var." },
    ],
    method: "Dış borçlanma kısa vadede hazineye kaynak sağlayabilir. Anapara ve faiz, ileride ödeme yükümlülüğü doğurur. Kaynağın elde edilmesi, sürdürülebilir gelir artışı ile aynı şey değildir.",
    activity: { figureTitle: "1854 borçlanma: gelir değil yükümlülük", instructions: "Paranın ilk girişini ve geri ödeme okunu ayrı izle. Hangi değer gelecekteki yükü gösteriyor?" },
    example: { question: "Hazine bugün dış borç alıyorsa neden bu kalıcı vergi geliriyle aynı değildir?", steps: ["Nakit gelir gibi görünür.", "Karşılığında geri ödeme gerekir. Vergi gibi kalıcı ve geri ödemesiz gelir değildir."] },
    challenge: {
      title: "İkinci Hazine Kaydı",
      question: "1854 dış borçlanması hakkında hangi ifade mali değişimi doğru açıklar?",
      answers: [
        { label: "Kısa vadeli kaynak sağlarken geri ödeme yükümlülüğü doğurdu.", correct: true, feedback: "Borç nakit girişini ve ileride ödenecek yükü birlikte getirir." },
        { label: "Borç geri ödemesiz bütçe geliri hâline geldi.", feedback: "Borç tanımı geri ödeme yükümlülüğü doğurur." },
        { label: "Borçlanma gelecekteki bütçeyi hiçbir şekilde etkilemez.", feedback: "Geri ödeme koşulları gelecekteki bütçeyi etkileyebilir." },
      ],
    },
    ending: "Muhasebeci kasadaki parayı saydıktan sonra bağlı ödemelerin takvimini de açtı.",
  },
  {
    id: "iki-balkan-belgesinin-kilidi",
    lessonId: "yirminci-yuzyil-baslarinda-osmanli",
    title: "İki Balkan Belgesinin Kilidi",
    place: "Tarih Arşivi yirminci yüzyıl rafı",
    hook: "Birbirini izleyen olayları taraflar ve sonuçlar üzerinden ayır.",
    scene: [
      { speaker: "Kâtip", text: "İki Balkan belgesini aynı tarafa yazdım. Sonuç da aynı olmalı." },
      { speaker: "Aion", text: "Birinci ve ikinci olayda taraf ilişkileri değişti. Belgeyi kimin kime karşı yazdığını izle." },
    ],
    method: "I. Balkan Savaşı’nda Balkan ittifakı Osmanlı’ya karşıydı. II. Balkan Savaşı’nda önceki müttefikler arasında paylaşım anlaşmazlıkları çatışmaya dönüştü. İki olayı tek bir çatışma olarak okumadan tarafları ve sonucu ayrı karşılaştır.",
    activity: { figureTitle: "1912–1913 Balkan savaşları: iki farklı çatışma", instructions: "İki olayı sırayla aç. Değişen tarafları ve ikinci olayın nedenini kısa anlat." },
    example: { question: "II. Balkan Savaşı’na geçerken ne değişti?", steps: ["İlk çatışmada Osmanlı’ya karşı bir Balkan ittifakı vardı.", "Sonraki çatışmada önceki müttefikler paylaşım konusunda karşı karşıya geldi."] },
    challenge: {
      title: "İkinci Balkan Dosyası",
      question: "II. Balkan Savaşı’nın I. Balkan Savaşı’ndan farkını hangi bilgi en doğrudan gösterir?",
      answers: [
        { label: "Tarafların ve hedeflerin baştan sona hiç değişmemesi", feedback: "İkinci savaşta önceki müttefiklerin kendi aralarındaki paylaşım anlaşmazlığı belirleyicidir." },
        { label: "Önceki Balkan müttefikleri arasında paylaşım anlaşmazlığı çıkması", correct: true, feedback: "İkinci savaşın taraf ve neden ilişkisi bu anlaşmazlıkla değişti." },
        { label: "I. ve II. savaşın 19. yüzyılın başında gerçekleşmesi", feedback: "Olaylar 1912–1913 dönemindedir. Farkı değiştiren taraf ve neden bilgisine bak." },
      ],
    },
    ending: "Kâtip iki belgeyi sıra numarasına göre değil, farklı taraf bağlantılarıyla da işaretledi.",
  },
  {
    id: "kongre-pusulasinin-iki-odagi",
    lessonId: "milli-mucadele",
    title: "Kongre Pusulasının İki Odağı",
    place: "Tarih Arşivi kongre hattı",
    hook: "Kongrenin toplantı çevresi ile karar kapsamının aynı olup olmadığını incele.",
    scene: [
      { speaker: "Kurye", text: "Kongrenin toplandığı yere baktım. Kararlar yalnız o şehri ilgilendiriyordur." },
      { speaker: "Aion", text: "Yer ve katılım ayrı, karar konusu ayrı. Metnin hangi topluluğu ilgilendirdiğini oku." },
    ],
    method: "Millî Mücadele kongrelerinde toplanış biçimi, temsil ve karar kapsamı ayrı ölçütlerdir. Erzurum Kongresi’nin bölgesel toplanışına rağmen millî nitelikte kararlar alması bu ayrıma örnektir. Kongreleri yalnız şehir adlarından sınıflandırma.",
    activity: { figureTitle: "Erzurum ve Sivas: toplanış ile karar kapsamı", instructions: "Katılım çevresini ve karar kapsamını ayrı kartlarda karşılaştır. Her biri için bir dayanak söyle." },
    example: { question: "Bir kongre bölgesel olarak toplanıyor ve ülkenin bütünlüğüne ilişkin karar alıyor. İki kapsam aynı mı?", steps: ["Toplanış çevresi bölgesel.", "Kararın konusu ülke bütünlüğü olduğundan millî kapsam taşır."] },
    challenge: {
      title: "İkinci Kongre Pusulası",
      question: "Erzurum Kongresi’ne ağırlıkla doğu illerinin delegeleri katıldı. Kararlarda vatanın parçalanamayacağı ve yabancı yönetimin kabul edilemeyeceği ülke çapında savunuldu. Toplanış ve karar kapsamı nasıl ayrılır?",
      answers: [
        { label: "Bölgesel toplanış, millî nitelikte kararlar", correct: true, feedback: "Katılım çerçevesi ile kararların etkilediği ülke kapsamı farklıdır." },
        { label: "Bölgesel toplanış, yalnız belediye kararları", feedback: "Kararların bir bölümü ülke bütünlüğü gibi millî konuları kapsar." },
        { label: "Toplantı yapılmadan yalnız tek kişinin kararı", feedback: "Kaynak bir kongreden söz eder. Kararlar toplantı bağlamında okunmalıdır." },
      ],
    },
    ending: "Kurye pusulaya yer ve karar için iki ayrı ok ekledi.",
  },
] satisfies AcademyEpisode[];
