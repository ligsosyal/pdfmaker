"use client";

import React, { useRef, useState } from "react";
import {
  Download,
  Printer,
  ArrowLeft,
  Sparkles,
  Target,
  AlertTriangle,
  Lightbulb,
  CheckSquare,
  Award,
  BookMarked,
  Clock,
  FileCheck2,
} from "lucide-react";
import { StudyBooklet } from "@/types/booklet";

interface BookletPreviewProps {
  booklet: StudyBooklet;
  onReset: () => void;
}

const difficultyStyles: Record<string, string> = {
  Kolay: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Orta: "bg-amber-100 text-amber-800 border-amber-200",
  Zor: "bg-rose-100 text-rose-800 border-rose-200",
};

export default function BookletPreview({
  booklet,
  onReset,
}: BookletPreviewProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleDirectPdfDownload = async () => {
    if (!sheetRef.current) return;
    setIsExporting(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const safeName = `${booklet.grade}_${booklet.subject}_OYSS_Kitapcik`
        .replace(/[^a-zA-Z0-9ğüşıöçĞÜŞİÖÇ_-]+/g, "_")
        .replace(/_+/g, "_");

      await html2pdf()
        .set({
          margin: [10, 10, 12, 10],
          filename: `${safeName}.pdf`,
          image: { type: "jpeg", quality: 0.96 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            letterRendering: true,
            backgroundColor: "#ffffff",
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: {
            mode: ["css", "legacy"],
            before: ".page-break-before",
            avoid: ".avoid-break",
          },
        })
        .from(sheetRef.current)
        .save();
    } catch (err) {
      console.error("PDF indirme hatası:", err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const totalPracticePoints = booklet.practiceExam.reduce(
    (sum, q) => sum + (Number(q.points) || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Üst Kontrol Çubuğu (Yazdırmada Gizlenir) */}
      <div className="no-print sticky top-4 z-20 flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur border border-slate-200 rounded-2xl px-4 py-3 shadow-md">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Yeni Kitapçık
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDirectPdfDownload}
            disabled={isExporting}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-600 disabled:bg-teal-400 text-white text-sm font-semibold px-4 py-2.5 shadow-sm transition-colors"
          >
            {isExporting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                PDF Hazırlanıyor...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                PDF İndir (.pdf)
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold px-4 py-2.5 shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            A4 Yazdır / Vektör PDF
          </button>
        </div>
      </div>

      {/* A4 ÇALIŞMA KİTAPÇIĞI GÖVDESİ */}
      <div
        ref={sheetRef}
        className="booklet-sheet mx-auto max-w-[210mm] bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-10 text-slate-800 space-y-7"
      >
        {/* KAPAK BANNER */}
        <header className="avoid-break rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-teal-900 text-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300 mb-3">
            <span>Türkiye Yüzyılı Maarif Modeli • OYSS Hazırlık</span>
            <span className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full text-white">
              <Clock className="w-3.5 h-3.5" />
              Tahmini Çalışma: {booklet.estimatedStudyMinutes} dk
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
            {booklet.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            <span className="bg-white/15 px-3 py-1 rounded-lg">
              Ders: <strong>{booklet.subject}</strong>
            </span>
            <span className="bg-white/15 px-3 py-1 rounded-lg">
              Sınıf: <strong>{booklet.grade}</strong>
            </span>
            <span className="bg-white/15 px-3 py-1 rounded-lg">
              Kapsam: <strong>{booklet.pageRange}</strong>
            </span>
            {booklet.studentName && (
              <span className="bg-teal-500/30 border border-teal-300/40 px-3 py-1 rounded-lg">
                Öğrenci: <strong>{booklet.studentName}</strong>
              </span>
            )}
          </div>

          {/* Motivasyon Mesajı */}
          <div className="mt-5 rounded-xl bg-white/10 border border-white/15 p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed text-slate-100">
              {booklet.motivationMessage}
            </p>
          </div>
        </header>

        {/* 3 ADIMDA ÇALIŞMA PLANI */}
        <section className="avoid-break">
          <h2 className="font-display text-base font-bold text-indigo-950 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-teal-600" />
            Yazılıya Hazırlık Planın
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {booklet.studyPlan.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-indigo-900">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                    {item.duration}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.action}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MAARİF MODELİ ÖĞRENME ÇIKTILARI KONTROL LİSTESİ */}
        <section className="avoid-break rounded-xl border border-teal-200 bg-teal-50/50 p-4">
          <h2 className="font-display text-sm font-bold text-teal-900 uppercase tracking-wide mb-2.5 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-teal-700" />
            Bu Yazılıda Ölçülecek Öğrenme Çıktıları (Öğrendikçe İşaretle)
          </h2>
          <ul className="space-y-2">
            {booklet.learningOutcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-800"
              >
                <span className="mt-0.5 inline-block w-4 h-4 rounded border-2 border-teal-600 shrink-0 bg-white" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* HAP BİLGİ KONU ÖZETLERİ */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold text-indigo-950 border-b-2 border-indigo-100 pb-2 flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-indigo-700" />
            1. Bölüm: Hap Bilgi Konu Özetleri
          </h2>

          {booklet.topicSummaries.map((topic, idx) => (
            <article
              key={idx}
              className="avoid-break rounded-xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-indigo-50/80 px-4 py-2.5 border-b border-indigo-100 flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-indigo-950 text-sm sm:text-base">
                  {idx + 1}. {topic.heading}
                </h3>
                {topic.pageRef && (
                  <span className="text-xs font-semibold text-indigo-700 bg-white px-2.5 py-0.5 rounded-full border border-indigo-200 shrink-0">
                    {topic.pageRef}
                  </span>
                )}
              </div>

              <div className="p-4 space-y-3">
                <ul className="space-y-1.5 list-disc pl-5 text-sm text-slate-700 leading-relaxed">
                  {topic.hapBilgiler.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                      <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                      Günlük Yaşam Bağlantısı
                    </div>
                    <p className="text-xs text-emerald-950 leading-relaxed">
                      {topic.dailyLifeConnection}
                    </p>
                  </div>

                  <div className="rounded-lg bg-amber-50/80 border border-amber-200 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      Yazılıda Dikkat! (Puan Kurtarıcı)
                    </div>
                    <p className="text-xs text-amber-950 leading-relaxed">
                      {topic.examWarning}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* KRİTİK KAVRAMLAR TABLOSU */}
        {booklet.keyConcepts.length > 0 && (
          <section className="avoid-break space-y-3">
            <h2 className="font-display text-lg font-extrabold text-indigo-950 border-b-2 border-indigo-100 pb-2">
              2. Bölüm: Kritik Kavramlar Sözlüğü (Tanım + Örnek)
            </h2>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-2.5 px-3 font-semibold w-1/4">Kavram</th>
                    <th className="py-2.5 px-3 font-semibold w-2/5">
                      Kendi Cümlenle Açıklama
                    </th>
                    <th className="py-2.5 px-3 font-semibold">Somut Örnek</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {booklet.keyConcepts.map((c, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                    >
                      <td className="py-2.5 px-3 font-bold text-indigo-950 align-top">
                        {c.term}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 align-top leading-relaxed">
                        {c.explanation}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 align-top leading-relaxed">
                        {c.example}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* OYSS TAM PUAN STRATEJİSİ */}
        {booklet.oyssStrategyTips.length > 0 && (
          <section className="avoid-break space-y-3">
            <h2 className="font-display text-lg font-extrabold text-indigo-950 border-b-2 border-indigo-100 pb-2 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              3. Bölüm: OYSS Açık Uçlu Sorularda Tam Puan Stratejisi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {booklet.oyssStrategyTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5"
                >
                  <span className="inline-block text-xs font-bold text-indigo-900 bg-white border border-indigo-200 px-2.5 py-0.5 rounded-md mb-1.5">
                    Soru Kökü: &ldquo;{tip.actionVerb}&rdquo;
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {tip.howToAnswer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ÇÖZÜMLÜ ÖRNEK OYSS SORULARI */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-extrabold text-indigo-950 border-b-2 border-indigo-100 pb-2">
            4. Bölüm: Çözümlü Örnek OYSS Soruları ve Puanlama Anahtarı
          </h2>

          {booklet.workedExamples.map((ex) => (
            <div
              key={ex.number}
              className="avoid-break rounded-xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-slate-100 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm text-slate-900">
                    Örnek Soru {ex.number}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      difficultyStyles[ex.difficulty] || difficultyStyles.Orta
                    }`}
                  >
                    {ex.difficulty}
                  </span>
                </div>
                <span className="text-xs font-bold text-indigo-900 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                  {ex.points} Puan
                </span>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-[11px] font-medium text-teal-700">
                  Öğrenme Çıktısı: {ex.learningOutcome}
                </p>
                <p className="text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                  {ex.question}
                </p>

                <div className="rounded-lg bg-teal-50/60 border border-teal-200 p-3.5">
                  <p className="text-xs font-bold text-teal-900 mb-1">
                    Tam Puanlık Örnek Cevap:
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {ex.modelAnswer}
                  </p>
                </div>

                {ex.rubricSteps.length > 0 && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wide mb-1">
                      Öğretmen Puanlama Anahtarı (Neden Tam Puan Alır?)
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs text-slate-600">
                      {ex.rubricSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* MİNİ OYSS YAZILI PROVASI */}
        <section className="page-break-before space-y-4">
          <div className="avoid-break rounded-xl bg-indigo-950 text-white p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-extrabold flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-teal-300" />
                5. Bölüm: Kendini Dene! Mini OYSS Yazılı Provası
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Cevaplarını boş çizgilere kendi cümlelerinle ve işlem
                adımlarıyla yaz, ardından arka sayfadaki anahtardan kendini
                puanla.
              </p>
            </div>
            <div className="text-right text-xs font-semibold bg-white/10 px-3 py-1.5 rounded-lg">
              <div>Toplam: {totalPracticePoints} Puan</div>
              <div className="text-teal-300">Süre: 40 Dakika</div>
            </div>
          </div>

          <div className="space-y-4">
            {booklet.practiceExam.map((q) => (
              <div
                key={q.number}
                className="avoid-break rounded-xl border border-slate-300 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-indigo-950">
                      Soru {q.number}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        difficultyStyles[q.difficulty] || difficultyStyles.Orta
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    ({q.points} Puan)
                  </span>
                </div>

                <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                  {q.question}
                </p>

                {/* Yazı Çizgileri */}
                <div className="pt-2 space-y-5">
                  {Array.from({
                    length: Math.max(3, Math.min(7, q.answerLines || 4)),
                  }).map((_, lineIdx) => (
                    <div
                      key={lineIdx}
                      className="border-b border-dashed border-slate-300 h-2"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CEVAP ANAHTARI VE KENDİNİ DEĞERLENDİRME */}
        <section className="page-break-before space-y-4">
          <h2 className="font-display text-lg font-extrabold text-indigo-950 border-b-2 border-indigo-100 pb-2">
            Mini OYSS Provası — Cevap Anahtarı ve Puanlama Rehberi
          </h2>

          <div className="space-y-3">
            {booklet.practiceExam.map((q) => (
              <div
                key={q.number}
                className="avoid-break rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-900">
                    Soru {q.number} Cevap Anahtarı ({q.points} Puan)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Aldığım Puan: ____ / {q.points}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {q.answerKey}
                </p>
                <p className="text-[11px] text-teal-800 bg-teal-50 border border-teal-100 rounded-md px-2.5 py-1.5">
                  <strong>Puanlama Notu:</strong> {q.scoringNotes}
                </p>
              </div>
            ))}
          </div>

          {/* Kapanış Motivasyon Kutusu */}
          <footer className="avoid-break rounded-2xl bg-gradient-to-r from-teal-700 to-indigo-900 text-white p-5 flex items-center gap-3">
            <Award className="w-8 h-8 text-amber-300 shrink-0" />
            <div>
              <p className="font-display font-bold text-sm">
                Tebrikler, Hazırsın!
              </p>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed mt-0.5">
                {booklet.closingCheer}
              </p>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
