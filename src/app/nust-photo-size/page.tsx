import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "NUST photo size - 100 KB limit (typical) | PakCompress",
  description: "National University of Sciences and Technology forms often ask for a photo under 100 KB. Compress your photo to 100 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/nust-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "NUST" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "National University of Sciences and Technology", photo: 100, signature: 50, pdf: 500 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="nust" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={100} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "NUST" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="portalUsePx" vars={{ width: 413, height: 531, kb: 100 }} /></p>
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
