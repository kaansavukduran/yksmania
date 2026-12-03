import type { AcademyEpisode } from "./academyEpisodes";
import { respirationTransferTitle } from "./respirationTransferEvidence";
import { anaerobicEnergyTitle } from "./anaerobicEnergyEvidence";
import { chemiosmosisComparisonTitle } from "./chemiosmosisComparisonEvidence";
import { lactateFatesTitle } from "./fermentationFatesEvidence";

export const academyAytCellRespiration = [
  {
    id: "mitokondrinin-kayip-giris-kati",
    lessonId: "solunum-oksijenli-bilanco",
    title: "Mitokondrinin Kayıp Giriş Katı",
    place: "BİYO-KAOS Hücresel Enerji Katı · oksijenli solunum",
    hook: "Glikoliz, Krebs döngüsü ve elektron taşıma zincirini bölmeleriyle eşleştir.",
    scene: [
      {
        speaker: "Anaerobik Baron",
        text: "Besin girdi mi bütün işler mitokondrinin aynı odasında gerçekleşir. Kat tabelalarını uzattım."
      },
      {
        speaker: "Aion",
        text: "Ökaryot hücrede ilk basamağın nerede başladığını haritaya koy. Sonraki iki basamağın yerlerini de ayrı oku."
      }
    ],
    method: "Ökaryot hücrede glikoliz sitoplazmada başlar. Oksijenli solunumun Krebs döngüsü mitokondri matriksinde, elektron taşıma zinciri iç zarda yer alır. Oksijen zincirin son elektron alıcısıdır.",
    activity: {
      figureTitle: "Hangi evre hangi bölmede?",
      instructions: "Sitoplazma, matriks ve iç zarı seç. Her birine doğru süreci yerleştir."
    },
    relatedActivity: {
      figureTitle: respirationTransferTitle,
      instructions: "Baron iki yol için tek bilet kesmiş. Piruvatın taşıyıcıdan geçişini ve malatın hangi yükü devraldığını ayrı aç."
    },
    example: {
      question: "Krebs döngüsü mitokondrinin hangi kısmıyla ilişkilidir?",
      steps: [
        "Süreç zarın kendisinde değil iç bölmede gerçekleşir.",
        "Mitokondri matriksi."
      ]
    },
    challenge: {
      title: "Katın ikinci kaydı · oksijenli solunum",
      question: "Bir ökaryot hücrede glikoliz ve oksijenli elektron taşıma zinciri nerede gerçekleşir?",
      answers: [
        {
          label: "Sitoplazma ve mitokondri iç zarı",
          correct: true,
          feedback: "Glikoliz sitoplazmada, elektron taşıma zinciri iç zardadır."
        },
        {
          label: "Matriks ve sitoplazma",
          feedback: "Krebs matrikste gerçekleşir. Burada glikoliz ile ETS soruluyor."
        },
        {
          label: "Her ikisi mitokondri dış zarı",
          feedback: "İki sürecin yeri farklı ve dış zar bunlardan biri değildir."
        }
      ]
    },
    ending: "Baron kat numaralarını yazdı. İlk giriş için mitokondri kapısına bilet kesmiyor."
  },
  {
    id: "elektron-zincirinin-son-durak-etiketi",
    lessonId: "solunum-oksijensiz-alicilar",
    title: "Elektron Zincirinin Son Durak Etiketi",
    place: "BİYO-KAOS Hücresel Enerji Katı · son elektron alıcısı",
    hook: "Solunum zincirinde oksijen yokken başka bir son alıcının mümkün olmasını açıkla.",
    scene: [
      {
        speaker: "Anaerobik Baron",
        text: "Oksijen çıkarsa bütün elektron zincirlerini söküp depoya atıyorum."
      },
      {
        speaker: "Aion",
        text: "Kimi örneklerde zincir var, son alıcı değişiyor. Önce modelin son durağını bul."
      }
    ],
    method: "Oksijensiz solunumda bir elektron taşıma zinciri çalışabilir. Son elektron alıcısı oksijen değildir. Fermantasyonda bu tür bir solunum zinciri kullanılmadan organik ara ürünlere elektron aktarımı gerçekleşebilir.",
    activity: {
      figureTitle: "Verici, zincir ve son alıcıyı sırala",
      instructions: "Modelde ilk verici ile son alıcıyı ayır. Zincirin bulunup bulunmadığını gözle."
    },
    relatedActivity: {
      figureTitle: anaerobicEnergyTitle,
      instructions: "Baron bütün ATP’lere aynı damgayı vurmuş. Fosfatı veren ara ürünü ve ATP sentazı çalıştıran protonları iki ayrı adımda izle."
    },
    example: {
      question: "Bir modelde elektron taşıma zinciri var ama son alıcı oksijen değil. Modelin genel adı ne olabilir?",
      steps: [
        "Oksijenli solunumdaki son alıcı oksijendir.",
        "Başka son alıcılı zincir, oksijensiz solunumla uyumlu olabilir."
      ]
    },
    challenge: {
      title: "Katın ikinci kaydı · son elektron alıcısı",
      question: "Bir molekülün son elektron alıcısı olarak görev yaptığı solunum zinciri var ve molekül oksijen değil. Verilen özellikler hangi süreçle uyumludur?",
      answers: [
        {
          label: "Oksijensiz solunum",
          correct: true,
          feedback: "Elektron zinciri var ve oksijenden farklı bir son alıcı kullanılıyor."
        },
        {
          label: "Oksijenli solunum",
          feedback: "Bu modelde son alıcı oksijen olarak verilmeli."
        },
        {
          label: "Fermantasyon, çünkü hiçbir zincir yok",
          feedback: "Soru zincirin çalıştığını açıkça söylüyor."
        }
      ]
    },
    ending: "Baron zinciri sökmedi. Yalnız varış etiketini modeldeki alıcıya göre değiştiriyor."
  },
  {
    id: "fermantasyonun-geri-donen-kuponu",
    lessonId: "ayt-fermantasyon",
    title: "Fermantasyonun Geri Dönen Kuponu",
    place: "BİYO-KAOS Hücresel Enerji Katı · fermantasyon",
    hook: "Fermantasyonun NAD⁺ yenilenmesiyle glikolizin sürmesine nasıl yardım ettiğini açıkla.",
    scene: [
      {
        speaker: "Anaerobik Baron",
        text: "Etiket NADH oldu. NAD⁺ kupon kutusunu kapattım, tekrar gerekmez."
      },
      {
        speaker: "Aion",
        text: "Glikolizin sonraki turları için hangi taşıyıcı yeniden hazır olmalı?"
      }
    ],
    method: "Fermantasyon süreçleri NADH’nin elektronlarını organik bir alıcıya verip NAD⁺’ın yeniden oluşmasına yardım eder. NAD⁺ yeniden kullanılınca glikoliz sürdürülebilir. Laktat ve etil alkol yolları farklı ürünler oluşturur.",
    activity: {
      figureTitle: "NAD⁺ neden yeniden kazanılır?",
      instructions: "Glikolizde kullanılan taşıyıcıyı ve geri dönen biçimi gözle. İki ok birbirinin devamıdır."
    },
    relatedActivity: {
      figureTitle: lactateFatesTitle,
      instructions: "Kasın laktat fişi kana çıktı. Oksijenli solunum ve karaciğerde glikoz yollarını ayrı takip et."
    },
    example: {
      question: "Fermantasyon glikolizin sürmesi için hangi taşıyıcı biçiminin yeniden oluşmasına yardımcı olur?",
      steps: [
        "NADH elektronlarını aktarır.",
        "Yeniden NAD⁺ oluşur."
      ]
    },
    challenge: {
      title: "Katın ikinci kaydı · fermantasyon",
      question: "Bir hücre modelinde NAD⁺ tüketiliyor, yenilenmesi tamamen duruyor. Glikoliz neden sürekli ilerleyemez?",
      answers: [
        {
          label: "Bir aşamasında gereken NAD⁺ giderek eksilir.",
          correct: true,
          feedback: "Glikolizde NAD⁺ elektron alır. Yenilenmezse bu gereksinim karşılanamaz."
        },
        {
          label: "Bütün hücrelerde glikoliz yalnız oksijenle başlar.",
          feedback: "Glikoliz oksijeni doğrudan kullanmaz. Sorudaki sınır NAD⁺."
        },
        {
          label: "Yenilenmeyince glikoz miktarı otomatik artar.",
          feedback: "Bu, NAD⁺ gerektiren basamağın devamını sağlamaz."
        }
      ]
    },
    ending: "Baron kupon dönüşünü açtı. Glikoliz tezgâhına geri gelen biçimi kaydediyor."
  },
  {
    id: "yapraktaki-iki-sayacin-sifiri",
    lessonId: "ayt-fotosentez-solunum",
    title: "Yapraktaki İki Sayacın Sıfırı",
    place: "BİYO-KAOS Hücresel Enerji Katı · fotosentez ve solunum",
    hook: "Net gaz farkı sıfır çıktığında iki sürecin eşit hızlarda yürüyor olabileceğini gör.",
    scene: [
      {
        speaker: "Anaerobik Baron",
        text: "Oksijen sayacı sıfır. İki ekibi de paydostan gönderdim diye rapor yazdım."
      },
      {
        speaker: "Aion",
        text: "Bir sayaç iki zıt akışın farkını gösteriyor. Üretim ve tüketim ayrı ayrı ne yapabilir?"
      }
    ],
    method: "Işıktaki bir yaprak fotosentezle oksijen üretebilir ve hücresel solunumla oksijen tüketebilir. Ölçülen net oksijen, bu iki akışın farkını temsil edebilir. Farkın sıfır olması iki akışın ayrı olarak sıfır olması anlamına gelmez.",
    activity: {
      figureTitle: "Brüt ve net: ölçülen fark",
      instructions: "Brüt ve tüketilen miktarların çizgilerini ayrı oku. Aynı değerlerde net işaretin nerede olduğunu bul."
    },
    relatedActivity: {
      figureTitle: chemiosmosisComparisonTitle,
      instructions: "İki organel de ATP üretir. Her çizimde protonların ATP sentazdan hangi bölmeye döndüğünü bul."
    },
    example: {
      question: "Bir modelde iki zıt gaz akışı aynı büyüklükteyse net sonuç nedir?",
      steps: [
        "Üretim ve tüketim eşit.",
        "Fark sıfırdır."
      ]
    },
    challenge: {
      title: "Katın ikinci kaydı · fotosentez ve solunum",
      question: "Işıkta tutulan canlı bir yaprakta bir süre dışarıyla net oksijen değişimi sıfıra yakın ölçülüyor. Hangi model buna uyabilir?",
      answers: [
        {
          label: "Fotosentezle üretilen oksijen, solunumla tüketilene yakın.",
          correct: true,
          feedback: "Ölçüm iki zıt akışın farkı. İki işlem devam ediyor olabilir."
        },
        {
          label: "Fotosentez ve solunum kesin durmuştur.",
          feedback: "Net fark sıfır olsa bile iki zıt akış sıfır olmayabilir."
        },
        {
          label: "Solunum oksijen üretip fotosentez tüketir.",
          feedback: "Oksijenli solunum tüketim yönüne, oksijenli fotosentez üretim yönüne katkı verir."
        }
      ]
    },
    ending: "Baron net sayacı durdurmadı. İki akışı ayrı kayıtla takip etmeye başladı."
  }
] satisfies AcademyEpisode[];
