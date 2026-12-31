import { NextRequest, NextResponse } from "next/server";
import {
  extractChunkNotes,
  generateBookletFromPdf,
  synthesizeBookletFromNotes,
} from "@/lib/gemini";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      mode = "single",
      customApiKey,
      model,
      pdfBase64,
      subject,
      grade,
      pageRange,
      pageLabel,
      studentName,
      extraNotes,
      combinedNotes,
    } = body;

    const apiKey =
      (typeof customApiKey === "string" && customApiKey.trim()) ||
      process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API anahtarı bulunamadı. Vercel ayarlarına GEMINI_API_KEY ekleyin veya Gelişmiş Ayarlar bölümünden kendi Google AI Studio anahtarınızı girin.",
        },
        { status: 400 }
      );
    }

    if (mode === "extract-chunk") {
      if (!pdfBase64) {
        return NextResponse.json(
          { error: "PDF parçası eksik." },
          { status: 400 }
        );
      }
      const notes = await extractChunkNotes({
        apiKey,
        model,
        pdfBase64,
        subject: subject || "Ders",
        grade: grade || "Ortaokul / Lise",
        pageLabel: pageLabel || pageRange || "Seçilen Sayfalar",
      });
      return NextResponse.json({ notes });
    }

    if (mode === "synthesize") {
      if (!combinedNotes) {
        return NextResponse.json(
          { error: "Birleştirilecek ders notları eksik." },
          { status: 400 }
        );
      }
      const booklet = await synthesizeBookletFromNotes({
        apiKey,
        model,
        combinedNotes,
        subject: subject || "Ders",
        grade: grade || "Ortaokul / Lise",
        pageRange: pageRange || "Seçilen Sayfalar",
        studentName,
        extraNotes,
      });
      return NextResponse.json({ booklet });
    }

    // Varsayılan tek adım (PDF <= 2.7 MB)
    if (!pdfBase64) {
      return NextResponse.json(
        { error: "Lütfen bir ders kitabı PDF'i yükleyin." },
        { status: 400 }
      );
    }

    const booklet = await generateBookletFromPdf({
      apiKey,
      model,
      pdfBase64,
      subject: subject || "Ders",
      grade: grade || "Ortaokul / Lise",
      pageRange: pageRange || "Seçilen Sayfalar",
      studentName,
      extraNotes,
    });

    return NextResponse.json({ booklet });
  } catch (err: unknown) {
    console.error("OYSS generate error:", err);
    const message =
      err instanceof Error
        ? err.message
        : "Çalışma kitapçığı oluşturulurken beklenmeyen bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
