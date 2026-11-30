import type { AcademyEpisode } from "./academyEpisodes";
import { flowFig } from "./sectionFigures/turkishFigures060Kit";

const qualitativeBuffer = flowFig({
  caption: "Bir zayıf asit ve eşlenik bazı, az miktarda eklenen asit veya bazı karşılayabilir. İleri ile iki ilaveyi ayrı aç.",
  alt: "İlk kart HA ve A⁻ çiftini gösterir. Asit ilavesinde A⁻, H₃O⁺ ile HA oluşturur. Baz ilavesinde HA, OH⁻ ile A⁻ oluşturur.",
  nodes: [
    { head: "Başlangıç", text: "zayıf asit HA ve eşlenik baz A⁻", tone: "c", note: "İki tür de çözeltide bulunur." },
    { head: "Az asit ekle", text: "A⁻ eklenen H₃O⁺’yu karşılar", tone: "a", note: "A⁻, H₃O⁺’dan proton alır. HA ve su oluşur." },
    { head: "Az baz ekle", text: "HA eklenen OH⁻’yi karşılar", tone: "b", note: "HA, OH⁻’ye proton verir. A⁻ ve su oluşur." },
  ],
  steps: ["Başlangıç", "Asit ilavesi", "Baz ilavesi"],
  foot: "Asit ve baz ilaveleri aynı başlangıçtan ayrı deneylerdir. Küçük ilavelerde pH değişimi sınırlanır.",
  reveal: true,
});

export const academyAytAqueousEquilibria = [
  {
    id: "ph-cetvelinin-tamamlayici-parcasi",
    lessonId: "ayt-sulu-asit-baz-denge",
    title: "pH Cetvelinin Tamamlayıcı Parçası",
    place: "Kimya Atölyesi su denge cetveli",
    hook: "pH ve pOH toplamını belirtilen sıcaklıktaki su dengesi üzerinden kullan.",
    scene: [
      { speaker: "Cetvelci", text: "Birinci ibre 5’i gösteriyor. İkincisine de 5 yazdım, birlikte güzel duruyorlar." },
      { speaker: "Aion", text: "Aynı denge iki ibreyi sabit toplamla birbirine bağlıyor." },
    ],
    method: "25 °C’de sulu çözeltide pH + pOH yaklaşık 14’tür. Nötr suda iki değer 7’dir. pH < 7 asidik, pH > 7 bazik bölgeye karşılık gelir. Farklı sıcaklıklarda nötr pH, o sıcaklıktaki pKw’nin yarısına bakılarak değerlendirilir.",
    activity: { figureTitle: "pH ile pOH aynı dengeyi paylaşır", instructions: "pH sürgüsünü değiştir. İki parçanın toplam uzunluğu sabitken ayrı uzunlukların nasıl değiştiğini izle." },
    example: { question: "25 °C’de pH = 4 ise pOH nedir?", steps: ["Toplam 14.", "pOH = 14 − 4 = 10."] },
    challenge: {
      title: "İkinci Denge Cetveli",
      question: "25 °C’de bir çözeltinin pOH değeri 5. pH ve çözelti türü nedir?",
      answers: [
        { label: "pH 9, bazik", correct: true, feedback: "pH = 14 − 5 = 9. Bu sıcaklıkta 7'nin üzeri bazik." },
        { label: "pH 5, asidik", feedback: "Verilen değer pOH. Önce 14’ten çıkar." },
        { label: "pH 9, asidik", feedback: "pH hesabı doğru. 25 °C’de pH 9 bazik bölgededir." },
      ],
    },
    ending: "Cetvelci ikinci ibreyi aynı sayıya kopyalamak yerine kalan parçayı ölçtü.",
  },
  {
    id: "tamponun-tepki-cekmecesi",
    lessonId: "ayt-zayif-asit-baz-tampon",
    title: "Tamponun Tepki Çekmecesi",
    place: "Kimya Atölyesi çiftli çözelti rafı",
    hook: "Az miktarda eklenen asit ve bazı tampon çiftinin farklı üyelerinin karşıladığını gör.",
    scene: [
      { speaker: "Rafçı", text: "Hem asit hem baz gelirse ilk çekmeceyi kullanıyorum. İkinci çekmeceyi boş saydım." },
      { speaker: "Aion", text: "Eklenen tür bir proton veriyor mu, alıyor mu? Ona karşılık gelen tampon üyesini seç." },
    ],
    method: "Bir tamponda zayıf asit ve onun eşlenik bazı birlikte bulunabilir. Az miktarda kuvvetli asit eklenirse eşlenik baz proton alır. Az miktarda baz eklenirse zayıf asit proton verir. Bu tepkimeler pH değişimini sınırlar.",
    activity: { figureTitle: "Tampon çiftinin asit ve baz ilavesine yanıtı", figure: qualitativeBuffer, instructions: "Asit ve baz ilavesini ayrı ayrı aç. Her durumda eklenen türü karşılayan tampon üyesini bul." },
    example: { question: "Bir HA/A⁻ tamponuna az miktarda asit ekleniyor. Hangi üye proton alır?", steps: ["Eklenen tür proton verir.", "Eşlenik baz A⁻ proton alıp HA oluşturur."] },
    challenge: {
      title: "İkinci Tampon Fişi",
      question: "Yeterli HA ve A⁻ içeren tampona az miktarda OH⁻ ekleniyor. Eklenen bazla öne çıkan tepkime nedir?",
      answers: [
        { label: "HA proton verir, A⁻ ve su oluşur.", correct: true, feedback: "Eklenen OH⁻ proton alır. Zayıf asit HA, A⁻'ya dönüşür." },
        { label: "A⁻ proton alır ve HA sayısı artar.", feedback: "Bu, tampona asit eklendiğinde görülen karşılamadır." },
        { label: "OH⁻ eklenmesi iki tampon üyesine de etki etmez.", feedback: "HA eklenen bazla tepkimeye girerek değişimi sınırlar." },
      ],
    },
    ending: "Rafçı iki çekmeceye birbirinin yerine geçmeyen görevler yazdı.",
  },
  {
    id: "asetat-rafina-gelen-proton",
    lessonId: "ayt-hidroliz",
    title: "Asetat Rafına Gelen Proton",
    place: "Kimya Atölyesi tuzun suyla karşılaşması",
    hook: "Tuz suda ayrıştıktan sonra iyonlardan birinin suyla nasıl tepkimeye girdiğini izle.",
    scene: [
      { speaker: "Tuzcu", text: "Tuz çözündü. Tuz etiketi gördüğüm her kabı nötr yazıyorum." },
      { speaker: "Aion", text: "İyonların suyla ne yaptığını ayrı oku. Bir anyon proton alabilir mi?" },
    ],
    method: "Zayıf bir asitten gelen eşlenik baz suyla etkileşip proton alabilir. Asetat CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ dengesini kurar. OH⁻ oluşumu çözeltinin bazik yönde değişmesine katkı sağlar.",
    activity: { figureTitle: "Asetat sudan proton alır", instructions: "Protonun sudan asetata geçtiği adımı izle. Suyun kalan kısmından oluşan iyonu bul." },
    example: { question: "Asetat bir proton alınca hangi tür olur?", steps: ["CH₃COO⁻ bir H⁺ alır.", "CH₃COOH oluşur."] },
    challenge: {
      title: "İkinci Asetat Kabı",
      question: "Sodyum asetat çözeltisinde asetat sudan proton alıyor. Bu denge nedeniyle çözeltide hangi iyon artar?",
      answers: [
        { label: "OH⁻", correct: true, feedback: "Proton veren su OH⁻ bırakır. Tuz çözeltisi bazik eğilim gösterir." },
        { label: "H₃O⁺", feedback: "Bu tepkimede su proton veriyor. H₃O⁺ için suyun proton alması gerekir." },
        { label: "Cl⁻", feedback: "Verilen tuz sodyum asetat. Denklemde klor içeren bir tür yok." },
      ],
    },
    ending: "Tuzcu nötr etiketini kaldırdı ve iyonların suyla davranışını kaydetti.",
  },
  {
    id: "notrallesme-gisesinin-artan-fisi",
    lessonId: "ayt-notrallesme",
    title: "Nötralleşme Gişesinin Artan Fişi",
    place: "Kimya Atölyesi stok gişesi",
    hook: "Tepkimeden önce hacimle derişimi çarpıp mol hesabı yap. Sonra artan iyonu bul.",
    scene: [
      { speaker: "Gişeci", text: "Asit kabı büyük. Hangi türün artacağını kabın boyundan seçtim." },
      { speaker: "Aion", text: "Kap hacmi tek başına yetmez. Derişimle çarpınca kaç mol geldi?" },
    ],
    method: "Kuvvetli tek protonlu asit ve bir hidroksit veren kuvvetli baz arasında H₃O⁺ ve OH⁻ bire bir tüketilir. Her iyonun başlangıç molü M·V ile hesaplanır. Küçük olan stok tepkimeyi sınırlar, fazla olanın aradaki farkı çözeltide kalır.",
    activity: { figureTitle: "Sınırlayıcı eşdeğer ve artan tür", instructions: "İki mol stokunu ve ortak tüketilen bölgeyi sırayla aç. Artan ucun hangi iyona ait olduğunu bul." },
    example: { question: "0,010 mol asit ile 0,015 mol baz karıştırılıyor. Hangi türden ne kadar artar?", steps: ["0,010 mol asit ve 0,010 mol baz tüketilir.", "0,005 mol baz kalır."] },
    challenge: {
      title: "İkinci Stok Gişesi",
      question: "20 mL 0,20 M HCl ile 30 mL 0,10 M NaOH karıştırılıyor. Tepkimeden sonra hangi iyonun ne kadarı artar?",
      answers: [
        { label: "0,001 mol H₃O⁺", correct: true, feedback: "Asit 0,004 mol, baz 0,003 mol. Aradaki 0,001 mol asit artar." },
        { label: "0,001 mol OH⁻", feedback: "Mol farkı doğru büyüklükte. Asidin molü daha fazla, artan H₃O⁺." },
        { label: "Artan iyon yok.", feedback: "Derişimle litre hacmi çarpıldığında iki stok farklı." },
      ],
    },
    ending: "Gişeci kavanoz hacimlerinin yanına gelen mol stoklarını yazdı.",
  },
  {
    id: "titrasyon-fisinin-dik-gecisi",
    lessonId: "ayt-titrasyon",
    title: "Titrasyon Fişinin Dik Geçişi",
    place: "Kimya Atölyesi damla kayıt masası",
    hook: "Kuvvetli asit ile kuvvetli baz için eşdeğer hacmi belirle ve bilinmeyen derişime bağla.",
    scene: [
      { speaker: "Damlatıcı", text: "Sağdaki son damlada pH en yüksek. Eşdeğerliği sona bir sabitleme pulu koydum." },
      { speaker: "Aion", text: "Eşdeğerlikte mol dengesi kurulur. Dik geçişe ve eşitlik koşuluna bak." },
    ],
    method: "Tek protonlu kuvvetli asit ile kuvvetli baz titrasyonunda eşdeğerlikte asit ve baz molleri eşittir. İdeal 25 °C modelinde bu nokta pH 7’dir. Harcanan bazın derişimi ile eşdeğer hacmi çarpılarak başlangıç asit molü bulunur.",
    activity: { figureTitle: "Eğrinin eksenlerini oku", instructions: "Hacim eksenini pH ekseninden ayır. Eşdeğerlikteki hacmi yatay eksende ve pH’ı düşey eksende bul." },
    example: { question: "10 mL HCl, 0,10 M bazın 20 mL'siyle eşdeğerliğe ulaşıyor. HCl derişimi nedir?", steps: ["Baz molü 0,10·0,020 = 0,002 mol.", "Aynı mol 0,010 L asitte. Derişim 0,20 M."] },
    challenge: {
      title: "İkinci Damla Kaydı",
      question: "25 °C’de 20 mL HCl, 0,20 M NaOH eklenerek titre ediliyor. İdeal örnek tablosuna göre başlangıç HCl derişimi nedir?",
      table: {
        caption: "Eklenen baz hacmi ve pH",
        columns: ["NaOH hacmi", "pH"],
        rows: [["0 mL", "1,00"], ["5 mL", "1,40"], ["10 mL", "7,00"], ["15 mL", "12,46"]],
      },
      answers: [
        { label: "0,10 M", correct: true, feedback: "pH 7 satırında 10 mL baz var. 0,20·0,010 = 0,002 mol ve 0,002/0,020 = 0,10 M." },
        { label: "0,20 M", feedback: "Bu eklenen bazın derişimi. Başlangıçtaki asit hacmi ile eşdeğerlikteki baz hacmi farklı." },
        { label: "0,15 M", feedback: "Son satırı eşdeğerlik sanmış olabilirsin. 15 mL’de kuvvetli baz artar." },
      ],
    },
    ending: "Damlatıcı tabloda son damlayı ve eşdeğerliği ayrı işaretledi.",
  },
  {
    id: "cozunurluk-carpiminin-cift-iyonu",
    lessonId: "ayt-cozunurluk-dengesi",
    title: "Çözünürlük Çarpımının Çift İyonu",
    place: "Kimya Atölyesi çözünme denklemleri",
    hook: "Bir tuzun molar çözünürlüğünden dengedeki iki iyonun derişimini katsayılarıyla kur.",
    scene: [
      { speaker: "Denklemci", text: "Bir birim tuzdan iki iyon çıkıyor. Her birine s yazdım, fiş kapandı." },
      { speaker: "Aion", text: "Formülü yeniden oku. Bir türden bir tane, diğerinden iki tane çıkabilir." },
    ],
    method: "Saf suda ideal AB₂ tuzu bir birim çözündüğünde bir A ve iki B iyonu verir. Tuzun molar çözünürlüğü s ise iyon derişimleri s ve 2s olur. Çözünürlük çarpımında katsayılar üs olarak yazılır.",
    activity: { figureTitle: "Farklı formüllerde bağıntı değişir", instructions: "Formül birimi başına çıkan iyonları say. Her iyonun derişimiyle Kç bağıntısındaki üssünü ayrı kur." },
    example: { question: "İdeal AB tuzu için iki iyonun derişimi s ise Kç nedir?", steps: ["Bir AB birimi bir A ve bir B verir.", "Kç = s·s = s²."] },
    challenge: {
      title: "İkinci İyon Çarpımı",
      question: "Saf suda ideal CaF₂ çözeltisinin molar çözünürlüğü s. Kç ifadesi hangisidir?",
      answers: [
        { label: "4s³", correct: true, feedback: "[Ca²⁺] = s, [F⁻] = 2s. Kç = s(2s)² = 4s³." },
        { label: "2s²", feedback: "Florür derişimi 2s, Kç bağıntısında ayrıca karesi alınır." },
        { label: "s²", feedback: "Bu birer iyon veren AB örneğine uyar. CaF₂ iki florür verir." },
      ],
    },
    ending: "Denklemci hem iyon sayısını hem denklem üssünü fişin ayrı yerlerine yazdı.",
  },
  {
    id: "sicak-kristalin-ikinci-fisi",
    lessonId: "cozunurluk-faktorleri",
    title: "Sıcak Kristalin İkinci Fişi",
    place: "Kimya Atölyesi kristal sıcaklığı",
    hook: "Çözünme ısı alıyorsa sıcaklık değişiminin dengeye etkisini bu bilgiyle kur.",
    scene: [
      { speaker: "Kristalci", text: "Isıttığımız her kapta çözünürlük aynı yönde değişir. Bütün fişlere aynı ok çizdim." },
      { speaker: "Aion", text: "Çözünme ısı alıyor mu, veriyor mu? Okun yönünü önce buradan düşün." },
    ],
    method: "Çözünme endotermikse ısı artışı çözünmüş türlerin bulunduğu yönü destekler. Sabit miktarda çözücüde daha fazla tuz çözünebilir. Isı veren bir çözünmede eğilim ters olabilir. Karşılaştırmada maddenin çözünme entalpisi ve verilen sıcaklık gerekir.",
    activity: { figureTitle: "Isı alan çözünmeyi dengeyle yorumla", instructions: "Sıcak ve soğuk durumlarda çözeltide kalan miktarları kıyasla. Isının hangi yönü desteklediğini belirt." },
    example: { question: "Doymuş çözelti ve fazla katı var. Çözünme ısı alıyor. Sıcaklık artırılırsa denge hangi yöne gider?", steps: ["Isıl artış ısı alan çözünmeyi destekler.", "Bir miktar daha katı çözünebilir."] },
    challenge: {
      title: "İkinci Kristal Sıcaklığı",
      question: "Aynı çözücüde bir tuzun çözünmesi endotermik. Doygun çözelti, çözücü kütlesi sabitken ısıtılıyor ve tabanda yeterli katı var. Yeni denge için ne beklenir?",
      answers: [
        { label: "Çözünen tuz miktarı artabilir.", correct: true, feedback: "Endotermik çözünme sıcaklık artışıyla desteklenir ve tabandaki tuzun bir bölümü çözünebilir." },
        { label: "Çözünen tuz miktarı mutlaka azalır.", feedback: "Bu yöndeki eğilim ısı veren çözünmede görülebilir. Soruda ısı alan çözünme var." },
        { label: "Sıcaklık değişse de çözünürlük kesin aynı kalır.", feedback: "Çözünme ısı alırken sıcaklık değişimi dengeyi etkileyebilir." },
      ],
    },
    ending: "Kristalci her kaba kendi ısıl yönünü gösteren bir ok çizdi.",
  },
] satisfies AcademyEpisode[];
