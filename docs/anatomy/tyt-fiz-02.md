# TYT-FIZ-02 · Kuvvet oku ve ölçüm

[Fizik Bilimine Giriş](https://kaansavukduran.github.io/yksmania/#/lesson?id=fizik-bilimine-giris) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-114)

[TTKB 2026 YKS, fiziksel ve basılı s. 155](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=155) 9.1.3.1 (c, ç) ile [MEBİ TYT Fizik Konu Özetleri, fiziksel s. 15, basılı s. 13](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=15) metin ve sayfa görüntüsü karşılaştırıldı. MEBİ kopyasının boyutu ve MD5 değeri yayımdaki boyut ve ETag ile uyuştu. MEBİ, sayı ve birimle tanımlanan skalerleri yön ve doğrultu da gerektiren vektörel niceliklerle karşılaştırır. Kuvvetin uygulama noktası bu örnekte sabittir.

## Öğrenci deneyi

[Mevcut karşılaştırma](../../src/learning/mebiVectorRelations.ts) beş oku ve tek eksende bileşkeyi, [026](../../src/learning/Forge026PhysicsLab.tsx) birim ve boyut ilişkilerini gösterir. Yeni çizimde aynı kuvvetin büyüklüğü ve yönü birbirinden bağımsız değiştirilir. Önceki ölçüm, kesik ok şeklinde tutulabilir. İki deneme eşzamanlı kuvvetler olarak toplanmaz. Hareket elle denetlenir ve puan üretmez.

- Doğuya 5 N kuvveti sabitle. 45° sola iki kez basınca ok kuzeyi gösterir. Doğrultu değişir, ölçekteki değer 5 N kalır.
- İki kez daha dönünce batı yönüne gelirsin. Doğu ve batı aynı doğrultuda zıt yönlerdir. Doğu pozitifken tek eksendeki işaretli değerler +5 ve −5 N, büyüklükler ise 5 N olur. Bu iki çizim kağıtta yan yana karşılaştırılır.
- Büyüklük 0 N olduğunda güncel ok kalkar ve dönüş düğmeleri kapanır. Önceki denemenin ölçümü korunur. Bu, sıfıra keyfî bir yön atamayı önler.

[Model](../../src/learning/forceDial.ts) · [Çizim](../../src/learning/ForceDialFigure.tsx) · [Birim testi](../../tests/force-dial.test.ts) · [Tarayıcı testi](../../tests/e2e/force-dial.spec.ts)

Birim testi sekiz yön ve dokuz büyüklükteki 72 ayarı, zıt yönleri ve çözümdeki işaretleri sınar. Tarayıcı testi gerçek ok ucunu ve gösterge konumunu ölçer. 320 px genişlikte klavye, çevrimdışı açılış, öğrenme kaydı ve XP eşitliği ayrıca denetlenir. Yayın ve kapsam kabulü ayrı izlenir.
