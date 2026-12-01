import type { CurriculumGuideEdit } from "./curriculumGuideView";

// Reviewed display changes keyed to the preserved lesson catalogue.
export const curriculumGuideEdits: Readonly<Record<string, CurriculumGuideEdit | undefined>> = {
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
  }
};
