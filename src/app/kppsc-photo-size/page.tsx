import type { Metadata } from "next";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "KPPSC photo size - 50 KB limit (typical) | PakCompress",
  description: "Khyber Pakhtunkhwa Public Service Commission forms often ask for a photo under 50 KB. Compress your photo to 50 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/kppsc-photo-size" }
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "KPPSC" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "Khyber Pakhtunkhwa Public Service Commission", photo: 50, signature: 20, pdf: 200 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="kppsc" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "KPPSC" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="portalUsePx" vars={{ width: 413, height: 531, kb: 50 }} /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "KPPSC photo size: how to resize a photo for KPPSC forms", href: "/guides/kppsc-photo-size-guide" },
        { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
        { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
        { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
        { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
        { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
        { label: "SPSC photo size", href: "/spsc-photo-size" },
        { label: "BPSC photo size", href: "/bpsc-photo-size" }
      ]} />
    </div>
  );
}
