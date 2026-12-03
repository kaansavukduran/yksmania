import type { AcademyEpisode } from "./academyEpisodes";
import { weeklyScheduleTitle } from "./weeklyTime";
import { ball, dim, mid, pol, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const octagon: FigureDef = {
  caption: "Şekil düzgün sekizgen. Vurgulanan açı sekizgenin içinde.",
  alt: "Eş kenarlı ve eş açılı sekizgen. Bir köşedeki iç açı soruluyor.",
  maxHeight: 235,
  draw: () => {
    const vertices = Array.from({ length: 8 }, (_, i) => pol(2, 22.5 + 45 * i));
    return {
      els: [
        poly(vertices, { tone: "b", bold: true }),
        ball(vertices[1], 0.09, "a"),
        txt(v(0.52, 1.15), "α", "c", { bold: true, tone: "a" }),
      ],
    };
  },
};

const trapezoid: FigureDef = {
  caption: "M ve N, paralel olmayan kenarların orta noktaları.",
  alt: "Alt tabanı on dört santimetre, üst tabanı sekiz santimetre olan yamuk. Kenarların orta noktaları M ve N birleştirilmiş.",
  maxHeight: 260,
  draw: () => {
    const a = v(3, 4);
    const b = v(11, 4);
    const c = v(14, 0);
    const d = v(0, 0);
    const m = mid(a, d);
    const n = mid(b, c);
    return {
      els: [
        poly([a, b, c, d], { tone: "b" }),
        seg(m, n, { tone: "a", bold: true }),
        dim(a, b, "8 cm", c),
        dim(d, c, "14 cm", a),
        txt(m, "M", "w"),
        txt(n, "N", "e"),
      ],
    };
  },
};

const beams: FigureDef = {
  caption: "Köşegenler O noktasında kesişiyor.",
  alt: "ABCD paralelkenarı. AC köşegeni on sekiz santimetre. Öteki köşegenin O ile D arasındaki parçası dört santimetre.",
  maxHeight: 285,
  draw: () => {
    const a = v(-9, 0);
    const b = v(2, Math.sqrt(12));
    const c = v(9, 0);
    const d = v(-2, -Math.sqrt(12));
    const o = mid(a, c);
    return {
      els: [
        poly([a, b, c, d], { tone: "b" }),
        seg(a, c, { tone: "a" }),
        seg(b, d, { tone: "a" }),
        ball(o, 0.13, "a"),
        dim(o, d, "4 cm", c),
        txt(a, "A", "w"),
        txt(b, "B", "n"),
        txt(c, "C", "e"),
        txt(d, "D", "s"),
        txt(o, "O", "ne"),
        txt(v(5.5, 0), "AC = 18 cm", "s", { bold: true }),
      ],
    };
  },
};

export const academyTytProblems = [
  {
    id: "ters-oranti-cambazi",
    lessonId: "oran-oranti",
    title: "Ters Orantı Cambazı",
    place: "Sayılar Karnavalı pompa çadırı",
    hook: "Havuz sabit kaldığında pompa sayısıyla sürenin çarpımını izle.",
    scopeNote: "Ek pratik. 2026 TTKB’nin 9.3.5.2 maddesi havuz problemlerini kapsam dışında tutuyor.",
    scene: [
      { speaker: "Cambaz", text: "Pompa sayısını ikiye katladım. Bekleme süresini de ikiye katlıyorum." },
      { speaker: "Aion", text: "Aynı havuzu, aynı hızdaki pompalarla dolduruyoruz. Daha çok pompa işi daha kısa sürede bitirir." },
    ],
    method: "İş miktarı sabit ve pompalar eş hızdaysa pompa sayısı × süre sabittir. Süre, pompa sayısıyla ters orantılıdır. Pompaların debisi farklıysa önce debileri topla.",
    activity: {
      figureTitle: "Pompa sayısını değiştir, sabit işi koru",
      instructions: "Pompa sayısını artır. Süre azalırken toplam pompa-saatin değişmediğini doğrula.",
    },
    example: {
      question: "İki eş pompa bir havuzu 9 saatte dolduruyor. Üçü kaç saatte doldurur?",
      steps: ["Toplam iş 2 × 9 = 18 pompa-saat.", "Üç pompayla süre 18 ÷ 3 = 6 saat."],
    },
    challenge: {
      title: "Gece Vardiyası",
      question: "Dört eş pompa aynı havuzu 12 dakikada dolduruyor. Altı pompayla süre kaç dakika?",
      answers: [
        { label: "18", feedback: "Süreyi pompa sayısıyla aynı yönde değiştirdin. İş sabitken sayı artarsa süre azalır." },
        { label: "8", correct: true, feedback: "4 × 12 = 48 pompa-dakika. 48 ÷ 6 = 8 dakika." },
        { label: "6", feedback: "Süre ancak pompa sayısı iki katına çıktığında yarıya iner. Burada 4’ten 6’ya çıktık." },
      ],
    },
    ending: "Cambaz gösteriye zamanında yetişti. Sayaçta birikmiş pompa-dakikayı da yazdı.",
  },
  {
    id: "sekizgen-ari-krali",
    lessonId: "tyt-geo-cokgenler-032",
    title: "Arı Kralının Sekizgeni",
    place: "Geometri İstasyonu petek salonu",
    hook: "Arı Kralı’nın çokgenini üçgenlere ayırarak iç açıyı bul.",
    scene: [
      { speaker: "Arı Kralı", text: "Sekiz kenarlı salonumu sekiz üçgene böldüm. Hepsinin toplamı zaten iç açılarımdır." },
      { speaker: "Aion", text: "Bir köşeden köşegen çiz. Komşulara zaten kenar var. Kaç üçgen oluştu?" },
    ],
    method: "Dışbükey n-gen bir köşeden köşegenlerle n − 2 üçgene ayrılır. İç açıların toplamı (n − 2) × 180° olur. Düzgün çokgende bütün iç açılar eşit olduğu için toplamı n’ye bölebilirsin.",
    activity: {
      figureTitle: "Kenar sayısından açıları ve köşegenleri tabloyla oku",
      instructions: "Kenar sayısını değiştirerek n − 2 üçgeni ve ortak iç açı değerini takip et.",
    },
    example: {
      question: "Düzgün beşgenin bir iç açısı kaç derece?",
      steps: ["Üç üçgen oluşur. İç açılar toplamı 3 × 180° = 540°.", "Beş açı eşit. 540° ÷ 5 = 108°."],
    },
    challenge: {
      title: "Yeni Salon",
      question: "Düzgün sekizgendeki α açısı kaç derece?",
      figure: octagon,
      answers: [
        { label: "45°", feedback: "45° düzgün sekizgenin bir dış açısıdır. α, aynı köşenin iç açısı." },
        { label: "120°", feedback: "120° düzgün altıgenin iç açısı. Burada sekiz köşe var." },
        { label: "135°", correct: true, feedback: "Altı üçgenin açı toplamı 1080°. Sekiz eş açıdan biri 1080° ÷ 8 = 135°." },
      ],
    },
    ending: "Arı Kralı kenar sayısını tabela ustasına iletti. İç ve dış açıları iki ayrı kutuya yazdılar.",
  },
  {
    id: "dortgen-soy-agaci",
    lessonId: "tyt-geo-dortgen-hiyerarsi-032",
    title: "Dörtgen Soy Ağacı Davası",
    place: "Geometri İstasyonu sicil odası",
    hook: "Bir şekli onu garanti eden özelliklerle sınıflandır.",
    scene: [
      { speaker: "Kare", text: "Dikdörtgen dosyasına kabul edilmedim. Ayrıca eş kenarım olduğu için reddettiler." },
      { speaker: "Aion", text: "Dikdörtgen olmanın koşulu dört dik açı. Dört kenarın eşit olması bu koşulu bozmaz." },
    ],
    method: "Bir sınıfın koşullarını sağlayan şekil o sınıfa girer. Kare dört dik açısı nedeniyle dikdörtgen, dört eş kenarı nedeniyle eşkenar dörtgendir. Dikdörtgen ya da eşkenar dörtgen olmak tek başına kareyi garanti etmez.",
    activity: {
      figureTitle: "Sınıfları birbiri içinde oku",
      instructions: "Kareden dikdörtgene ve eşkenar dörtgene giden ilişkileri izle. Her sınıfın eksik bıraktığı koşulu söyle.",
    },
    example: {
      question: "4 cm × 7 cm ölçülerinde bir dikdörtgen kare midir?",
      steps: ["Dört açı diktir, bu yüzden dikdörtgendir.", "Komşu iki kenar farklı. Dört kenar eşit olmadığı için kare değildir."],
    },
    challenge: {
      title: "İmza Kontrolü",
      question: "Bir paralelkenarın dört kenarı eşit ve bir açısı 90°. Daha özel adı nedir?",
      answers: [
        { label: "Kare", correct: true, feedback: "Paralelkenarda bir açı 90° olursa dört açı da 90° olur. Dört kenar da eşit olduğu için kare." },
        { label: "Kare olmayan eşkenar dörtgen", feedback: "Dik açılar, dört eş kenarlı bu şekli kare sınıfına da sokar." },
        { label: "Kare olmayan dikdörtgen", feedback: "Dikdörtgen koşulu sağlanıyor. Dört kenarın eşit olması onu kare yapıyor." },
      ],
    },
    ending: "Sicil memuru kareyi iki sınıfa da kaydetti. Aion mührü yalnız verilen koşullar sağlandığında bastı.",
  },
  {
    id: "payda-freni",
    lessonId: "birinci-dereceden-denklemler",
    title: "Payda Freni",
    place: "Sayılar Karnavalı ray kontrolü",
    hook: "Kesirli denklemde ortak çarpanı her vagona uygula.",
    scene: [
      { speaker: "Makinist", text: "Paydaları temizlemek için eşitliğin sağındaki vagonu atladım. Orada zaten tam sayı vardı." },
      { speaker: "Aion", text: "Bir tarafa ne yaptıysan öbürüne de yap. Toplamın içindeki her terimi çarp." },
    ],
    method: "Sabit paydalı bir denklemde paydaların en küçük ortak katı, kesirli terimleri tam katsayıya dönüştürür. Eşitliğin iki tarafındaki her terimi aynı sıfırdan farklı sayıyla çarp.",
    activity: {
      figureTitle: "Kesirli denklemde her terimi ve yasak değeri koru",
      instructions: "Ortak çarpanın iki tarafa da yayıldığı adımı aç. Parantezdeki ve ayrı duran terimleri kontrol et.",
    },
    example: {
      question: "x/2 + x/3 = 10 ise x kaç?",
      steps: ["Her terimi 6 ile çarp. 3x + 2x = 60.", "5x = 60, x = 12. Kontrol 6 + 4 = 10."],
    },
    challenge: {
      title: "Yarım Vagon",
      question: "x/3 + 2 = 7 denkleminin çözümü nedir?",
      answers: [
        { label: "5", feedback: "2’yi çıkarınca x/3 = 5 kalır. x’i yalnız bırakmak için 3 ile çarp." },
        { label: "19", feedback: "Her terime 3 uygulanmalı. x + 6 = 21 olmalı, x + 2 = 21 değil." },
        { label: "15", correct: true, feedback: "Her terimi 3 ile çarparsak x + 6 = 21. x = 15 ve 15/3 + 2 = 7." },
      ],
    },
    ending: "Makinist tam sayı vagonunu da çarptı. Denge lambası ancak iki tarafa aynı işlem gidince yandı.",
  },
  {
    id: "sira-tutan-parantez",
    lessonId: "sayi-problemleri",
    title: "Sıra Tutan Parantez",
    place: "Sayılar Karnavalı tarif masası",
    hook: "Anonsun işlem sırasını doğru ifadeye çevir.",
    scene: [
      { speaker: "Hoparlör", text: "Önce şurup miktarına üç ekle, sonra hepsini ikiyle çarp." },
      { speaker: "Aion", text: "‘Hepsini’ deyince iki, parantezin içindeki toplamı çarpar." },
    ],
    method: "Sözel problemde önce yapılacak toplamı veya farkı paranteze al. ‘Sayının iki katının üç fazlası’ 2x + 3, ‘sayının üç fazlasının iki katı’ 2(x + 3) demektir. Seçtiğin ifadeyi yerine koyarak anonsla karşılaştır.",
    activity: {
      figureTitle: "İşlemin cümledeki sırasını parantezle koru",
      instructions: "Aynı x için sırayı değiştir. Parantezin yalnız bir işlemi değil tüm ara sonucu tuttuğunu gör.",
    },
    relatedActivity: { figureTitle: weeklyScheduleTitle, instructions: "Atölye çizelgesinde dört tam haftayı ayır. Artan üç günde iki oturum türünü say." },
    example: {
      question: "Sayının üç fazlasının iki katı 20 ise sayı nedir?",
      steps: ["2(x + 3) = 20, ikiye bölünce x + 3 = 10.", "x = 7. Önce 3 ekle: 10. Sonra ikiyle çarp: 20."],
    },
    challenge: {
      title: "Köpük Tarifi",
      question: "Bir sayının dört eksiğinin üç katı 18 ise sayı nedir?",
      answers: [
        { label: "10", correct: true, feedback: "3(x − 4) = 18. x − 4 = 6, x = 10." },
        { label: "2", feedback: "Önce 18’i 3’e bölünce 6 geliyor. x − 4 = 6 denkleminde 4 eklenir." },
        { label: "22/3", feedback: "Bu, 3x − 4 = 18’i çözer. ‘Dört eksiğinin üç katı’ için parantez gerekir." },
      ],
    },
    ending: "Hoparlör önce parantezi okudu. Köpük tarifindeki sıra bir daha karışmadı.",
  },
  {
    id: "kesir-devi-ikinci-tabak",
    lessonId: "kesir-problemleri",
    title: "Kesir Devinin İkinci Tabağı",
    place: "Sayılar Karnavalı servis masası",
    hook: "İkinci kesrin başlangıçtan mı, kalandan mı alındığını işaretle.",
    scene: [
      { speaker: "Kesir Devi", text: "Pastanın yarısını yedim. Kalanın üçte birini de yedim. Sanırım pastanın 5/6’sını bitirdim." },
      { speaker: "Aion", text: "İlk yarım bütün pastanın. İkinci kesir kalan yarımın üçte biri, yani bütünün altıda biri." },
    ],
    method: "Kalanın kesri istendiğinde yeni taban kalan miktardır. Önce ilk işlemden kalan kesri bul, sonra ikinci kesirle çarp. İkinci adımdan kalan için, ikinci işlemin kullanılmayan kesrini ilk kalanla çarp.",
    activity: {
      figureTitle: "Kalanın kesri yeni bir taban kullanır",
      instructions: "İlk parçayı ayır. İkinci bölmenin sadece kalan çubukta yapıldığını izle.",
    },
    example: {
      question: "Pastanın yarısı ve ardından kalanın üçte biri yenirse pastanın ne kadarı kalır?",
      steps: ["İlk adımdan 1/2 kalır. Bunun 1/3’ü bütünün 1/6’sı.", "1/2 − 1/6 = 1/3 kalır."],
    },
    challenge: {
      title: "Üçüncü Tepsi",
      question: "Bir tepsinin 1/4’ü ve sonra kalanın 1/3’ü alınırsa tepsinin kaçta kaçı kalır?",
      answers: [
        { label: "5/12", feedback: "1/3’ü doğrudan bütün tepsiden çıkardın. İkinci kesir kalan 3/4’e uygulanır." },
        { label: "3/4", feedback: "Bu yalnız ilk adımın kalan miktarı. İkinci adımda bunun 1/3’ü de alınır." },
        { label: "1/2", correct: true, feedback: "İlk kalan 3/4. Bunun kullanılmayan 2/3’ü 3/4 × 2/3 = 1/2." },
      ],
    },
    ending: "Dev ikinci kesri kalan tepsinin üzerine yazdı. Tabağındaki payla tepsideki payı ayırdı.",
  },
  {
    id: "kosegen-mimarbasisi",
    lessonId: "tyt-geo-paralelkenar-ozel-dortgenler-032",
    title: "Köşegen Mimarbaşısı",
    place: "Geometri İstasyonu çatı bürosu",
    hook: "Bir köşegeni ortalamakla iki köşegenin eşit olmasını ayır.",
    scene: [
      { speaker: "Mimar", text: "İki kiriş ortada kesişti. O zaman uzunlukları aynı olmalı." },
      { speaker: "Aion", text: "Her kiriş kendi içinde iki eş parçaya ayrıldı. A ile C’yi, B ile D’den ayrı ölç." },
    ],
    method: "Paralelkenarda köşegenler birbirlerini ikiye böler. Kesişim noktası O ise AO = OC ve BO = OD. Bu özelliğin kendisi AC = BD demek değildir.",
    activity: {
      figureTitle: "Köşegenlerin kesişimi ile orta noktayı ayır",
      instructions: "Paralelkenarın biçimini değiştir. Her köşegenin iki yarısını kendi içinde karşılaştır.",
    },
    example: {
      question: "AO = 6 cm ve BO = 4 cm ise AC ve BD nedir?",
      steps: ["OC = AO = 6 cm. AC = 12 cm.", "OD = BO = 4 cm. BD = 8 cm."],
    },
    challenge: {
      title: "Kirişlerin Boyu",
      question: "Paralelkenarda köşegenler O’da kesişiyor. AC = 18 cm, OD = 4 cm. AO ve BD sırasıyla kaç cm?",
      figure: beams,
      answers: [
        { label: "9 ve 8", correct: true, feedback: "AO = 18 ÷ 2 = 9 cm. BD = 2 × 4 = 8 cm." },
        { label: "9 ve 18", feedback: "AC ile BD eşit olmak zorunda değil. BD’yi kendi yarısı OD’den hesapla." },
        { label: "18 ve 4", feedback: "AO bir yarı, BD ise tam köşegen. 18’i ikiye böl, 4’ü ikiyle çarp." },
      ],
    },
    ending: "Mimar iki kiriş için iki ayrı ölçü yazdı. Ortak bağlantı pimini kesişime taktı.",
  },
  {
    id: "yamuk-iskele",
    lessonId: "tyt-geo-yamuk-deltoid-032",
    title: "Yamuk İskelenin Orta Katı",
    place: "Geometri İstasyonu iskele şantiyesi",
    hook: "Yamuğun orta katının boyunu iki tabandan çıkar.",
    scene: [
      { speaker: "Usta", text: "Üst tahta kısa, alt tahta uzun. Orta kattaki tahtayı kısa tabana eşit kestim." },
      { speaker: "Aion", text: "Orta kat iki kenarın tam ortasında. Uzun tabandan kısa tabana geçişin yarısı kadar kısa." },
    ],
    method: "Yamuğun paralel olmayan kenarlarının orta noktalarını birleştiren orta taban, iki paralel tabana paraleldir. Uzunluğu taban uzunluklarının aritmetik ortalamasıdır.",
    activity: {
      figureTitle: "Orta tabanı ortalama olarak kur",
      instructions: "Alt ve üst tabanın ölçülerini oku. Orta tabanın her ikisine uzaklığını ve uzunluğunu karşılaştır.",
    },
    example: {
      question: "Tabanlar 16 cm ve 10 cm. Orta taban kaç cm?",
      steps: ["İki tabanı topla. 16 + 10 = 26.", "Ortalama 26 ÷ 2 = 13 cm."],
    },
    challenge: {
      title: "Orta Kat Tahtası",
      question: "Şekildeki MN parçası kaç santimetre?",
      figure: trapezoid,
      answers: [
        { label: "6 cm", feedback: "6 cm tabanların farkı. Orta taban için tabanların toplamını ikiye böl." },
        { label: "11 cm", correct: true, feedback: "MN = (8 + 14) ÷ 2 = 11 cm." },
        { label: "22 cm", feedback: "İki tabanın toplamı 22 cm. Aritmetik ortalama için ikiye böl." },
      ],
    },
    ending: "Usta tahtayı orta kata denk getirdi. Üstte ve altta kalan yükseklikleri de eş ölçtü.",
  },
] satisfies AcademyEpisode[];
