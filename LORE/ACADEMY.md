# Absürd Akademi

ÖSYM Mania tek öğrenci kaydını kullanır. Hikâye bölümleri Bugün, Konu Anlatımı, Kopya Kağıtları, Sınavlar ve videolarla birlikte açılır. Hikâye, öğrenci için isteğe bağlıdır. Aion hareketi mevcut tercih ve sistemin azaltılmış hareket ayarına uyar.

## Yapı ve kayıt

İlk üç bölüm özgün uyarlama. BİYO-KAOS `fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1` bölüm 05 ve Absürd Akademi `03a3bffe6914eb650af1a8b9c175aa5b3b108f7d` TYT Biyoloji 05, Türkçe 08 ve Temel İnşa 01 yaratıcı referanslardır. Bölüm haritasında aynı depodaki `public/art/hero_cover.webp` yerel olarak paketlenir. Pilotlar bütün kaynak bölümlerini kapsamaz. Osmoz ve polinom grafikleri klasik dersle aynı modelden üretilir. [BİYO-KAOS](https://github.com/kaansavukduran/biyoloji/tree/fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1) · [Absürd Akademi](https://github.com/kaansavukduran/yksmaniaabsurd/tree/03a3bffe6914eb650af1a8b9c175aa5b3b108f7d)

- `academy:<bölüm>` kayıtları IndexedDB içindeki mevcut `explorations` alanındadır. Bölüm geçişi kalıcı yazım onayıyla görünür. Hikâyeyi yeniden oynatma eski tamamlanmayı korur. Soru denemeleri öğretim amaçlıdır. Ustalık için klasik bağımsız alıştırma kullanılır.
- Eski Absürd Akademi v1 dışa aktarımı önizlenip onaylanır. Tanınan 114 bölüm kimliğinden geçerli tarihler `academy-legacy:<bölüm>` olarak eklenebilir. Eski ve yeni bölüm ilerlemesi ayrı tutulur. Kaydedilmiş arşiv girdileri tekrar içe almada korunur. Klasik notlar, ayarlar, puanlar, sınavlar ve tekrarlar aynı kalır.
- `tests/e2e/academy.spec.ts` normal rota, etkileşimli figürler, metin kanıtı, klavye, 320 px ve büyük yazı, çevrimdışı kayıt ve yedek arşivlemeyi kapsar. Pages kabulü ayrıca 302 bölümün üretim yolunda çevrimdışı açılıp bitmesini sınar.
- Klasik katalogda 313 TYT ve 197 AYT Sayısal başlık var. Temel İnşa 25 ayrı giriş. Hikâye kapsamına yalnız baştan sona oynanıp denetlenen bölümü yaz. Klasik dersin, prototip başlık eşleşmesinin ve bir PDF'nin tam aktarım kanıtının kendi kayıtları vardır.

## Sıradaki içerik

TAR01–02 ile dört görev tarih yöntemine, ilk yerleşimlere, Roma kronolojisine ve Orhun yazıtlarına bağlandı. TAR03–04 ile Hicret, farklı kabul süreçleri, Selçuklular ve Osmanlı kurumları altı yeni göreve bağlandı. TAR05–06 ile 1453, merkez teşkilatı, vakıf, diplomasi ve matbaa beş yeni göreve bağlandı. TAR07–08 ile reform belgeleri, denge siyaseti, dış borçlanma, Balkan savaşları ve kongre kararları beş yeni göreve bağlandı. TAR09–10 ile eğitim inkılabı, Montrö, 1929 bunalımı ve Birleşmiş Milletler dört göreve bağlandı. TYT Tarih 24/24 konu bağına ulaştı. COĞ01–02 ile havza, coğrafya tarihi, Güneş açısı, koordinat, yerel saat ve ölçek altı göreve bağlandı. COĞ03–04 ile atmosfer, sıcaklık, basınç, nem, iklim tipi ve Türkiye’nin iklimi altı göreve bağlandı. COĞ05 levhalar, deprem odağı, kayaçlar ve faylar için dört görev aldı. COĞ06 ile akarsu, karst, buzul, kıyı ve Türkiye yer şekilleri altı göreve bağlandı. COĞ07 ile su bütçesi, havza, toprak ve doğal bitki örtüsü altı göreve bağlandı. COĞ08 ile yerleşme, nüfus payı, yoğunluk, nüfus piramidi ve ortanca yaş altı göreve bağlandı. COĞ09–10 ile göç, ekonomik faaliyet, bölge, ulaşım, çevre ve risk altı göreve bağlandı. TYT Coğrafya 40/40 konu bağına ulaştı. Sırada FEL01–02 ile felsefi soru, argüman, örtük öncül, varlık ve bilgi var.

Temel İnşa ile TYT Matematik, Geometri, Fizik, Kimya, Biyoloji ve Türkçe'nin klasik konu bağları uygulama kapsamı tablosunda yer alır. Tarih ardından Coğrafya, Felsefe, Din Kültürü ve AYT Sayısal sıradadır. Yeni bölümün kaynak sürümünü, görsel verisini, bağımsız sorusunu, öğrenci akışını ve yayın SHA’sını kaydet.

- [Bölüm dizini ve müfredat dayanakları](../docs/ACADEMY_BOLUMLERI.md)
- [Konu kapsamı ve hikâye bağları](../docs/KONU_KAPSAMI.md) `node scripts/export-theory-coverage.mjs` ile koddan üretilir.
