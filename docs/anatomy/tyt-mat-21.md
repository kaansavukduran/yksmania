# TYT-MAT-21 · Önerme, bağlaç ve mantık

**Öğrenci görevi** `#/lesson?id=mantik-onerme` içinde **Bağlacı değiştir, hangi kartların sonucu değişir?** bölümünü aç. p karttaki yıldızı, q çizgiyi temsil eder. İlk kural ile yeni kuralı seç. Sonucu değişecek kartlara bas, sonra **Kartları kontrol et** düğmesiyle ikinci sütunu aç. Aynı bağlacı iki kez seçtiğinde **Hiçbiri değişmez** seçeneğini dene.

| Kart | (p, q) | ve | veya | ya da | ise | ancak ve ancak |
| --- | --- | --- | --- | --- | --- | --- |
| A · İki desen | (1, 1) | 1 | 1 | 0 | 1 | 1 |
| B · Yalnız yıldız | (1, 0) | 0 | 1 | 1 | 0 | 0 |
| C · Yalnız çizgi | (0, 1) | 0 | 1 | 1 | 1 | 0 |
| D · Desensiz | (0, 0) | 0 | 0 | 0 | 1 | 1 |

**Mevcut içerikle bağı** [014 laboratuvarı](../../src/learning/Forge014MathLab.tsx#L928) tek bir bağlacın sonuçlarını inceler. [031](../../src/learning/logicSource031Revision.ts) koşullu önermenin dönüşümlerini işler. [Yeni karşılaştırma](../../src/learning/cardRules.ts) aynı [doğruluk hesabını](../../src/learning/forge014Math.ts#L1400) kullanarak iki kuralın ayrıldığı satırları aratır. Seçim değişince sonuç kapanır. Bağlaç değişince kart işaretleri temizlenir. Ayrı zil sorusunda öğrenci hangi bağlacın yalnız (0, 0) satırını değiştirdiğini bulur. XP yazılmaz.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-224` iki tablo içerir. “Veya” yerine “ya da” gelince A, “ise” yerine “ancak ve ancak” gelince C değişir. “Veya” ile “ise” üçer tane 1 üretse de B satırı denk olmadıklarını kanıtlar.

**Kaynak** [TTKB 2026 YKS, Matematik, fiziksel s. 125, 9.1.1.1, 9.1.1.2 ve 9.1.1.3](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=125) denklik, doğruluk tablosu ve beş bağlacı kapsar. 13 Aralık 2026’da incelenen 581 sayfalık PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Örnekler özgün. 2027 kapsamına ilişkin çıkarım yapılmadı.

[Model testi](../../tests/card-rules.test.ts) 25 bağlaç çiftini ve her çiftte 16 seçimi denetler. [Tarayıcı testi](../../tests/e2e/card-rules.spec.ts) çevrimdışı uygulamada klavyeyle satır seçimini, geri bildirimi, dar ekranı, çözümlü kağıdı ve öğrenme kayıtlarını sınar.
