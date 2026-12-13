# TYT-TUR-16 · Fiilde çatı

[Derste](https://kaansavukduran.github.io/yksmania/#/lesson?id=fiilde-cati) **Araçlar ve içindekiler → İçindekiler → Uçurtmayı kim onardı?** bölümünü aç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-258) iki çözümlü şema ve geçişsiz fiille bir karşı örnek sunar. Her iki yayında yeni bölümün kabulü ayrıca denetlenir.

## Kaynak karşılaştırması

[TTKB 2026 YKS, s. 22](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=22) metindeki fiillerin işlevini, [s. 35](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=35) cümle ögelerini bulmayı kapsar. İki sayfada da fiziksel ve basılı numaralar aynı. 13 Aralık 2026 tarihinde metin ve görüntü karşılaştırıldı. PDF SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Bu iki sayfa çatı türlerini tek tek sıralamaz. 2027 kapsamı ayrıca doğrulanmalı.

Özgün örnek [dersin özne ve nesne açıklamalarına](../../src/learning/forge012Turkish.ts#L382) dayanır. [Aşçı örneği](../../src/learning/sectionFigures/turkishFigures060Words.ts#L147) ve önceki etkinlikler korunur. “Tarafından” öbeği işi yapanı bildirir. Dersteki adlandırmayla bu kişi örtülü öznedir, öbeğin cümledeki görevi zarf tümlecidir.

## İki seçimi bağımsız değiştir

Oklar olayda işi yapanı ve işten etkilenen varlığı cümledeki görevlerine bağlar. Kesik çizgi, yapanı bildiren söz bulunmadığını gösterir. Her cümle kendi başına incelenir. Ad söylenmiyorsa hem çizimden hem de ekran okuyucu metninden çıkar.

| Cümle | Yapan | Uçurtmanın görevi |
| --- | --- | --- |
| Ece uçurtmayı onardı. | Gerçek özne | Belirtili nesne |
| Uçurtmayı onardı. | Gizli özne, o | Belirtili nesne |
| Uçurtma Ece tarafından onarıldı. | Örtülü özne | Sözde özne |
| Uçurtma onarıldı. | Bu cümleden çıkarılamaz | Sözde özne |

“Afişi astık.” ile “Afiş asıldı.” arasındaki farkı yeni cümlelerde uygula. “Bu odada erken uyundu.” geçişsiz fiilden kurulur. Sözde özneye dönüşecek bir nesne yoktur.

[Model ve çizim](../../tests/kite-voice.test.ts), [kağıtlar](../../tests/turkish-sheet-figures630.test.ts) ve [önceki ders](../../tests/forge012-turkish.test.ts) için 32 odaklı test geçti. [Tarayıcı senaryosu](../../tests/e2e/kite-voice.spec.ts) 320 px, klavye, büyük yazı, hatalı seçimi düzeltme, çevrimdışı yeniden açılış ve XP korunumu için hazırlandı.
