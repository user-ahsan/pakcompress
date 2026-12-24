import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "PU photo size - 100 KB limit (typical) | PakCompress",
  description: "University of the Punjab forms often ask for a photo under 100 KB. Compress your photo to 100 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/pu-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "PU" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "University of the Punjab", photo: 100, signature: 50, pdf: 500 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="pu" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={100} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "PU" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="portalUsePx" vars={{ width: 413, height: 531, kb: 100 }} /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "Punjab University photo size: how to resize a photo for PU admission forms", href: "/guides/pu-photo-size-guide" },
        { label: "How to compress an image to 200 KB for a university admission form", href: "/guides/compress-image-to-200kb-for-university" },
        { label: "HEC photo size for attestation and scholarships in Pakistan", href: "/guides/hec-photo-size-attestation" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "Compress PDF to 500 KB", href: "/compress-pdf-to-500kb" },
        { label: "UHS photo size", href: "/uhs-photo-size" },
        { label: "NUST photo size", href: "/nust-photo-size" }
      ]} />
    </div>
  );
}
