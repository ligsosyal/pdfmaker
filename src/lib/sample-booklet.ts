import { StudyBooklet } from "@/types/booklet";

export const SAMPLE_BOOKLET: StudyBooklet = {
  title: "Kuvvetin Etkisinde Hareket: OYSS Tam Puan Çalışma Kitapçığı",
  subject: "Fen Bilimleri",
  grade: "6. Sınıf",
  pageRange: "Sayfa 54 - 72 (Örnek Demo)",
  studentName: "Örnek Öğrenci",
  estimatedStudyMinutes: 40,
  motivationMessage:
    "Harika bir yazılı hazırlığına hoş geldin! Bu kitapçıktaki hap bilgileri adım adım takip ettiğinde, OYSS açık uçlu sorularında sadece doğru sonucu değil, öğretmeninin aradığı tüm gerekçeleri de özgüvenle yazabileceksin.",
  studyPlan: [
    {
      step: "1. Adım: Hap Özetleri Kavra",
      duration: "15 dk",
      action:
        "Her konunun altındaki günlük yaşam örneklerini oku ve 'Yazılıda Dikkat!' kutularının altını çiz.",
    },
    {
      step: "2. Adım: Çözümlü OYSS Örnekleri",
      duration: "10 dk",
      action:
        "Tam puanlık cevapların nasıl adım adım kurulduğunu ve puanlama anahtarını incele.",
    },
    {
      step: "3. Adım: Mini OYSS Provası",
      duration: "15 dk",
      action:
        "Son bölümdeki 100 puanlık provayı kendi cümlelerinle yazıp cevap anahtarından kendini değerlendir.",
    },
  ],
  learningOutcomes: [
    "Bir cisme etki eden birden fazla kuvveti deneyerek gözlemler ve bileşke kuvveti hesaplar.",
    "Dengelenmiş ve dengelenmemiş kuvvetlerin cismin hareket durumuna etkisini günlük yaşam örnekleriyle açıklar.",
    "Sürat kavramını yol ve zaman ilişkisi üzerinden tanımlayarak sabit süratli hareketin grafiğini yorumlar.",
  ],
  topicSummaries: [
    {
      heading: "Bileşke (Net) Kuvvet ve Yön İlişkisi",
      pageRef: "s. 54-60",
      hapBilgiler: [
        "Birden fazla kuvvetin bir cisme yaptığı etkiyi tek başına yapabilen kuvvete bileşke (net) kuvvet (R) denir.",
        "Aynı doğrultu ve aynı yöndeki kuvvetlerin büyüklükleri toplanır; bileşke kuvvet aynı yöndedir.",
        "Aynı doğrultu ve zıt yöndeki kuvvetlerde büyük kuvvetten küçük kuvvet çıkarılır; bileşke kuvvet büyük olan kuvvetin yönündedir.",
        "Kuvvetin birimi Newton (N) olup dinamometre ile ölçülür.",
      ],
      dailyLifeConnection:
        "Halat çekme yarışında aynı taraftaki arkadaşların kuvvetleri toplanır; iki takım zıt yönde çektiği için bileşke kuvvet büyük çeken takımın yönünde oluşur.",
      examWarning:
        "OYSS yazılısında bileşke kuvveti bulurken sadece sayıyı (ör. 15 N) yazmak yetmez! Mutlaka yönünü (ör. 'Doğu yönünde 15 N') ve işlem adımını da yazmalısın.",
    },
    {
      heading: "Dengelenmiş ve Dengelenmemiş Kuvvetler",
      pageRef: "s. 61-65",
      hapBilgiler: [
        "Bileşke kuvvet sıfır (R = 0 N) ise cisim dengelenmiş kuvvetlerin etkisindedir.",
        "Dengelenmiş kuvvetlerin etkisindeki bir cisim ya duruyordur ya da sabit süratle hareketine devam ediyordur.",
        "Bileşke kuvvet sıfırdan farklı (R ≠ 0 N) ise cisim dengelenmemiş kuvvetlerin etkisindedir; bu durumda cisim hızlanır, yavaşlar veya yön değiştirir.",
      ],
      dailyLifeConnection:
        "Düz yolda sabit 70 km/sa süratle giden bir otomobil dengelenmiş kuvvetlerin etkisindeyken, kırmızı ışığı görüp frene basan araç yavaşladığı için dengelenmemiş kuvvetlerin etkisindedir.",
      examWarning:
        "En sık yapılan tuzak: 'Hareket eden her cisim dengelenmemiş kuvvet etkisindedir' düşüncesi YANLIŞTIR! Sabit süratli hareket dengelenmiş kuvvettir.",
    },
    {
      heading: "Sürat, Yol ve Zaman İlişkisi",
      pageRef: "s. 66-72",
      hapBilgiler: [
        "Sürat, bir hareketlinin birim zamanda aldığı yoldur: Sürat = Alınan Yol / Geçen Zaman (v = x / t).",
        "Yaygın sürat birimleri metre/saniye (m/s) ve kilometre/saat (km/sa) olarak kullanılır.",
        "Yol-zaman grafiğinde eğim arttıkça cismin sürati artar; grafik yatay (düz) çizgi ise cisim durmaktadır.",
      ],
      dailyLifeConnection:
        "Eskişehir'den Ankara'ya 240 km yolu 3 saatte alan bir aracın ortalama sürati 240 / 3 = 80 km/sa olur.",
      examWarning:
        "İşlem yaparken birimlere dikkat et! Yol metre (m) ve zaman saniye (s) verildiyse sonucu m/s olarak yaz; birimleri birbirine karıştırma.",
    },
  ],
  keyConcepts: [
    {
      term: "Bileşke Kuvvet (R)",
      explanation:
        "Bir cisme etki eden birden fazla kuvvetin toplam etkisini tek başına gösteren net kuvvettir.",
      example:
        "Doğu yönünde 12 N ve Batı yönünde 5 N etki ediyorsa bileşke kuvvet Doğu yönünde 7 N'dur.",
    },
    {
      term: "Dengeleyici Kuvvet",
      explanation:
        "Bileşke kuvvet ile aynı büyüklükte ve zıt yönde olan, cismi dengeye getiren kuvvettir.",
      example:
        "Bileşke kuvvet Kuzey 10 N ise dengeleyici kuvvet Güney 10 N olur.",
    },
    {
      term: "Dengelenmiş Kuvvet",
      explanation:
        "Bileşke kuvvetin 0 N olduğu, cismin durduğu veya sabit süratle gittiği durumdur.",
      example: "Tavanda hareketsiz asılı duran avize veya sabit süratle uçan uçak.",
    },
    {
      term: "Sabit Süratli Hareket",
      explanation:
        "Hareketlinin eşit zaman aralıklarında eşit yollar aldığı hareket türüdür.",
      example: "Her 1 saniyede tam 5 metre ilerleyen yürüyen bant.",
    },
  ],
  oyssStrategyTips: [
    {
      actionVerb: "Hesaplayınız / Bulunuz",
      howToAnswer:
        "Formülü veya işlem basamaklarını tek tek yaz, sonuca mutlaka birimini (N, m/s, km/sa) ve gerekiyorsa yönünü ekle.",
    },
    {
      actionVerb: "Açıklayınız / Gerekçelendiriniz",
      howToAnswer:
        "Sadece 'Evet' veya 'Dengelenmiştir' deyip bırakma! 'Çünkü bileşke kuvvet sıfırdır ve cisim sabit süratle gitmektedir' şeklinde nedenini yaz.",
    },
    {
      actionVerb: "Karşılaştırınız",
      howToAnswer:
        "İki kavramın hem benzer hem farklı yönünü aynı cümlede belirt (ör. '... iken ... ise ...').",
    },
    {
      actionVerb: "Grafik / Tablo Yorumlayınız",
      howToAnswer:
        "Önce eksenlerin adını ve birimini kontrol et; ardından verilen zaman aralığındaki yol değişimini sayısal verilerle destekleyerek yaz.",
    },
  ],
  workedExamples: [
    {
      number: 1,
      difficulty: "Kolay",
      points: 15,
      learningOutcome: "Bileşke kuvveti ve dengeleyici kuvveti belirler.",
      question:
        "Sürtünmesiz yatay bir masada duran oyuncak arabaya Doğu yönünde 18 N ve 7 N, Batı yönünde ise 11 N büyüklüğünde üç kuvvet aynı anda etki etmektedir. Bu arabaya etki eden bileşke kuvvetin büyüklüğünü ve yönünü işlem adımlarıyla bulunuz; arabayı dengelemek için uygulanması gereken kuvveti yazınız.",
      modelAnswer:
        "1. Adım: Aynı yönlü (Doğu) kuvvetler toplanır: 18 N + 7 N = 25 N (Doğu).\n2. Adım: Zıt yönlü kuvvetler çıkarılır: 25 N - 11 N = 14 N.\nBileşke Kuvvet: Büyük kuvvet Doğu yönünde olduğu için R = 14 N (Doğu yönünde).\nDengeleyici Kuvvet: Bileşke kuvvetle eşit büyüklükte ve zıt yönde olmalıdır; bu nedenle Batı yönünde 14 N uygulanmalıdır.",
      rubricSteps: [
        "Aynı yönlü kuvvetleri doğru toplama (5 puan)",
        "Bileşke kuvvetin büyüklüğünü ve yönünü doğru belirtme (5 puan)",
        "Dengeleyici kuvvetin yönünü ve büyüklüğünü doğru yazma (5 puan)",
      ],
    },
    {
      number: 2,
      difficulty: "Orta",
      points: 20,
      learningOutcome:
        "Dengelenmiş ve dengelenmemiş kuvvetleri günlük yaşam örnekleriyle gerekçelendirir.",
      question:
        "Bir asansör zemin kattan 5. kata çıkarken önce hızlanıyor, ardından 2. ve 4. katlar arasında sabit süratle yükseliyor, 5. kata yaklaşırken yavaşlayıp duruyor. Asansörün hangi aşamalarda dengelenmiş, hangi aşamalarda dengelenmemiş kuvvetlerin etkisinde olduğunu gerekçesiyle açıklayınız.",
      modelAnswer:
        "• Hızlanma ve yavaşlama aşamaları: Dengelenmemiş kuvvetlerin etkisindedir; çünkü asansörün sürati değişmektedir (bileşke kuvvet sıfırdan farklıdır).\n• 2. ve 4. katlar arası sabit süratle yükselme ve 5. katta durma aşaması: Dengelenmiş kuvvetlerin etkisindedir; çünkü cisim sabit süratle hareket ettiğinde veya hareketsiz durduğunda üzerine etki eden net (bileşke) kuvvet sıfırdır.",
      rubricSteps: [
        "Hızlanma ve yavaşlamayı dengelenmemiş kuvvet olarak belirleme ve gerekçelendirme (10 puan)",
        "Sabit süratli hareket ve durmayı dengelenmiş kuvvet olarak belirleme ve gerekçelendirme (10 puan)",
      ],
    },
    {
      number: 3,
      difficulty: "Zor",
      points: 25,
      learningOutcome: "Yol ve zaman verilerini kullanarak sürat karşılaştırması yapar.",
      question:
        "Okul bahçesindeki koşu parkurunda Ali 120 metrelik mesafeyi 20 saniyede, Zeynep ise 150 metrelik mesafeyi 30 saniyede sabit süratle koşmuştur. Hangi öğrencinin daha süratli olduğunu işlem adımlarıyla hesaplayarak açıklayınız.",
      modelAnswer:
        "Sürat = Alınan Yol / Geçen Zaman formülünü uygularız:\n• Ali'nin sürati = 120 m / 20 s = 6 m/s\n• Zeynep'in sürati = 150 m / 30 s = 5 m/s\nSonuç: 6 m/s > 5 m/s olduğu için Ali, Zeynep'ten daha süratlidir (birim zamanda daha fazla yol almıştır).",
      rubricSteps: [
        "Sürat formülünü doğru kullanma (5 puan)",
        "Ali ve Zeynep'in süratlerini doğru birimlerle hesaplama (14 puan)",
        "Sayısal karşılaştırma yaparak sonucu cümleyle ifade etme (6 puan)",
      ],
    },
  ],
  practiceExam: [
    {
      number: 1,
      difficulty: "Kolay",
      points: 20,
      learningOutcome: "Aynı doğrultudaki kuvvetlerin bileşkesini hesaplar.",
      question:
        "Bir kutuya Kuzey yönünde 24 N, Güney yönünde 9 N ve 6 N büyüklüğünde üç kuvvet uygulanıyor. Kutuya etki eden bileşke kuvvetin büyüklüğünü ve yönünü işlem basamaklarını göstererek bulunuz.",
      answerLines: 4,
      answerKey:
        "Güney yönündeki kuvvetler toplamı: 9 N + 6 N = 15 N (Güney). Zıt yönlü kuvvetlerin farkı: 24 N - 15 N = 9 N. Bileşke kuvvet Kuzey yönünde 9 N'dur.",
      scoringNotes:
        "Güney toplamı 6 puan, çıkarma işlemi 7 puan, yön + birim (Kuzey 9 N) 7 puan.",
    },
    {
      number: 2,
      difficulty: "Orta",
      points: 20,
      learningOutcome: "Dengelenmiş kuvvet kavramını günlük yaşamla ilişkilendirir.",
      question:
        "Merve, 'Düz bir yolda sabit süratle ilerleyen bisiklet dengelenmemiş kuvvetlerin etkisindedir çünkü hareket etmektedir' diyor. Merve'nin ifadesi doğru mudur? Nedenini bilimsel gerekçesiyle açıklayınız.",
      answerLines: 4,
      answerKey:
        "Merve'nin ifadesi yanlıştır. Sabit süratle hareket eden cisimlerin sürati ve yönü değişmediği için üzerlerine etki eden bileşke kuvvet sıfırdır (R = 0 N). Bu nedenle bisiklet dengelenmiş kuvvetlerin etkisindedir.",
      scoringNotes:
        "Yanlış olduğunu belirtme 5 puan, sabit sürat ile R = 0 N ilişkisini açıklama 15 puan.",
    },
    {
      number: 3,
      difficulty: "Orta",
      points: 20,
      learningOutcome: "Yol-zaman verilerinden sürat hesaplar.",
      question:
        "Sabit süratle hareket eden bir tren 4 saatte 360 km yol almaktadır. Bu trenin süratini km/sa cinsinden hesaplayınız ve aynı süratle 6 saatte kaç km yol alacağını adım adım gösteriniz.",
      answerLines: 4,
      answerKey:
        "Trenin sürati = 360 km / 4 sa = 90 km/sa. 6 saatte alacağı yol = 90 km/sa × 6 sa = 540 km.",
      scoringNotes:
        "Sürati doğru hesaplama ve birim yazma 10 puan, 6 saatlik yolu doğru bulma 10 puan.",
    },
    {
      number: 4,
      difficulty: "Orta",
      points: 20,
      learningOutcome: "Dengeleyici kuvveti açıklar.",
      question:
        "Batı yönünde 14 N bileşke kuvvetin etkisinde hızlanan bir oyuncağın sabit süratle hareket etmesi isteniyor. Bu oyuncağa hangi yönde ve kaç Newton büyüklüğünde bir kuvvet eklenmelidir? Gerekçesini yazınız.",
      answerLines: 4,
      answerKey:
        "Doğu yönünde 14 N büyüklüğünde bir kuvvet eklenmelidir. Çünkü zıt yönde ve eşit büyüklükte kuvvet uygulandığında bileşke kuvvet 0 N olur ve cisim dengelenmiş kuvvet etkisine girerek sabit süratle gider.",
      scoringNotes:
        "Doğu ve 14 N yanıtı 10 puan, bileşke kuvvetin sıfırlanması gerekçesi 10 puan.",
    },
    {
      number: 5,
      difficulty: "Zor",
      points: 20,
      learningOutcome: "Sabit süratli hareket tablosunu yorumlar.",
      question:
        "Bir aracın zamana göre aldığı yol şöyledir: 0. sn -> 0 m, 2. sn -> 16 m, 4. sn -> 32 m, 6. sn -> 32 m, 8. sn -> 48 m. Bu aracın 4. ve 6. saniyeler arasındaki hareket durumunu ve 0-4. saniyeler arasındaki süratini gerekçesiyle yazınız.",
      answerLines: 5,
      answerKey:
        "• 4. ve 6. saniyeler arasında alınan yol 32 m'de sabit kaldığı için araç bu aralıkta durmaktadır (hareketsizdir).\n• 0-4. saniyeler arasında 32 m yolu 4 saniyede aldığı için sürati 32 / 4 = 8 m/s'dir.",
      scoringNotes:
        "4-6 sn arası durduğunu gerekçesiyle yazma 10 puan, 0-4 sn süratini 8 m/s bulma 10 puan.",
    },
  ],
  closingCheer:
    "Harika bir çalışma çıkardın! Yazılı kâğıdında soru kökündeki eyleme dikkat et, işlem basamaklarını ve gerekçelerini mutlaka yaz. Başaracağına inanıyoruz!",
};
