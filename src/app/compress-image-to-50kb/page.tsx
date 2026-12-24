import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
import { T, Need50Text } from "@/components/Translated";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "Compress image to 50KB online free - no upload | PakCompress",
  description: "Compress a photo to 50 KB in your browser. Free, fast, and private. No upload. For FPSC, PPSC, NTS, NADRA and university forms in Pakistan.",
  alternates: { canonical: "/compress-image-to-50kb" },
  openGraph: {
    title: "Compress image to 50KB online free - no upload",
    description: "Shrink a photo to 50 KB in your browser for FPSC, PPSC, NTS and Pakistan job forms. Free, no upload, no account.",
    type: "website"
  }
};
export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is 50 KB used for in Pakistan?", acceptedAnswer: { "@type": "Answer", text: "50 KB is the most common limit for a main candidate photo on FPSC, PPSC, NTS and university admission forms in Pakistan. It is also used for NADRA Pak-ID uploads and many job portals. Always read the limit on your own form first." } },
      { "@type": "Question", name: "How do I keep my face clear at 50 KB?", acceptedAnswer: { "@type": "Answer", text: "Crop tight around your head and shoulders, use a plain light background, and take the photo in good daylight. The tool then keeps the highest quality that fits under 50 KB, so a clean source photo matters more than any setting." } },
      { "@type": "Question", name: "Is my photo uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. Compression runs in your browser. Your file never leaves your device." } },
      { "@type": "Question", name: "What is the difference between 20 KB and 50 KB?", acceptedAnswer: { "@type": "Answer", text: "20 KB is for signatures and small ID photos. 50 KB is for a main candidate photo. Do not compress a main photo down to 20 KB unless the form asks for 20 KB, because it will look worse than it needs to." } }
    ]
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h1 className="text-3xl font-bold"><T k="compressImageOnlineFree" vars={{ size: 50 }} /></h1>
      <p className="mt-3 text-slate-700"><T k="imageSizeIntro" vars={{ size: 50 }} /></p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="whenNeed50" /></h2>
      <p className="mt-2 text-slate-700"><Need50Text /></p>
      <h2 className="mt-8 text-xl font-bold"><T k="howCompressTo" vars={{ size: 50 }} /></h2>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-slate-700">
        <li><T k="steps50a" /></li>
        <li><T k="steps50b" /></li>
        <li><T k="steps50c" /></li>
        <li><T k="steps50d" /></li>
      </ol>
      <h2 className="mt-8 text-xl font-bold"><T k="whyReject50" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><T k="reject50a" /></li>
        <li><T k="reject50b" /></li>
        <li><T k="reject50c" /></li>
        <li><T k="reject50d" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="relatedToolsGuides" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/fpsc-photo-size" className="font-semibold text-pak"><T k="portalPhotoSize" vars={{ portal: "FPSC" }} /></Link><T k="typicalLimitsSuffix" /></li>
        <li><Link href="/guides/compress-photo-to-50kb-for-fpsc" className="font-semibold text-pak">How to compress a photo to 50 KB for FPSC</Link>.</li>
        <li><Link href="/guides/compress-photo-to-50kb-for-ppsc" className="font-semibold text-pak">How to compress a photo to 50 KB for PPSC</Link>.</li>
        <li><Link href="/compress-image-to-20kb" className="font-semibold text-pak"><T k="compressImageToSize" vars={{ size: 20 }} /></Link><T k="forSignaturesCnic" /></li>
        <li><Link href="/compress-image-to-100kb" className="font-semibold text-pak"><T k="compressImageToSize" vars={{ size: 100 }} /></Link><T k="forUniversityHec" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="questions" /></h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq50aQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq50aA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq50bQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq50bA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqUploadedServerQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqUploadedServerA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq50dQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq50dA" /></p></details>
      </div>
      <p className="mt-6 text-sm text-slate-500"><T k="alwaysCheckShort" /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
        { label: "How to compress a photo to 50 KB for PPSC", href: "/guides/compress-photo-to-50kb-for-ppsc" },
        { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
        { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
        { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "Compress image to 200 KB", href: "/compress-image-to-200kb" }
      ]} />
    </div>
  );
}
