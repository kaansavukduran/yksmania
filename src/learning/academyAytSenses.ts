import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytSenses = [
  {
    id: "derinin-dort-ayri-haber-zili",
    lessonId: "duyu-organlari-deri",
    title: "Derinin Dört Ayrı Haber Zili",
    place: "BİYO-KAOS Duyu Katı · deri haber odası",
    hook: "Deri tabakalarını dokunma, sıcaklık ve koruyucu bariyer görevleriyle ilişkilendir.",
    scene: [
      { speaker: "Hormon DJ’i", text: "Düğmeye basınca hem soğuk hem baskı diye anons yaptım. Tek zil bütçeye uygun." },
      { speaker: "Aion", text: "Basınç, sıcaklık ve doku hasarı aynı tür uyarı değildir. Haritadaki alıcıları ayrı bul." },
      { speaker: "Mikrobot", text: "Önce koruyucu dış katmanı, sonra içteki algılama noktalarını işaretliyorum." },
    ],
    method: "Deri dışta epitel kökenli epidermis, altında bağ doku ağırlıklı dermis içerir. Dış katman koruyucu bariyere katkı verir. Duyu sinir uçları ve reseptörleri mekanik değişim, sıcaklık ve hasar gibi farklı bilgileri algılayabilir.",
    activity: { figureTitle: "Dokunma reseptörlerini görevle eşleştir", instructions: "Şemadaki uyarıları sırayla aç. Basınç ile sıcaklığın farklı tür alıcıları uyardığını kontrol et." },
    example: { question: "Yalnız hafif bastırma değiştiğinde hangi tür uyarı verilir?", steps: ["Sıcaklık değişimi belirtilmiyor.", "Bastırma mekanik uyarıdır."] },
    challenge: {
      title: "İki Düğmenin Deneyi",
      question: "Biri deriye hafif basınç uyguluyor, diğeri temas sıcaklığını değiştiriyor. Uyarılan alıcı türleri sırasıyla hangisidir?",
      answers: [
        { label: "Mekanoreseptör ve termoreseptör", correct: true, feedback: "Basınç mekanik, sıcaklık ısıl uyarıdır." },
        { label: "Termoreseptör ve mekanoreseptör", feedback: "Alıcıları sırayla kökteki basınç ve sıcaklıkla eşleştir." },
        { label: "Fotoreseptör ve kemoreseptör", feedback: "Verilenler ışık veya kimyasal maddeyi ölçmüyor." },
      ],
    },
    ending: "Mikrobot tek zili söktü ve aynı anda haber verebilen ayrı girişleri işaretledi.",
  },
  {
    id: "aromanin-iki-biletli-seferi",
    lessonId: "duyu-organlari-dil-burun",
    title: "Aromanın İki Biletli Seferi",
    place: "BİYO-KAOS Duyu Katı · tat ve koku büfesi",
    hook: "Temel tat ile yiyeceğin bütün aromasının farklı bilgiler içerdiğini gör.",
    scene: [
      { speaker: "Büfeci", text: "Tatlı iki ürünü tek kutuya koydum. Hangisinin ne koktuğunu menüden çıkardım." },
      { speaker: "Aion", text: "Tat alıcılarıyla koku alıcıları aynı veriyi sağlamıyor. Aroma iki kanaldan da etkilenebilir." },
    ],
    method: "Tat tomurcuklarındaki alıcılar tükürükte çözünen maddelere karşı duyarlıdır. Burun koku bölgesindeki alıcılar kokuyla ilgili kimyasal bilgiyi alır. Yiyeceğin bütün aroma deneyimine tat ile koku birlikte katkı verebilir.",
    activity: { figureTitle: "Aroma ile temel tat birleşince", instructions: "Tat ve koku bilgi yollarını aç. Tat algısı kalırken aroma ayrımının hangi koşulda zorlaşabileceğini incele." },
    example: { question: "İki içecek aynı tatlılıkta ama farklı kokuya sahip. Tatlılığı aynı algılamak bütün deneyimin aynı olmasını gerektirir mi?", steps: ["Tatlılık tek bir temel tat bilgisidir.", "Koku farkı aromayı farklılaştırabilir."] },
    challenge: {
      title: "Büfedeki Gizli Meyve",
      question: "Bir örnekte öğrenci içeceğin tatlı olduğunu söylüyor ama meyve aromasını ayırt etmekte zorlanıyor. Modelde hangi yolun etkisi azalmış olabilir?",
      answers: [
        { label: "Koku bilgisi", correct: true, feedback: "Temel tatlılık algısı korunuyor. Meyve aromasının ayrımına koku bilgisi katkı verebilir." },
        { label: "Tatlılığı algılayan bütün tat alıcıları", feedback: "Öğrenci tatlılığı hâlâ bildiriyor. Bütün tatlılık algısının kaybolması verilmedi." },
        { label: "Yalnız iç kulak denge bilgisi", feedback: "Verilen fark yiyecek aromasıyla ilgili. Denge bilgisi bu ayrımı açıklamaz." },
      ],
    },
    ending: "Büfeci menüde tat ve kokuya ayrı satır açtı. İki meyve şişesi artık farklı yerlerde.",
  },
  {
    id: "mercek-projektorunun-erken-odagi",
    lessonId: "duyu-organlari-goz",
    title: "Mercek Projektörünün Erken Odağı",
    place: "BİYO-KAOS Duyu Katı · ışık sahnesi",
    hook: "Miyop ve hipermetrop modelinde odağı retina konumuna göre ayırt et.",
    scene: [
      { speaker: "Hormon DJ’i", text: "Bütün gözleri aynı odakla kurdum. Perdeye ulaşmadan biten ışık konisine alkış." },
      { speaker: "Mikrobot", text: "Odak işaretini ölçtüm. Retinadan önce kalmış." },
      { speaker: "Aion", text: "Önce odak yerini adlandır. Sonra düzeltici modelin ışınları hangi yönde etkilemesi gerektiğini söyle." },
    ],
    method: "Gözün kırıcı yapıları ışığı retinaya yöneltir. Uzak cisim için miyop modelinde ışınlar retina önünde, hipermetrop modelinde retina arkasında odaklanma eğilimindedir. Miyop modelde uygun ıraksak mercek odak konumunu geriye taşımaya yardım eder.",
    activity: { figureTitle: "Kırılma kusurunda odak ile retinayı karşılaştır", instructions: "Işınların kesişim yerini ve retina çizgisini ayrı bul. Görünüşe bakarak değil, iki yerin sırasını okuyarak modeli adlandır." },
    example: { question: "Bir modelde uzak cismin odağı retina önünde. Bu hangi kırılma kusuru?", steps: ["Önce ışınların kesiştiği noktayı bul.", "Kesişim retinadan önceyse miyop modelidir."] },
    challenge: {
      title: "Projektörün İkinci Çizimi",
      question: "Miyop gözün uzak cisim modeli için odak retina önünde. Kullanılan ideal düzeltici mercek hangi tür olmalı?",
      answers: [
        { label: "Iraksak, kalın kenarlı", correct: true, feedback: "Iraksak mercek ışınları önce açar. Gözün model odağı geriye kayabilir." },
        { label: "Yakınsak, ince kenarlı", feedback: "Yakınsak mercek ışınları daha fazla toplar. Miyop modelde odak zaten önde." },
        { label: "Düz cam. Kırma gücünü değiştirmeye gerek yok.", feedback: "Sorudaki hata odak yerinde. Düz cam bu modelde düzeltilmesini sağlayan mercek gücünü vermez." },
      ],
    },
    ending: "DJ ışık şemasında odağı ve retina çizgisini ayrı simgelerle göstermeye başladı.",
  },
  {
    id: "kulagin-iki-ayri-mikseri",
    lessonId: "duyu-organlari-kulak",
    title: "Kulağın İki Ayrı Mikseri",
    place: "BİYO-KAOS Duyu Katı · işitme ve denge odası",
    hook: "Kulakla ilgili bir örnekte sesin aktarımı ile baş hareketi bilgisini ayrı izle.",
    scene: [
      { speaker: "Hormon DJ’i", text: "Dönmeye başladığımda ses masasının düğmesini çevirdim. Dengeyi hoparlöre göndereceğim." },
      { speaker: "Aion", text: "Ses titreşimi ve başın dönme bilgisi farklı yollarda. Aynı iç kulak bölgesinde ayrı yapılar bulacağız." },
    ],
    method: "Dış ve orta kulak sesin iç kulağa aktarılmasına katkı verir. İç kulakta salyangoz işitme ile ilişkilidir. Yarım daire kanalları başın dönüş hareketindeki değişimleri algılayan denge sisteminin parçalarıdır.",
    activity: { figureTitle: "Yarım daire kanalları dönmedeki değişimi bildirir", instructions: "Dönme başlarken, sürerken ve dururken modelin geri bildirimini karşılaştır. Modelin neyi ölçtüğünü sesle karıştırma." },
    example: { question: "Başın dönüşündeki değişim hangi yapıların inceleme konusudur?", steps: ["Uyarı titreşimle gelen ses değil.", "Yarım daire kanalları dönme değişimiyle ilişkilidir."] },
    challenge: {
      title: "Sahnede Ses ve Dönüş",
      question: "Sahne modelinde bir kayıt ses işitmeyi, bir kayıt başın dönüşündeki değişimi izliyor. İlgili yapılar sırayla hangisi?",
      answers: [
        { label: "Salyangoz ve yarım daire kanalları", correct: true, feedback: "Salyangoz işitme, yarım daire kanalları denge bilgisinin bir bölümüyle ilişkilidir." },
        { label: "Yarım daire kanalları ve salyangoz", feedback: "İki yapıyı ters yerleştirdin. İlk kayıt sesi izliyor." },
        { label: "İkisi de yalnız kulak kepçesi", feedback: "Kulak kepçesi dış kulakta sesi toplamaya yardım eder. Verilen işitme ve denge algısının iç kulak bileşenleri farklıdır." },
      ],
    },
    ending: "DJ işitme ve denge düğmelerini ayrı etiketledi. Sahnenin dönüşü artık ses kaydı sayılmıyor.",
  },
] satisfies AcademyEpisode[];
