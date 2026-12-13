# TYT-FIZ-09 · Hâl değişimi ve genleşme

| Ders | Kopya Kağıdı | Atölye |
| --- | --- | --- |
| [Hâl değişimi](#/lesson?id=hal-degisimi) | [İki buz örneği](#/cheatsheets?topic=detail-121) | İki buz örneğinin ısınma eğrisi |
| [Genleşme](#/lesson?id=genlesme) | [Termostat](#/cheatsheets?topic=detail-120) | Çift metal şeritle ısıtıcıyı denetle |

2026 MEB TTKB kapsam belgesinin basılı ve fiziksel 160–161. sayfaları metin ve sayfa görüntüsüyle doğrulandı. 9.5.2.1 saf maddenin hâl değişimi için gereken ısının değişkenlerini deney veya simülasyonla karşılaştırmayı, 9.5.5.1 ise genleşme ve büzülmenin günlük yaşamdaki etkilerini yorumlamayı içerir. Öğrenci görsel ve tabloyu okur. Deneyin sayısal hesabı ölçü üretmek için içeride yapılır. [MEB TTKB 2026, s. 160–161](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=160)

Hâl değişimi dersindeki mevcut beş evreli enerji grafiği ve tek numune laboratuvarının yanında iki eş güçlü ısıtıcı aynı deney saatinde izlenir. Başlangıçta 1 atm’de iki saf buz örneği 0 °C'dir. Her örneğe sabit 167 W aktarılır. Isı kaybı ve kapların ısı sığası ihmal edilir. Erime ısısı 334 J/g, sıvı suyun öz ısısı 4,18 J/(g·°C) alınır. 10 g örnekte erime 20 s, 20 g örnekte 40 s sürer. Deney 42. saniyede biter. Her iki örnek de kaynama sıcaklığının altındadır.

Çalışma elle başlar. Oynatma seçildiğinde grafik, tablo ve faz açıklaması aynı geçen zamanı kullanır. Hız açıkça 4× gösterilir. Sekme gizlenince oynatma durur. Kopya Kağıdı'nda 30. saniye incelenir.

Genleşme dersinde mevcut alan, delik ve çubuk örnekleri korunur. Yeni deney ütünün mekanik termostatında birbirine bağlı iki metalin farklı uzamasını gösterir. Sıcakken dış katman daha uzun olur ve sabit kontak ile uç arasında boşluk açılır. İki durum şematiktir. Bükülme görünürlük için büyütülür. Komşu iki katmanın sıcakken hem ayrı ayrı uzaması hem uçta doğru yöne eğilmesi gerçek yay koordinatlarıyla sınanır.

Dört birim testi geçti. 43 simülasyon saniyesinde iki örneğin enerji ve kütle korunumu, çizim noktaları, 30/60/120 Hz ve geciken karelerde saat, metal yay uzunlukları ve kontak açıklığı denetlendi. Bağımsız Chromium yerleşim denetimi 320, 375 ve 1280 px’de 45’er çizim durumunda sıfır sorun buldu. Normal ders ve çevrimdışı kağıt testleri `tests/e2e/heat-bench.spec.ts` dosyasındadır. Canlı ve çevrimdışı kabul sonuçları sürümde kaydedilir.
