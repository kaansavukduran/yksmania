# TYT-FIZ-16 · Su, ses ve deprem dalgaları

| Ders ve etkileşim | Kopya Kağıdı | Öğrencinin karşılaştırdığı gözlem |
| --- | --- | --- |
| [Su dalgaları](#/lesson?id=su-dalgalari) · Dalga leğeninde iki algılayıcı | [detail-129](#/cheatsheets?topic=detail-129) | Aynı kaynak sıklığında derinliği değiştirir, işaretli tepenin eşit yolu kaç saniyede geçtiğini ve iki komşu tepenin uzaklığını okur. |
| [Ses ve deprem dalgaları](#/lesson?id=ses-deprem-dalgalari) · Ses ve deprem dalgalarının geçiş kaydı | [detail-130](#/cheatsheets?topic=detail-130) | Havanın sıcaklığı ile kaynağın frekansını ayrı ayrı değiştirir. Homojen kayada P ve S varışlarını, ideal sıvıda doğrudan S kaydının yokluğunu inceler. |

**MEB kapsamı.** TTKB 2026 belgesinin fiziksel ve basılı 165. sayfası metin ve görüntü olarak incelendi. 10.3.3.3 suda derinlik ile hız ilişkisinin deney veya simülasyondan okunmasını ister. 10.3.4.1 sesin temel kavramlarını içerir. 10.3.5.1 deprem dalgasını tanımayı ister ve depremde dalga çeşitlerine girilmediğini belirtir. P ve S, uygulamadaki mevcut dersin isteğe bağlı karşılaştırma örneğidir. Sayısal hesap simülasyonda yapılır. Öğrenci ölçüleri deneyden okur. [TTKB 2026, s. 165](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=165)

**Özgün düzenek.** Sabit aralıklı iki algılayıcı arasından geçen, tek bir renge ve küçük üçgene sahip cephe izlenir. Diğer işaretler kararlı dalga dizisinin komşu eş fazlı cepheleridir. Kayıt çubuğu elle ilerler. Tek modelden cephenin konumu, geçen zaman, komşu işaretlerin ölçekli uzaklığı ve metin eşdeğeri hesaplanır. Mevcut su yansıması çizimleri, ses gözlem tabloları ve deprem odağı sahnesi korunur.

**Koşullar ve kaynaklar.**

- Su leğeni uzun dalga ve küçük genlik koşullarındadır. 1 cm ve 4 cm derinliklerde 0,25 ve 0,5 Hz’lik bütün deneyler için derinlik/dalga boyu 1/20’nin altındadır. Sığ suda hız yaklaşık √(g·h), g = 9,81 m/s² alınır. Bu ilişkiyi doğrulayan NOAA metni uzun dalga örneği kullanır. Leğen ve ölçüleri özgündür. [NOAA, sığ suda yayılma](https://www.noaa.gov/jetstream/tsunamis/tsunami-propagation)
- Kuru havada 0 °C için 331 m/s ve 20 °C için 343 m/s kullanılır. 3,43 m aralığında 20 °C’de geçiş 10 ms olur. Bu sıcaklıkta 220 ve 440 Hz aynı mesafeyi aynı sürede geçer. [OpenStax University Physics, sesin yayılma hızı](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound)
- Sismik karşılaştırmada 12 km’lik yolun tamamı seçilen tek ortam içindedir. Katı kaya için örnek P ve S hızları 6 ve 3,5 km/s, sıvıdaki P için 1,5 km/s olarak modellenir. Kayada titreşim P için ilerleme yönüne paralel, S için diktir. İdeal sıvı hacminde doğrudan S dalgasına hız, dalga boyu veya varış değeri verilmez. Yüzey ve dönüşmüş dalgalar modele dahil değildir. [USGS, P ve S dalgalarının hareketi](https://earthquake.usgs.gov/earthquakes/events/1906calif/18april/earthwaves.php) · [Mevcut dersin bilimsel açıklaması](../../src/learning/forge012Physics.ts)

**Denetim.** Dört odaklı birim testi geçti. Ölçek üzerinde komşu cephelerin aralığı, aynı cephenin iki algılayıcı arasındaki uçları, derinlik ve frekans koşulları, geçiş süreleri ve doğrudan S sinyalinin yokluğu sınandı. Chromium yerleşim denetiminde 320, 375 ve 1280 px’de 48’er durumun her birinde sıfır SVG yerleşim sorunu görüldü. Normal ders, çevrimdışı Kopya Kağıdı, klavye ve öğrenme kaydı denetimi sürüm akışındaki tarayıcı testindedir. [Birim testleri](../../tests/wave-gates.test.ts) · [Ders ve kâğıt testi](../../tests/e2e/wave-gates.spec.ts)
