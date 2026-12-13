# TYT-TUR-19 · Anlatım bozuklukları

[Derste](https://kaansavukduran.github.io/yksmania/#/lesson?id=anlatim-bozukluklari) **Araçlar ve içindekiler → İçindekiler → Sadece Ece mi, sadece güller mi?** bölümünü aç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-265) aynı günün kaydıyla önceki ve düzeltilmiş cümleyi gösterir. Yeni bölüm iki adreste ayrı denetlenir.

## Kaynak karşılaştırması

[TTKB 2026 YKS, s. 13](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=13) B.7 ve B.10 anlatımın açıklığını, kelime tercihlerini ve anlam tutarlılığını gözden geçirmeyi kapsar. [S. 39](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=39) Roman ünitesinde anlatım bozukluklarıyla ilgili çalışmalara yer verir. İki sayfada da fiziksel ve basılı sayfa numaraları aynı. 13 Aralık 2026 tarihinde PDF metni ve sayfa görüntüsü karşılaştırıldı. PDF SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. 2027 kapsamı ayrıca doğrulanmalıdır.

Bahçe ve kırtasiye örnekleri özgün. [Önceki dersin](../../src/learning/forge017Turkish.ts#L5) amaçlanan anlamı bulma ve koruma ilkesini uygular. Bu örneklerde “sadece”den sonraki söz vurgulanarak okunur. Konuşmadaki her vurguya ya da sözcüğün bütün kullanımlarına ilişkin bir yasak çıkarılmaz.

## Anlamı kayıtla karşılaştır

Ece gülleri ve Can laleleri her durumda suladı. Başka kişi, çiçek türü veya kayıt yok. İki ek eylemi açıp kapatarak aşağıdaki dört gün elde edilir. Kişi sınırlandığında güller sütununda kaç kişi, çiçek sınırlandığında Ece satırında kaç tür olduğunu say. Cümleyi değiştirmek sulama kayıtlarını değiştirmez.

| Ece laleleri suladı mı? | Can gülleri suladı mı? | Gülleri sadece Ece suladı. | Ece sadece gülleri suladı. |
| --- | --- | --- | --- |
| Evet | Hayır | Uyumlu | Çelişiyor |
| Hayır | Evet | Çelişiyor | Uyumlu |
| Hayır | Hayır | Uyumlu | Uyumlu |
| Evet | Evet | Çelişiyor | Çelişiyor |

“Ece gülleri suladı.” cümlesi dört durumda da doğrudur. Hangi ifadeyi kullanacağımızı hangi bilgiyi iletmek istediğimiz belirler.

[Model ve çizim](../../tests/garden-scope.test.ts), [kağıtlar](../../tests/turkish-sheet-figures630.test.ts) ve [önceki ders](../../tests/forge017-turkish.test.ts) için 39 odaklı test geçti. [Tarayıcı senaryosu](../../tests/e2e/garden-scope.spec.ts) kayıt sabitken düzeltme, gün değiştirme, klavye, 320 px büyük yazı, ayrı deneme, çevrimdışı ders ve kağıt, XP ve kayıt korunumu için hazırlandı.
