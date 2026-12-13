# TYT-TUR-17 · Cümlenin ögeleri

**Öğrenci görevi** `#/lesson?id=cumlenin-ogeleri` içinde **Yükleme sor, söz grubunu seç** bölümünü aç. Önce birleşik fiilin iki sözcüğünü seç. Yükleme sırasıyla işi yapanı, işten etkilenen varlığı, işin yöneldiği kişiyi ve zamanı sor. Sözcük grubunun iki ucunu herhangi bir sırayla seçebilirsin. Tek sözcüklü bir yanıt için bir kez seçmen yeterli.

| Öge | Simit ikramı | Tepsinin dönüşü |
| --- | --- | --- |
| Yüklem | ikram etti | iade etti |
| Özne | Mahallenin fırıncısı | iki çocuk |
| Belirtili nesne | fırından çıkan simitleri | boş tepsiyi |
| Yer tamlayıcısı | iki çocuğa | fırıncıya |
| Zarf tümleci | dün sabah | Öğleyin |

[Çizimde](../../src/learning/BakeryScene.tsx) tepsi tam yüklem doğrulanınca el değiştirir. Öbür yanıtlar doğrulandıkça ilgili kişi, nesne ya da zaman işaretlenir. “Fırından” sözü çıkma eylemine bağlı olduğu için nesnenin içinde kalır. İkinci cümlede fırıncıyla çocukların işlevleri değişir. [Model](../../src/learning/sentenceGroups.ts) yanlış soru, eksik öbek ve komşu ögeyi kapsayan seçim için ayrı ipuçları verir. Seçimi değiştirince sonuç temizlenir. Alıştırma XP yazmaz.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-261` iki çözümü de soru, yanıt ve gerekçeleriyle cümledeki sıraya göre gösterir. [Temel ders](../../src/learning/forge015Turkish.ts#L205) ile [uzun yüklem örneği](../../src/learning/sentencePredicateEvidence.ts) korunur.

**Kaynak** [TTKB 2026 YKS, Türk Dili ve Edebiyatı](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=35) fiziksel s. 35–38, hikâye, şiir, makale, sohbet ve fıkra ünitelerinde cümlelerin ögelerini bulmayı kapsar. 13 Aralık 2026'da incelenen 581 sayfalık resmî PDF'nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. İki örnek ve çizim özgündür. 2027 sınav kapsamı hakkında çıkarım yapılmadı.

[Model testi](../../tests/sentence-groups.test.ts) iki cümledeki her sözcük aralığını beş görev için sınar. [Tarayıcı testi](../../tests/e2e/sentence-groups.spec.ts) klavye akışını, tepsinin yönünü, seçim düzeltmeyi, çevrimdışı Kopya Kağıdı yolunu ve öğrenme kayıtlarını denetler.
