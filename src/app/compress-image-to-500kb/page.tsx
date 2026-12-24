import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { T } from "@/components/Translated";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "Compress image to 500KB online free - no upload | PakCompress",
  description: "Compress a photo to 500 KB in your browser. Free, fast, and private. No upload. For FPSC, PPSC, NTS, NADRA and job forms in Pakistan.",
  alternates: { canonical: "/compress-image-to-500kb" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="compressImageOnlineFree" vars={{ size: 500 }} /></h1>
      <p className="mt-3 text-slate-700"><T k="imageSizeIntro" vars={{ size: 500 }} /></p>
      <div className="mt-6"><Compressor defaultTarget={500} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="howCompressTo" vars={{ size: 500 }} /></h2>
      <p className="mt-2 text-slate-700"><T k="imageSizeHowText" vars={{ size: 500 }} /></p>
      <p className="mt-3 text-sm text-slate-500"><T k="alwaysCheckShort" /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress an image to 500 KB", href: "/guides/compress-image-to-500kb" },
        { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
        { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
        { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" }
      ]} />
    </div>
  );
}
