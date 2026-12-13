# TYT-MAT-01 · Sayı doğrusunda küme üyeliği

[Temel Kavramlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=temel-kavramlar) dersinde **Araçlar ve içindekiler → Kesirle karekökü aynı doğruya yerleştir** başlığını aç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-194) sekiz çözülmüş çizimi ve √2 ile 3/2 karşılaştırmasını içerir. Adresler mevcut ders ve kağıda aittir. Eklenen bölümün iki sunucudaki yayını ayrı doğrulanır.

## Kazanım ve dayanak

[TTKB 2026 YKS, fiziksel ve basılı s. 127](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127) metni ve görüntüsü 13 Aralık 2026 tarihinde karşılaştırıldı. 581 sayfalık dosyanın SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

| 9.3.1.1 | Ders karşılığı | Sınır |
|---|---|---|
| a | ℕ, ℤ, ℚ, ℚ′, ℝ üyeliği ve kapsama. ℚ′ gerçek sayılar içinde ℚ dışında kalanları gösterir. | İşaret metinle anlatılır. Pozitif ve negatif alt kümelerin bütün simgeleri bu çizimde ayrı öğretilmez. |
| b | √2, √3, √5 için dik üçgenin hipotenüsünü sıfır merkezli yayla taşıma | Karekökün ondalık yazımı yaklaşık. Küme kararı tam kare sınamasından gelir. |
| c | [Önceki işlem özellikleri anlatımı](../../src/learning/guides/numberBasics.ts#L29) korunur. | Toplama ve çarpmanın tüm özellikleri bu sahnede yeniden sınanmaz. |
| ç | Sayı doğrusu ile [önceki koordinat düzlemi modeli](../../src/learning/realCoordinateGeometry.ts) yan yana kullanılır. | ℝ × ℝ gösterimi önceki bölümdedir. |

Bu denetim bir sayfayı ve dersin ilgili bölümlerini kapsar. Bir kitabın tamamlandığı ya da 2027 kapsamının doğrulandığı anlamına gelmez.

## Öğrenci işlemleri

[Eski sayı kümesi örnekleri](../../src/learning/mathModels.ts) ve tam sayılarla [sıra ve uzaklık çizimi](../../src/learning/sectionFigures/mathFigures060TytNumbers.ts#L74) korunur. Eklenen sahnede öğrenci kesrin payını kaydırırken noktanın konumunu, işaretini ve küme üyeliklerini birlikte okur. Payda birimin kaç parçaya ayrıldığını belirler. Sadeleştirme ve devirli ondalık gösterim için [mevcut kesin kesir modeli](../../src/learning/rationalSource035Model.ts) kullanılır.

- −7/2 noktası −4 ile −3 arasındadır. 0/3 ise sıfırdır ve ℕ içindedir. 1/0 ve 0/0 için nokta çizilmez.
- √2 için dik kenarlar 1 ve 1, √3 için 1 ve √2, √5 için 1 ve 2 birimdir. Dönüş sürgüsü 0 ile 100 arasında yayı izletir. Bunlar dönüşün yüzdeleridir. Açıklık sabit kalır, son konumda uç pozitif eksendedir.
- √9 = 3 ile √0 = 0 doğaldır. √(−4) gerçek sayı doğrusunda gösterilemez. −√4 ise −2 değerindedir.
- Aktarımda 1,41 ile √2 karşılaştırılır. Kesin kareleri karşılaştırmak yuvarlama hatasını önler.

[Model denetimi](../../tests/set-compass.test.ts) 68 pay ve payda birleşimini, yedi kök seçeneğini ve üç yayın her birinde 101 konumu sınar. [Derse ekleme denetimi](../../tests/depth208.test.ts) eski öğretim sırasını ve örnekleri izler. [Çevrimdışı akış](../../tests/e2e/set-compass.spec.ts) klavye, büyük yazı, yay yarıçapı, etiket sınırları, kağıt ve XP korunumunu kontrol eder.
