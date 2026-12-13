# TYT-MAT-08 · Basit eşitsizlikler ve aralıklar

Ders `basit-esitsizlikler`, Kopya Kağıdı `detail-204`. Bölümün adı “İki sınır arasına hangi sayılar sığar?”.

## Neyi tamamlıyor?

Ana dersteki `AlgebraExplorer` katsayıyı, eşitsizliğin yönünü ve deneme değerini gösterir. Bileşik eşitsizlik örneğinde cebirsel adımlar değişirken sol uç açık, sağ uç kapalı kalır. Kaynak 037’nin “İki sınır birlikte” modelinde sınırları, katsayıları ve eşitliğin kabulünü denetlemek mümkündür. Bunlar korunur.

Yeni deney doğrudan iki sayı doğrusu üzerinde çalışır. Daireler ayrı satırlarda olduğundan çakışan uçlar da tek tek hareket ettirilebilir. Gerçek sayı çözümü, ortadaki tanık değer ve tam sayı listesi aynı sınırlarla değişir. Kaynak 037’nin `ineq037Compound`, `ineq037Contains` ve kesir işlemleri kullanılır. Her iki uç −4 ile 4 arasında tam sayı seçilir. Aradaki tüm gerçek sayılar geçerlidir.

## Öğrenci işlemleri

- (0, 1) aralığında tam sayı yoktur. 1/2 içeridedir. Yalnız üst uç kapatılınca 1 eklenir. Kağıt bu iki görünümü ve çözümü karşılaştırır.
- Alt sınırı −2’ye sürükleyip üst sınırı 1’de tut. İki uç da açıksa tam sayılar −1 ve 0 olur. Uçlar kapalıyken iki sınırı −2’de çakıştırınca çözüm tek noktaya iner. Bir uç açılırsa veya alt sınır üst sınırı geçerse çözüm boş kümedir.
- Başka bir yarı açık aralıkta negatif tam sayıları sınayan bağımsız bir deneme bulunur. Gezinme ve deneme öğrenme kanıtı veya XP yazmaz.

## Kaynak ve denetim

[TTKB 2026 YKS konu ve kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127), fiziksel ve basılı s. 127. 9.3.3.1 açık, kapalı ve yarı açık gerçek sayı aralıklarını ve gösterimlerini kapsar. 9.3.3.2 kapsamındaki tek bilinmeyenli eşitsizliklerin çözüm kümelerine hazırlık olarak iki koşulun kesişimi ele alınır. Örnekler özgündür. Bu ek tüm denklem ve eşitsizlik kazanımlarının tamamlandığını göstermez.

- `tests/interval-gates.test.ts` iki sınır ve uçların kabulü için 324 birleşimde doğrudan eşitsizlik denetimini, SVG işaretlerini, tam sayı ve kesirleri, ders ile kağıt bağını karşılaştırır.
- `tests/e2e/interval-gates.spec.ts` çevrimdışı derste fareyle sürüklemeyi, klavyeyi, tek nokta ile boş çözüm ayrımını, bağımsız denemeyi, 320 pikselde taşma ve erişilebilirliği, kağıdın yeniden açılışını ve öğrenme kayıtlarını sınar.
