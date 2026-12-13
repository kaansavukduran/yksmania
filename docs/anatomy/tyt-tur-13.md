# TYT-TUR-13 · Edat, bağlaç ve ünlem

[Derste](https://kaansavukduran.github.io/yksmania/#/lesson?id=edat-baglac-unlem) **Araçlar ve içindekiler → İçindekiler → Kapıyı kim boyadı, neyle boyadı?** bölümünü seç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-256) “ile” sözünün iki görevini yan yana okumayı sağlar. Bunlar ders adresleridir. Yeni bölümün yayını her adreste ayrıca doğrulanır.

## Dayanak

[TTKB 2026 YKS, fiziksel ve basılı sayfa 19](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=19) 4. ünite Masal/Fabl içinde edat, bağlaç ve ünlemleri bulmayı ve metindeki işlevlerini belirlemeyi içerir. 13 Aralık 2026 tarihinde yerel PDF’de sayfanın metni ve görüntüsü karşılaştırıldı. SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. 2027 kapsamı ayrıca doğrulanmalıdır.

[Önceki derste](../../src/learning/forge012Turkish.ts#L27) “ile” sözünün özne grubunu kurması, araç bildirmesi ve birliktelik belirtmesi ayrı örneklerle açıklanır. Bu özgün fabl, aynı kapıyı anlatan dört cümlede öğrenciye ilişkiyi değiştirme fırsatı verir. “İle” örnekleri burada özne grubu ve araçla sınırlıdır. Birliktelik, de ve ki bölümleri ile önceki dört şekil korunur.

## Çizimi oku

| Seçim | Şekilde ayırt edilecek ayrıntı | Gerekçe |
| --- | --- | --- |
| ve | İki hayvan kapıya düz çizgiyle bağlanır | İki eş görevli ad aynı işi yapanları gösterir. |
| ile | Düz çizgi korunur | Özne grubunda “ve” ile değişim anlamı korur. |
| ya da | Kesik çizgiler ve “Hangisi?” sorusu | Cümle seçenek sunar. Görsel birini seçmez. |
| fırça ile | Sincap ve ayrı araç işaretiyle fırça | “Neyle?” sorusuna cevap veren öbek boyamanın aracını gösterir. |

Baykuşun söz balonu kaygı, sevinç veya ünlemsiz anlatımı belirtir. Tepki seçimi boyayanı ya da aracı değiştirmez. Ayrı kunduz ve köstebek örneğinde öğrenci seslenmeyi, eş görevli adları ve aracı bulur. Seçim değişince önceki açıklama temizlenir.

[Model ve çizim](../../tests/fable-links.test.ts), [önceki kağıtlar](../../tests/turkish-sheet-figures630.test.ts) ve [önceki şekiller](../../tests/section-figures-060-turkish-philosophy.test.ts) için 37 odaklı test geçti. Modelde 12 sahne durumu ile yeni alıştırmanın 27 olası yanıt dizisi denetlendi. [Tarayıcı senaryosu](../../tests/e2e/fable-links.spec.ts) çevrimdışı ders, kağıt, klavye, büyük yazı, hatalı seçimi düzeltme ve XP korunumu için hazırlandı.
