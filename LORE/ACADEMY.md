# Absürd Akademi

ÖSYM Mania tek öğrenci kaydını kullanır. Hikâye bölümleri Bugün, Konu Anlatımı, Kopya Kağıtları, Sınavlar ve videolarla birlikte açılır. Hikâye, öğrenci için isteğe bağlıdır. Aion hareketi mevcut tercih ve sistemin azaltılmış hareket ayarına uyar.

| Bölüm | Kazanım | Klasik ders |
| --- | --- | --- |
| Kantin Tostunun Hücre Krizi | Başlangıçtaki osmoz yönü ve hayvan hücresi hacmi | `hucre-zarinda-madde-alisverisleri` |
| Fotokopi Faciası | Metindeki kanıtı seçerek çıkarım yapma | `paragraf` |
| Kalan Kaçakçısı | İki farklı kökteki değerlerden polinom kalanını kurma | `ayt-polinomlar` |
| Parantez İsyanı | İşlem önceliği ve aynı öncelikte soldan sağa işlem | `temel-mat-islem-onceligi` |
| Bodrumun Eksi Katı | Negatif sayıyı çıkarırken sayı doğrusunda yön | `temel-mat-negatif-sayilar` |
| Kesir Terazisi | Eşit parça büyüklüğü ve ortak payda | `temel-mat-kesirler` |

İlk üç bölüm özgün uyarlama. BİYO-KAOS `fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1` bölüm 05 ve Absürd Akademi `03a3bffe6914eb650af1a8b9c175aa5b3b108f7d` TYT Biyoloji 05, Türkçe 08 ve Temel İnşa 01 yaratıcı referanslardır. Bölüm haritasında aynı depodaki `public/art/hero_cover.webp` yerel olarak paketlenir. Pilotlar bütün kaynak bölümlerini kapsamaz. Osmoz ve polinom grafikleri klasik dersle aynı modelden üretilir. [BİYO-KAOS](https://github.com/kaansavukduran/biyoloji/tree/fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1) · [Absürd Akademi](https://github.com/kaansavukduran/yksmaniaabsurd/tree/03a3bffe6914eb650af1a8b9c175aa5b3b108f7d)

- `academy:<bölüm>` kayıtları IndexedDB içindeki mevcut `explorations` alanındadır. Bölüm geçişi kalıcı yazım onayıyla görünür. Hikâyeyi yeniden oynatma eski tamamlanmayı korur. Soru denemeleri öğretim amaçlıdır. Ustalık için klasik bağımsız alıştırma kullanılır.
- Eski Absürd Akademi v1 dışa aktarımı önizlenip onaylanır. Tanınan 114 bölüm kimliğinden geçerli tarihler `academy-legacy:<bölüm>` olarak eklenebilir. Eski ve yeni bölüm ilerlemesi ayrı tutulur. Kaydedilmiş arşiv girdileri tekrar içe almada korunur. Klasik notlar, ayarlar, puanlar, sınavlar ve tekrarlar aynı kalır.
- `tests/e2e/academy.spec.ts` normal rota, iki etkileşimli figür, metin kanıtı, klavye, 320 px/büyük yazı, çevrimdışı kayıt ve yedek arşivlemeyi kapsar. Pages kabulü ayrıca altı bölümün üretim yolunda çevrimdışı açılıp bitmesini sınar.
- Klasik katalogda 313 TYT ve 197 AYT Sayısal başlık var. Temel İnşa 25 ayrı giriş. Hikâye kapsamına yalnız baştan sona oynanıp denetlenen bölümü yaz. Klasik dersin, prototype başlık eşleşmesinin ve bir PDF'nin tam aktarım kanıtının kendi kayıtları vardır.

## Sıradaki içerik

Prototip `fnd-01` işlem önceliği, negatif sayılar ve kesirler için üç ön derse bağlandı. Önce `fnd-02` içindeki ondalık−yüzde ve üs−kök ilişkilerine geç. Ardından TYT Matematik/Geometri, Fen, Türkçe/Sosyal ve AYT Sayısal paketlerini izle. Bir konuya yeni bölüm eklerken kaynak sürümünü, gerçek öğrenci rotasını, görsel veriyi, bağımsız cevabı ve yayını birlikte kaydet.

[Çalışma planı ve hikâye bağları](../docs/KONU_KAPSAMI.md) koddan üretilir. `node scripts/export-theory-coverage.mjs` ile güncelle.
