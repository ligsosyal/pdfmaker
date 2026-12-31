import { PDFDocument } from "pdf-lib";

export interface SlicedPdfChunk {
  base64: string;
  startPage: number;
  endPage: number;
  pageLabel: string;
  sizeBytes: number;
}

// Vercel Serverless Function payload sınırı 4.5 MB'dir.
// Base64 kodlama boyutu ~%33 artırdığı için her parçayı 2.7 MB altında tutuyoruz.
const MAX_CHUNK_BYTES = Math.floor(2.7 * 1024 * 1024);

function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, Array.from(sub));
  }
  return btoa(binary);
}

export async function inspectPdf(
  file: File
): Promise<{ pageCount: number; fileSizeMB: number }> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });
  return {
    pageCount: pdfDoc.getPageCount(),
    fileSizeMB: Number((file.size / (1024 * 1024)).toFixed(2)),
  };
}

async function extractRangeBytes(
  sourceDoc: PDFDocument,
  startPage: number,
  endPage: number
): Promise<Uint8Array> {
  const outDoc = await PDFDocument.create();
  const indices: number[] = [];
  for (let p = startPage; p <= endPage; p++) {
    indices.push(p - 1);
  }
  const copiedPages = await outDoc.copyPages(sourceDoc, indices);
  for (const page of copiedPages) {
    outDoc.addPage(page);
  }
  return await outDoc.save();
}

async function sliceRecursively(
  sourceDoc: PDFDocument,
  startPage: number,
  endPage: number
): Promise<SlicedPdfChunk[]> {
  const bytes = await extractRangeBytes(sourceDoc, startPage, endPage);

  if (bytes.byteLength <= MAX_CHUNK_BYTES || startPage === endPage) {
    return [
      {
        base64: uint8ArrayToBase64(bytes),
        startPage,
        endPage,
        pageLabel:
          startPage === endPage
            ? `Sayfa ${startPage}`
            : `Sayfa ${startPage}-${endPage}`,
        sizeBytes: bytes.byteLength,
      },
    ];
  }

  const mid = Math.floor((startPage + endPage) / 2);
  const left = await sliceRecursively(sourceDoc, startPage, mid);
  const right = await sliceRecursively(sourceDoc, mid + 1, endPage);
  return [...left, ...right];
}

export async function slicePdfPages(
  file: File,
  startPage: number,
  endPage: number
): Promise<SlicedPdfChunk[]> {
  const arrayBuffer = await file.arrayBuffer();
  const sourceDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });
  const totalPages = sourceDoc.getPageCount();

  if (startPage < 1 || endPage > totalPages || startPage > endPage) {
    throw new Error(
      `Geçersiz sayfa aralığı. PDF toplam ${totalPages} sayfadır (1 - ${totalPages} arası seçiniz).`
    );
  }

  const chunks = await sliceRecursively(sourceDoc, startPage, endPage);
  for (const chunk of chunks) {
    if (chunk.sizeBytes > 3.3 * 1024 * 1024) {
      throw new Error(
        `${chunk.pageLabel} tek başına ${(chunk.sizeBytes / (1024 * 1024)).toFixed(1)} MB boyutunda (yüksek çözünürlüklü tarama). Lütfen PDF'i sıkıştırıp tekrar yükleyin.`
      );
    }
  }
  return chunks;
}
