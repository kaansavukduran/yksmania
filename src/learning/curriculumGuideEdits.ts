import type { CurriculumGuideEdit } from "./curriculumGuideView";
import { slitExtraScope, slitNumericalExampleTitle, slitObservationExample } from "./slitObservation";
import { dopplerExtraScope, dopplerNumericalExamples, dopplerObservationExample } from "./dopplerObservation";
import { currentDirectionsExample, currentExtraScope, currentNumericalExamples } from "./currentDirections";

import { transformerExtraScope, transformerNumericalExamples, transformerObservationExample } from "./transformerObservation";

import { circuitElementsExample } from "./circuitElements";
import { resonanceObservationExample } from "./resonanceObservation";
import { rationalizationScope } from "./limitConditions";
import { mitochondrionStructureTitle } from "./mitochondrionStructureEvidence";

// Reviewed display changes keyed to the preserved lesson catalogue.
export const curriculumGuideEdits: Readonly<Record<string, CurriculumGuideEdit | undefined>> = {
  "ayt-gercek-gaz-faz": {
    sections: {
      updates: {
        "Üçlü nokta tek bir T ve P çifti": {
          paragraphs: [
            "Saf bir maddenin katı, sıvı ve buharının dengede bulunabildiği özel T, P çiftine üçlü nokta denir. Üç çizginin buluşması üç ayrı sıcaklık değerini anlatmaz. Bu noktada her fazdan eşit miktar bulunması da zorunlu değildir.",
            "NIST verisinde CO₂’nin üçlü noktası yaklaşık 216,58 K (−56,6 °C) ve 5,185 bar (5,12 atm) değerlerindedir. 1 atm bunun altında olduğundan uygun sabit basınçta ısıtma yolu sıvı bölgesine girmez.",
          ],
        },
      },
    },
  },
  "ayt-limit-sureklilik": {
    examples: { updates: { "Eşlenik": { scopeNote: rationalizationScope } } },
  },
  transformatorler: {
    examples: {
      additions: [{ index: 0, item: transformerObservationExample }],
      updates: Object.fromEntries(transformerNumericalExamples.map((title) => [title, { scopeNote: transformerExtraScope }])),
    },
  },
  "alternatif-akim": {
    examples: {
      additions: [{ index: 0, item: currentDirectionsExample }, { index: 1, item: circuitElementsExample }, { index: 2, item: resonanceObservationExample }],
      updates: Object.fromEntries(currentNumericalExamples.map((title) => [title, { scopeNote: currentExtraScope }])),
    },
  },
  "doppler-etkisi": {
    examples: {
      additions: [{ index: 0, item: dopplerObservationExample }],
      updates: Object.fromEntries(dopplerNumericalExamples.map((title) => [title, { scopeNote: dopplerExtraScope }])),
    },
  },
  "isik-teorileri": {
    examples: {
      additions: [{ index: 0, item: slitObservationExample }],
      updates: { [slitNumericalExampleTitle]: { scopeNote: slitExtraScope } },
    },
  },
  "proteinler": {
    "sections": {
      "updates": {
        "Peptit bağını doğru say": {
          "figureTitle": "Peptit bağını doğru say"
        },
        "Denatürasyon, tüm bağların kesilmesi değildir": {
          "figureTitle": "Denatürasyon, tüm bağların kesilmesi değildir"
        }
      }
    },
    "examples": {
      "additions": [
        {
          "index": 6,
          "item": {
            "title": "Dokuz amino asidi bir ve üç zincirde karşılaştır",
            "prompt": "Aynı dokuz amino asit, önce bir açık zincir, sonra üç ayrı açık zincir hâlinde düşünülüyor. İki düzende kaç peptit bağı vardır?",
            "strategy": "Her açık zincirde bağ sayısı, birim sayısından bir eksiktir.",
            "steps": [
              {
                "label": "Bir zinciri say",
                "expression": "9 − 1 = 8",
                "explanation": "Şeklin ilk adımında dokuz birimi tek sırada gör. Bağlar komşu iki birimi birleştirir.",
                "figureTitle": "Peptit bağını doğru say"
              },
              {
                "label": "Üç ayrı zinciri say",
                "expression": "9 − 3 = 6",
                "explanation": "Şekilde üçüncü adıma geç. Zincirler arasında peptit bağı yoktur. Her zincir için bir eksilt."
              }
            ],
            "answer": "Tek açık zincirde 8, üç açık zincirde toplam 6 peptit bağı.",
            "check": "Üç üçlü zincirin her birinde 2 bağ var. Toplam 2 + 2 + 2 = 6.",
            "pitfall": "Ayrı zincirleri yan yana gördüğünde aralarına yeni bağ ekleme."
          }
        }
      ]
    }
  },
  "enzimler": {
    "sections": {
      "updates": {
        "Özgüllük ve çevrim": {
          "figureTitle": "Özgüllük ve çevrim"
        },
        "Enerji grafiğinde başlangıç, tepe ve ürünü ayrı oku": {
          "figureTitle": "Enerji grafiğinde başlangıç, tepe ve ürünü ayrı oku"
        }
      }
    },
    "examples": {
      "updates": {
        "Enerji düzeylerini engel verisinden kur": {
          "steps": [
            {
              "label": "1. adım",
              "explanation": "Enzimsiz tepe 20+80=100. Geri başlangıç ürün olduğundan ürün 100−55=45 kJ/mol.",
              "figureTitle": "İki enerji yolunun ölçülerini karşılaştır"
            },
            {
              "label": "2. adım",
              "explanation": "Enzimli tepe 20+35=55. Ürün düzeyi 45 olarak korunur."
            },
            {
              "label": "3. adım",
              "explanation": "Enzimli geri engel 55−45=10. İki yönde engel azalması 45, net fark 45−20=+25’tir."
            }
          ],
          "answer": "Ürün 45, tepeler 100 ve 55, enzimli geri engel 10 kJ/mol."
        }
      }
    }
  },
  "vitaminler": {
    "sections": {
      "updates": {
        "İki çözünürlük grubunu ayrı tut": {
          "figureTitle": "İki çözünürlük grubunu ayrı tut"
        }
      }
    },
    "examples": {
      "updates": {
        "İki özellikten anonim vitaminleri tanı": {
          "prompt": "U, V, W ayrı ayrı A, C, K vitaminlerinden biri. Üçü birbirinden farklıdır; A, C, K birer kez kullanılır. U ve W yağda, V suda çözünüyor. V kolajen yapımını, W bazı pıhtılaşma proteinlerinin işlevini destekliyor. Hangi vitamin hangisidir; U mineral sayılır mı?",
          "steps": [
            {
              "label": "1. adım",
              "explanation": "Kolajen katkısı ve su grubu V=C ile uyumludur. Pıhtılaşma ve yağ grubu W=K.",
              "figureTitle": "İki çözünürlük grubunu ayrı tut"
            },
            {
              "label": "2. adım",
              "explanation": "A, C, K birer kez kullanılacağı için U=A kalır; yağda çözünme koşulu da sağlanır."
            },
            {
              "label": "3. adım",
              "explanation": "U organik vitamindir; düzenleyici görev veya yağda çözünme onu mineral yapmaz."
            }
          ],
          "pitfall": "Yalnız çözünürlük U ile W’yi ayıramaz; görev sütunu da gerekir."
        }
      }
    }
  },
  "nukleik-asitler": {
    "sections": {
      "updates": {
        "Üç parçayı birleştir: baz, şeker, fosfat": {
          "figureTitle": "Üç parçayı birleştir: baz, şeker, fosfat"
        }
      }
    },
    "examples": {
      "updates": {
        "A bazını koru, bütünü yeniden adlandır": {
          "steps": [
            {
              "label": "Ortaklar",
              "explanation": "Adenin bazı ve fosfat grubu korunur."
            },
            {
              "label": "Ayırıcı parça",
              "explanation": "Pentoz değişir: deoksiriboz DNA, riboz RNA nükleotidini tanımlar.",
              "figureTitle": "Bazları iki farklı ölçütle sınıflandır"
            },
            {
              "label": "Bütün",
              "explanation": "Baz ortak olsa da üç parçalı bütün aynı değildir; adenin deoksiribonükleotidinden adenin ribonükleotidine geçilir."
            }
          ]
        }
      }
    }
  },
  "ayt-fotosentez-genel": {
    "examples": {
      "updates": {
        "İki heksoz eşdeğerini ölçekle": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        },
        "Foton enerjisi kıyası": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        },
        "Brüt ile net O₂": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        }
      },
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Fotosentezde açığa çıkan oksijenin kaynağını bul",
            "prompt": "Bitki ışıkta oksijen çıkarırken hem sudan hem karbondioksitten yararlanır. Açığa çıkan oksijen gazının kaynağı hangisidir?",
            "strategy": "Şemada su okunu ve hangi bölümden oksijen oku çıktığını izle.",
            "steps": [
              {
                "label": "Suyun yerini bul",
                "explanation": "Su, ışığa bağlı tepkimelerin gerçekleştiği tilakoitte parçalanır. Bu aşamada oksijen gazı açığa çıkar.",
                "figureTitle": "İki evre birbiriyle bağlantılıdır"
              },
              {
                "label": "Karbondioksiti izle",
                "explanation": "Karbondioksitin karbonu, stromadaki tepkimelerde organik ürünlere katılır."
              }
            ],
            "answer": "Oksijen gazının kaynağı sudur.",
            "check": "Şemadaki oksijen oku tilakoitteki suyun parçalanmasıyla aynı aşamada başlar.",
            "pitfall": "CO₂ molekülündeki oksijen harfini görünce çıkan gazın kaynağını CO₂ sanma."
          }
        }
      ]
    }
  },
  "ayt-fotosentez-tepkimeler": {
    "examples": {
      "updates": {
        "Bir net triozun bütçesi": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        },
        "Sonlu stokta sınırlayıcı": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        },
        "Altı trioz neden bir net ürün?": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        },
        "Kısa karanlık stok modeli": {
          "scopeNote": "Ek pratik. 2026 TTKB fotosentezde evrelerin ürünlerini karşılaştırır. Ayrıntılı tepkime ve miktar hesapları sınav kapsamının dışındadır."
        }
      },
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Fotosentezin iki evresini ürünlerinden tanı",
            "prompt": "Bir evrede oksijen açığa çıkıyor ve ATP ile NADPH kullanıma hazır hâle geliyor. Öteki evre CO₂’nin karbonunu organik ürüne katıyor. Hangi ürün hangi evreyle ilişkilidir?",
            "strategy": "Ürün oklarını tilakoit ve stroma şemalarında ayrı takip et.",
            "steps": [
              {
                "label": "Işığa bağlı evreyi tanı",
                "explanation": "Işık ve su kullanılır. Oksijen açığa çıkar. ATP ve NADPH oluşur.",
                "figureTitle": "İki evre birbiriyle bağlantılıdır"
              },
              {
                "label": "Stromadaki evreyi tanı",
                "explanation": "ATP ve NADPH kullanılarak CO₂’nin karbonu organik ürüne katılır. Taşıyıcılar yeniden kullanılacak biçimlerine döner."
              }
            ],
            "answer": "Oksijen, ATP ve NADPH ışığa bağlı evreyle ilişkilidir. CO₂’nin karbonunu organik ürüne katan evre stromada çalışır.",
            "check": "ATP ve NADPH’nin hazırlandığı yerle kullanıldığı yeri iki ayrı okla göster.",
            "pitfall": "Işıktan doğrudan yararlanmayan evrenin karanlıkta süresiz çalışacağını varsayma."
          }
        }
      ]
    }
  },
  "solunum-oksijenli-bilanco": {
    "sections": {
      "updates": {
        "Mitokondriyi dört bölme üzerinden tanı": { title: mitochondrionStructureTitle },
        "Sitozolik NADH’ın kendisi iç zarı geçmez": {
          "paragraphs": [
            "Glikolizin NADH’ı sitozolde oluşur. Bu molekül mitokondrinin iç zarından doğrudan geçemez. Malat-aspartat mekiği elektron eşdeğerini malat üzerinden aktarır ve matrikste ayrı bir NADH oluşur. Gliserol fosfat mekiği elektronları zincire farklı bir noktadan verir.",
            "Düz ok piruvatın kendi molekülünün taşınmasını, kesikli ok malat üzerinden elektron eşdeğeri aktarımını gösterir. Kullanılan mekik, ATP bilançosunun tahminini etkileyebilir."
          ]
        }
      }
    },
    "examples": {
      "updates": {
        "Üç glikozun glikoliz defteri": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "İki glikoz, dört Krebs turu": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "İki karbon bağlantıda ayrılır": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "32 ATP hesabının açık varsayımı": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "Mekik değişince yalnız ilgili pay değişir": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        }
      },
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Glikozdan oksijene giden yolu bölmelerde izle",
            "prompt": "Ökaryot hücrede glikoz işlenirken oksijen hangi evrede kullanılır? O evre hücrenin hangi bölümünde gerçekleşir?",
            "strategy": "Glikoliz, Krebs ve elektron taşıma sistemini şemada sırayla bul.",
            "steps": [
              {
                "label": "Evrelerin yerini işaretle",
                "explanation": "Glikoliz sitozolde başlar. Krebs döngüsü mitokondri matriksinde, elektron taşıma sistemi iç zarında gerçekleşir.",
                "figureTitle": "Hangi evre hangi bölmede?"
              },
              {
                "label": "Oksijenin işini söyle",
                "explanation": "Oksijen elektron taşıma sisteminin son alıcısıdır. Elektron ve protonlarla suya dönüşür."
              }
            ],
            "answer": "Oksijen mitokondrinin iç zarındaki elektron taşıma sisteminin sonunda kullanılır.",
            "check": "Oksijen alan basamağı, CO₂ çıkan basamaklardan ayrı göster.",
            "pitfall": "Glikolizin doğrudan oksijen kullandığını düşünme."
          }
        }
      ]
    }
  },
  "ayt-fermantasyon": {
    "examples": {
      "updates": {
        "Brüt ile net ATP": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "Gazdan glikoza": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "İşlenmeyen stok": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        },
        "Taşıyıcı yeniden kullanılır": {
          "scopeNote": "Ek pratik. 2026 TTKB hücresel solunumda temel evreleri ve göreli verimi ele alır. Ayrıntılı ara basamaklar ile ATP ve taşıyıcı hesapları sınav kapsamının dışındadır."
        }
      },
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Ekmek kabarırken yoğurt neden ekşir?",
            "prompt": "Ekmek hamurunda kabarcıklar, yoğurtta asitlik artışı görülüyor. Bu iki gözlem hangi fermantasyon ürünleriyle ilişkilidir?",
            "strategy": "Her yolun baskın ürününü, günlük hayatta görülen etkisiyle eşleştir.",
            "steps": [
              {
                "label": "Hamurdaki gazı tanı",
                "explanation": "Mayada etanol oluşan yolda CO₂ de çıkar. Gaz kabarcıkları hamurun kabarmasına katkı verir.",
                "figureTitle": "Ekmek ve yoğurtta ürünleri izle"
              },
              {
                "label": "Yoğurttaki değişimi tanı",
                "explanation": "Laktik asit bakterilerinin oluşturduğu laktik asit ortamın asitliğini artırır."
              }
            ],
            "answer": "Hamurdaki kabarcıklar CO₂, yoğurttaki asitlik artışı laktik asitle ilişkilidir.",
            "check": "İki gözlemi ürün adlarıyla ayrı eşleştir.",
            "pitfall": "Bütün fermantasyon yollarının aynı ürünleri verdiğini sanma."
          }
        }
      ]
    }
  },
  "mendelden-sapmalar": {
    "objectives": [
      "AB kan grubunda A ve B antijenlerinin birlikte görülmesini açıkla.",
      "Çok alellilik ile bir bireyin alel sayısını karıştırma.",
      "Eş baskınlık ve çok alelliliği bir AB0 çaprazlamasında ayırt et."
    ],
    "sections": {
      "updates": {
        "Hangi varsayım değişti?": {
          "paragraphs": [
            "AB grubundaki bir alyuvarın yüzeyinde A ve B antijenleri birlikte görülür. Bu, eş baskınlıktır. AB0 sisteminde popülasyonda üç alel çeşidi bulunması ise çok alelliliktir. Kan grubu örneğini “Çözümlü örnekler” bölümünde adım adım inceleyebilirsin.",
            "Alel, bir genin farklı biçimidir. Gametler bu lokustan birer alel taşır. Döllenmede iki alel birleşir. Şemada heterozigotun görünümünü, popülasyondaki alel sayısını ve iki lokusun birlikte taşınmasını ayrı ayrı incele."
          ]
        },
        "Eksik baskınlıkta ara fenotip": {
          "paragraphs": [
            "Ek pratik. Eksik baskınlık 2026 TTKB sınav kapsamının dışındadır. Çiçek modelimizde RR kırmızı, rr beyaz, Rr pembedir. Rr×Rr için genotip 1 RR:2 Rr:1 rr, fenotip 1 kırmızı:2 pembe:1 beyazdır.",
            "Ara görünüm alellerin kalıcı olarak karışıp yeni bir alele dönüştüğünü göstermez. Pembe birey R ve r gameti verir; yalnız pembe adlı gamet üretmez. Rr×rr’de yarı pembe yarı beyaz beklenir."
          ]
        },
        "Birden çok gen, birden çok etki": {
          "paragraphs": [
            "Ek pratik. Bir genin birden fazla özelliği etkilemesine pleiotropi denir. Bu ayrıntı 2026 TTKB sınav kapsamının dışındadır. Boy gibi bazı özellikler ise birden fazla genin ve çevrenin katkısıyla oluşur.",
            "Epistaz gibi genler arası etkileşimler de basit dihibrit fenotip sınıflarını değiştirebilir. Belirli bir oranı görüp mekanizmayı koşulsuz kesinleştirme; sorunun tanımladığı ürün, baskınlık ve lokus ilişkisini kullan."
          ]
        }
      }
    },
    "examples": {
      "updates": {
        "Pembe çiçek": {
          "scopeNote": "Ek pratik. Eksik baskınlık 2026 TTKB sınav kapsamının dışındadır."
        }
      },
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "AB kan grubunda iki antijeni bul",
            "prompt": "Bir ebeveyn AO, diğeri BO genotipinde. Çocuğun kan grubu AB olabilir mi? Olabiliyorsa alyuvarında hangi antijenler görülür?",
            "strategy": "Önce kutularda birleşen alelleri bul, sonra AB alyuvarının yüzeyine bak.",
            "steps": [
              {
                "label": "Ebeveynlerden gelen alelleri ayır",
                "explanation": "AO birey A veya O, BO birey B veya O alelini aktarabilir. Şemadaki her kutu bu gametlerin bir birleşme yolunu gösterir.",
                "figureTitle": "Çaprazlamada antikoru gamete koyma"
              },
              {
                "label": "AB alyuvarındaki işaretleri karşılaştır",
                "explanation": "A ile B birleştiğinde AB genotipi oluşur. Şemadaki AB alyuvarında A antijenini üçgenle, B antijenini kareyle bul. İki antijenin birlikte görülmesi eş baskınlıktır.",
                "figureTitle": "Antijen alyuvar, antikor plazmada"
              }
            ],
            "answer": "Evet. AB için dört eş olasılıklı birleşmeden biri vardır. AB alyuvarının yüzeyinde A ve B antijenleri birlikte bulunur.",
            "check": "A ve B antijenlerini ayrı ayrı göster. Popülasyondaki üçüncü alel O, bu AB genotipinde yer almaz.",
            "pitfall": "AB grubundaki iki antijeni tek bir ara antijen sanma."
          }
        }
      ]
    }
  },
  "kan-gruplari": {
    "sections": {
      "updates": {
        "AB0 bir lokus, üç yaygın alel": {
          "figureTitle": "AB0 bir lokus, üç yaygın alel",
          "paragraphs": [
            "Okul gösteriminde A, B ve O kullanılır. Bilimsel gösterimde aynı aleller sırasıyla Iᴬ, Iᴮ ve i ile yazılır. A ve B eş baskındır. İkisi de O aleline baskındır. Örneğin AO ve Iᴬi aynı genotipi gösterir.",
            "AB0 lokusu otozomaldir. Olağan diploit birey bu lokusta iki alel taşır. Toplumda üç alelin bulunması, bir kişinin üçünü birden taşıdığı anlamına gelmez. Nadir alt gruplar bu okul modelinin dışında kalır."
          ],
          "table": {
            "headers": [
              "Okul gösterimi",
              "Bilimsel gösterim",
              "Kan grubu"
            ],
            "rows": [
              [
                "AA",
                "IᴬIᴬ",
                "A"
              ],
              [
                "AO",
                "Iᴬi",
                "A"
              ],
              [
                "BB",
                "IᴮIᴮ",
                "B"
              ],
              [
                "BO",
                "Iᴮi",
                "B"
              ],
              [
                "AB",
                "IᴬIᴮ",
                "AB"
              ],
              [
                "OO",
                "ii",
                "O"
              ]
            ],
            "layout": "table"
          }
        }
      }
    },
    "examples": {
      "additions": [
        {
          "index": 1,
          "item": {
            "title": "Iᴬi ve IᴬIᴮ hangi kan gruplarını gösterir?",
            "prompt": "Bir kartta Iᴬi, bir diğerinde IᴬIᴮ yazıyor. Okul gösterimindeki genotipleri ve kan gruplarını bul.",
            "strategy": "Önce her alelin kısa yazımını bul. Daha sonra baskınlık ilişkisini uygula.",
            "steps": [
              {
                "label": "Alel yazımını çevir",
                "explanation": "Iᴬ yerine A, Iᴮ yerine B, i yerine O yazılır. Böylece Iᴬi → AO ve IᴬIᴮ → AB olur.",
                "figureTitle": "AB0 bir lokus, üç yaygın alel"
              },
              {
                "label": "Alyuvar yüzeyindeki antijenleri belirle",
                "explanation": "AO’da A fenotipi görülür. AB’de A ve B antijenleri birlikte görülür."
              }
            ],
            "answer": "Iᴬi, AO olarak yazılır ve A grubudur. IᴬIᴮ, AB olarak yazılır ve AB grubudur.",
            "check": "Şekilde iki gösterime de geç. A ve AB grup başlıkları aynı kalır.",
            "pitfall": "i harfini başka bir kan grubu veya üçüncü bir alel taşıyan birey gibi yorumlama."
          }
        }
      ]
    }
  },
  "eseyin-belirlenmesi": {
    "sections": {
      "updates": {
        "Yumurta ile sperm kromozomları": {
          "paragraphs": [
            "Okul modelinde yumurta 22 otozom ve bir X kromozomu taşır. Sperm de 22 otozom taşır ve X ya da Y getirir. Yumurta ile sperm birleşince zigot oluşur.",
            "Şekilde iki sperm seçeneğini sırayla aç. Sonuçta 44 otozom vardır. İki sonuç için eş olasılıklı gamet ve rastgele birleşme kabul edildiğinde XX ve XY olasılıkları 1/2’dir. Bu oran küçük bir ailede eşit sayı garantisi vermez."
          ],
          "figureTitle": "X ve Y taşıyan spermleri karşılaştır"
        }
      }
    },
    "examples": {
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "İki gametten 46 kromozomlu zigota",
            "prompt": "Olağan okul modelinde X taşıyan yumurta, Y taşıyan spermle birleşiyor. Zigot kaç otozom taşır, eşey kromozomları nelerdir?",
            "strategy": "Önce iki gametin katkılarını ayrı yaz. Otozomları topla ve eşey kromozomlarını yan yana getir.",
            "steps": [
              {
                "label": "Yumurtanın katkısını yaz",
                "explanation": "Yumurta 22 otozom ile X taşır."
              },
              {
                "label": "Spermi seç ve birleştir",
                "explanation": "Y taşıyan sperm 22 otozom ile Y getirir. Şekilde Y taşıyan sperm adımına geç ve birleşmeyi izle.",
                "figureTitle": "X ve Y taşıyan spermleri karşılaştır"
              }
            ],
            "answer": "44 otozom ile X ve Y vardır. Toplam 46 kromozom bulunur.",
            "check": "Şekilde X taşıyan sperme dön. Otozom sayısı aynı kalırken eşey kromozomları XX olur.",
            "pitfall": "Gametteki 23 kromozomun hepsini otozom olarak sayma."
          }
        }
      ]
    }
  },
  "sanat-felsefesi": {
    "sections": {
      "updates": {
        "Kent, mimari ve duyarlılık": {
          "figureTitle": "İki okuma salonunun cephesini karşılaştır"
        }
      }
    },
    "examples": {
      "additions": [
        {
          "index": 1,
          "item": {
            "title": "Cepheden yargıya hangi ayrıntıyla geçtin?",
            "prompt": "Bir öğrenci A cephesini düzenli buluyor. Bir başkası B cephesindeki büyük pencereyi etkileyici buluyor. Şemada hangi ayrıntı hangi yargıya dayanak verir?",
            "strategy": "Önce çizimde kontrol edebileceğin özelliği söyle. Ardından onu hangi ölçütle değerlendirdiğini yaz.",
            "steps": [
              {
                "label": "Tekrarı gözle",
                "explanation": "Dört pencere eş genişlikte. Ortadaki kapının iki yanında ikişer pencere var. Pencerelerin kapı çevresinde tekrarlanması, düzen ve ritim yorumunu destekler.",
                "figureTitle": "İki okuma salonunun cephesini karşılaştır"
              },
              {
                "label": "Vurguyu gerekçelendir",
                "explanation": "Kapı solda. Geniş pencere ortaya yakın, dar pencere sağda. Bu farkı odak ölçütü olarak kullanabilirsin. Gerçek iç mekân aydınlığını öğrenmek için yön, gölge ve cam özellikleri de gerekir.",
                "figureTitle": "İki okuma salonunun cephesini karşılaştır"
              }
            ],
            "answer": "A için eş boyut ve tekrar, B için geniş pencerenin diğer açıklıklardan ayrılması gözlenebilir. Düzen ve vurgu bu gözlemlere dayanarak seçilen estetik ölçütlerdir.",
            "check": "Kendi çevrenden bildiğin bir yapıyı düşün. Bir gözlem ve o gözleme dayanan bir estetik yorum yaz.",
            "pitfall": "Kişisel yorumu çizimde ölçülmüş bir olgu gibi sunma."
          }
        }
      ]
    }
  },
  "cagdas-felsefe": {
    "sections": {
      "additions": [
        {
          "index": 35,
          "item": {
            "title": "Felsefecilerin çalışma yerlerini haritada izle",
            "figureTitle": "Felsefecilerin çalışma yerlerini haritada izle",
            "paragraphs": [
              "Bir düşünürün nerede eğitim gördüğünü veya çalıştığını öğrenmek, görüşünün tarihsel bağlamını anlamana yardım eder. Haritada bir kayıt seç, sonra yanında yazan tarih ve çalışmayı oku.",
              "Bir kent kaydı bütün yaşam öyküsünü kapsamaz. Tablodaki iki Paris kaydının zaman ve çalışma farkını, iki Ülken kaydının kent farkını bul."
            ],
            "table": {
              "headers": [
                "Düşünür",
                "Kent",
                "Tarih",
                "Çalışma"
              ],
              "rows": [
                [
                  "Hilmi Ziya Ülken",
                  "İstanbul",
                  "1933",
                  "İstanbul Üniversitesi’nde Türk medeniyeti alanında doçentliğe atandı."
                ],
                [
                  "Hilmi Ziya Ülken",
                  "Ankara",
                  "1949",
                  "Ankara Üniversitesi İlâhiyat Fakültesi’nde mantık ve sistematik felsefe dersleri verdi."
                ],
                [
                  "Nurettin Topçu",
                  "Paris",
                  "1934",
                  "Ahlak felsefesi üzerine hazırladığı doktora tezini Sorbonne’da savundu."
                ],
                [
                  "Henri Bergson",
                  "Paris",
                  "1904–1921",
                  "Collège de France’ta Modern Felsefe kürsüsünü üstlendi."
                ],
                [
                  "Seyla Benhabib",
                  "New Haven",
                  "2002–2008",
                  "Yale Üniversitesi’nde Etik, Siyaset ve Ekonomi programını yönetti."
                ]
              ],
              "layout": "table"
            }
          }
        }
      ]
    },
    "examples": {
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Aynı şehirde farklı çalışma dönemleri",
            "prompt": "Nurettin Topçu ve Henri Bergson için haritada aynı kent işaretleniyor. Tarih ve çalışma sütunlarını okuyunca hangi farkı görürsün?",
            "strategy": "İki kaydın şehir, tarih ve çalışma bilgilerini ayrı karşılaştır.",
            "steps": [
              {
                "label": "Şehri bul",
                "explanation": "Dünya haritasında iki kayıt da Paris’i gösterir.",
                "figureTitle": "Felsefecilerin çalışma yerlerini haritada izle"
              },
              {
                "label": "Tarih ve çalışmayı karşılaştır",
                "explanation": "Topçu 1934’te bir doktora tezi savundu. Bergson 1904–1921’de bir felsefe kürsüsünde ders verdi."
              }
            ],
            "answer": "Şehir ortak. Bir kayıt tez savunmasını, öteki daha erken bir öğretim dönemini gösterir.",
            "check": "Ülken’in iki Türkiye kaydına bak. Bu kez düşünür aynı kalırken kent ve çalışma değişiyor.",
            "pitfall": "Bir kentin ortak olmasından aynı kurumda birlikte çalıştıkları sonucunu çıkarma."
          }
        }
      ]
    }
  },
  "metin-tablo-gorsel-yorumlama": {
    "sections": {
      "updates": {
        "Afiş ve koşulları birlikte oku": {
          "figureTitle": "Afişte bilgi ve koşulları ayır",
          "table": {
            "headers": [
              "Afiş alanı",
              "Harita Atölyesi"
            ],
            "rows": [
              [
                "Zaman",
                "12 Şubat · 14.00"
              ],
              [
                "Yaş",
                "16 yaş ve üzeri"
              ],
              [
                "Kayıt",
                "Ön kayıt zorunlu"
              ],
              [
                "Ücret",
                "Giriş ücretsiz"
              ],
              [
                "Kontenjan",
                "20 kişi"
              ]
            ],
            "layout": "table"
          }
        },
        "Şema, ok ve süreç": {
          "figureTitle": "Başvuru şemasındaki iki yolu izle",
          "table": {
            "headers": [
              "Koşul",
              "İzlenen yol"
            ],
            "rows": [
              [
                "Alan eksik",
                "Alanları kontrol et → Formu düzelt → Formu doldur → Alanları kontrol et"
              ],
              [
                "Alanlar tam",
                "Alanları kontrol et → Başvuruyu gönder"
              ]
            ],
            "layout": "table"
          }
        }
      }
    },
    "examples": {
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Ücretsiz giriş için ön kayıt gerekir mi?",
            "prompt": "Deniz 17 yaşında ve ön kayıt yaptırmadı. Afişte girişin ücretsiz olduğunu görünce doğrudan katılabileceğini düşünüyor. Afişe göre bu yorumu değerlendir.",
            "strategy": "Ücret alanından sonra yaş, kayıt ve kontenjan koşullarını da oku.",
            "steps": [
              {
                "label": "Amacı ve hedef kitleyi bul",
                "explanation": "“Harita Atölyesi” başlığı bir etkinliği duyurur. “16 yaş ve üzeri” satırı hedef kitlenin yaş koşulunu belirtir.",
                "figureTitle": "Afişte bilgi ve koşulları ayır"
              },
              {
                "label": "Koşulları birlikte uygula",
                "explanation": "Deniz yaş koşulunu sağlıyor. “Ön kayıt zorunlu” satırı ayrıca kayıt istiyor. “Giriş ücretsiz” satırı ücret hakkındadır."
              },
              {
                "label": "Afişin neyi söylemediğini kontrol et",
                "explanation": "“20 kişi” etkinliğin kapasitesidir. Kaç yer kaldığını ve bir kaydın kabul edilip edilmediğini afişten çıkaramayız."
              }
            ],
            "answer": "Deniz yaş koşulunu sağlıyor. Ön kayıt yaptırmadığı için afişteki kayıt koşulunu sağlamıyor.",
            "check": "Zamanı “12 Şubat · 14.00” satırında bul. Saat bilgisi katılım koşulunu değiştirmez.",
            "pitfall": "Ücretsiz girişi kayıtsız girişle karıştırma."
          }
        },
        {
          "index": 1,
          "item": {
            "title": "Eksik form neden hemen gönderilmez?",
            "prompt": "Bir başvuruda e-posta alanı boş kalmış. Şemaya göre hangi adımlar izlenir? E-posta eklenince gönderme kendiliğinden gerçekleşir mi?",
            "strategy": "Kontrol düğümünden hangi koşulun sağlandığını bul ve okun yönünü izle.",
            "steps": [
              {
                "label": "Giden oku seç",
                "explanation": "Gerekli alan boşsa “Eksik varsa” okunu izle. Bu ok form düzeltmeye gider.",
                "figureTitle": "Başvuru şemasındaki iki yolu izle"
              },
              {
                "label": "Dönüş yolunu takip et",
                "explanation": "Formu düzelttikten sonra yeniden kontrol et. Sonraki kontrolde bütün alanlar tam olduğunda gönderme adımına geç."
              }
            ],
            "answer": "Eksik form düzeltilir ve yeniden kontrol edilir. Gönderme adımı, kontrolde gerekli alanlar tam olarak görüldüğünde gelir.",
            "check": "“Alan eksik” ve “Alanlar tam” adımlarını sırayla aç. Aynı kontrol kutusundan çıkan iki okun hangi kutulara gittiğini karşılaştır.",
            "pitfall": "Okun yönünü ters çevirme veya koşulu atlayıp her formu gönderilmiş sayma."
          }
        }
      ]
    }
  },
  "nufus-piramitleri": {
    "sections": {
      "additions": [
        {
          "index": 10,
          "item": {
            "title": "Türkiye’nin nüfus piramidini tablodan kur",
            "figureTitle": "Türkiye’nin nüfus piramidini tablodan kur",
            "paragraphs": [
              "Eurostat’ın 1 Ocak 2025 Türkiye tablosundan iki sütun kullanılır. En genç satırı en alta koy. Erkek sayısını sola, kadın sayısını sağa çiz. İki taraf için aynı milyon kişi ölçeğini kullan.",
              "Her yeni yaş satırını aynı ölçekle ekle. İlk on satır onar yıl, son satır 100 yaş ve üzerini kapsar. Bir tarihin yaş dağılımını, sonraki yılların büyüme hızı veya göçün kesin nedeni diye okuma."
            ],
            "table": {
              "headers": [
                "Yaş grubu",
                "Erkek (kişi)",
                "Kadın (kişi)"
              ],
              "rows": [
                [
                  "0–9",
                  "5.881.123",
                  "5.586.348"
                ],
                [
                  "10–19",
                  "6.613.633",
                  "6.273.991"
                ],
                [
                  "20–29",
                  "6.571.678",
                  "6.317.568"
                ],
                [
                  "30–39",
                  "6.357.190",
                  "6.231.978"
                ],
                [
                  "40–49",
                  "6.261.551",
                  "6.179.556"
                ],
                [
                  "50–59",
                  "5.028.052",
                  "5.016.894"
                ],
                [
                  "60–69",
                  "3.680.928",
                  "3.886.119"
                ],
                [
                  "70–79",
                  "1.841.353",
                  "2.280.733"
                ],
                [
                  "80–89",
                  "542.054",
                  "869.358"
                ],
                [
                  "90–99",
                  "74.441",
                  "162.764"
                ],
                [
                  "100+",
                  "1.107",
                  "6.525"
                ]
              ],
              "layout": "table"
            }
          }
        }
      ]
    },
    "examples": {
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "0–9 ve 10–19 yaş satırlarını karşılaştır",
            "prompt": "Türkiye’de 1 Ocak 2025 verilerinde 0–9 veya 10–19 yaş satırından hangisinde toplam kişi sayısı daha fazla?",
            "strategy": "İki satırın erkek ve kadın değerlerini aynı birimde ayrı ayrı topla.",
            "steps": [
              {
                "label": "İlk satırı çiz",
                "explanation": "0–9 yaşta solda 5.881.123, sağda 5.586.348 kişi var. Toplam 11.467.471 kişi.",
                "figureTitle": "Türkiye’nin nüfus piramidini tablodan kur"
              },
              {
                "label": "İkinci satırı ekle",
                "explanation": "10–19 yaşta solda 6.613.633, sağda 6.273.991 kişi var. Toplam 12.887.624 kişi."
              }
            ],
            "answer": "10–19 yaş satırında 1.420.153 kişi daha fazla var.",
            "check": "İkinci yaş satırını ekle ve iki taraftaki çubukların da ilk satırdan uzun olduğunu gör.",
            "pitfall": "Erkek çubuğunun sola çizilmesini eksi kişi sayısı olarak okuma."
          }
        }
      ]
    }
  },
  "kar-zarar-problemleri": {
    "sections": {
      "additions": [
        {
          "index": 15,
          "item": {
            "title": "Üç ayın bütçesini aynı tabloda izle",
            "paragraphs": [
              "Bir bütçede dönem gelirini ve aynı dönemin giderini ayrı yaz. Farkı önceki dönemin bakiyesine ekle. Bir seferlik gider yalnız gerçekleştiği ayın giderine girer.",
              "Aşağıdaki örnek tablo 600 TL ekim kitap gideriyle hazırlanmıştır. Çizimde gideri değiştir ve ekim ile kasım bakiyelerinin nasıl değiştiğini karşılaştır."
            ],
            "figureTitle": "Üç ayın bütçesini aynı tabloda izle",
            "table": {
              "headers": [
                "Ay",
                "Gelir (TL)",
                "Gider (TL)",
                "Aylık fark (TL)",
                "Ay sonu bakiye (TL)"
              ],
              "rows": [
                [
                  "Eylül",
                  "1.850",
                  "1.100",
                  "750",
                  "750"
                ],
                [
                  "Ekim",
                  "1.250",
                  "1.700",
                  "-450",
                  "300"
                ],
                [
                  "Kasım",
                  "1.500",
                  "1.100",
                  "400",
                  "700"
                ]
              ],
              "layout": "table"
            }
          }
        }
      ]
    },
    "examples": {
      "additions": [
        {
          "index": 0,
          "item": {
            "title": "Aylık fark ile birikmiş bakiyeyi ayır",
            "prompt": "Okul kulübü eylüle 0 TL ile başlıyor. Eylülde 1.850 TL, ekimde 1.250 TL, kasımda 1.500 TL gelir var. Her ay 1.100 TL düzenli gider ve ekimde ayrıca 600 TL kitap gideri var. Ekimde aylık fark nedir? Kasım sonunda kaç TL kalır?",
            "strategy": "Her ay için gelirden gideri çıkar. Elde kalan bakiyeyi sonraki aya taşı.",
            "steps": [
              {
                "label": "Eylül bakiyesini bul",
                "explanation": "1.850 − 1.100 = 750 TL. Eylülden ekime 750 TL kalır.",
                "figureTitle": "Üç ayın bütçesini aynı tabloda izle"
              },
              {
                "label": "Ekimde tek seferlik gideri ekle",
                "explanation": "1.250 − (1.100 + 600) = −450 TL aylık farktır. Eylülden kalan 750 TL ile ekim sonu bakiye 300 TL olur."
              },
              {
                "label": "Kasım farkını bakiyeye ekle",
                "explanation": "Kasımın farkı 1.500 − 1.100 = 400 TL. 300 + 400 = 700 TL kalır."
              }
            ],
            "answer": "Ekimde o aya ait fark −450 TL. Kasım sonunda toplam bakiye 700 TL.",
            "check": "Çizimde ekim ayını açıp kitap giderini 0 TL’ye indir. Yalnız ekim giderinin değiştiğini, sonraki bakiyelerin 600 TL arttığını gör.",
            "pitfall": "Bir ayın gideri gelirini aşınca önceki aylardan kalan parayı sıfır sayma."
          }
        }
      ]
    }
  },
  "ayt-titrasyon": {
    "sections": {
      "updates": {
        "Eğrinin eksenlerini oku": {
          "figureTitle": "Eğrinin eksenlerini oku",
          "paragraphs": [
            "Asit üzerine baz eklenen eğride yatay eksen eklenen baz hacmi, düşey eksen pH'tır. Her noktada farklı bir toplam hacim ve farklı tür dağılımı vardır. Eğri zamana karşı çizilmediyse yataydaki aralığı tepkime hızı olarak okuyamayız.",
            "Bu bölümün çiziminde 25 mL 0,10 M HCl üzerine 0,10 M NaOH eklenir. Eşdeğerlik 25 mL’de. Laboratuvardaki ayrı karşılaştırma 100 mL 0,100 M asitle başlar. Orada HCl ile Ka=10⁻⁵ olan zayıf HA seçilebilir ve eşdeğerlik hacmi 100 mL’dir. Büret örneğindeki 20 mL eşdeğerlik eğrisi ilgili çözüm adımında açılır."
          ]
        }
      },
      "additions": [
        {
          "index": 12,
          "item": {
            "title": "Büret örneğinde hesaplanan pH değerleri",
            "figureTitle": "Büret verisini 20 mL eşdeğerlik eğrisiyle oku",
            "paragraphs": [
              "İlk ölçüm 1,20 mL, son ölçüm 21,20 mL. Büretten eklenen bazın hacmi fark olan 20,00 mL’dir. Bu hacimde eklenen baz, 25,0 mL HCl örneğindeki asitle aynı moldedir.",
              "Tablo, bu çözümlü örneğin 25 °C için hesaplanan dört noktasını gösterir. Sürgüyle 20 mL’nin iki yanını karşılaştır. Asit veya baz fazlası ve toplam hacim değişir."
            ],
            "table": {
              "headers": [
                "Eklenen NaOH (mL)",
                "Eklenen OH⁻ (mmol)",
                "Hesaplanan pH"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "1,10"
                ],
                [
                  "19",
                  "1,9",
                  "2,64"
                ],
                [
                  "20",
                  "2",
                  "7,00"
                ],
                [
                  "21",
                  "2,1",
                  "11,34"
                ]
              ],
              "layout": "table"
            }
          }
        }
      ]
    },
    "examples": {
      "updates": {
        "Büretten bilinmeyen derişime": {
          "steps": [
            {
              "label": "Adım 1",
              "explanation": "VB=21,20−1,20=20,00 mL=0,02000 L."
            },
            {
              "label": "Adım 2",
              "explanation": "nNaOH=0,100×0,02000=0,002000 mol; HCl aynı mol eşdeğer içerir."
            },
            {
              "label": "Adım 3",
              "explanation": "cHCl=0,002000/0,0250=0,0800 M.",
              "figureTitle": "Büret verisini 20 mL eşdeğerlik eğrisiyle oku"
            }
          ]
        }
      }
    }
  }
};
