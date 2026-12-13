# TYT-FIZ-15 · Yayda tepe ve boyalı halkanın hızı

[Tepe geçerken işaretli nokta neden durur?](https://kaansavukduran.github.io/yksmania/#/lesson?id=yay-dalgalari) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-128)

[Ünite sırası](../ANATOMY_UNITELER.md) ve [ders çizelgesi](calisma-konulari.csv) bu başlığı iki dersle ilişkilendirir. Bu çalışma Yay dalgaları dersine eklendi. [Dalgalara giriş](../../src/learning/sectionFigures/physicsFiguresWaves.ts) içindeki çeyrek periyot gözlemi korunur. Yeni deneyde aynı başlangıç biçiminin iki ilerleme yönü ve iki genliği karşılaştırılır.

Yansımasız ideal enine dalgada 120 cm dalga boyu ve 4 s periyot sabittir. Tepe konumu sağa giderken 30 + 30t cm, sola giderken 150 − 30t cm. Bu iki tepe ilk karede bir dalga boyu aralıklıdır. Halkanın yatay konumu 60 cm. Düşey uzanımı sağa ilerlemede A sin(πt/2), sola ilerlemede bunun ters işaretlisidir. Düşey hız bu uzanımın zamana göre türevidir. Cetvel cm ölçeğindedir, düşey hareket büyütülür ve okların boyu hız büyüklüğünü kodlamaz. Öğrenci her yarım saniyeyi elle seçer. Kağıt 0 ve 1 saniyedeki konumları karşılaştırır.

[MEB TTKB 2026 YKS Fizik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=164) fiziksel s. 164 metin ve çizelgesi incelendi. 10.3.1.1, 10.3.1.2 ile 10.3.2.1 kapsamındaki periyodik yay dalgası, titreşim doğrultusu ve hız gözlemi için özgün örnek. Öğrenciden türev veya dalga hızı hesabı istenmez. 21.896.317 baytlık PDF’nin SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Birim testi](../../tests/crest-tracker.test.ts) 36 durumda SVG üzerindeki tepe ve halkayı okuyup düşey hızı bağımsız sonlu farkla denetler. [Tarayıcı testi](../../tests/e2e/crest-tracker.spec.ts) yön ve genlik değişimini, klavyeyi, geri adımı, dar ekranı, çevrimdışı kağıdı ve öğrenme kayıtlarını denetler. Yayın sonucu ayrıca izlenir.
