"use client";

import React, { useRef, useState } from "react";
import {
  BookOpen,
  FileText,
  Sparkles,
  UploadCloud,
  Settings2,
  Eye,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { inspectPdf } from "@/lib/pdf-slicer";
import { GenerateFormInput } from "@/types/booklet";

const SUBJECTS = [
  "Matematik",
  "Fen Bilimleri",
  "Türkçe",
  "Sosyal Bilgiler",
  "T.C. İnkılap Tarihi ve Atatürkçülük",
  "Din Kültürü ve Ahlak Bilgisi",
  "İngilizce",
  "Türk Dili ve Edebiyatı",
  "Fizik",
  "Kimya",
  "Biyoloji",
  "Tarih",
  "Coğrafya",
  "Felsefe",
  "Diğer (Özel Ders)",
];

const GRADES = [
  "5. Sınıf",
  "6. Sınıf",
  "7. Sınıf",
  "9. Sınıf",
  "10. Sınıf",
  "11. Sınıf",
  "8. Sınıf",
  "12. Sınıf",
];

interface UploadFormProps {
  onGenerate: (file: File, input: GenerateFormInput) => Promise<void>;
  onLoadDemo: () => void;
  isLoading: boolean;
  progressText: string;
  errorMessage: string | null;
}

export default function UploadForm({
  onGenerate,
  onLoadDemo,
  isLoading,
  progressText,
  errorMessage,
}: UploadFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [pdfMeta, setPdfMeta] = useState<{
    pageCount: number;
    fileSizeMB: number;
  } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const [subject, setSubject] = useState("Fen Bilimleri");
  const [customSubject, setCustomSubject] = useState("");
  const [grade, setGrade] = useState("6. Sınıf");
  const [startPage, setStartPage] = useState<number>(1);
  const [endPage, setEndPage] = useState<number>(15);
  const [studentName, setStudentName] = useState("");
  const [extraNotes, setExtraNotes] = useState("");

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [model, setModel] = useState("gemini-3.8-flash");
  const [customApiKey, setCustomApiKey] = useState("");

  const handleFileChange = async (selected: File | null) => {
    setFileError(null);
    if (!selected) return;
    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setFileError("Lütfen yalnızca PDF formatında ders kitabı yükleyin.");
      return;
    }

    try {
      const meta = await inspectPdf(selected);
      setFile(selected);
      setPdfMeta(meta);
      setStartPage(1);
      setEndPage(Math.min(15, meta.pageCount));
    } catch {
      setFileError(
        "PDF dosyası okunamadı. Dosyanın bozuk veya şifreli olmadığından emin olun."
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFileError(null);

    if (!file || !pdfMeta) {
      setFileError("Devam etmek için önce bir ders kitabı PDF'i yükleyin.");
      return;
    }
    if (
      startPage < 1 ||
      endPage > pdfMeta.pageCount ||
      startPage > endPage
    ) {
      setFileError(
        `Sayfa aralığı 1 ile ${pdfMeta.pageCount} arasında ve başlangıç ≤ bitiş olmalıdır.`
      );
      return;
    }

    const finalSubject =
      subject === "Diğer (Özel Ders)" && customSubject.trim()
        ? customSubject.trim()
        : subject;

    await onGenerate(file, {
      subject: finalSubject,
      grade,
      startPage,
      endPage,
      studentName: studentName.trim(),
      extraNotes: extraNotes.trim(),
      model,
      customApiKey: customApiKey.trim(),
    });
  };

  const selectedPageCount =
    endPage >= startPage ? endPage - startPage + 1 : 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6"
    >
      {/* PDF Yükleme Alanı */}
      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-2">
          1. Ders Kitabı PDF Dosyası
        </label>
        <div
          onClick={() => !isLoading && fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (isLoading) return;
            const dropped = e.dataTransfer.files?.[0];
            if (dropped) handleFileChange(dropped);
          }}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
            file
              ? "border-teal-400 bg-teal-50/40"
              : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
            disabled={isLoading}
          />
          {file && pdfMeta ? (
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2 className="w-9 h-9 text-teal-600" />
              <p className="font-semibold text-slate-800 break-all">
                {file.name}
              </p>
              <p className="text-xs text-slate-600">
                Toplam <strong>{pdfMeta.pageCount} sayfa</strong> •{" "}
                {pdfMeta.fileSizeMB} MB — Yalnızca seçeceğiniz sayfalar işlenir
              </p>
              <span className="text-xs text-indigo-600 font-medium underline">
                Başka PDF seçmek için tıklayın
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <UploadCloud className="w-10 h-10 text-indigo-500" />
              <p className="font-medium text-slate-700">
                Ders kitabı PDF&apos;ini buraya sürükleyin veya seçin
              </p>
              <p className="text-xs text-slate-500">
                Büyük MEB ders kitapları desteklenir — sayfa kesme işlemi
                tarayıcınızda güvenle yapılır.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Ders, Sınıf ve Sayfa Aralığı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">
            2. Ders Adı
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {subject === "Diğer (Özel Ders)" && (
            <input
              type="text"
              placeholder="Ders adını yazın..."
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              disabled={isLoading}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 outline-none"
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">
            3. Sınıf Düzeyi
          </label>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
          >
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sorumlu Olunan Sayfa Aralığı */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-indigo-600" />
            4. Sorumlu Olunan Sayfa Aralığı (PDF Sayfa Numarası)
          </label>
          {selectedPageCount > 0 && (
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
              {selectedPageCount} sayfa seçildi
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="block text-xs text-slate-500 mb-1">
              Başlangıç Sayfası
            </span>
            <input
              type="number"
              min={1}
              max={pdfMeta?.pageCount || 9999}
              value={startPage}
              onChange={(e) => setStartPage(Number(e.target.value))}
              disabled={isLoading}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:border-indigo-500 outline-none"
            />
          </div>
          <div>
            <span className="block text-xs text-slate-500 mb-1">
              Bitiş Sayfası
            </span>
            <input
              type="number"
              min={1}
              max={pdfMeta?.pageCount || 9999}
              value={endPage}
              onChange={(e) => setEndPage(Number(e.target.value))}
              disabled={isLoading}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:border-indigo-500 outline-none"
            />
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          İpucu: PDF okuyucunuzdaki sayfa numarasını girin. En iyi özet kalitesi
          için tek seferde 10–35 sayfa arası ünite/bölüm seçmeniz önerilir.
        </p>
      </div>

      {/* Kişiselleştirme */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">
            Öğrenci Adı <span className="font-normal text-slate-400">(İsteğe bağlı)</span>
          </label>
          <input
            type="text"
            placeholder="Örn: Zeynep"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">
            Öğretmen Senaryo / Odak Notu{" "}
            <span className="font-normal text-slate-400">(İsteğe bağlı)</span>
          </label>
          <input
            type="text"
            placeholder="Örn: 2. Senaryo, özellikle grafik soruları"
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Gelişmiş Ayarlar (Model & Kendi API Anahtarı) */}
      <div className="border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1.5"
        >
          <Settings2 className="w-3.5 h-3.5" />
          Gelişmiş Ayarlar (Gemini Modeli / Özel API Anahtarı)
        </button>

        {showAdvanced && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Gemini Modeli
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={isLoading}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="gemini-3.8-flash">
                  gemini-3.8-flash (Önerilen - Yüksek Kalite)
                </option>
                <option value="gemini-3.5-flash-lite">
                  gemini-3.5-flash-lite (Hızlı & Ekonomik)
                </option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Özel Gemini API Anahtarı (Opsiyonel)
              </label>
              <input
                type="password"
                placeholder="Vercel ortam değişkeni varsa boş bırakın"
                value={customApiKey}
                onChange={(e) => setCustomApiKey(e.target.value)}
                disabled={isLoading}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* Hata Kutusu */}
      {(fileError || errorMessage) && (
        <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-800">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
          <span>{fileError || errorMessage}</span>
        </div>
      )}

      {/* Aksiyon Butonları */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-900 hover:bg-indigo-800 disabled:bg-indigo-400 text-white font-semibold px-6 py-3.5 text-sm shadow-sm transition-all"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>{progressText || "Kitapçık Hazırlanıyor..."}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>OYSS Çalışma Kitapçığını Hazırla</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onLoadDemo}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 text-sm transition-colors"
        >
          <Eye className="w-4 h-4 text-teal-600" />
          <span>Örnek Kitapçık (Demo)</span>
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
        <BookOpen className="w-4 h-4 text-teal-600 shrink-0" />
        <span>
          Çıktı, Türkiye Yüzyılı Maarif Modeli açık uçlu / kısa cevaplı OYSS
          mantığına göre A4 PDF çalışma kitapçığı olarak hazırlanır.
        </span>
      </div>
    </form>
  );
}
