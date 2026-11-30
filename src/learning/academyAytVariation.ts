import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytVariation = [
  {
    id: "cesitliligin-yeni-kutu-ve-eski-parcalari",
    lessonId: "genetik-cesitlilik",
    title: "Çeşitliliğin Yeni Kutusu ve Eski Parçaları",
    place: "BİYO-KAOS Büyük Stasis Kalesi · kalıtsal çeşitlilik",
    hook: "Mutasyonla yeni bir alelin ortaya çıkmasını, mevcut alellerin yeniden birleşmesinden ayır.",
    scene: [
      {
        speaker: "Mikrobot",
        text: "Kutuda farklı bir renk grubu gördüm. Bütün parçaların yeni üretildiğini tutanağa geçireceğim."
      },
      {
        speaker: "Aion",
        text: "Yeni düzenin parçalarını ayrı kontrol et. Var olan aleller farklı birliktelikler oluşturmuş olabilir."
      }
    ],
    method: "Mutasyon yeni alellerin oluşmasına yol açabilir. Mayozdaki parça değişimi ve kromozomların dağılımı mevcut alellerin farklı birleşimlerde bulunmasına katkı sağlar. Bu iki çeşitlilik kaynağının rolü aynı değildir.",
    activity: {
      figureTitle: "Rekombinasyon mevcut bilgiyi yeniden bir araya getirir",
      instructions: "Önce verilen alelleri, sonra oluşturdukları yeni birliktelikleri kıyasla. Modelde yeni harf üretilip üretilmediğine bak."
    },
    example: {
      question: "Önceden bulunan iki alel yeni bir birliktelikte görülüyor. Bu tek başına yeni alel oluştuğu anlamına gelir mi?",
      steps: [
        "Parçalar daha önce mevcut.",
        "Yeni olan bu parçaların birleşimi olabilir."
      ]
    },
    challenge: {
      title: "Kalenin son arşiv kaydı · kalıtsal çeşitlilik",
      question: "Bir mayoz modelinde mevcut A ve B alelleri daha önce görülmeyen bir birleşimde yer alıyor. Alellerin kendisi değişmiyor. Hangi tanım uygundur?",
      answers: [
        {
          label: "Var olan alellerin yeniden birleşimi",
          correct: true,
          feedback: "Alel listesi aynı kalıyor. Birlikte bulundukları düzen değişiyor."
        },
        {
          label: "Her iki alelin yeni mutasyonla oluşması",
          feedback: "A ve B önceden verilmiş. Yeni alel kanıtı yok."
        },
        {
          label: "Bütün çeşitliliğin kaybolması",
          feedback: "Verilen sonuç yeni bir birleşim. Bu, bütün çeşitliliği ortadan kaldırmaz."
        }
      ]
    },
    ending: "Mikrobot yeni kutuya eski parçaların yerini çizdi. Yeni düzeni yeni parça diye saymadı."
  },
  {
    id: "kalenin-cesitlilik-kapisi",
    lessonId: "canlilar-ve-cevre",
    title: "Kalenin Çeşitlilik Kapısı",
    place: "BİYO-KAOS Büyük Stasis Kalesi · çevre ve seçilim",
    hook: "Bir özelliğin nesiller boyunca görülme sıklığını birey sayısıyla karıştırma.",
    scene: [
      {
        speaker: "Mikrobot",
        text: "İlk sayımda desenli kelebekler daha azdı. Sonraki sayımda sayıları azaldıysa payları da kesin azaldı."
      },
      {
        speaker: "Aion",
        text: "Toplam popülasyon sayısı değişmiş olabilir. Özelliğin payını her zamanda kendi toplamıyla hesapla."
      }
    ],
    method: "Kalıtsal özelliklerin popülasyondaki sıklığı nesiller boyunca değişebilir. Çevre, hangi özellikleri taşıyan bireylerin daha çok döl bıraktığını etkileyebilir. Bir grubun mutlak sayısının değişmesiyle toplam içindeki payının değişmesi farklı ölçümlerdir.",
    activity: {
      figureTitle: "Sayı ile sıklığı ayrı tutmak",
      instructions: "İki sayımda hem desenli bireyleri hem bütün bireyleri ayrı oku. Her payda aynı sayımın toplamı olmalı."
    },
    example: {
      question: "Bir sayımda 100 bireyin 20’si desenli. Desenli sıklığı nedir?",
      steps: [
        "Desenli grup 20, toplam 100.",
        "20/100 = %20."
      ]
    },
    challenge: {
      title: "Kalenin son arşiv kaydı · çevre ve seçilim",
      question: "İki nesildeki gözlem tablosuna göre desenli birey grubunun sayı ve sıklığı nasıl değişmiştir?",
      table: {
        caption: "İki nesildeki birey sayımları",
        columns: ["Nesil", "Toplam birey", "Desenli birey"],
        rows: [["İlk", "100", "20"], ["Sonraki", "50", "15"]],
      },
      answers: [
        {
          label: "Sayı azalmış, sıklık artmış.",
          correct: true,
          feedback: "20/100 = %20. İkinci sayım 15/50 = %30. Sayı 20’den 15’e inmiş."
        },
        {
          label: "Sayı ve sıklık azalmış.",
          feedback: "Mutlak sayı azalıyor. Sıklığın paydasında toplam sayısı da değişiyor."
        },
        {
          label: "Sayı artmış, sıklık aynı kalmış.",
          feedback: "Kayıt 20’den 15’e azalış gösteriyor. Yeni paydanın 50 olması oranı değiştiriyor."
        }
      ]
    },
    ending: "Mikrobot kalenin kapısına iki ayrı sayaç astı. Biri sayıyı, diğeri toplam içindeki payı izliyor."
  }
] satisfies AcademyEpisode[];
