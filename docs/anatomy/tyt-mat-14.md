# TYT-MAT-14 · Sayı ve kesir problemleri

| Ders | Kopya Kağıdı | Soru |
| --- | --- | --- |
| `sayi-problemleri` | `detail-210` | Kalan fidelerden başlangıcı bul |
| `kesir-problemleri` | `detail-211` | Tam kasalarla siparişi karşıla |

## Aynı kasalar, iki farklı bilinmeyen

Birinci derste iki kasa gönderilmiş ve 20 fide kalmıştır. Öğrenci ilk toplamı değiştirir. Kalan dört kasa ancak her birinde beş fide varsa 20 fide verir. İlk toplam 30’dur.

İkinci derste öğrenci bütünü ve altı kasadan kaçını göndereceğini değiştirir. Hedef 12 fidedir. 24 fidede 3/6, 36 fidede 2/6 gönderilir. 30 fidede kasalar beşer fide taşır. Tek tek fide çıkarmadan 12 fide gönderilemez. 12/30 kesri tanımlıdır. Burada engel tam kasa şartıdır.

Her çizimde okla işaretlenen kasalar gidenleri, kareyle işaretlenenler kalanları gösterir. Her saksı bir fidedir. Deneylerde 12, 18, 24, 30 veya 36 fide altı kasaya eşit paylaştırılır. Örneklerdeki kasa sayıları ve bitkiler aynı tam sayı hesabından türetilir. Her derste yeni bir deneme, kağıtlarda da sabit bir çözüm bulunur.

## Önceki içerik ve kapsam

011 laboratuvarındaki oturma düzeni ve ardışık harcama, 017 ve 018 kaynaklarındaki sayım ve kesrin dayandığı miktar örnekleri korunur. Yeni dersler aynı siparişte payın neden değiştiğini ve kalan miktardan ilk toplamı geri kurmayı birlikte ele alır.

[TTKB 2026 YKS konu ve kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) fiziksel ve basılı s. 128. 9.3.5.1 oran problemlerini, 9.3.5.2 sayı ve kesir problemlerinde sözel, cebirsel, grafiksel ve sayısal gösterimleri kapsar. Fide örnekleri özgündür. Bu ek, tüm problem türlerinin veya kaynak arşivinin tamamlandığı anlamına gelmez.

## Denetim

- `tests/seed-trays.test.ts` 35 dağılımda SVG üzerindeki saksıları ve kasa etiketlerini sayar. Altı kasaya eşit dağılım, tam kasa sınırı, tek çözüm ve ders ile kağıt ilişkilerini karşılaştırır.
- `tests/e2e/seed-trays.spec.ts` dar ekranda iki dersin çevrimdışı klavye akışlarını, çizimle aynı anda değişen sayıları ve açıklamayı, kağıtların yeniden açılışını, erişilebilirliği ve XP ile öğrenme kaydının korunmasını sınar.
