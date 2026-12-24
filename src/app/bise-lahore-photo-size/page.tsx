import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "BISE Lahore photo size - 50 KB limit (typical) | PakCompress",
  description: "Board of Intermediate and Secondary Education Lahore forms often ask for a photo under 50 KB. Compress your photo to 50 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/bise-lahore-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "BISE Lahore" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "Board of Intermediate and Secondary Education Lahore", photo: 50, signature: 20, pdf: 200 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="bise-lahore" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "BISE Lahore" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="portalUsePx" vars={{ width: 200, height: 250, kb: 50 }} /></p>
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
