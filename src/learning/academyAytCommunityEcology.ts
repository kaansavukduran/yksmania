import type { AcademyEpisode } from "./academyEpisodes";
import { populationSeriesTitle } from "./populationSeries";

export const academyAytCommunityEcology = [
  {
    id: "komunitenin-iki-olcum-defteri",
    lessonId: "ekoloji-komunite",
    title: "Komünitenin İki Ölçüm Defteri",
    place: "BİYO-KAOS Ekoloji Arşivi · türler arası ilişki",
    hook: "İki türün birlikte yaşadığında nasıl etkilendiğini ayrı karşılaştır.",
    scene: [
      {
        speaker: "Süksesyon Patronu",
        text: "Aynı alanda gördüğüm her çifti dost listesine aldım. Deftere iki artı bastım."
      },
      {
        speaker: "Aion",
        text: "Yarar ya da zarar, türleri birlikte ve ayrı yaşadıkları benzer durumlarla karşılaştırarak tanımlanır."
      }
    ],
    method: "Komünite bir alanda yaşayan farklı popülasyonların birlikteliğidir. İki türün de yarar görmesi mutualizmdir. Birinin yarar gördüğü ve diğerinin belirgin etkilenmediği ilişki kommensalizmdir. Etkiyi değerlendirmek için karşılaştırma verileri gerekir.",
    activity: {
      figureTitle: "Yarar ve zararı kontrol grubuna göre tanımla",
      instructions: "Her türün ayrı ve birlikteki sonuçlarını oku. Bir tür için bulunan işareti ötekine kopyalama."
    },
    example: {
      question: "Bir tür birlikteyken daha iyi, öteki anlamlı biçimde aynı sonuç veriyor. Hangi ilişkiyle uyumlu?",
      steps: [
        "İşaretler bir artı ve bir sıfır.",
        "Model kommensalizmle uyumludur."
      ]
    },
    challenge: {
      title: "Arşivin ikinci kaydı · türler arası ilişki",
      question: "Benzer koşullarda iki tür, ayrı gruplarına kıyasla birlikteyken daha çok yavru bırakıyor. Verilen üreme başarısına göre hangi ilişkiyle uyumludur?",
      answers: [
        {
          label: "Mutualizm",
          correct: true,
          feedback: "İki türün de ölçülen sonucu iyileşiyor. İşaretler +/+."
        },
        {
          label: "Kommensalizm",
          feedback: "Bu ilişkide türlerden birinin etkilenmediği görülmeliydi."
        },
        {
          label: "Rekabet",
          feedback: "Ölçülen iki yarar rekabetin basit −/− örneğine uymuyor."
        }
      ]
    },
    ending: "Patron deftere iki ayrı tür sütunu ekledi. Artıları gözlem sonucuyla dolduruyor."
  },
  {
    id: "populasyon-gisesinin-dort-kapisi",
    lessonId: "ekoloji-populasyon",
    title: "Popülasyon Gişesinin Dört Kapısı",
    place: "BİYO-KAOS Ekoloji Arşivi · birey bilançosu",
    hook: "Doğum ve ölümü göçlerle birlikte kullanarak popülasyon değişimini hesapla.",
    scene: [
      {
        speaker: "Süksesyon Patronu",
        text: "Doğumları saydım, sonuç hazır. Giden çantalarla gelen göçmenler rapora sığmadı."
      },
      {
        speaker: "Aion",
        text: "Girişlerin ikisini, çıkışların ikisini ayrı yaz. Toplamı ancak sonra güncelle."
      }
    ],
    method: "Bir popülasyonun büyüklüğü doğum ve içe göçle artar, ölüm ve dışa göçle azalır. Değişim aynı zaman aralığındaki dört akıştan hesaplanır. Taşıma kapasitesi ise çevrenin sürdürebildiği sayı için ayrı bir kavramdır.",
    activity: {
      figureTitle: "Birey bilançosunu dört akışla kur",
      instructions: "Modelde dört akışı sırayla aç. Girişlerle çıkışları kendi oklarına göre oku."
    },
    relatedActivity: {
      figureTitle: populationSeriesTitle,
      instructions: "Arşiv defterinde 1990 ile 2024’e git. Önce kişi sayısını, sonra her serinin kendi başlangıcına göre artışını karşılaştır."
    },
    example: {
      question: "20 doğum, 5 ölüm, 2 içe ve 3 dışa göç var. Net artış?",
      steps: [
        "Girişler 22, çıkışlar 8.",
        "22 − 8 = 14 birey artış."
      ]
    },
    challenge: {
      title: "Arşivin ikinci kaydı · birey bilançosu",
      question: "120 bireylik bir popülasyonda 18 doğum, 6 ölüm, 4 içe ve 9 dışa göç var. Dönem sonu kaç birey kalır?",
      answers: [
        {
          label: "127",
          correct: true,
          feedback: "120 + 18 − 6 + 4 − 9 = 127."
        },
        {
          label: "132",
          feedback: "120 + 18 − 6 yalnız doğal artışı ekler. Göç akışları da verilmiş."
        },
        {
          label: "137",
          feedback: "İçe göçü ekle ve dışa göçü çıkar. İki göç aynı işaret almamalı."
        }
      ]
    },
    ending: "Patron gişelere ayrı oklar çizdi. Yeni toplam çıkış kapılarından da haber alıyor."
  }
] satisfies AcademyEpisode[];
