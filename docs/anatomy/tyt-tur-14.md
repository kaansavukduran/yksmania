# TYT-TUR-14 · Fiiller

**Öğrenci görevi** [Fiiller](../../src/learning/forge012Turkish.ts#L212) dersinde `#/lesson?id=fiiller` yolundan **Kip ve kişi halkalarını çevir** bölümünü aç. Yaz- kökü sabitken önce “ben” yerine “biz”i seç. Sonra kipi değiştir. Tepedeki iki dilimi kökten dışarı doğru oku. Şimdiki zaman kipine dönüp yalnızca “Şu an” ile “Yarın”ı değiştir. Ekler aynı kalırken hangi zaman yorumu değişiyor?

- [Model](../../src/learning/verbDial.ts) beş haber kipini ve gereklilik kipini altı kişiyle eşler. “Yaz-acağ-ız” örneğinde k yumuşar. “Yaz-malı-y-ız” örneğinde iki ünlü arasına y girer. ∅ ayrı bir kişi ekinin görünmediğini gösterir. Yapım eki almayan yaz- kökü basit yapısını korur.
- [Halkalar](../../src/learning/VerbWheels.tsx) hem dilimlerden hem düğmelerden yönetilir. Hareket azaltılınca yeni dilimler doğrudan yerini alır. Bağımsız alıştırmada öğrenci “sunuyoruz” için kip, kişi ve bağlamdaki zamanı seçer. Gerekçe kontrolden sonra açılır, yanıt değişince silinir. XP verilmez.
- **Kopya Kağıdı** `#/cheatsheets?topic=detail-257` iki halka çizimiyle aynı çekimin iki zaman yorumunu, gelecek zaman ve gereklilik biçimlerini karşılaştırır.

**Kaynak** [TTKB 2026 YKS Türk Dili ve Edebiyatı](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=22) fiziksel s. 22–24, biyografi ve otobiyografi, mektup ve e-posta, günlük ve blog ünitelerinde metindeki fiilleri ve işlevlerini belirlemeyi kapsar. 13 Aralık 2026'da incelenen 581 sayfalık resmî PDF'nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Çekim ve zaman kayması için mevcut dersin [kip anlatımı](../../src/learning/forge012Turkish.ts#L232) temel alındı. Radyo örnekleri ve çizim özgündür. 2027 kapsamı hakkında çıkarım yapılmadı.

[Model testi](../../tests/verb-dial.test.ts) 36 çekimi, bağlamı, halkaların dönüşünü ve alıştırma gerekçelerini denetler. [Tarayıcı testi](../../tests/e2e/verb-dial.spec.ts) klavyeyi, 320 pikselde geniş metni, çevrimdışı Kopya Kağıdı yolunu ve öğrenme kaydını izler.
