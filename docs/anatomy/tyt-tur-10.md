# TYT-TUR-10 · Kök, gövde ve ekler

[Derste](https://kaansavukduran.github.io/yksmania/#/lesson?id=sozcukte-yapi) **Araçlar ve içindekiler → İçindekiler → Davuldan davulcuya hangi ek götürür?** bölümünü seç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-251) aynı yazılışın iki cümledeki çözümünü karşılaştırır. Bunlar dersin kalıcı adresleridir. Yeni etkinliğin iki yayını ayrı doğrulanır.

## Dayanak

13 Aralık 2026 tarihinde aşağıdaki yerel resmî PDF’lerin ilgili sayfaları metin ve görüntü üzerinden denetlendi.

- [TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=12) fiziksel ve basılı 12. sayfada A.4.15 metne dayalı dil bilgisi çalışmasını kapsar. [17. sayfada](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=17) isimlerin, [27. sayfada](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=27) isim tamlamalarının metindeki işlevleri ele alınır. Kaynak, bu ek dizisini tek tek listelemez. SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.
- [ÖSYM 2026 TYT Türkçe 8](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=5) fiziksel s. 5, basılı s. 3 ve [cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45) fiziksel s. 45’te B, [mevcut ders eşleşmesiyle](../../src/learning/osym/2026-tyt.json#L143) uyumludur. Ölçülen ayrım, bir ismin sonundaki eki cümleye göre iyelik veya belirtme göreviyle yorumlamaktır. SHA-256 `5216b6fa034f6a50258670527f78f636b1d783b0b8530aee23bf7f7384594347`.
- Yapım ile çekim ayrımı [mevcut dersteki](../../src/learning/guides/turkishLanguage.ts#L265) tanımları izler. Orkestra etkinliği özgün bir alıştırmadır. 2027 kapsamı ayrıca denetlenmeli.

## Etkinlik

-cu çalgıdan çalgıcı adını türetir. -lar sahnedeki örnek sayısını ikiye çıkarır. Çoğul eki kesin sayı bildirmez. İyelikte orkestranın adı, belirtmede görüntülenen varlıkların çevresinde kadraj görünür. Kesik çerçeveler çekim eklerini ayırır. Kök veya gövde, şeridin altında gösterilir.

| Yalın | Orkestranın … sahnede. | Duru … görüntüledi. | Yapı |
| --- | --- | --- | --- |
| davul | davulu | davulu | Basit |
| davullar | davulları | davulları | Basit |
| davulcu | davulcusu | davulcuyu | Türemiş |
| davulcular | davulcuları | davulcuları | Türemiş |

[Model testi](../../tests/morpheme-strip.test.ts) 12 durumu ve iki sabit örneği denetler. [Kağıt testi](../../tests/turkish-sheet-figures630.test.ts) eski metin, örnek ve şekillerin korunmasını sınar. [Tarayıcı senaryosu](../../tests/e2e/morpheme-strip.spec.ts) çevrimdışı ders ve kağıtta klavyeyi, 320 px ekranı, büyük yazıyı, erişilebilirlik taramasını ve öğrenme kaydını denetler.
