# TYT-MAT-06 · Kesir, rasyonel sayı ve ondalık gösterim

**Öğrenci görevi** `#/lesson?id=rasyonel-sayilar` içinde **Şeridi katla, ondalık gösterimi eşleştir** bölümünü aç. Şeridi en çok üç kez ikiye katla. **Aç ve boya** ile kat izlerini say. Boyalı parça sayısını değiştir. Yön tuşlarıyla veya 0,025’lik düğmelerle işareti boyalı ucun altına getir. Kontrol, işaretin hangi tarafta kaldığını veya eşitliği gösterir. İşaret ya da boyalı uzunluk değişince önceki sonuç silinir.

**Mevcut anlatımdan farkı** [035'in genişletme çarpanı](../../src/learning/sectionFigures/mathFigures062TytRational.ts#L29) sabit 3/4 noktasını 0,75 ile eşler. [035 laboratuvarı](../../src/learning/RationalSource035Lab.tsx#L87) genişletme, sayı doğrusu ve ondalık dönüşüm için ayrı araçlar sunar. [Bu çalışmada](../../src/learning/FoldedStripFigure.tsx) öğrenci şeridi katlar, açar, kesri belirler ve işareti kendi yerleştirir. [035'in tam kesir karşılaştırması ve uzun bölmesi](../../src/learning/rationalSource035Model.ts#L52) yeniden kullanılır. İleri kaynak dersi ve kalan bütünün kesrini inceleyen Kesir Problemleri korunur.

| Katlama | Açık şerit | Ondalık karşılık |
| --- | --- | --- |
| 1 | 1/2 | 0,5 |
| 2 | 2/4 | 0,5 |
| 3 | 2/8 | 0,25 |
| 3 | 7/8 | 0,875 |

**Kopya Kağıdı** `#/cheatsheets?topic=detail-202` sekiz katmanı ve son iki örnekte kesirle işaretin çakışmasını gösterir. Özgün kurdele sorusu derste kesilen parça ile kalanı ayırır. XP yazılmaz.

**Kapsam** [TTKB 2026 YKS, fiziksel s. 127, 9.3.1.1 a, b ve ç](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127) rasyonel sayıları sayı kümeleri içinde, gerçek sayıların konumunu sayı doğrusunda ele alır. Kâğıt katlama ayrı bir kazanım olarak belirtilmez. 13 Aralık 2026'da incelenen 581 sayfalık PDF'nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Yalnızca bir bütün içinde yarım, çeyrek ve sekizlik parçalar kullanılır. 2027 sınav kapsamı hakkında çıkarım yapılmadı.

[Model testi](../../tests/folded-strip.test.ts) 14 boyama seçeneğini 41 ondalık konumla karşılaştırır. [Tarayıcı testi](../../tests/e2e/folded-strip.spec.ts) klavye kullanımını, hizayı, yanlış yanıttan dönüşü, çevrimdışı Kopya Kağıdı yolunu ve öğrenme kayıtlarını denetler.
