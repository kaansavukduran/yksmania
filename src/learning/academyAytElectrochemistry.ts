import type { AcademyEpisode } from "./academyEpisodes";
import { circle, poly, seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";
import { pad } from "./sectionFigures/physicsFigures058Kit";

const waterElectrolysis: FigureDef = {
  caption: "Modelde dış kaynağa bağlı iki elektrot var. İleri ile katottaki indirgenmeyi ve anottaki yükseltgenmeyi ayrı gözle.",
  alt: "Su modeli. Dış kaynağın negatif ucu sol katoda, pozitif ucu sağ anoda bağlı. İlerleyen adımlarda katotta H₂, anotta O₂ gösterilir.",
  steps: ["Hücre", "Katot", "Anot"],
  draw: (_value, step) => {
    const els: El[] = [
      poly([v(0, 2.9), v(0, 0.2), v(6, 0.2), v(6, 2.9)], { tone: "ink", open: true }),
      seg(v(0.1, 2.4), v(5.9, 2.4), { tone: "b", thin: true }),
      seg(v(1.4, 0.6), v(1.4, 3.7), { tone: step === 1 ? "a" : "muted", bold: true }),
      seg(v(4.6, 0.6), v(4.6, 3.7), { tone: step === 2 ? "c" : "muted", bold: true }),
      seg(v(1.4, 3.7), v(2.5, 3.7), { tone: "ink" }),
      seg(v(3.5, 3.7), v(4.6, 3.7), { tone: "ink" }),
      txt(v(3, 4.35), "Dış kaynak", "c", { tone: "ink", small: true }),
      txt(v(2.6, 3.7), "−", "c", { tone: "ink", bold: true }),
      txt(v(3.4, 3.7), "+", "c", { tone: "ink", bold: true }),
      txt(v(1.4, -0.2), "Katot", "c", { tone: "ink", small: true }),
      txt(v(4.6, -0.2), "Anot", "c", { tone: "ink", small: true }),
      ...pad(-0.5, 4.8, 6.5, -0.6),
    ];
    if (step >= 1) {
      els.push(circle(v(1.65, 1.3), 0.12, { tone: "a" }), circle(v(1.9, 1.75), 0.12, { tone: "a" }));
      els.push(txt(v(2.2, 2.05), "H₂", "c", { tone: "a", bold: true }));
    }
    if (step === 2) {
      els.push(circle(v(4.35, 1.5), 0.12, { tone: "c" }), txt(v(3.85, 2.05), "O₂", "c", { tone: "c", bold: true }));
    }
    const readouts = [
      ["Negatif uç katoda. Pozitif uç anoda."],
      ["Katotta indirgenme sonucu H₂ oluşur."],
      ["Anotta yükseltgenme sonucu O₂ oluşur. Toplam tepkime: 2H₂O → 2H₂ + O₂."],
    ];
    return { els, readout: readouts[step] ?? readouts[0] };
  },
};

export const academyAytElectrochemistry = [
  {
    id: "oksit-firininin-kayip-elektronlari",
    lessonId: "redoks-denklestirme",
    title: "Oksit Fırınının Kayıp Elektronları",
    place: "Kimya Atölyesi muhasebe fırını",
    hook: "Yükseltgenme basamağındaki değişimi atom sayısıyla çarpıp elektron denkliğini kur.",
    scene: [
      { speaker: "Müfettiş", text: "İki demir atomunu tek imzayla çıkardım. Fırının defterinde üç elektron kayıp." },
      { speaker: "Aion", text: "Her atomun değişimini ayrı say. Maddelerin alt indisleri değişmeden katsayıları kuracağız." },
    ],
    method: "Yükseltgenme basamağı artan atom elektron verir, azalan atom elektron alır. Önce atom başına değişimi, ardından formüldeki değişen atom sayısını kullan. Tepkimenin toplamında verilen ve alınan elektron sayısı eşit olmalı. Son olarak bütün atom sayılarını kontrol et.",
    activity: { figureTitle: "Moleküler denklemi aşamalı kur", instructions: "İlk modelde karbon ve azotun elektron hesabını karşılaştır. Katsayıları değiştirdiğinde verilen ve alınan elektronları yeniden say." },
    example: { question: "2Mg + O₂ → 2MgO için oksijen molekülü toplam kaç elektron alır?", steps: ["Her O atomu 0’dan −2’ye iner ve iki elektron alır.", "O₂ iki atom taşır, toplam dört elektron alır. İki Mg atomu ikişer elektron verir."] },
    challenge: {
      title: "Demir Fırını Fişi",
      question: "Fe₂O₃ + CO → Fe + CO₂ tepkimesinde Fe +3’ten 0’a, C +2’den +4’e değişiyor. Bir Fe₂O₃ için CO katsayısı kaçtır?",
      answers: [
        { label: "3", correct: true, feedback: "İki Fe atomu toplam 6 elektron alır. Her CO’daki C 2 elektron verdiğinden 3 CO gerekir." },
        { label: "6", feedback: "6, alınan elektron sayısıdır. Bir CO iki elektron verir." },
        { label: "2", feedback: "2, demir atomu sayısıdır. CO sayısını elektron denkliği belirler." },
      ],
    },
    ending: "Müfettiş alt indislerin üstüne bant çekip katsayılar için boş bir sütun açtı.",
  },
  {
    id: "metal-kapicisinin-ters-listesi",
    lessonId: "metalik-aktiflik",
    title: "Metal Kapıcısının Ters Listesi",
    place: "Kimya Atölyesi elektrot ölçüm panosu",
    hook: "İki indirgenme potansiyelinden istemli yönü ve gerilimi çıkar.",
    scene: [
      { speaker: "Kapıcı", text: "Eksi işaretli iki kartı pilden attım. Onlarla pozitif gerilim çıkmaz." },
      { speaker: "Aion", text: "Kartlar indirgenme potansiyeli. Bir elektrot indirgenirken ötekini yükseltgenme yönünde okuyacağız." },
    ],
    method: "Standart hidrojen elektroduna göre verilen indirgenme potansiyellerini karşılaştır. İstemli standart pilde daha yüksek indirgenme potansiyeli katoda, daha düşük olan anoda aittir. E°pil = E°katot − E°anot. Elektron sayısını eşitlemek için yarı tepkime katsayıları değişebilir. Gerilim katsayıyla çarpılmaz.",
    activity: { figureTitle: "Verilen iki indirgenme değerini çıkar", instructions: "Ölçekte iki indirgenme değerini bul. Katottan anot değerine uzaklığın neden işaretli çıkarma olduğunu açıkla." },
    example: { question: "Katot indirgenme değeri +0,34 V ve anot indirgenme değeri −0,76 V ise E°pil nedir?", steps: ["İndirgenme değerlerini aynı ölçekten oku.", "E°pil = +0,34 − (−0,76) = +1,10 V."] },
    challenge: {
      title: "Kapıcının İki Eksi Kartı",
      question: "Standart indirgenme potansiyelleri Mg²⁺/Mg için −2,37 V ve Zn²⁺/Zn için −0,76 V. Bu pilde hangi metal yükseltgenir ve E°pil nedir?",
      answers: [
        { label: "Mg, +1,61 V", correct: true, feedback: "Mg daha düşük indirgenme potansiyelinde ve anot. E°pil = −0,76 − (−2,37) = +1,61 V." },
        { label: "Zn, +1,61 V", feedback: "Farkın büyüklüğü doğru. Zn daha yüksek indirgenme potansiyeline sahip, istemli yönde katottur." },
        { label: "Mg, −3,13 V", feedback: "İki indirgenme değeri toplanmaz. Katot değerinden anot değeri çıkarılır." },
      ],
    },
    ending: "Kapıcı eksi kartları geri taktı. Kimin hangi yönde tepkidiğini dosyaya işledi.",
  },
  {
    id: "pilin-iki-ayri-koridoru",
    lessonId: "elektrokimyasal-piller",
    title: "Pilin İki Ayrı Koridoru",
    place: "Kimya Atölyesi iki yarı hücreli istasyon",
    hook: "Galvanik pilde elektronların ve iyonların farklı yollarını izle.",
    scene: [
      { speaker: "İstasyoncu", text: "Elektronları da tuz köprüsüne alalım. Telden geçen kimse kalmaz, tel kirası düşer." },
      { speaker: "Aion", text: "Köprü iyonların, tel elektronların yolu. İkisi birlikte yük birikmesini engelliyor." },
    ],
    method: "Daniell pilinde Zn anotta yükseltgenip Zn²⁺ oluşturur. Elektronlar dış telden Cu katoduna gider, burada Cu²⁺ indirgenir. Tuz köprüsünde anyonlar anot kabına, katyonlar katot kabına ilerleyerek yük dengesini korur.",
    activity: { figureTitle: "Galvanik pilde kutuplar ve dış devre", instructions: "Önce elektron yolunu, sonra köprünün iyon yolunu aç. Her bir taşıyıcının başlangıç ve varış yerini söyle." },
    example: { question: "Daniell pilinde Zn elektrodunun kütlesi ne olur?", steps: ["Zn(s) elektron verir ve Zn²⁺ olarak çözeltiye geçer.", "Toplam metal kütlesi azalır."] },
    challenge: {
      title: "Köprünün Tuz Bileti",
      question: "İdeal Zn/Cu pilinde tuz köprüsü KNO₃ içeriyor. Yükseltgenmenin sürdüğü Zn kabına hangi köprü iyonu yönelir?",
      answers: [
        { label: "NO₃⁻", correct: true, feedback: "Anot kabında Zn²⁺ oluşur. Yük dengesini korumak için köprü anyonu NO₃⁻ bu kaba ilerler." },
        { label: "K⁺", feedback: "K⁺ katoda göç eder. Zn anodu pozitif iyon ürettiği için anyona ihtiyaç duyar." },
        { label: "Elektron", feedback: "Elektronlar dış telde ilerler. Köprüden iyonlar geçer." },
      ],
    },
    ending: "İstasyoncu köprü ve tel için ayrı hareket çizelgeleri astı.",
  },
  {
    id: "bakir-ikizlerinin-derisim-kavgasi",
    lessonId: "pil-gerilimi-derisim-pilleri",
    title: "Bakır İkizlerinin Derişim Kavgası",
    place: "Kimya Atölyesi ikiz bakır elektrotları",
    hook: "Aynı maddeyi kullanan iki yarı hücrede başlangıç gerilimini derişim farkına bağla.",
    scene: [
      { speaker: "Pilci", text: "İki elektrot da bakır. Biri görevden ayrılsın, çift kayıttan gerilim alamayız." },
      { speaker: "Aion", text: "Elektrot kartları aynı. Çözeltideki Cu²⁺ miktarının hacme oranı iki kapta farklı." },
    ],
    method: "Aynı Cu/Cu²⁺ yarı hücreleri farklı derişimlerdeyse pilin net etkisi farkı azaltır. Seyreltik taraf anotta Cu²⁺ üretir. Derişik taraf katotta Cu²⁺ tüketir. İki taraf aynı koşullarda eşit derişime ulaşınca bu farkın oluşturduğu gerilim sıfırlanır.",
    activity: { figureTitle: "Aynı metalden de pil kurulabilir", instructions: "Başlangıç kaplarını ve elektron yolunu aç. Cu²⁺ üreten ve tüketen kapları derişim değerlerine bağla." },
    example: { question: "Solda 0,10 M, sağda 1,00 M Cu²⁺ varsa hangi kap yükseltgenmeye ev sahipliği yapar?", steps: ["Seyreltik taraf solda.", "Soldaki Cu yükseltgenerek solda Cu²⁺ derişimini artırır."] },
    challenge: {
      title: "İkizlerin Yeni Yerleşimi",
      question: "Aynı sıcaklıktaki bakır derişim pilinde solda 0,80 M, sağda 0,20 M Cu²⁺ var. Dış telde elektron hangi yönde hareket eder?",
      answers: [
        { label: "Sağdan sola", correct: true, feedback: "Sağdaki seyreltik taraf anottur ve elektron verir. Soldaki derişik taraf katottur." },
        { label: "Soldan sağa", feedback: "Solda daha çok Cu²⁺ var. Bu tarafta Cu²⁺ elektron alıp azalır." },
        { label: "Akım oluşmaz.", feedback: "Elektrot malzemeleri aynı olsa da başlangıç derişimleri farklıdır." },
      ],
    },
    ending: "Pilci aynı isimli iki kabı derişimleriyle ayırt etmeye başladı.",
  },
  {
    id: "elektrolizde-yer-degistiren-isaret",
    lessonId: "elektroliz",
    title: "Elektrolizde Yer Değiştiren İşaret",
    place: "Kimya Atölyesi sanal elektroliz modeli",
    hook: "Bir elektrodun adını kutup işaretinden önce orada gerçekleşen olayla belirle.",
    scene: [
      { speaker: "Tabela Ustası", text: "Anot her zaman eksi diye metal levha oydum. Güç kaynağı geldi, tabela ilk günden eskidi." },
      { speaker: "Aion", text: "Levhaya yükseltgenme yaz. Elektrolizde de anotta gerçekleşen olay bu." },
    ],
    method: "Elektroliz kaynağın elektrik enerjisiyle yürüyen bir redoks olayıdır. Elektrolitik hücrede pozitif uç anoda, negatif uç katoda bağlanır. Anotta yükseltgenme, katotta indirgenme gerçekleşir. Su modelinde katotta H₂, anotta O₂ çıkar.",
    activity: { figureTitle: "Su modelinde iki gaz ve iki elektrot", figure: waterElectrolysis, instructions: "Hangi elektrodun gaz çıkardığını iki adımda aç. Dış kaynağın işaretiyle yükseltgenme ve indirgenme adlarını eşleştir." },
    example: { question: "Sanal su elektroliz hücresinde oksijen hangi olayın ürünüdür?", steps: ["O₂ anotta oluşur.", "Anot yükseltgenme elektrodudur."] },
    challenge: {
      title: "Kaplama Tezgâhının Ucu",
      question: "İdeal bir elektroliz modelinde bir cisim üzerine Cu²⁺(suda) + 2e⁻ → Cu(katı) ile bakır birikiyor. Cisim nasıl bağlanmıştır?",
      answers: [
        { label: "Negatif uca, katot olarak", correct: true, feedback: "Cu²⁺ elektron alarak indirgeniyor. Elektrolitik hücrede katot negatif uca bağlıdır." },
        { label: "Pozitif uca, anot olarak", feedback: "Anotta yükseltgenme olur. Modelde metal iyonu elektron alıyor." },
        { label: "Negatif uca, anot olarak", feedback: "İşaret doğru, elektrot adı farklı. İndirgenmenin olduğu yer katottur." },
      ],
    },
    ending: "Tabela ustası artı ve eksi işaretlerini değiştirilebilir bıraktı. Olay adlarını kazıdı.",
  },
  {
    id: "faraday-turnikesinin-iki-bileti",
    lessonId: "faraday-yasalari",
    title: "Faraday Turnikesinin İki Bileti",
    place: "Kimya Atölyesi yük sayacı",
    hook: "Yük, elektron molü ve biriken metal kütlesi arasındaki geçişi adım adım kur.",
    scene: [
      { speaker: "Biletçi", text: "Bir mol elektron geldi. Otomatik olarak bir mol metal yazdım." },
      { speaker: "Aion", text: "Her iyonun kaç elektron aldığını kontrol et. Turnike bazen iki bilet ister." },
    ],
    method: "Sabit akımda yük Q = I·t ve elektron molü n(e⁻) = Q/F. F yaklaşık 96 485 C/mol’dür. Bir metal iyonu z elektron alıyorsa ideal metal molü n(e⁻)/z. Kütle için bunu molar kütleyle çarp.",
    activity: { figureTitle: "Elektron molünden ürün molüne geç", instructions: "Akım ve süre değerleriyle yükü oku. Bir iyonun istediği elektron sayısı değiştiğinde metal molünü takip et." },
    example: { question: "Tam verimli modelde 1 mol elektron, Ag⁺ iyonlarından kaç mol Ag biriktirir?", steps: ["Ag⁺ + e⁻ → Ag, iyon başına bir elektron.", "1 mol elektron 1 mol Ag verir."] },
    challenge: {
      title: "Bakırın İki Bilet Hesabı",
      question: "İdeal bir katotta Cu²⁺ birikmesi için 96 485 C geçiyor. F = 96 485 C/mol, M(Cu) = 64 g/mol. Teorik bakır kütlesi nedir?",
      answers: [
        { label: "32 g", correct: true, feedback: "Yük 1 mol elektrona karşılık gelir. Her Cu²⁺ iki elektron istediği için 0,5 mol Cu = 32 g." },
        { label: "64 g", feedback: "Yük 1 mol elektron verir, 1 mol bakır değil. Cu²⁺ iyonu iki elektron alır." },
        { label: "128 g", feedback: "Elektron molünü iyonun elektron sayısıyla çarpma. İyon sayısını bulmak için ikiye böl." },
      ],
    },
    ending: "Biletçi sayacın altına katı ürün için ayrı işlem satırı açtı.",
  },
  {
    id: "iskelenin-fedakar-yamasi",
    lessonId: "korozyon-katodik-koruma",
    title: "İskelenin Fedakâr Yaması",
    place: "Kimya Atölyesi çelik iskele maketi",
    hook: "Katodik korumada tüketilmesi beklenen metalle korunacak yüzeyi ayır.",
    scene: [
      { speaker: "İskeleci", text: "Paslanmasın diye en az tepkimeye giren yamayı çeliğe bağlayacağım. Yama kalsın yeter." },
      { speaker: "Aion", text: "Sırf yamanın kalmasını istemiyoruz. Yükseltgenmeyi yama üstlenirse çeliği koruyabiliriz." },
    ],
    method: "Nemli ve iyon ileten ortamda bir metal yüzeyinde küçük anot ve katot bölgeleri oluşabilir. Katodik korumada korunan çelik, daha kolay yükseltgenen ve elektriksel teması olan bir metale bağlanabilir. Bu metal kurban anot olarak tüketilir. Koruma sürsün diye durumu denetlenir.",
    activity: { figureTitle: "Aynı yüzeyde küçük anot ve katot alanları", instructions: "Yükseltgenme bölgesini ve elektronların yolunu ayır. Kurban anot bağlandığında yükseltgenmenin hangi metale taşınacağını düşün." },
    example: { question: "Bir çelik gövdeye bağlanan çinko kurban anot olarak çalışıyor. Değiştirilecek parça hangisi?", steps: ["Öncelikle çinko yükseltgenir.", "Zamanla tüketilen çinko parçası denetlenir ve gerektiğinde değiştirilir."] },
    challenge: {
      title: "İskele Yaması Seçimi",
      question: "Islak ortamda çeliğe bağlanacak iki adaydan Mg demirden daha kolay, Cu daha zor yükseltgeniyor. İdeal bir kurban anot için hangisi uygun?",
      answers: [
        { label: "Mg. Elektron vererek öncelikle kendisi yükseltgenir.", correct: true, feedback: "Daha aktif Mg anot olur. Elektronlar metal temasıyla çeliğe gider." },
        { label: "Cu. Daha zor yükseltgenmesi çeliği korur.", feedback: "Kurban anot, çelikten önce yükseltgenmelidir. Verilere göre Cu bunu sağlamaz." },
        { label: "İkisi de uygun. Metal temasının yönü önemsizdir.", feedback: "Temas bir yol sağlar fakat hangi metalin anotta tüketileceğini aktiflik farkı belirler." },
      ],
    },
    ending: "İskeleci çeliğe bakmakla yetinmedi. Tüketilecek yama için bakım tarihi yazdı.",
  },
] satisfies AcademyEpisode[];
