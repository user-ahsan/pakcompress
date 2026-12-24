import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { T } from "@/components/Translated";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "Compress image to 200KB online free - no upload | PakCompress",
  description: "Compress a photo to 200 KB in your browser. Free, fast, and private. No upload. For FPSC, PPSC, NTS, NADRA and job forms in Pakistan.",
  alternates: { canonical: "/compress-image-to-200kb" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="compressImageOnlineFree" vars={{ size: 200 }} /></h1>
      <p className="mt-3 text-slate-700"><T k="imageSizeIntro" vars={{ size: 200 }} /></p>
      <div className="mt-6"><Compressor defaultTarget={200} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="howCompressTo" vars={{ size: 200 }} /></h2>
      <p className="mt-2 text-slate-700"><T k="imageSizeHowText" vars={{ size: 200 }} /></p>
      <p className="mt-3 text-sm text-slate-500"><T k="alwaysCheckShort" /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
        { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
        { label: "UHS photo size: how to resize a photo for UHS admission forms", href: "/guides/uhs-photo-size-guide" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "Compress image to 500 KB", href: "/compress-image-to-500kb" },
        { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" }
      ]} />
    </div>
  );
}
