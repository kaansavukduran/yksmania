import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytPlantReproduction = [
  {
    id: "cicegin-kayip-organ-takimi",
    lessonId: "cicek-yapisi-ureme",
    title: "Çiçeğin Kayıp Organ Takımı",
    place: "BİYO-KAOS Çiçek Sahnesi · çiçek organları",
    hook: "Çiçekte yapıların sayılmasını, çiçeğin üreme görevleriyle doğru ilişkilendir.",
    scene: [
      {
        speaker: "Kuru Kaktüs İmparatoru",
        text: "Taç yaprakları saydım, bütün takımlar eksiksizdir. Sahne biletleri basılsın."
      },
      {
        speaker: "Aion",
        text: "Renkli görünen takım yalnız biri. Dört farklı organ grubunun gerçekten var olup olmadığına bak."
      }
    ],
    method: "Çiçekte çanak yapraklar, taç yapraklar, erkek organlar ve dişi organlar farklı görevler taşır. Bu dört takım birlikte bulunuyorsa çiçek tam olarak adlandırılır. Bir takımın üyelerini çok saymak eksik takımın yerini tutmaz.",
    activity: {
      figureTitle: "Tamlık dört organ takımının varlığıdır",
      instructions: "Dört takımı sırayla bul. Güçlü renk taşıyan taç yapraklarla üreme organlarını ayır."
    },
    example: {
      question: "Çanak, taç, erkek ve dişi organ takımlarının hepsi olan çiçeğin tamlık durumu nedir?",
      steps: [
        "Dört takımın varlığı kontrol edilir.",
        "Hepsi bulunduğu için tam çiçektir."
      ]
    },
    challenge: {
      title: "Sahnenin ikinci bileti · çiçek organları",
      question: "Bir çiçekte erkek ve dişi organlar ile çok sayıda taç yaprak var. Çanak yaprak takımı yok. Hangi sonuç doğrudur?",
      answers: [
        {
          label: "Çanak yaprak eksik olduğundan tam çiçek değildir.",
          correct: true,
          feedback: "Üreme organlarının ikisi de olsa da dört takımdan biri eksik."
        },
        {
          label: "Taç yaprak sayısı yüksek olduğu için tamdır.",
          feedback: "Tamlık üye sayısı değil takım varlığı üzerinden belirlenir."
        },
        {
          label: "Dişi organı kesinlikle yoktur.",
          feedback: "Soru dişi organın bulunduğunu belirtiyor. Eksik takım çanak yapraklar."
        }
      ]
    },
    ending: "İmparator biletleri taç yaprak sayısına bakarak basmadı. Dört takım için ayrı kontrol açtı."
  },
  {
    id: "polenin-varis-ve-birlesme-fisi",
    lessonId: "bitki-tozlasma",
    title: "Polenin Varış ve Birleşme Fişi",
    place: "BİYO-KAOS Çiçek Sahnesi · tozlaşma",
    hook: "Polenin dişi organ tepeciğine ulaşmasıyla gametlerin birleşmesini ayır.",
    scene: [
      {
        speaker: "Kuru Kaktüs İmparatoru",
        text: "Polen tepeciğe değdi. Henüz hiçbir şey gerçekleşmeden tohum fişini bastım."
      },
      {
        speaker: "Aion",
        text: "Varış yalnız ilk olay. Gametlerin birleşmesi için sonraki yolu izle."
      }
    ],
    method: "Tozlaşma, polenin erkek organ başçığından aynı türün dişi organ tepeciğine taşınmasıdır. Uygun koşulda polen tüpü oluşabilir ve erkek gametler daha sonra birleşmeye ulaşır. Tozlaşma tek başına döllenme kanıtı değildir.",
    activity: {
      figureTitle: "Önce taşınma olayının sınırını çiz",
      instructions: "Polenin çıktığı başçığı ve ulaştığı tepeciği işaretle. Döllenme noktasının ayrı yerde olduğunu gör."
    },
    example: {
      question: "Polen tepecikte görülürse hangi olay gözlenmiştir?",
      steps: [
        "Polen taşınmış ve tepeciğe ulaşmıştır.",
        "Bu, tozlaşmanın gözlemidir."
      ]
    },
    challenge: {
      title: "Sahnenin ikinci bileti · tozlaşma",
      question: "Bir tepecikte uygun polen bulundu. Embriyo kesesinde gamet birleşmesi gözlenmedi. Veriler hangisini göstermeye yeter?",
      answers: [
        {
          label: "Tozlaşma gerçekleşmiş olabilir. Döllenme için ek kanıt gerekir.",
          correct: true,
          feedback: "Polenin varışı, gametlerin birleştiğini kanıtlamaz."
        },
        {
          label: "Çift döllenme kesin tamamlanmıştır.",
          feedback: "Polen tepeciğinde bulunmak, iki birleşmenin kanıtı değildir."
        },
        {
          label: "Tohum çoktan oluşmuş olmalıdır.",
          feedback: "Tohum gelişimi için sonraki süreçler gerekir. Yalnız polen varışı verildi."
        }
      ]
    },
    ending: "İmparator ilk çıkış fişini tohum dosyasından ayırdı. Sonraki olay için gözlem bekliyor."
  },
  {
    id: "cift-dollenmenin-iki-ayri-odasi",
    lessonId: "bitkilerde-dollenme-cimlenme",
    title: "Çift Döllenmenin İki Ayrı Odası",
    place: "BİYO-KAOS Çiçek Sahnesi · çift döllenme",
    hook: "Çiçekli bitki modelinde zigot ve besi dokusunun hangi birleşmelerden oluştuğunu ayır.",
    scene: [
      {
        speaker: "Kuru Kaktüs İmparatoru",
        text: "İki erkek gamet geldi. İkisini de aynı yumurtaya yönlendirdim, hızlıca iki embriyo oluşsun."
      },
      {
        speaker: "Aion",
        text: "İki gamet aynı yerde birleşmez. Yumurta ile merkez hücre ayrı alıcıları temsil eder."
      }
    ],
    method: "Tipik çiçekli bitki modelinde bir sperm hücresi yumurta hücresiyle birleşerek diploit zigotu oluşturur. Diğer sperm hücresi, iki haploit kutup çekirdeği katkısı olan merkez hücreyle birleşerek tipik triploit besi dokusunun başlangıcına katkı verir.",
    activity: {
      figureTitle: "Çift döllenmede ne çift?",
      instructions: "Her gametin ulaştığı hedefi aç. Kromozom takımlarının hangi üründe iki, hangisinde üç olduğunu say."
    },
    example: {
      question: "Haploit sperm ve haploit yumurta birleşirse zigotun kromozom takımı nedir?",
      steps: [
        "Birer haploit takım birleşir.",
        "Zigot diploit olur."
      ]
    },
    challenge: {
      title: "Sahnenin ikinci bileti · çift döllenme",
      question: "Tipik modelde bir haploit sperm ve iki haploit kutup çekirdeğinin katkısı aynı oluşumda birleşiyor. Hangi ürünle ilişkilidir?",
      answers: [
        {
          label: "Triploit besi dokusunun başlangıcı",
          correct: true,
          feedback: "Bir erkek ve iki kutup takımı toplam üç takım verir."
        },
        {
          label: "Diploit zigot",
          feedback: "Zigot tek sperm ve tek yumurta birleşmesinden oluşur."
        },
        {
          label: "İkinci bir diploit embriyo",
          feedback: "Merkez hücreye giden birleşmenin görevi besi dokusuyla ilişkili."
        }
      ]
    },
    ending: "İmparator hedefleri ayırdı. İkinci fişin adı artık embriyo değil, besi dokusu."
  }
] satisfies AcademyEpisode[];
