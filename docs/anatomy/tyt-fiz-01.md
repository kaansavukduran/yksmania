# TYT-FIZ-01 · Fizik bilimi, ölçme ve birimler

**Öğrenci görevi** `#/lesson?id=fizik-bilimine-giris` içinde **Tebeşiri üç farklı cetvelle ölç** bölümünü aç. İşareti tebeşirin sağ ucuna en yakın çizgiye getir. Okumayı kontrol et. Sonucu metreye çevir. Sonra bölme aralığını küçültüp işareti yeniden ayarla.

| En küçük bölme | En yakın çizgi | Metre karşılığı | Uca uzaklık |
| --- | --- | --- | --- |
| 1 cm | 50 mm | 0,05 m | 3 mm |
| 5 mm | 45 mm | 0,045 m | 2 mm |
| 1 mm | 47 mm | 0,047 m | 0 mm |

**Dersle bağı** [Sabit dönüşüm](../../src/learning/sectionFigures/physicsFiguresIntro.ts#L98), [sıfır kayması](../../src/learning/sectionFigures/physicsFiguresIntro.ts#L195) ve [üç okumanın ortalaması](../../src/learning/Forge026PhysicsLab.tsx#L478) ders içinde korunur. [Yeni modelde](../../src/learning/chalkRuler.ts) cetvelin sıfırı ile sol uç çakışır. Öğrenci en yakın çizgiyi okur. Ara değer tahmini bu alıştırmada dışarıda bırakılmıştır. Birimi değiştirmek işareti taşımaz. Sık bölmeler, gerçek bir ölçümün tüm hata kaynaklarını ortadan kaldırmaz.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-114` ilk ve son okumayı iki çizimle karşılaştırır. Dersteki bağımsız ataş sorusunun gerekçesi kontrolle açılır. Yanıt değişince kapanır. XP yazılmaz.

**Kapsam** [TTKB 2026 YKS, Fizik, fiziksel s. 155, 9.1.3.1(b)](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=155) temel büyüklüklerin SI birimlerini kapsar. Tebeşir ve ataş örnekleri özgündür. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Model testi](../../tests/chalk-ruler.test.ts) her ölçekte 61 başlangıç konumunu, birim değişikliklerini, ataş sorusunu ve çözümlü çizimleri denetler. [Tarayıcı testi](../../tests/e2e/chalk-ruler.spec.ts) 320 pikselde klavye ve düğmeleri, SVG etiketlerini, çevrimdışı açılışı ve öğrenme kayıtlarını sınar.
