import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "LUMS photo size - 200 KB limit (typical) | PakCompress",
  description: "Lahore University of Management Sciences forms often ask for a photo under 200 KB. Compress your photo to 200 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/lums-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "LUMS" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "Lahore University of Management Sciences", photo: 200, signature: 50, pdf: 500 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="lums" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={200} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "LUMS" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="portalUsePx" vars={{ width: 413, height: 531, kb: 200 }} /></p>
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
