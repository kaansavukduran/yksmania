import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytReligionEthics = [
  {
    id: "iki-cetvelli-adalet-masasi",
    lessonId: "ahlaki-tutum-ve-davranislar",
    title: "İki Cetvelli Adalet Masası",
    place: "Kavram Arşivi ayırma masası",
    hook: "Bir hakkın herkese aynı ölçüde uygulanmasıyla bir engelin giderilmesini birlikte değerlendir.",
    scene: [
      { speaker: "Cetvelci", text: "Kütüphane duyurusunu herkes için aynı küçük puntoda bastım. Eşitlik tamam!" },
      { speaker: "Aion", text: "Duyuruyu okuyamayanlar da bilgiye erişebiliyor mu? Aynı baskıyla aynı imkânı ayır." },
    ],
    method: "Adalet, hakları ve ilgili koşulları gözeterek değerlendirme yapmayı içerir. Eşit davranma bazı durumlarda bunu sağlar. İlgili bir erişim engeli varsa o engeli gidermek, aynı haktan yararlanmanın koşullarını sağlayabilir.",
    activity: { figureTitle: "Adalet ve eşitlik arasındaki bağ", instructions: "Birinci öğrenciye ayrılan saati sürgüyle değiştir. İki öğrencinin açığını kapatan dağılımı bul." },
    example: { question: "Kütüphane duyurusunun okunabilir büyük yazılı kopyası hazırlanıyor. Amaç nedir?", steps: ["Herkes aynı duyuru bilgisine ulaşabilmeli.", "Büyük yazı, ilgili erişim engelini azaltan biçim düzenlemesidir."] },
    challenge: {
      title: "İkinci Duyuru Kararı",
      question: "Ortak bir etkinlik herkese açık. Bazı öğrenciler küçük yazıyı okumakta zorlanıyor. Etkinlik saatini aynı tutarak hangi düzenleme erişim hakkını destekler?",
      answers: [
        { label: "Bilgiyi büyük yazılı bir kopyayla da yayımlamak", correct: true, feedback: "İçerik ortak kalır, okuma engeli için erişilebilir biçim eklenir." },
        { label: "Her duyuruyu daha küçük aynı puntoda basmak", feedback: "Uygulamanın aynı olması mevcut okuma engelini gidermiyor." },
        { label: "Saati yalnız küçük yazıyı okuyabilenlere bildirmek", feedback: "Bu, bilgiye erişim engelini artırır." },
      ],
    },
    ending: "Cetvelci duyuru sayısını korudu, herkesin kullanabildiği bir biçim daha açtı.",
  },
  {
    id: "gelenek-sandiginin-ucuncu-anahtari",
    lessonId: "genclik-ve-degerler",
    title: "Gelenek Sandığının Üçüncü Anahtarı",
    place: "Kavram Arşivi ortak yaşam odası",
    hook: "Bir geleneği yalnız yaşına bakarak değerlendirme, davranışın haklara etkisini de incele.",
    scene: [
      { speaker: "Sandıkçı", text: "Sandıktan çıkıyorsa eskidir. Eskiyse değerlendirmeye gerek kalmaz." },
      { speaker: "Aion", text: "Sandığı ne zaman kapattığın ayrı. Birinin hakkını zedeleyip zedelemediğini hangi veri söylüyor?" },
    ],
    method: "Örf ve âdetler değerlerin aktarımını etkileyebilir. Bir geleneğin yaygın veya eski olması, onun her durumda adil olduğu hükmünü tek başına vermez. Uygulamanın yardım, saygı ve hak bakımından doğurduğu sonuçları ayrı düşün.",
    activity: { figureTitle: "Gelenekleri ölçütle değerlendir", instructions: "Ders örneklerini aç. Uygulamanın hangi değeri desteklediğini ya da hangi hakla çatıştığını göster." },
    example: { question: "Bir mahallede komşular hastaları gönüllü ziyaret ediyor ve ziyaret saatini onların isteğine göre seçiyor. Hangi iki değer birlikte gözetilir?", steps: ["Ziyaret dayanışmayı destekler.", "Saatin hastanın isteğine göre seçilmesi onun durumuna saygı gösterir."] },
    challenge: {
      title: "İkinci Gelenek Kartı",
      question: "Bir okul etkinliğinde, ‘hep böyle yaptık’ denilerek bazı öğrenciler ortak etkinlikten dışlanıyor. Geleneği değerlendirirken hangi adım daha uygundur?",
      answers: [
        { label: "Yalnız ne kadar eski olduğunu hesaplamak", feedback: "Tarih bilgisi uygulamanın katılım hakkına etkisini açıklamaz." },
        { label: "Uygulamanın eşit katılım hakkını nasıl etkilediğini incelemek", correct: true, feedback: "Gerekçe, geleneğin somut olarak kimi ve hangi hakkı etkilediğine dayanmalı." },
        { label: "Gelenek denildiği anda bütün uygulamaları kabul etmek", feedback: "Yerleşik olması hak ve adalet açısından incelemeyi gereksiz kılmaz." },
      ],
    },
    ending: "Sandıkçı eski anahtarı sakladı, yanına hak ve dayanışma için iki yeni soru bıraktı.",
  },
  {
    id: "nakkasin-cebinden-cikan-sayfa",
    lessonId: "din-ve-hayat",
    title: "Nakkaşın Cebinden Çıkan Sayfa",
    place: "Kavram Arşivi sanat odası",
    hook: "Bir sanat örneğini kullanılan malzeme, yapılan iş ve amaç üzerinden tanı.",
    scene: [
      { speaker: "Nakkaş", text: "Sayfaya olayın resmini yaptım. Arşivci resme bakmadan ‘güzel yazı’ dedi." },
      { speaker: "Aion", text: "Sayfada yazının biçimi mi, resmedilen olay mı inceleniyor?" },
    ],
    method: "Minyatür, el yazması gibi eserlerde sahne ve olayların resimle anlatıldığı bir sanat biçimidir. Hat güzel yazı sanatıdır. Tezhip sayfa süslemesidir. Bir eserde birkaçı birlikte bulunabilir, soru verilen işin özelliğini sınar.",
    activity: { figureTitle: "Sanat alanlarını amaç ve malzemeyle ayır", instructions: "Farklı sanat alanlarını aç. Yazı biçimi, olay resmi ve sayfa süslemesinin amaçlarını karşılaştır." },
    example: { question: "Bir sayfanın kenarı düzenli süs motifleriyle işleniyor. Verilen iş hangi sanatla ilişkilidir?", steps: ["Açıklama güzel yazıyı veya resmedilen bir olayı vurgulamıyor.", "Kenar süslemesi tezhiple ilişkilidir."] },
    challenge: {
      title: "İkinci Arşiv Sayfası",
      question: "Bir el yazmasında kalabalık bir tören olayın akışını gösterecek şekilde resmedilmiş. Verilen sanat çalışması hangisidir?",
      answers: [
        { label: "Hat", feedback: "Hat yazının estetik olarak biçimlendirilmesidir. Burada tören resmediliyor." },
        { label: "Tezhip", feedback: "Tezhip süslemeyi öne çıkarır. Soruda bir olayın resimle anlatılması var." },
        { label: "Minyatür", correct: true, feedback: "Törenin bir el yazmasında resimle anlatılması minyatürle ilişkilidir." },
      ],
    },
    ending: "Arşivci sayfayı bu kez yapılan işe bakarak kayda geçirdi.",
  },
  {
    id: "kiyas-koprusu-benzeyen-korkuluk",
    lessonId: "guncel-dini-meseleler",
    title: "Kıyas Köprüsünün Benzeyen Korkuluğu",
    place: "Kavram Arşivi yorum atölyesi",
    hook: "Kıyas örneğinde ortak görünen bir özelliği, hükümle ilişkili ortak nedenden ayır.",
    scene: [
      { speaker: "Köprücü", text: "İki kutu aynı renk. Birinin hükmünü ötekine de taşıyalım." },
      { speaker: "Aion", text: "Rengin hükümle ilgisi var mı? Örnek ortak neden olarak neyi gösteriyor?" },
    ],
    method: "Fıkıhta kıyas, hükmü bilinen bir örnekle yeni örnek arasında ilgili ortak neden üzerinden kurulan çıkarımdır. Her görünüş benzerliği ortak neden oluşturmaz. Bir ders sorusunda önce eski örneğin hükmüyle ilişkilendirilen nedeni, sonra yeni örnekteki karşılığını ara.",
    activity: { figureTitle: "Kıyas ve etkili ortak neden", instructions: "Şemada asıl örneği, yeni örneği ve etkili ortak nedeni ayrı aç. Benzerliğin hükümle bağını denetle." },
    example: { question: "Bir alıştırma, A ve B maddesinde ortak olan zararın hüküm için ilgili olduğunu söylüyor. Ambalajları da aynı. Hangi ortaklık kullanılır?", steps: ["Aynı ambalaj, hükmün ilgili nedeni olarak verilmedi.", "Alıştırmada hükme bağlanan ortak zarar incelenir."] },
    challenge: {
      title: "İkinci Ortak Neden Kartı",
      question: "Yeni örnek, bilinen örnekle renk ve boyut bakımından benziyor. Soruda hükme esas alınan ortak bir neden ise bulunmuyor. Bu benzerlik kıyas için ne gösterir?",
      answers: [
        { label: "Yüzeysel benzerliğin tek başına yeterli olduğunu", feedback: "Renk ve boyutun hükümle ilişkisi gösterilmedi." },
        { label: "Hükümle ilgili ortak nedenin ayrıca aranması gerektiğini", correct: true, feedback: "Kıyas için görünüşten önce etkili ortak neden aranır." },
        { label: "Kıyasın yalnız iki örneğin adıyla kurulacağını", feedback: "Ad benzerliği de etkili nedenin yerini tutmaz." },
      ],
    },
    ending: "Köprücü korkulukların rengini kaydetti, bağlantıyı ilgili ortak nedene göre kurdu.",
  },
] satisfies AcademyEpisode[];
