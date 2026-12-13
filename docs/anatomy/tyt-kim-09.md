# TYT-KIM-09 · Temel kimya kanunları

| Ders | Konu | Atölye |
| --- | --- | --- |
| `kutle-korunumu-sabit-oran` | `detail-168` | Kapalı kapta dört molekül nasıl altı olur? |

## Sızdırmaz kapta sayım

Kapta dört H₂O₂ molekülüyle başlanır. Öğrenci bir tepkime durumu ve sayacağı tanecik türünü seçer. Her işaret, çizimdeki bir molekülün çevresine çerçeve veya bir atomun çevresine halka ekler. Son işaret geri alınabilir. Aynı kap üç durumda çizilir. İki molekül ayrıştığında öğrenci oluşan ürünlerin yanına artan iki H₂O₂ molekülünü de ekler. O₂ kabın içinde kalır.

| Durum | H₂O₂ | H₂O | O₂ | Molekül | H atomu | O atomu | Çizili maddelerin kütlesi |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Başlangıç | 4 | 0 | 0 | 4 | 8 | 8 | 136 u |
| İki H₂O₂ ayrıştı | 2 | 2 | 1 | 5 | 8 | 8 | 136 u |
| Dört H₂O₂ ayrıştı | 0 | 4 | 2 | 6 | 8 | 8 | 136 u |

Suyun H–O–H çizimi açılıdır. Peroksitte iki O tek bağla, moleküler oksijende iki O çift bağla gösterilir. Peroksit şekli üç boyutlu bağ düzeninin şematik izdüşümüdür. Her durum tepkimenin bilançosunu gösterir. Çözünmüş gaz miktarı, faz hacimleri, gerçekleşme süresi ve ara basamaklar için gösterge kullanılmaz. Kütleler H ≈ 1 u ve O ≈ 16 u varsayımına dayanır. Kopya Kağıdı aynı yapı verilerinden üç sayım üretir.

## Kaynak ve kapsam

TTKB 2026 YKS, fiziksel s. 189, 10.1.1.1(a) kütlenin korunumu, sabit oranlar ve katlı oranlar ile ilgili hesaplamaları kapsar. Bu atölye kütlenin korunumu üzerine kuruludur. [TTKB, s. 189](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=189)

OpenStax Chemistry 2e §12.2, hidrojen peroksidin su ve oksijen gazına ayrışmasını 2 H₂O₂ → 2 H₂O + O₂ ile verir. §4.1, dengelenmiş eşitlikte atom tür ve sayılarının eşitliğini açıklar. Şematik kap, molekül konumları ve sayım etkinliği bu ders için çizilmiştir. [Tepkime](https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates) · [Atomların korunumu](https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations)

## Doğrulama

`tests/sealed-vial.test.ts` tüm molekül ve atom sayılarını, bağ değerliklerini, suyun açılı çizimini, yaklaşık kütle toplamını ve statik kâğıdı sınar. `tests/e2e/sealed-vial.spec.ts` 320 px çevrimdışı ders ve kopya kâğıdı rotalarında sayım, durum değişimi, geri alma, şekil yerleşimi, erişilebilirlik ve öğrenci kayıtlarını denetler.
