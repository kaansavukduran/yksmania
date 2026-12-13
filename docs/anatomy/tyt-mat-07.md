# TYT-MAT-07 · Terazide kutuyu yalnız bırak

[Birinci Dereceden Denklemler](https://kaansavukduran.github.io/yksmania/#/lesson?id=birinci-dereceden-denklemler) dersinde **Araçlar ve içindekiler → Terazide kutuyu yalnız bırak**. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-203) kesirli örneğin dört ölçümünü gösterir.

[TTKB 2026 YKS, fiziksel ve basılı s. 127](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127), 9.3.3.2 (a). Sayfanın metni ve görüntüsü karşılaştırıldı. Bu örnekler tek bilinmeyenli doğrusal denklem çözümüne yönelik özgün alıştırmalardır.

## Var olan öğretim ve uygulama

[Temel İnşa](../../src/learning/foundations/mathFoundations.ts) kutu örneğini, [ders çizimi](../../src/learning/sectionFigures/mathFiguresLinear.ts) 3x + 6 = 24 çözüm sırasını gösterir. [036 laboratuvarı](../../src/learning/LinearEquationsSource036Lab.tsx) katsayıları ve deneme değerini seçtirir. [Ağırlık aktarımı](../../src/learning/rulerAndBalance.ts) bir ağırlığın bir kefeden ötekine taşınmasını inceler. Bu dört ilişki korunur.

Yeni sahnede öğrenci hem yükü hem de hangi kefeden alacağını seçer. [036 modeli](../../src/learning/linearEquationsSource036Model.ts) ilk çözümü kesir olarak belirler. Her adımda aynı kutu kütlesiyle iki tarafı karşılaştırır. Tek kefeden yük kaldırmak kutunun kütlesini değiştirmez. Öğrenci aynı yükü diğer kefeden de alarak veya son işlemi geri alarak dengeyi kurar. Eğim yalnız yönü gösterir. Açısı fiziksel bir ölçüm değildir.

| Başlangıç | İşlem | Gözlem |
|---|---|---|
| 3x + 2 = x + 10 | Yalnız soldan bir kutu al | 2x + 2 < x + 10. Sağ kefe aşağı iner. |
| Aynı terazi | Sağdan da bir kutu al, iki kefeden 2 g çıkar ve iki eşit paya ayır | x = 4 iken başlangıçta iki taraf 14 g gelir. |
| 4x + 1 = x + 7 | Önce 1 g, sonra bir kutu çıkar, üç eşit paya ayır | 3x = 6, dolayısıyla x = 2. İlk toplamlar 9 g. |
| 3x + 2 = x + 9 | Kutuları ve sabit gramları ayır | 2x = 7. Bir kutu 7/2 g. Yarım ağırlık, 1 g ağırlığın yarısı genişliktedir. |

[Model testi](../../tests/pan-balance.test.ts) 3 başlangıç × 2 işlem sırası × 3 ilk seçim × 3 ikinci seçim ile 54 yolu tarar. [Çevrimdışı kabul](../../tests/e2e/pan-balance.spec.ts) klavyeyi, iki yönde eğimi, geri almayı, kesirli sonucu, azaltılmış hareketi, kağıdı ve öğrenme kayıtlarını denetler.

Sahne yalnız pozitif kutu kütleleriyle çalışır. Eşitsizlik çözümünü, özdeşlik ve çelişkiyi ya da tüm kaynakların tamlığını ölçmez. Her iki web yayınının doğrulaması ayrıdır.
