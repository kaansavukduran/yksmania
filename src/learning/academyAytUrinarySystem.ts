import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytUrinarySystem = [
  {
    id: "idrar-yolunun-iki-benzer-tabelasi",
    lessonId: "uriner-organlar",
    title: "İdrar Yolunun İki Benzer Tabelası",
    place: "BİYO-KAOS Böbrek İstasyonu · idrar yolu",
    hook: "Üreter ve üretrayı idrar akışındaki ilk ve son bağlantılarıyla ayır.",
    scene: [
      {
        speaker: "Nefron Tıkaççısı",
        text: "Üreter ve üretra neredeyse aynı yazılıyor. İki levhayı üst üste astım."
      },
      {
        speaker: "Aion",
        text: "Biri böbrekten gelir, öbürü mesaneden çıkar. Akışın uçlarını haritada izle."
      }
    ],
    method: "İdrar böbrekte oluşur. Böbrekten çıkan idrar üreterle mesaneye taşınır. Mesane idrarı depolar. İdrar dışarı üretra ile çıkar. Bu yol böbreğin kan damarlarından farklıdır.",
    activity: {
      figureTitle: "Kan yolu ile idrar yolu farklıdır",
      instructions: "Modelde kan damarlarıyla idrar yolunun oklarını ayır. Üreterle üretrayı iki uçlarına bakarak takip et."
    },
    example: {
      question: "Böbrek ile mesane arasındaki boru hangisi?",
      steps: [
        "İdrar böbrekten mesaneye akıyor.",
        "Bu bağlantı üreterdir."
      ]
    },
    challenge: {
      title: "Yeni istasyon kaydı · idrar yolu",
      question: "Mesanede depolanan idrarın vücut dışına çıkışında hangi yapı kullanılır?",
      answers: [
        {
          label: "Üretra",
          correct: true,
          feedback: "Üretra mesaneden vücut dışına açılan çıkış yoludur."
        },
        {
          label: "Üreter",
          feedback: "Üreter böbrekten mesaneye taşır. Bu, depodan sonraki yol değil."
        },
        {
          label: "Böbrek toplardamarı",
          feedback: "Bu damar kan taşır. İdrarın dışarı çıkış bağlantısı değildir."
        }
      ]
    },
    ending: "Tıkaççı iki tabelayı ayırdı. Her birine başlangıç ve bitiş çizdi."
  },
  {
    id: "nefronun-uc-islemli-faturasi",
    lessonId: "nefron-isleyisi",
    title: "Nefronun Üç İşlemli Faturası",
    place: "BİYO-KAOS Böbrek İstasyonu · nefron bilançosu",
    hook: "Süzülme, geri emilim ve salgılamanın tüp içindeki net madde miktarını nasıl değiştirdiğini hesapla.",
    scene: [
      {
        speaker: "Nefron Tıkaççısı",
        text: "Tüpe giren ve tüpten kana dönen bütün satırları topladım. Kasa sürekli artıyor."
      },
      {
        speaker: "Aion",
        text: "Satırların yönü önemli. Bir madde kana geri dönünce tüpte kalmaz."
      }
    ],
    method: "Süzülme incelenen maddenin kandan tüp yoluna girmesidir. Geri emilim tüpten kana dönüş, salgılama kandan tüpe ek geçiştir. Aynı zaman aralığında net atılan miktar süzülen − geri emilen + salgılanandır.",
    activity: {
      figureTitle: "Atılan miktar için üç işlem bilançosu",
      instructions: "Üç akışın yönünü aç. Geri emilim artınca net atılan miktarın yönünü kontrol et."
    },
    example: {
      question: "8 birim süzülüyor, 5 birim geri emiliyor ve salgılama yok. Kaç birim atılır?",
      steps: [
        "Başlangıç 8 birimden kana dönen 5 çıkar.",
        "Net 3 birim atılır."
      ]
    },
    challenge: {
      title: "Yeni istasyon kaydı · nefron bilançosu",
      question: "Aynı zaman diliminde 20 birim madde süzülüyor, 15 birim geri emiliyor ve 3 birim salgılanıyor. Kaç birim atılır?",
      answers: [
        {
          label: "8",
          correct: true,
          feedback: "20 − 15 + 3 = 8. Salgılama tüpe yeni miktar ekler."
        },
        {
          label: "2",
          feedback: "20 − 15 − 3, salgılamayı yanlış yönde çıkarıyor."
        },
        {
          label: "38",
          feedback: "Geri emilim tüpten kana gider, tüp içindeki sayıya eklenmez."
        }
      ]
    },
    ending: "Tıkaççı faturanın yön oklarını okudu. Kasa ancak gerçekten tüpe girenle büyüyor."
  }
] satisfies AcademyEpisode[];
