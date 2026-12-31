"use client";

import React, { useState } from "react";
import { GraduationCap, BookCheck, FileDown, ShieldCheck } from "lucide-react";
import UploadForm from "@/components/UploadForm";
import BookletPreview from "@/components/BookletPreview";
import { slicePdfPages } from "@/lib/pdf-slicer";
import { SAMPLE_BOOKLET } from "@/lib/sample-booklet";
import { GenerateFormInput, StudyBooklet } from "@/types/booklet";

export default function HomePage() {
  const [booklet, setBooklet] = useState<StudyBooklet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = async (file: File, input: GenerateFormInput) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const pageRangeLabel = `Sayfa ${input.startPage} - ${input.endPage}`;
      setProgressText("PDF sayfaları tarayıcıda kesiliyor...");

      const chunks = await slicePdfPages(file, input.startPage, input.endPage);

      if (chunks.length === 1) {
        setProgressText(
          "Gemini ders kitabını analiz edip OYSS kitapçığını hazırlıyor..."
        );
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "single",
            pdfBase64: chunks[0].base64,
            subject: input.subject,
            grade: input.grade,
            pageRange: pageRangeLabel,
            studentName: input.studentName,
            extraNotes: input.extraNotes,
            model: input.model,
            customApiKey: input.customApiKey,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Kitapçık oluşturulamadı.");
        }
        setBooklet(data.booklet);
      } else {
        // Büyük dosya: parçaları sırayla analiz edip birleştir
        const extractedNotes: string[] = [];
        for (let i = 0; i < chunks.length; i++) {
          setProgressText(
            `Bölüm ${i + 1}/${chunks.length} (${chunks[i].pageLabel}) inceleniyor...`
          );
          const chunkRes = await fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              mode: "extract-chunk",
              pdfBase64: chunks[i].base64,
              subject: input.subject,
              grade: input.grade,
              pageLabel: chunks[i].pageLabel,
              model: input.model,
              customApiKey: input.customApiKey,
            }),
          });
          const chunkData = await chunkRes.json();
          if (!chunkRes.ok) {
            throw new Error(
              chunkData.error ||
                `${chunks[i].pageLabel} okunurken bir hata oluştu.`
            );
          }
          extractedNotes.push(
            `### ${chunks[i].pageLabel}\n${chunkData.notes}`
          );
        }

        setProgressText(
          "Tüm bölümler birleştirilip OYSS Çalışma Kitapçığı oluşturuluyor..."
        );
        const synthRes = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "synthesize",
            combinedNotes: extractedNotes.join("\n\n"),
            subject: input.subject,
            grade: input.grade,
            pageRange: pageRangeLabel,
            studentName: input.studentName,
            extraNotes: input.extraNotes,
            model: input.model,
            customApiKey: input.customApiKey,
          }),
        });
        const synthData = await synthRes.json();
        if (!synthRes.ok) {
          throw new Error(
            synthData.error || "Kitapçık birleştirilirken hata oluştu."
          );
        }
        setBooklet(synthData.booklet);
      }
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "İşlem sırasında beklenmeyen bir hata oluştu."
      );
    } finally {
      setIsLoading(false);
      setProgressText("");
    }
  };

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Üst Başlık (Kitapçık yazdırılırken gizlenir) */}
        <div className="no-print text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200 px-3.5 py-1 text-xs font-semibold text-indigo-800">
            <GraduationCap className="w-4 h-4 text-teal-600" />
            Türkiye Yüzyılı Maarif Modeli • OYSS Yazılı Hazırlık Asistanı
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Ders Kitabından Hap Bilgi{" "}
            <span className="text-indigo-800">PDF Çalışma Kitapçığı</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Ders kitabını PDF olarak yükle, yazılıdan sorumlu olduğun sayfa
            aralığını yaz; sistem açık uçlu OYSS soru mantığına uygun, motive
            edici A4 çalışma kitapçığını saniyeler içinde hazırlasın.
          </p>
        </div>

        {booklet ? (
          <BookletPreview
            booklet={booklet}
            onReset={() => {
              setBooklet(null);
              setErrorMessage(null);
            }}
          />
        ) : (
          <>
            <UploadForm
              onGenerate={handleGenerate}
              onLoadDemo={() => setBooklet(SAMPLE_BOOKLET)}
              isLoading={isLoading}
              progressText={progressText}
              errorMessage={errorMessage}
            />

            {/* Alt Özellik Kartları */}
            <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                <BookCheck className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    %100 OYSS Açık Uçlu Uyumlu
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Şıklı test değil; öğrenme çıktısı odaklı çözümlü örnekler,
                    puanlama anahtarı ve 100 puanlık yazılı provası.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                <FileDown className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Baskıya Hazır A4 PDF Çıktı
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Türkçe karakter destekli, yazı çizgili ve ayrı cevap
                    anahtarlı çalışma kitapçığını tek tıkla PDF indir.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Büyük Ders Kitaplarına Uygun
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Seçtiğiniz sayfalar tarayıcıda kesilir ve gerekirse otomatik
                    parçalanarak Vercel sınırına takılmadan işlenir.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
