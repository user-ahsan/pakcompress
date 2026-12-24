import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { T } from "@/components/Translated";
import { PdfCompressor } from "@/components/PdfCompressor";
export const metadata: Metadata = {
  title: "Compress PDF to 200KB online free - no upload | PakCompress",
  description: "Compress a PDF to 200 KB in your browser. Free and private. No upload. The tool tells you plainly when a text-only PDF cannot reach the target.",
  alternates: { canonical: "/compress-pdf-to-200kb" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="compressPdfOnlineFree" vars={{ size: 200 }} /></h1>
      <p className="mt-3 text-slate-700"><T k="pdfSizeIntro" vars={{ size: 200 }} /></p>
      <div className="mt-6"><PdfCompressor defaultTarget={200} /></div>
      <p className="mt-6 text-sm text-slate-500"><T k="alwaysCheckFormPage" /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress a PDF to 200 KB", href: "/guides/compress-pdf-to-200kb" },
        { label: "How to compress a PDF to 100 KB", href: "/guides/compress-pdf-to-100kb" },
        { label: "How to compress a PDF to 500 KB", href: "/guides/compress-pdf-to-500kb" },
        { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
        { label: "Compress PDF to 100 KB", href: "/compress-pdf-to-100kb" },
        { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" }
      ]} />
    </div>
  );
}
