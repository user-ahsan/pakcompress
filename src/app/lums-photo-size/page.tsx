import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "LUMS photo size - 200 KB limit (typical) | PakCompress",
  description: "Lahore University of Management Sciences forms often ask for a photo under 200 KB. Compress your photo to 200 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/lums-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">LUMS photo size</h1>
      <p className="mt-3 text-lg text-slate-700">Lahore University of Management Sciences. Typical photo limit: under 200 KB. Typical signature limit: under 50 KB. Typical PDF limit: under 500 KB.</p>
      <p className="mt-2 text-slate-700">LUMS admission forms often accept a photo under 200 KB.</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Always check the official advertisement, because requirements change from one post to the next. The limits on this page are typical limits, not official rules.</p>
      <div className="mt-6"><Compressor defaultTarget={200} /></div>
      <h2 className="mt-8 text-xl font-bold">Photo size for LUMS</h2>
      <p className="mt-2 text-slate-700">Use 413 by 531 px for a passport size photo when the form asks for that size. Compress the photo to 200 KB with the tool above, then download it and check the size on your phone before you upload it.</p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "LUMS photo size: how to resize a photo for LUMS admission forms", href: "/guides/lums-photo-size-guide" },
        { label: "How to compress an image to 500 KB", href: "/guides/compress-image-to-500kb" },
        { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
        { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" },
        { label: "Compress image to 500 KB", href: "/compress-image-to-500kb" },
        { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
        { label: "IBA photo size", href: "/iba-photo-size" },
        { label: "NUST photo size", href: "/nust-photo-size" }
      ]} />
    </div>
  );
}
