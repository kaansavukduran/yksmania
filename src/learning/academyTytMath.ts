import type { AcademyEpisode } from "./academyEpisodes";
import {
  pol,
  rad,
  seg,
  txt,
  v,
  vec,
  type FigureDef,
} from "./sectionFigures/figureKit";

const alternateAngle = 116;
const angleBase = 180 - alternateAngle;
const topX = 2 / Math.tan(rad(angleBase));
const parallelFigure: FigureDef = {
  caption: "d₁ ve d₂ paralel. Kesene göre iki iç açı işaretli.",
  alt: "İki yatay paraleli sağa doğru yükselen bir doğru kesiyor. Üst kesişimde, paralellerin arasında ve kesenin sağında 116 derece var. Alt kesişimde, paralellerin arasında ve kesenin solunda x var.",
  maxHeight: 300,
  draw: () => ({
    els: [
      seg(v(-2.1, 2), v(3.1, 2), { tone: "b", bold: true }),
      seg(v(-2.1, 0), v(3.1, 0), { tone: "b", bold: true }),
      seg(pol(-0.9, angleBase), pol(3.1, angleBase), {
        tone: "ink",
        bold: true,
      }),
      txt(v(3.2, 2), "d₁", "e"),
      txt(v(3.2, 0), "d₂", "e"),
      txt(v(topX + 0.94, 1.55), `${alternateAngle}°`, "c", { bold: true }),
      txt(v(-0.56, 0.55), "x", "c", { bold: true, tone: "a" }),
    ],
    readout: [],
  }),
};

const hinge = v(0, 0);
const hingeFigure: FigureDef = {
  caption: "A ve B, iki farklı ışın üzerinde işaretli.",
  alt: "O noktasından iki ışın çıkıyor. Sol ışın A’dan, sağ ışın B’den geçiyor.",
  maxHeight: 250,
  draw: () => ({
    els: [
      vec(hinge, v(-2.2, 1.6), { tone: "c", bold: true }),
      vec(hinge, v(2.7, 2.15), { tone: "b", bold: true }),
      txt(v(-1.65, 1.34), "A", "n"),
      txt(v(1.8, 1.55), "B", "n"),
      txt(v(0, -0.15), "O", "s", { bold: true }),
    ],
    readout: [],
  }),
};

export const academyTytMath = [
  {
    id: "sifir-bolen-gise",
    lessonId: "temel-kavramlar",
    title: "Sıfıra Bölen Gişe",
    place: "Sayılar Karnavalı girişi",
    hook: "Gişe pay ve paydayı ters okuyunca sıfır olan iki kartı yanlış sıraya gönderdi.",
    scene: [
      {
        speaker: "Gişeci",
        text: "0 ÷ 9 ve 9 ÷ 0 aynı rakamlarla yazılmış. İkisi de sıfır, değil mi?",
      },
      {
        speaker: "Aion",
        text: "Her bölüm için çarpma kontrolünü dene. Bölen ile bölümün çarpımı bölüneni vermeli.",
      },
    ],
    method:
      "a ÷ b = q ise b × q = a olmalıdır. b sıfırdan farklıysa q tektir. b = 0 olduğunda sıfırdan farklı bir a için bu eşitliği sağlayan q yoktur. a da sıfırsa çarpma eşitliği herhangi bir q için doğru olur, bu yüzden tek bölüm belirlenemez.",
    activity: {
      figureTitle: "Tanım koşulunu sadeleştirerek silemezsin",
      instructions:
        "Paydanın sıfır olduğu değeri dene. Sadeleşmiş kuralın o noktayı neden geri getirmediğine bak.",
    },
    example: {
      question: "0 ÷ 5 ve 5 ÷ 0 ifadelerinin sonuçları nedir?",
      steps: [
        "5 × 0 = 0. Bu yüzden 0 ÷ 5 = 0.",
        "0 ile çarpınca 5 veren bir sayı yok. 5 ÷ 0 tanımsız.",
      ],
    },
    challenge: {
      title: "Sıfır Kartları",
      question: "0 ÷ 8 ve 8 ÷ 0 için sırasıyla ne yazılır?",
      answers: [
        {
          label: "0 ve tanımsız",
          correct: true,
          feedback: "8 × 0 = 0. 0 ile çarpınca 8 veren hiçbir bölüm yok.",
        },
        {
          label: "Tanımsız ve 0",
          feedback:
            "Sıfırın payda olduğu ikinci ifadeye dikkat et. İlk ifadenin böleni 8.",
        },
        {
          label: "0 ve 0",
          feedback:
            "İkinci ifadeye 0 dersin, kontrol 0 × 0 = 0 verir. Gerekli sonuç 8.",
        },
      ],
    },
    ending:
      "Gişe doğru etiketi bastı. Sıfır biletle içeri girdi, sıfıra bölme kapıda kaldı.",
  },
  {
    id: "tek-turnike",
    lessonId: "tek-cift-isaret",
    title: "Tek Turnike",
    place: "Sayılar Karnavalı turnikesi",
    hook: "Turnike ikili gruplara ayrılabilen kartları arıyor. İşaret ile tekliği karıştırma.",
    scene: [
      { speaker: "Turnike", text: "Bu kart negatif, demek ki tek." },
      {
        speaker: "Aion",
        text: "İşaret ayrı. Kartı ikiye kalansız bölebiliyor musun, ona bak.",
      },
    ],
    method:
      "Bir tam sayı 2’nin katıysa çifttir. Sıfır ve negatif tam sayılar da bu kurala girer. Bir çarpımın çift olması için en az bir çarpanının çift olması yeterlidir.",
    activity: {
      figureTitle: "Çarpımda bir çift yeter; işarette sıfır önce gelir",
      instructions:
        "Çarpanları değiştirip işaret ile tek–çift sonucunu ayrı oku.",
    },
    example: {
      question: "n tek tam sayıysa (n + 1)(n + 3) hangi türdendir?",
      steps: [
        "Tek sayıya 1 veya 3 eklemek sonucu çift yapar.",
        "İki çarpan da çift. Çarpım da çift.",
      ],
    },
    challenge: {
      title: "Sıradaki Kart",
      question:
        "n tek bir tam sayı. Aşağıdaki ifadelerden hangisi kesinlikle çifttir?",
      answers: [
        {
          label: "n(n + 2)",
          feedback:
            "Tek sayıya 2 eklenince yine tek. İki tek çarpan tek ürün verir.",
        },
        {
          label: "n(n + 1)",
          correct: true,
          feedback: "n + 1 çift. Çift bir çarpan çarpımı çift yapar.",
        },
        { label: "2n + 1", feedback: "2n çift, bir eklenince tek olur." },
      ],
    },
    ending:
      "Turnike işaret anahtarını tek–çift okuyucusundan ayırdı. Eksi kartlar sıraya girebildi.",
  },
  {
    id: "merdiven-numaracisi",
    lessonId: "ardisik-sayilar",
    title: "Merdiven Numaracısı",
    place: "Sayılar Karnavalı numara merdiveni",
    hook: "Merdiven yalnız atlayışları saydı ve ilk basamağı unuttu.",
    scene: [
      {
        speaker: "Merdiven",
        text: "İlk numara 4, son 31. Üçer üçer dokuz kez atladım. Demek dokuz tabela var.",
      },
      {
        speaker: "Aion",
        text: "Atlayışların iki ucu var. İlk tabelayı da say.",
      },
    ],
    method:
      "Sabit artışlı bir dizide son ile ilk arasındaki farkı artışa bölersen aralık sayısını bulursun. İki uç da terimse terim sayısı aralık sayısından birdir fazla.",
    activity: {
      figureTitle: "Uçlar dahilken kaç terim var?",
      instructions:
        "İlk ve son işaretleri, aradaki adımlardan ayrı say. İlk işareti çıkarsan hangi sayı kalıyor?",
    },
    example: {
      question: "4, 7, 10, …, 31 dizisinde kaç terim var?",
      steps: [
        "31 − 4 = 27. Artış 3 olduğundan 27 ÷ 3 = 9 aralık.",
        "İlk terim de dâhil. 9 + 1 = 10 terim.",
      ],
    },
    challenge: {
      title: "Bilet Dizisi",
      question: "5, 9, 13, …, 37 dizisinde ilk ve son dâhil kaç terim vardır?",
      answers: [
        {
          label: "8",
          feedback:
            "32 ÷ 4 = 8 atlayış var. Atlayış sayısına ilk terimi de ekle.",
        },
        {
          label: "9",
          correct: true,
          feedback:
            "37 − 5 = 32. Dörder artışla 8 aralık, iki uç dâhil 9 terim.",
        },
        {
          label: "10",
          feedback:
            "Uçlardan ikisini birden aralıklara ekleme. İlk terimi eklemek yeter.",
        },
      ],
    },
    ending:
      "Birinci tabela geri takıldı. Merdiven, adım sayısına terim sayısı yazmıyor.",
  },
  {
    id: "asal-cadiri",
    lessonId: "asal-sayilar",
    title: "Sahte Asallar Çadırı",
    place: "Sayılar Karnavalı asal kontrolü",
    hook: "Tek sayıları otomatik asal sanan kapı görevlisine bir çarpan bul.",
    scene: [
      { speaker: "Görevli", text: "91 tek. Asal çadırına alalım." },
      {
        speaker: "Aion",
        text: "Asal olup olmadığını tekliğinden anlayamayız. Kareköke kadar asal bölenleri dene.",
      },
    ],
    method:
      "1’den büyük bir tam sayı bileşikse iki çarpanından en az biri kareköküne eşit ya da ondan küçüktür. Önce 2, 3, 5, 7 gibi asal adayları sınamak yeterlidir.",
    activity: {
      figureTitle: "Bölen denemesi neden karekökte biter?",
      instructions:
        "Bir bölen bulunana veya karekök sınırına gelene kadar deneme modelini izle.",
    },
    example: {
      question: "91 asal mı?",
      steps: [
        "Karekök yaklaşık 9,54. 2, 3, 5 ve 7 aday.",
        "91 ÷ 7 = 13. 91 = 7 × 13 olduğu için bileşik.",
      ],
    },
    challenge: {
      title: "119’un Kimliği",
      question: "119 sayısı için hangi cevap doğru bir kanıt verir?",
      answers: [
        {
          label: "Asal. Çünkü tektir.",
          feedback: "7 × 17 de tek. Tek olmak başka böleni dışlamaz.",
        },
        {
          label: "Bileşik. Çünkü 7 × 17 = 119.",
          correct: true,
          feedback:
            "7 ve 17’nin ikisi de 1’den büyük. Bu çarpım asal olmadığını gösterir.",
        },
        {
          label: "Asal. Çünkü 2, 3 ve 5’e bölünmez.",
          feedback: "Karekök yaklaşık 10,9. 7’yi de denemelisin.",
        },
      ],
    },
    ending:
      "Görevli çadırdan ‘tek sayı girebilir’ ilanını indirdi. 119 çarpanlar sergisine geçti.",
  },
  {
    id: "bos-raf-bekcisi",
    lessonId: "faktoriyel",
    title: "Boş Raf Bekçisi",
    place: "Sayılar Karnavalı düzen rafı",
    hook: "Bekçi her çarpımı baştan yazıyor. Ortak faktöriyeli bularak kısa yolu göster.",
    scene: [
      {
        speaker: "Bekçi",
        text: "8! ile 7!’yi ayrı ayrı hesaplayacağım. Birkaç defter alayım.",
      },
      {
        speaker: "Aion",
        text: "İkisini de 6! üzerinden yazarsan aynı çarpanı bir kez kullanırsın.",
      },
    ],
    method:
      "n! = n × (n − 1)! bağıyla büyük faktöriyeli küçük olana indir. Ortak faktöriyeli payda varsa bütün paydan ortak çarpan olarak ayırıp sadeleştir. Boş dizilişin bir biçimi olduğu için 0! = 1.",
    activity: {
      figureTitle: "Büyük sayıları hesaplamadan ortak çarpımı sadeleştir",
      instructions:
        "Ortak çarpan adımlarını aç. Sadeleşmeden önce faktöriyelin paydaki bütün terimlerde bulunduğunu kontrol et.",
    },
    example: {
      question: "6! ÷ 4! kaçtır?",
      steps: ["6! = 6 × 5 × 4!.", "4!’yi sadeleştir. 6 × 5 = 30."],
    },
    challenge: {
      title: "Rafların Farkı",
      question: "(7! − 6!) ÷ 5! kaçtır?",
      answers: [
        {
          label: "6",
          feedback: "7 − 1 = 6 buldun ama 6! ÷ 5! çarpanı hâlâ 6.",
        },
        {
          label: "42",
          feedback: "7! ÷ 5! = 42. 6! ÷ 5! = 6 değerini de çıkar.",
        },
        {
          label: "36",
          correct: true,
          feedback:
            "7! = 42 × 5!, 6! = 6 × 5!. Sadeleşmeden sonra 42 − 6 = 36.",
        },
      ],
    },
    ending:
      "Boş raf da bir düzen olarak kaydedildi. Bekçi defterlerden birini kapatabildi.",
  },
  {
    id: "rakam-turnikesi",
    lessonId: "sayi-basamaklari",
    title: "Rakam Turnikesi",
    place: "Sayılar Karnavalı bilet basımı",
    hook: "Turnike aynı rakamı her yerde aynı değer sanıyor. Basamağını da yaz.",
    scene: [
      {
        speaker: "Turnike",
        text: "524’ten 554’e geçtik. 2’den 5’e üç arttı. Bilet farkı 3.",
      },
      {
        speaker: "Aion",
        text: "Değişen yer onlar basamağı. Üç onluk kaç birlik eder?",
      },
    ],
    method:
      "Ondalık sistemde bir rakamın basamak değeri, rakam ile yerinin ağırlığının çarpımıdır. Birler 1, onlar 10, yüzler 100 ağırlığındadır.",
    activity: {
      figureTitle: "Rakam yer değiştirirse değer de değişebilir",
      instructions:
        "Aynı rakamı iki farklı konumda karşılaştır. Sayı değeri ile basamak değerini ayır.",
    },
    example: {
      question: "315 sayısında 1 yerine 4 yazılırsa sayı ne kadar artar?",
      steps: [
        "315 yerine 345 yazılır.",
        "Onlar basamağı 1’den 4’e çıktı. Artış (4 − 1) × 10 = 30.",
      ],
    },
    challenge: {
      title: "İki Biletin Farkı",
      question: "426 → 456 değişiminde sayının değeri ne kadar artmıştır?",
      answers: [
        {
          label: "3",
          feedback:
            "Rakam 3 arttı. Ancak onlar basamağında 3 tane onluk eklenir.",
        },
        {
          label: "30",
          correct: true,
          feedback:
            "Yüzler ve birler aynı. Onlar basamağındaki artış 3 × 10 = 30.",
        },
        {
          label: "300",
          feedback:
            "300 bir yüzler basamağı değişimine karşılık gelir. Yüzler her iki sayıda da 4.",
        },
      ],
    },
    ending:
      "Turnike fişe 30 yazdı. Aion üç onluğun üç birlik olmadığını tekrar saydı.",
  },
  {
    id: "paralel-korsani",
    lessonId: "tyt-geo-temel-acilar-031",
    title: "Zikzaklı Paralel Korsanı",
    place: "Üçgenler Labirenti",
    hook: "Açıları yerlerinden tanı. Kesen doğruyu çevirsen de ilişki türünü bul.",
    scene: [
      {
        speaker: "Korsan",
        text: "Her zigzag 180 derece eder. Ben de adını Z koydum.",
      },
      {
        speaker: "Aion",
        text: "Önce iki doğrunun paralel olduğuna bak. Paralellerin içinde ve kesenin ayrı yanlarında iki açı görüyorum.",
      },
    ],
    method:
      "Paralel iki doğru bir kesenle kesilince, aradaki bölgede ve kesenin farklı yanlarında bulunan iç ters açılar eşittir. Aradaki bölgede aynı yandaki iki iç açının toplamı 180°’dir.",
    activity: {
      figureTitle: "Paralellik açıları birbirine bağlar",
      instructions:
        "İç ters ve aynı yan iç açı adımlarına geç. Kesenin yönü değişirken eşitlik ve toplamı karşılaştır.",
    },
    example: {
      question:
        "Paralellerde bir iç açı 74°. İç tersi ve aynı yan iç açısı kaçar derece?",
      steps: ["İç tersi eşit, yani 74°.", "Aynı yan iç açı 180° − 74° = 106°."],
    },
    challenge: {
      title: "Korsanın Çizdiği Paraleller",
      question: `Kesen doğruda işaretlenen açı ${alternateAngle}°. Şekle göre x kaç derecedir?`,
      figure: parallelFigure,
      answers: [
        {
          label: "64°",
          feedback:
            "İşaretli açılar kesenin aynı yanında olsaydı bütünler olabilirdi. Bunlar farklı yanlarda.",
        },
        {
          label: `${alternateAngle}°`,
          correct: true,
          feedback:
            "İki açı paralellerin arasında ve kesenin karşı yanlarında. İç ters oldukları için eşit.",
        },
        {
          label: "58°",
          feedback:
            "Şekilde 116°’yi iki eş parçaya bölen bir açıortay verilmemiş.",
        },
      ],
    },
    ending:
      "Korsan doğru etiketi çaktı. Zikzak çizmek için artık önce paralelleri kontrol ediyor.",
  },
  {
    id: "acinin-adresi",
    lessonId: "tyt-geo-acilar-kaynak-pekitirme-032",
    title: "Açının Adresi",
    place: "Üçgenler Labirenti işaret odası",
    hook: "İki ışının buluştuğu köşeyi bul ve açı adının ortasına yaz.",
    scene: [
      {
        speaker: "Postacı",
        text: "Açının adı üç harfli. Baş harfi köşe sanıp bütün mektupları A’ya götürdüm.",
      },
      {
        speaker: "Aion",
        text: "Üç harfli adın ortasına bak. İki ışının ortak başlangıcı o olmalı.",
      },
    ],
    method:
      "∠ABC yazımında köşe B’dir. Açının kolları B’den A ve C’ye giden ışınlardır. Aynı küçük açı için uç harfleri yer değiştirince orta harf, yani köşe, aynı kalır.",
    activity: {
      figureTitle: "Açı adından köşeye ve kollara git",
      instructions:
        "Adın ortasındaki harfi şeklin ortak başlangıcında bul. Sonra iki kola ayrı ayrı bak.",
    },
    example: {
      question: "∠KLM’nin köşesi neresi, kolları hangileri?",
      steps: [
        "Ortadaki harf L, dolayısıyla köşe L.",
        "Kollar L’den K ve M yönlerine uzanan ışınlar.",
      ],
    },
    challenge: {
      title: "Postacının Yeni Adresi",
      question: "Şekildeki ∠AOB için postacı köşe olarak hangi harfi yazmalı?",
      figure: hingeFigure,
      answers: [
        {
          label: "A",
          feedback:
            "A yalnız sol ışın üzerindeki bir nokta. Işınların ortak başlangıcı değil.",
        },
        {
          label: "O",
          correct: true,
          feedback:
            "O iki ışının ortak başlangıcıdır ve ∠AOB adının ortasındadır.",
        },
        {
          label: "B",
          feedback:
            "B sağ ışın üzerinde. Sağ ve sol ışının buluştuğu noktayı seç.",
        },
      ],
    },
    ending:
      "Postacı iki ışını izleyip mektubu O’ya bıraktı. A ve B gereksiz zarflardan kurtuldu.",
  },
] satisfies readonly AcademyEpisode[];
