import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytHistoryFinale = [
  {
    id: "inkilap-atolyesinin-egitim-panosu",
    lessonId: "ataturkculuk-inkilap",
    title: "İnkılap Atölyesinin Eğitim Panosu",
    place: "Tarih Arşivi Cumhuriyet atölyesi",
    hook: "Bir değişimi tarihinin yanında etkilediği alanla eşleştir.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "Okulları birleştiren belgeyi takvim reformu dolabına koydum. Tarihler yakın!" },
      { speaker: "Aion", text: "Tarih yakın olabilir. Belge neyi düzenliyor, önce alanını bul." },
    ],
    method: "Cumhuriyet dönemi inkılaplarını eğitim, hukuk, siyaset, ekonomi ve gündelik yaşam gibi alanlarla eşleştir. 3 Mart 1924 Tevhid-i Tedrisat Kanunu eğitim kurumlarının yönetiminin birleştirilmesiyle ilgilidir.",
    activity: { figureTitle: "Kronolojiyi bir karşılaştırma aracı yap", instructions: "Bir reform kartı seç. Tarihi, değişen kurum ve ilgili alanı birlikte söyle." },
    example: { question: "Öğretim kurumlarının ortak yönetim altında düzenlenmesi hangi alana girer?", steps: ["Değişen kurumlar okullar ve öğretimle ilgili.", "Bu eğitim alanına girer."] },
    challenge: {
      title: "İkinci İnkılap Panosu",
      question: "Tevhid-i Tedrisat Kanunu doğrudan hangi alanla ilişkilidir?",
      answers: [
        { label: "Deniz ulaşımı", feedback: "Kanun gemi veya liman yönetimini düzenlemez. Öğretim kurumlarına bak." },
        { label: "Eğitim", correct: true, feedback: "Tevhid-i Tedrisat öğretim kurumlarının birleştirilmesini düzenler." },
        { label: "Para biriminin değiştirilmesi", feedback: "Belge para değil öğretim düzeniyle ilgilidir." },
      ],
    },
    ending: "Kurye panoya iki sütun açtı: tarih ve değişen kurum.",
  },
  {
    id: "bogaz-defterinin-montro-muhru",
    lessonId: "iki-savas-arasi-turkiye-dunya",
    title: "Boğaz Defterinin Montrö Mührü",
    place: "Tarih Arşivi diplomasi limanı",
    hook: "Bir sözleşmenin tarihini ve düzenlediği sorunu birlikte oku.",
    scene: [
      { speaker: "Liman kâtibi", text: "1936 belgesini demir yolu yönetmeliği sandım. Hepsi geçiş diyordu." },
      { speaker: "Aion", text: "Hangi geçiş? Boğazlar ile sözleşmedeki güvenlik konularını birlikte oku." },
    ],
    method: "1936 Montrö Boğazlar Sözleşmesi Türk Boğazları’nın geçiş ve güvenlik rejimiyle ilgilidir. Diplomatik çözüm ile düzenlenen coğrafi bölgeyi belge üzerinde birlikte belirle.",
    activity: { figureTitle: "Montrö: güvenlik ile geçişi birlikte oku", instructions: "Sözleşmenin ilgili olduğu yeri ve güvenlik–geçiş ilişkisinin nasıl kurulduğunu haritada incele." },
    example: { question: "1936 Montrö belgesi hangi coğrafi konuyla ilgilidir?", steps: ["Belgede Boğazlar üzerinden geçiş ele alınır.", "Konu Türk Boğazları’dır."] },
    challenge: {
      title: "İkinci Diplomasi Mührü",
      question: "1936’da Türk Boğazları’nın geçiş rejimini düzenleyen sözleşme hangisidir?",
      answers: [
        { label: "Mudanya Ateşkes Antlaşması", feedback: "Mudanya Millî Mücadele’nin son safhasındaki ateşkestir. 1936 Boğazlar sözleşmesi farklıdır." },
        { label: "Karlofça Antlaşması", feedback: "Karlofça 1699’dadır. Sorudaki tarih ve konu farklı." },
        { label: "Montrö Boğazlar Sözleşmesi", correct: true, feedback: "1936 Montrö, Türk Boğazları’nın geçiş rejimini düzenleyen sözleşmedir." },
      ],
    },
    ending: "Kâtip geçiş kelimesinin yanına boğazların adını da yazdı.",
  },
  {
    id: "kriz-sayacinin-iki-gostergesi",
    lessonId: "kuresel-savaslar-arasinda-turkiye-dunya",
    title: "Kriz Sayacının İki Göstergesi",
    place: "Tarih Arşivi 1929 haber masası",
    hook: "Bir krizi görünür tetikleyicisiyle birlikte daha geniş etkilerinden oku.",
    scene: [
      { speaker: "Gazeteci", text: "Borsa haberini gördüm. Sonraki bütün etkiler yalnız o salonda kaldı!" },
      { speaker: "Aion", text: "Üretimi, işçiliği ve dış ticareti gösteren sayfalara da bak." },
    ],
    method: "1929 ekonomik bunalımı yalnız borsa fiyatlarıyla açıklanmaz. Üretim düşüşü, işsizlik ve dış ticarette daralma birçok ekonomiyi etkiledi. Tetikleyici olarak anılan olay, yapısal nedenler ve sonuçlar ayrı incelenir.",
    activity: { figureTitle: "1929 bunalımı: görünür tetikleyici ve yapı", instructions: "Borsa ve ekonomi göstergelerini ayrı aç. Tetikleyici bir olayla daha geniş etki arasındaki bağı tarif et." },
    example: { question: "Bunalımın fabrikalara ve çalışanlara yansımasına hangi iki gösterge örnek?", steps: ["Üretim hacmindeki düşüş fabrikalardaki değişime işaret eder.", "İşsizlik artışı çalışanlara yansıyan boyuta örnektir."] },
    challenge: {
      title: "İkinci Kriz Fişi",
      question: "Hangi gözlem 1929 ekonomik bunalımının borsa dışına yayıldığını en iyi destekler?",
      answers: [
        { label: "Üretim düşüşü ve işsizlik artışı", correct: true, feedback: "İki gösterge tesisleri ve çalışanları kapsar. Etki borsa fiyatıyla sınırlı kalmamıştır." },
        { label: "Borsa panosunun renginin değişmesi", feedback: "Pano rengi ekonomik etkiye dair gösterge vermez." },
        { label: "Yalnız tek bir hisse fiyatına bakılması", feedback: "Tek borsa fiyatı borsa dışındaki üretim ve istihdamı göstermez." },
      ],
    },
    ending: "Gazeteci tek pano haberini genişletti. Üretim ve çalışan verilerini de koydu.",
  },
  {
    id: "baris-arsivinin-ikinci-kapisi",
    lessonId: "ikinci-dunya-savasi-sonrasi",
    title: "Barış Arşivinin İkinci Kapısı",
    place: "Tarih Arşivi dünya finali",
    hook: "Savaş sonrası kurumu tarihi ve kuruluş amacıyla ayır.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "1945 dosyasını Milletler Cemiyeti arşivine koydum. Barış yazıyordu." },
      { speaker: "Aion", text: "İki dünya savaşından sonra farklı kurumlar kuruldu. Tarih ve ad birlikte okunmalı." },
    ],
    method: "Milletler Cemiyeti I. Dünya Savaşı sonrası, Birleşmiş Milletler II. Dünya Savaşı sonrasında kurulan kurumlardır. Birleşmiş Milletler 1945’te uluslararası barış ve güvenlik hedefiyle kuruldu.",
    activity: { figureTitle: "Birleşmiş Milletler:1941’den 1945’e", instructions: "Savaş yıllarındaki hazırlıklarla 1945 kuruluşunu sırala. Kurumun amacını tarihinden ayrı söyle." },
    example: { question: "1945’te kurulan uluslararası örgüt hangisidir?", steps: ["1945, II. Dünya Savaşı’nın bittiği yıl.", "Kurulan örgüt Birleşmiş Milletler’dir."] },
    challenge: {
      title: "İkinci Barış Kaydı",
      question: "1945’te kurulan Birleşmiş Milletler’in öne çıkan kuruluş amaçlarından biri nedir?",
      answers: [
        { label: "19. yüzyıl hanedanlarının miraslarını bölmek", feedback: "Bu, 1945 kurumunun verilen amacıyla uyuşmaz." },
        { label: "Uluslararası barış ve güvenliğin korunmasına katkı sağlamak", correct: true, feedback: "Barış ve güvenlik, kuruluş amaçları arasındadır." },
        { label: "Tek bir ülkenin iç maliye idaresini yürütmek", feedback: "Kuruluş uluslararası bir örgüttür. Tek bir ülkenin bütçe dairesi değildir." },
      ],
    },
    ending: "Kurye iki arşivi doğru yüzyıl ve savaş sonrasına yerleştirdi. Tarih finalinde Anakronizm Lordu’nun yanlış etiketleri söküldü.",
  },
] satisfies AcademyEpisode[];
