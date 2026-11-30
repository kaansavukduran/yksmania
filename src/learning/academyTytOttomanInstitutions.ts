import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytOttomanInstitutions = [
  {
    id: "istanbul-defterinin-iki-sonucu",
    lessonId: "dunya-gucu-osmanli",
    title: "İstanbul Defterinin İki Sonucu",
    place: "Tarih Arşivi zaman gazetesi",
    hook: "Doğrudan siyasi sonucu, sonradan yapılan dönem yorumundan ayır.",
    scene: [
      { speaker: "Gazeteci", text: "1453 için ‘bütün dünya bir anda değişti’ başlığını bastım." },
      { speaker: "Aion", text: "Önce doğrudan değişen yönetimi yaz. Dönem yorumunu onunla karıştırma." },
    ],
    method: "1453’te İstanbul Osmanlı yönetimine geçti ve Doğu Roma İmparatorluğu’nun siyasi varlığı sona erdi. Olayın doğrudan sonuçları ile tarihçilerin çağları ayırmak için kullandığı dönem sınırları farklı türde ifadelerdir.",
    activity: { figureTitle: "Olay listesinden gerekçeli yoruma geç", instructions: "Bir olayı seç. Doğrudan değişen durumu belirle, daha geniş yorum için hangi ek kanıtın gerekeceğini söyle." },
    example: { question: "İstanbul’un yönetiminin değişmesi olayın hangi tür sonucudur?", steps: ["Değişiklik doğrudan siyasi denetimle ilgilidir.", "İstanbul’un Osmanlı yönetimine geçmesi doğrudan siyasi sonuçtur."] },
    challenge: {
      title: "İkinci Gazete Başlığı",
      question: "1453 İstanbul’un fethiyle doğrudan hangi siyasi sonuç ortaya çıkmıştır?",
      answers: [
        { label: "Doğu Roma İmparatorluğu’nun siyasi varlığının sona ermesi", correct: true, feedback: "İstanbul’un alınması Doğu Roma siyasi varlığının sonudur." },
        { label: "Batı Roma İmparatorluğu’nun sona ermesi", feedback: "Batı Roma için geleneksel tarih 476’dır. 1453 Doğu Roma ile ilgilidir." },
        { label: "Karlofça Antlaşması’nın imzalanması", feedback: "Karlofça 1699’da imzalanmış çok daha sonraki bir antlaşmadır." },
      ],
    },
    ending: "Gazeteci büyük başlığı değiştirdi. Sayfanın ilk satırına kanıtlanabilir siyasi sonucu koydu.",
  },
  {
    id: "divan-evrakinin-yanlis-masasi",
    lessonId: "sultan-osmanli-merkez-teskilati",
    title: "Divan Evrakının Yanlış Masası",
    place: "Tarih Arşivi Topkapı evrak odası",
    hook: "Belgenin konusu değişince görevli masayı da değiştir.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "Gelir gider belgesini hukuk eğitimi rafına koydum. Hepsi yazılı evrak!" },
      { speaker: "Aion", text: "Belgenin biçiminden önce işine bak. Mali kayıt ve hukuk işleri farklı görevler." },
    ],
    method: "Merkez teşkilatında görevlileri görevleriyle ayır. Klasik örnek olarak defterdar maliye ve gelir gider kayıtlarıyla, nişancı tuğra ve ilgili kayıt işleriyle, kazasker ilmiye ve adalet işleriyle ilişkilendirilir.",
    activity: { figureTitle: "Merkez teşkilatını bir iş akışı olarak kur", instructions: "Bir evrak seç. Kurumdaki hangi göreve ulaştığını ve bunu hangi içerikten anladığını söyle." },
    example: { question: "Hazineye giren ve çıkan paranın kaydı hangi işle ilgilidir?", steps: ["Belgenin konusu maliye.", "Klasik merkez teşkilatında defterdar bu işle ilişkilendirilir."] },
    challenge: {
      title: "İkinci Evrak Havalesi",
      question: "Divan’a gelen devlet gelir ve gider dökümü öncelikle hangi görev alanına girer?",
      answers: [
        { label: "Nişancı", feedback: "Nişancı tuğra ve ilgili kayıt işlerine bakar. Bu belgede maliye verisi var." },
        { label: "Defterdar", correct: true, feedback: "Devlet maliyesi ve gelir giderle ilgili görev defterdara aittir." },
        { label: "Müderris", feedback: "Müderris eğitimle ilişkilidir. Burada hazine ve bütçe anlatılıyor." },
      ],
    },
    ending: "Kurye her evraka yalnız isim değil iş alanı etiketi de verdi.",
  },
  {
    id: "vakif-degirmeninin-gelir-oku",
    lessonId: "klasik-cag-osmanli-toplum-duzeni",
    title: "Vakıf Değirmeninin Gelir Oku",
    place: "Tarih Arşivi vakıf defteri",
    hook: "Gelirin kaynağını ve karşılanan toplumsal hizmeti ayrı satırlarda bul.",
    scene: [
      { speaker: "Kâtip", text: "Değirmenin geliri var. Hangi hizmete ayrıldığını boş bıraktım." },
      { speaker: "Aion", text: "Vakıf kaydının sorusu tam da bu. Kaynaktan hizmete giden oku izle." },
    ],
    method: "Vakıf, bir malı veya gelirini belirli bir amaca tahsis eden kurumdur. Klasik örneklerde gelir eğitim, imaret ya da su hizmeti için ayrılabilir. Gelir kaynağı ile hizmeti belgede ayrı bul.",
    activity: { figureTitle: "Vakıf: maldan gelire, gelirden hizmete", instructions: "Bir mal seç. Gelirinin hangi hizmete ulaştığını iki bağlantıyla izah et." },
    example: { question: "Dükkân kirası bir çeşmenin bakımına ayrılmış. Gelir ve hizmet nedir?", steps: ["Gelir dükkân kirası.", "Hizmet çeşmenin bakımını sürdürmek."] },
    challenge: {
      title: "İkinci Vakıf Kaydı",
      question: "Bir vakıf kaydında değirmen gelirinin öğrenci yemeklerine ayrıldığı yazıyor. Bu hangi ilişkiyi örnekler?",
      answers: [
        { label: "Öğrencilerin değirmen sahibi olması", feedback: "Öğrenciler hizmetten yararlanıyor. Mülkiyet aldıklarına ilişkin bilgi yok." },
        { label: "Değirmen gelirinin bir toplumsal hizmete bağlanması", correct: true, feedback: "Gelir kaynağı değirmen, hizmet yemek desteğidir. Belge aralarındaki tahsisi gösteriyor." },
        { label: "Arazi satışından gelen tek seferlik ödeme", feedback: "Belge satış değil değirmen gelirinin belirli bir hizmete ayrılmasını anlatıyor." },
      ],
    },
    ending: "Kâtip değirmenin yanına yalnız rakam koymadı. Gelirin gittiği yeri de çizdi.",
  },
  {
    id: "antlasma-masasinin-kaymayan-tarihleri",
    lessonId: "degisen-dunya-dengeleri-osmanli",
    title: "Antlaşma Masasının Kaymayan Tarihleri",
    place: "Tarih Arşivi diplomasi masası",
    hook: "Bir dönemi anlatan genellemeyi olayların sırası ve içeriğiyle denetle.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "Karlofça'yı 1718, Pasarofça'yı 1699 yazdım. Yıllar yine aynı masada." },
      { speaker: "Aion", text: "Bir masada durmaları sıralarını değiştirmez. İki belgeyi tarihten başlatarak incele." },
    ],
    method: "1699 Karlofça ve 1718 Pasarofça farklı antlaşmalardır. Antlaşmaları tarih, taraf ve sonuçla eşleştir. Dönemin bütün olaylarını tek yönlü bir çizgi sanmadan ayrı sonuçları karşılaştır.",
    activity: { figureTitle: "1595–1774: tek yönlü bir gerileme çizgisi değil", instructions: "İki antlaşmayı sırayla seç. Aynı dönemdeki farklı sonuçları birbirinin yerine yazma." },
    example: { question: "1699 Karlofça ile 1718 Pasarofça’dan hangisi daha erken?", steps: ["1699, 1718’den önce.", "Erken antlaşma Karlofça."] },
    challenge: {
      title: "İkinci Antlaşma Fişi",
      question: "Bir arşiv fişinde 1699’da Osmanlı’nın Macaristan ve Erdel’in büyük bölümündeki hâkimiyetinin Habsburglara geçtiği yazıyor. Diğer fiş 1718’de Belgrad’ın Habsburglara bırakılmasını kaydediyor. Bu iki fiş sırasıyla hangi antlaşmalara aittir?",
      answers: [
        { label: "Pasarofça ve Karlofça", feedback: "İki antlaşmanın sırası ters. Karlofça 1699’dadır." },
        { label: "Karlofça ve Pasarofça", correct: true, feedback: "1699 Karlofça Macaristan ve Erdel’deki kayıplarla, 1718 Pasarofça Belgrad’ın el değiştirmesiyle ilişkilidir." },
        { label: "Karlofça ve Lozan", feedback: "İlk olay doğru. Lozan çok daha sonraki dönemde imzalandı." },
      ],
    },
    ending: "Kurye tarihlerle oynayarak çağ değiştiremeyeceğini fark etti.",
  },
  {
    id: "matbaanin-denetimli-haberi",
    lessonId: "degisim-caginda-avrupa-osmanli",
    title: "Matbaanın Denetimli Haberi",
    place: "Tarih Arşivi Lâle Devri baskı odası",
    hook: "Belirli bir basım girişimini toplumdaki basımın tamamıyla eşitleme.",
    scene: [
      { speaker: "Gazeteci", text: "1727 için ‘Bu topraklarda ilk kez her tür kitap basıldı’ yazdım." },
      { speaker: "Aion", text: "Belge belirli bir girişimi anlatıyor. Bütün topluluklar ve kitap türleri için hüküm vermeden önce ona dön." },
    ],
    method: "Lâle Devri örnekleri arasında İbrahim Müteferrika ve Said Efendi’nin matbaa girişimi bulunur. Bu örnek belirli bir dönemde bilgi aktarımı ve yayıncılık değişimini gösterir. Bu tek tarih, Osmanlı topraklarındaki bütün basım faaliyetlerinin başlangıcı olarak okunmaz.",
    activity: { figureTitle: "Lâle Devri: seçici bilgi aktarımı ve kültür", instructions: "Kurum ve kültür örneklerini aç. Her birinin neyi değiştirdiğini ve hangi genellemeyi tek başına desteklemediğini söyle." },
    example: { question: "Lâle Devri’nde matbaa girişimi hangi alanla doğrudan ilgilidir?", steps: ["Belge kitap üretimi ve çoğaltma ile ilgili.", "Yayıncılık ve bilgi aktarımı alanında bir örnektir."] },
    challenge: {
      title: "İkinci Baskı Haberi",
      question: "Müteferrika matbaası örneğinden en doğrudan hangi yorum çıkar?",
      answers: [
        { label: "Dönemde kitap basımı ve bilgi aktarımında bir girişim vardır.", correct: true, feedback: "Bu belirli bir yayıncılık girişimine ilişkin kanıttır." },
        { label: "O tarihten önce hiçbir topluluk kitap basmamıştır.", feedback: "Bir girişimin tarihi, bütün önceki basım çalışmalarının yokluğunu kanıtlamaz." },
        { label: "Her tür kitap aynı kapsamda ve aynı anda basılmıştır.", feedback: "Girişimin varlığı bütün yayın türlerinin kapsamda olduğunu göstermez." },
      ],
    },
    ending: "Gazeteci başlığı belgeye sığacak kadar düzeltti. Fazla kesinliği matbaadan çıkardı.",
  },
] satisfies AcademyEpisode[];
