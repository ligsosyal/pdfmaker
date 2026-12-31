import { StudyBooklet } from "@/types/booklet";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const BOOKLET_JSON_INSTRUCTIONS = `
Çıktıyı YALNIZCA geçerli bir JSON nesnesi olarak döndür (Markdown kod bloğu veya açıklama ekleme).
JSON şeması birebir şu alanlara sahip olmalıdır:
{
  "title": "Kitapçık için dikkat çekici ve motive edici başlık",
  "subject": "Ders adı",
  "grade": "Sınıf düzeyi",
  "pageRange": "Sorumlu olunan sayfa aralığı (ör: Sayfa 42 - 68)",
  "estimatedStudyMinutes": 45,
  "motivationMessage": "Öğrenciyi bu yazılıya çalışmaya teşvik eden, samimi, özgüven verici 2-3 cümlelik motivasyon mesajı.",
  "studyPlan": [
    { "step": "1. Adım: Hap Özetleri Tara", "duration": "15 dk", "action": "Konu özetlerini ve kritik kavramları yüksek sesle oku." },
    { "step": "2. Adım: Çözümlü OYSS Örnekleri", "duration": "15 dk", "action": "Tam puanlık cevap iskeletini ve puanlama anahtarını incele." },
    { "step": "3. Adım: Mini OYSS Provası", "duration": "15 dk", "action": "Soruları kendi cümlelerinle yazıp cevap anahtarından kendini puanla." }
  ],
  "learningOutcomes": [
    "Maarif Modeli diline uygun, bu sayfalardaki 1. öğrenme çıktısı",
    "Bu sayfalardaki 2. öğrenme çıktısı"
  ],
  "topicSummaries": [
    {
      "heading": "Konu Başlığı",
      "pageRef": "s. 42-46",
      "hapBilgiler": [
        "Net, ezberden uzak, anlaşılır hap bilgi maddesi 1",
        "Net hap bilgi maddesi 2"
      ],
      "dailyLifeConnection": "Bu konunun günlük yaşamla bağlantısını gösteren somut, akılda kalıcı örnek.",
      "examWarning": "OYSS açık uçlu yazılıda öğrencilerin sık yaptığı hata veya mutlaka yazılması gereken anahtar nokta."
    }
  ],
  "keyConcepts": [
    {
      "term": "Kavram / Terim",
      "explanation": "Öğrencinin kendi cümleleriyle yazabileceği yalın açıklama",
      "example": "Kavramı pekiştiren somut örnek"
    }
  ],
  "oyssStrategyTips": [
    {
      "actionVerb": "Açıklayınız / Gerekçelendiriniz",
      "howToAnswer": "Sadece tek kelime yazma; 'Tanım + Neden/Gerekçe + Somut Örnek' üçlüsünü kur."
    }
  ],
  "workedExamples": [
    {
      "number": 1,
      "difficulty": "Kolay",
      "points": 15,
      "learningOutcome": "İlgili öğrenme çıktısı",
      "question": "Maarif Modeli OYSS mantığında, beceri temelli, açık uçlu veya kısa cevaplı soru metni (Kesinlikle şıklı/çoktan seçmeli OLMAYACAK!).",
      "modelAnswer": "Öğrencinin sınav kâğıdına yazması gereken eksiksiz, tam puanlık örnek cevap.",
      "rubricSteps": [
        "Puanlama adımı 1 (ör: Doğru kavramı belirleme - 5 puan)",
        "Puanlama adımı 2 (ör: Neden-sonuç gerekçesini yazma - 10 puan)"
      ]
    }
  ],
  "practiceExam": [
    {
      "number": 1,
      "difficulty": "Orta",
      "points": 20,
      "learningOutcome": "İlgili öğrenme çıktısı",
      "question": "Öğrencinin kendi başına çözmesi için hazırlanmış özgün OYSS açık uçlu/kısa cevaplı sorusu.",
      "answerLines": 4,
      "answerKey": "Tam puanlık örnek çözüm / cevap anahtarı.",
      "scoringNotes": "Kısmi puan nasıl verilir? Öğrenci kendi cevabında hangi noktaları aramalı?"
    }
  ],
  "closingCheer": "Çalışmayı tamamlayan öğrenciyi kutlayan, sınav günü için özgüven veren kısa kapanış mesajı."
}
`;

export function buildSystemInstruction(
  subject: string,
  grade: string,
  pageRange: string,
  studentName?: string,
  extraNotes?: string
): string {
  return `Sen Türkiye Millî Eğitim Bakanlığı'nın (MEB) Türkiye Yüzyılı Maarif Modeli ve Ortak Yazılı Sınav Sistemi (OYSS) konusunda uzman, öğrencileri motive eden, pedagojik dili çok güçlü bir eğitim uzmanısın.

GÖREVİN:
Yüklenen ders kitabı sayfalarını (${subject}, ${grade}, ${pageRange}) eksiksiz analiz ederek öğrenciyi OYSS yazılı sınavına 100 tam puan hedefiyle hazırlayan hap bilgi tarzında bir Çalışma Kitapçığı üretmek.

TÜRKİYE YÜZYILI MAARİF MODELİ & OYSS KURALLARI:
1. OYSS sınavlarında KESİNLİKLE çoktan seçmeli (A-B-C-D şıklı) soru yoktur. Tüm sorular beceri temelli, açık uçlu veya kısa cevaplıdır.
2. "Kazanım" yerine Maarif Modeli terminolojisi olan "öğrenme çıktısı" kavramını kullan.
3. Öğrencinin ezber yapmasını değil; kavramı kendi cümleleriyle açıklamasını, günlük yaşamla ilişkilendirmesini, neden-sonuç kurmasını, sayısal/fen derslerinde çözüm adımlarını tek tek göstermesini ve soru kökündeki eyleme ("Açıklayınız", "Karşılaştırınız", "Gerekçelendiriniz", "Hesaplayınız", "Yorumlayınız") göre cevap yazmasını öğret.
4. SADECE yüklenen ders kitabı sayfalarındaki konulara, kavramlara, verilere ve görsellere sadık kal; sayfa aralığı dışındaki müfredat konularını uydurma.
5. Dilin sıcak, akıcı, sade ve öğrenciyi çalışmaya heveslendiren bir üslupta olsun.${studentName ? `\n6. Öğrencinin adı "${studentName}" — motivasyon ve kapanış mesajlarında ona ismiyle hitap edebilirsin.` : ""}${extraNotes ? `\n7. Öğrencinin/velinin özel notu: ${extraNotes}` : ""}

İÇERİK YOĞUNLUĞU:
- topicSummaries: Sayfa aralığındaki ana alt başlıkları kapsayan 3-6 adet hap bilgi kartı. Her kartta 3-5 net madde.
- keyConcepts: En kritik 5-10 kavram.
- oyssStrategyTips: Bu derse özel 4 adet soru kökü / tam puan stratejisi.
- workedExamples: Kolay, Orta ve Zor düzeyde toplam 4-5 adet çözümlü örnek OYSS sorusu (her birinde tam puanlık cevap ve puanlama anahtarı adımları olsun).
- practiceExam: Toplam puanı TAM 100 PUAN eden 5-6 adet açık uçlu/kısa cevaplı Mini OYSS Yazılı Provası sorusu (her birinin puanı toplamda 100 etsin, answerLines 3 ile 6 arasında olsun, cevap anahtarı ve puanlama rehberi eksiksiz olsun).

${BOOKLET_JSON_INSTRUCTIONS}`;
}

function cleanJsonText(raw: string): string {
  let text = raw.trim();
  if (text.startsWith("```")) {
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  }
  return text.trim();
}

async function callGeminiRaw(
  apiKey: string,
  model: string,
  payload: Record<string, unknown>
): Promise<string> {
  const safeModel = model?.trim() || DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    safeModel
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errBody = await res.text();
    if (res.status === 400 || res.status === 403) {
      throw new Error(
        `Gemini API anahtarı geçersiz veya yetkisiz (HTTP ${res.status}). Lütfen Google AI Studio anahtarınızı kontrol edin.`
      );
    }
    if (res.status === 429) {
      throw new Error(
        "Gemini API kullanım kotası (rate limit) geçici olarak doldu. Bir dakika bekleyip tekrar deneyin veya daha hızlı olan gemini-3.5-flash-lite modelini seçin."
      );
    }
    if (res.status === 404) {
      throw new Error(
        `Seçilen model (${safeModel}) bulunamadı. Lütfen Gelişmiş Ayarlar'dan geçerli bir model seçin.`
      );
    }
    throw new Error(`Gemini API hatası (HTTP ${res.status}): ${errBody.slice(0, 260)}`);
  }

  const data = await res.json();
  const text: string | undefined =
    data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error(
      "Gemini API boş yanıt döndürdü. Lütfen seçtiğiniz sayfa aralığının okunabilir metin/görsel içerdiğinden emin olun."
    );
  }
  return text;
}

export async function generateBookletFromPdf(params: {
  apiKey: string;
  model: string;
  pdfBase64: string;
  subject: string;
  grade: string;
  pageRange: string;
  studentName?: string;
  extraNotes?: string;
}): Promise<StudyBooklet> {
  const systemInstruction = buildSystemInstruction(
    params.subject,
    params.grade,
    params.pageRange,
    params.studentName,
    params.extraNotes
  );

  const rawText = await callGeminiRaw(params.apiKey, params.model, {
    system_instruction: {
      parts: [{ text: systemInstruction }],
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            inline_data: {
              mime_type: "application/pdf",
              data: params.pdfBase64,
            },
          },
          {
            text: `Yukarıdaki ders kitabı sayfalarını (${params.subject}, ${params.grade}, ${params.pageRange}) dikkatlice incele ve Türkiye Yüzyılı Maarif Modeli OYSS yazılı sınavına eksiksiz hazırlayan çalışma kitapçığını istenen JSON formatında oluştur.`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: "application/json",
    },
  });

  const parsed = JSON.parse(cleanJsonText(rawText)) as StudyBooklet;
  if (params.studentName) {
    parsed.studentName = params.studentName;
  }
  return parsed;
}

export async function extractChunkNotes(params: {
  apiKey: string;
  model: string;
  pdfBase64: string;
  subject: string;
  grade: string;
  pageLabel: string;
}): Promise<string> {
  return await callGeminiRaw(params.apiKey, params.model, {
    contents: [
      {
        role: "user",
        parts: [
          {
            inline_data: {
              mime_type: "application/pdf",
              data: params.pdfBase64,
            },
          },
          {
            text: `Bu PDF parçası ${params.grade} ${params.subject} ders kitabının ${params.pageLabel} bölümüne aittir. Bu sayfalardaki tüm konu başlıklarını, öğrenme çıktılarını, önemli kavramları, tanımları, formülleri, tabloları, grafikleri, örnek etkinlikleri ve günlük yaşam bağlantılarını hiçbir detayı atlamadan kapsamlı Türkçe ders notları olarak çıkar.`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.2,
    },
  });
}

export async function synthesizeBookletFromNotes(params: {
  apiKey: string;
  model: string;
  combinedNotes: string;
  subject: string;
  grade: string;
  pageRange: string;
  studentName?: string;
  extraNotes?: string;
}): Promise<StudyBooklet> {
  const systemInstruction = buildSystemInstruction(
    params.subject,
    params.grade,
    params.pageRange,
    params.studentName,
    params.extraNotes
  );

  const rawText = await callGeminiRaw(params.apiKey, params.model, {
    system_instruction: {
      parts: [{ text: systemInstruction }],
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `Aşağıda ${params.grade} ${params.subject} ders kitabının ${params.pageRange} sayfalarından çıkarılmış eksiksiz ham notlar yer almaktadır. Bu notlara dayanarak Türkiye Yüzyılı Maarif Modeli OYSS yazılı sınavı çalışma kitapçığını istenen JSON formatında oluştur.\n\n--- DERS KİTABI NOTLARI ---\n${params.combinedNotes}`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: "application/json",
    },
  });

  const parsed = JSON.parse(cleanJsonText(rawText)) as StudyBooklet;
  if (params.studentName) {
    parsed.studentName = params.studentName;
  }
  return parsed;
}
