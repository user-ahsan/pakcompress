import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "NUST photo size - 100 KB limit (typical) | PakCompress",
  description: "National University of Sciences and Technology forms often ask for a photo under 100 KB. Compress your photo to 100 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/nust-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">NUST photo size</h1>
      <p className="mt-3 text-lg text-slate-700">National University of Sciences and Technology. Typical photo limit: under 100 KB. Typical signature limit: under 50 KB. Typical PDF limit: under 500 KB.</p>
      <p className="mt-2 text-slate-700">NUST admission forms often ask for a photo under 100 KB.</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Always check the official advertisement, because requirements change from one post to the next. The limits on this page are typical limits, not official rules.</p>
      <div className="mt-6"><Compressor defaultTarget={100} /></div>
      <h2 className="mt-8 text-xl font-bold">Photo size for NUST</h2>
      <p className="mt-2 text-slate-700">Use 413 by 531 px for a passport size photo when the form asks for that size. Compress the photo to 100 KB with the tool above, then download it and check the size on your phone before you upload it.</p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "NUST photo size: how to resize a photo for NUST admission forms", href: "/guides/nust-photo-size-guide" },
        { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
        { label: "How to compress an image to 100 KB for a job portal in Pakistan", href: "/guides/compress-image-to-100kb-for-job-portal" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
        { label: "UHS photo size", href: "/uhs-photo-size" },
        { label: "LUMS photo size", href: "/lums-photo-size" }
      ]} />
    </div>
  );
}
