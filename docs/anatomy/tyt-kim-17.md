# TYT-KIM-17 · Hazır gıda etiketindeki katkılar

| Ders | Konu | Atölye |
| --- | --- | --- |
| `polimer-gida-ilac-yag` | `detail-193` | Elma dolgusunun etiketindeki üç kod ne işe yarar? |

## Etiketten karşılaştırmaya

Öğrenci temsili bir elma dolgusunun bileşen satırını seçer ve seçtiği katkının eklendiği örnekle eklenmediği örneği karşılaştırır. Her çift kendi içinde aynı koşulları kullanır. Örneğe uygun işlev seçildiğinde etiketteki işlev sınıfı açılır. Farklı bir seçim, öğrenciyi iki işlevin hangi göstergelerle sınanabileceğine yönlendirir.

| Seçilen satır | Bileşen eklendi | Bileşen eklenmedi | Bu üründeki işlev |
| --- | --- | --- | --- |
| E 440 · Pektin | 28 mm yayılma çapı | 46 mm yayılma çapı | Jelleştirici |
| E 330 · Sitrik asit | pH 3,2 | pH 3,8 | Asitlik düzenleyici |
| E 300 · Askorbik asit | 8 bölgenin 2’si esmer | 8 bölgenin 6’sı esmer | Antioksidan |

Ürün, çizimler ve sayısal karşılaştırmalar ders için tasarlanmıştır. Pektin kartında uygun şeker ve asit koşulları varsayılır. Askorbik asit kartında çizgili koyu alanlar esmerleşen gözlem bölgeleridir. Kod bir maddenin kimliğini bildirir. Şekiller seçilen örnekteki işlevi gösterir. Günlük alım, sağlık etkisi, raf ömrü ve ürün üretim formülü için veri sunulmaz. Üç çalışılmış karşılaştırma Kopya Kağıdı’nda aynı kayıtlardan basılır.

## Kaynaklar

TTKB 2026 YKS, fiziksel s. 193, 10.4.2.1(ç) günlük tüketim maddelerinin katkı içeriği ve katkı kodlarının okunmasını kapsar. [TTKB, s. 193](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=193)

Birleşik Krallık Food Standards Agency, E 440 için pektinleri, E 330 için sitrik asidi, E 300 için askorbik asidi listeler. Avrupa Birliği'nin 1333/2008 sayılı gıda katkı maddeleri tüzüğü Ek I, antioksidan, asitlik düzenleyici ve jelleştiricilerin teknolojik işlevlerini tanımlar. [FSA, katkılar ve E kodları](https://www.food.gov.uk/business-guidance/approved-additives-and-e-numbers) · [AB 1333/2008, Ek I](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32008R1333)

ABD Ulusal Evde Gıda Koruma Merkezi, meyve jellerinde pektin, asit ve şeker dengesini ve meyvelerin renginin korunmasında askorbik asidin kullanımını açıklar. [Jel yapısı](https://nchfp.uga.edu/how/make-jam-jelly/jams-jellies-general-information/jellied-product-ingredients/) · [Meyve rengi](https://nchfp.uga.edu/how/can/general-information/ensuring-high-quality-canned-foods/)

## Doğrulama

`tests/apple-label.test.ts` kodları, üç karşılaştırmanın sayısal verilerini, dokuz yorum seçimini ve kağıttaki çizimleri sınar. `tests/e2e/apple-label.spec.ts` 320 px çevrimdışı ders ve kopya kâğıdı rotalarında klavye ile seçim, geri bildirim, çizim yerleşimi, erişilebilirlik ve öğrenci kayıtlarını denetler.
