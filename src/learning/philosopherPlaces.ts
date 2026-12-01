import type { WorkedExample } from "./guides/types";

export const philosopherMapTitle = "Felsefecilerin çalışma yerlerini haritada izle";

export const philosopherPlaces = [
  { person: "Hilmi Ziya Ülken", city: "İstanbul", lon: 28.98, lat: 41.01, map: "Türkiye", when: "1933", work: "İstanbul Üniversitesi’nde Türk medeniyeti alanında doçentliğe atandı." },
  { person: "Hilmi Ziya Ülken", city: "Ankara", lon: 32.85, lat: 39.93, map: "Türkiye", when: "1949", work: "Ankara Üniversitesi İlâhiyat Fakültesi’nde mantık ve sistematik felsefe dersleri verdi." },
  { person: "Nurettin Topçu", city: "Paris", lon: 2.35, lat: 48.86, map: "Dünya", when: "1934", work: "Ahlak felsefesi üzerine hazırladığı doktora tezini Sorbonne’da savundu." },
  { person: "Henri Bergson", city: "Paris", lon: 2.35, lat: 48.86, map: "Dünya", when: "1904–1921", work: "Collège de France’ta Modern Felsefe kürsüsünü üstlendi." },
  { person: "Seyla Benhabib", city: "New Haven", lon: -72.93, lat: 41.31, map: "Dünya", when: "2002–2008", work: "Yale Üniversitesi’nde Etik, Siyaset ve Ekonomi programını yönetti." },
] as const;

export const philosopherPlaceExample: WorkedExample = {
  title: "Aynı şehirde farklı çalışma dönemleri",
  prompt: "Nurettin Topçu ve Henri Bergson için haritada aynı kent işaretleniyor. Tarih ve çalışma sütunlarını okuyunca hangi farkı görürsün?",
  strategy: "İki kaydın şehir, tarih ve çalışma bilgilerini ayrı karşılaştır.",
  steps: [
    { label: "Şehri bul", explanation: "Dünya haritasında iki kayıt da Paris’i gösterir.", figureTitle: philosopherMapTitle },
    { label: "Tarih ve çalışmayı karşılaştır", explanation: "Topçu 1934’te bir doktora tezi savundu. Bergson 1904–1921’de bir felsefe kürsüsünde ders verdi." },
  ],
  answer: "Şehir ortak. Bir kayıt tez savunmasını, öteki daha erken bir öğretim dönemini gösterir.",
  check: "Ülken’in iki Türkiye kaydına bak. Bu kez düşünür aynı kalırken kent ve çalışma değişiyor.",
  pitfall: "Bir kentin ortak olmasından aynı kurumda birlikte çalıştıkları sonucunu çıkarma.",
};
