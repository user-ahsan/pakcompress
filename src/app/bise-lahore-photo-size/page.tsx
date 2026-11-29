import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "BISE Lahore photo size - 50 KB limit (typical) | PakCompress",
  description: "Board of Intermediate and Secondary Education Lahore forms often ask for a photo under 50 KB. Compress your photo to 50 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/bise-lahore-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">BISE Lahore photo size</h1>
      <p className="mt-3 text-lg text-slate-700">Board of Intermediate and Secondary Education Lahore. Typical photo limit: under 50 KB. Typical signature limit: under 20 KB. Typical PDF limit: under 200 KB.</p>
      <p className="mt-2 text-slate-700">BISE exam forms often ask for a photo under 50 KB.</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Always check the official advertisement, because requirements change from one post to the next. The limits on this page are typical limits, not official rules.</p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold">Photo size for BISE Lahore</h2>
      <p className="mt-2 text-slate-700">Use 200 by 250 px for a passport size photo when the form asks for that size. Compress the photo to 50 KB with the tool above, then download it and check the size on your phone before you upload it.</p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "BISE Lahore photo size: how to resize a photo for BISE Lahore forms", href: "/guides/bise-lahore-photo-size-guide" },
        { label: "How to resize a photo to 200 by 250 pixels", href: "/guides/resize-photo-to-200x250-pixels" },
        { label: "NTS photo size: how to resize a photo for NTS forms", href: "/guides/nts-photo-size" },
        { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
        { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
        { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
        { label: "BISE Karachi photo size", href: "/bise-karachi-photo-size" },
        { label: "NTS photo size", href: "/nts-photo-size" }
      ]} />
    </div>
  );
}
