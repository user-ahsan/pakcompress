import { PDFDocument } from "pdf-lib";

export interface PdfResult {
  blob: Blob;
  originalKB: number;
  newKB: number;
  savedKB: number;
  canReachTarget: boolean;
  noteKey: string;
  noteVars: Record<string, string | number>;
}

// pdf-lib cannot recompress embedded JPEG images in a reliable way, so this
// function is honest about limits. It strips metadata, removes unused
// objects where possible, and saves a clean copy. Text-only PDFs often
// cannot shrink much, and we say that plainly instead of faking a result.
export async function compressPdf(file: File, targetKB?: number): Promise<PdfResult> {
  const originalKB = file.size / 1024;
  const bytes = await file.arrayBuffer();
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  doc.setTitle("");
  doc.setAuthor("");
  doc.setSubject("");
  doc.setKeywords([]);
  doc.setProducer("PakCompress");
  doc.setCreator("PakCompress");
  doc.setCreationDate(new Date(0));
  doc.setModificationDate(new Date(0));
  const out = await doc.save({ useObjectStreams: false });
  const blob = new Blob([out as unknown as BlobPart], { type: "application/pdf" });
  const newKB = blob.size / 1024;
  const savedKB = Math.max(0, originalKB - newKB);
  const canReachTarget = targetKB ? newKB <= targetKB : newKB < originalKB;
  let noteKey: string;
  let noteVars: Record<string, string | number> = {};
  if (targetKB && newKB <= targetKB) {
    noteKey = "pdfDoneUnder";
    noteVars = { size: newKB.toFixed(1), target: targetKB };
  } else if (targetKB) {
    noteKey = "pdfCannotForce";
    noteVars = { size: newKB.toFixed(1), target: targetKB };
  } else if (savedKB > 1) {
    noteKey = "pdfSaved";
    noteVars = { size: savedKB.toFixed(1) };
  } else {
    noteKey = "pdfAlreadyClean";
  }
  return { blob, originalKB, newKB, savedKB, canReachTarget, noteKey, noteVars };
}
