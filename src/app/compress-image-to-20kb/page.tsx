import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
import { T } from "@/components/Translated";
import { Compressor } from "@/components/Compressor";
export const metadata: Metadata = {
  title: "Compress image to 20KB online free - no upload | PakCompress",
  description: "Compress a photo to 20 KB in your browser. Free, fast, and private. No upload. For CNIC uploads, signatures, and FPSC, PPSC, NTS and NADRA forms in Pakistan.",
  alternates: { canonical: "/compress-image-to-20kb" },
  openGraph: {
    title: "Compress image to 20KB online free - no upload",
    description: "Shrink a photo to 20 KB in your browser for CNIC, signature and Pakistan job forms. Free, no upload, no account.",
    type: "website"
  }
};
export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is 20 KB used for in Pakistan?", acceptedAnswer: { "@type": "Answer", text: "A 20 KB limit is common for signatures and small ID photos, including CNIC uploads and the signature field on FPSC, PPSC and NTS forms. Always read the limit on your own form first, because it changes from one advertisement to the next." } },
      { "@type": "Question", name: "Will my photo still look clear at 20 KB?", acceptedAnswer: { "@type": "Answer", text: "Usually yes, if you crop tight first. A close crop of your face and shoulders needs far fewer pixels than a full scene, so the tool can keep more quality at 20 KB. A wide photo with a busy background will look softer at the same size." } },
      { "@type": "Question", name: "Is my photo uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. Compression runs in your browser. Your file never leaves your device." } },
      { "@type": "Question", name: "What if my photo cannot reach 20 KB?", acceptedAnswer: { "@type": "Answer", text: "Crop tighter, use a plain background, and save as JPG. If the tool still cannot reach 20 KB at usable quality, it steps the pixel size down and tells you the final size before you download." } }
    ]
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h1 className="text-3xl font-bold"><T k="compressImageOnlineFree" vars={{ size: 20 }} /></h1>
      <p className="mt-3 text-slate-700"><T k="imageSizeIntro" vars={{ size: 20 }} /></p>
      <div className="mt-6"><Compressor defaultTarget={20} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="whenNeed20" /></h2>
      <p className="mt-2 text-slate-700"><T k="need20Text" /></p>
      <h2 className="mt-8 text-xl font-bold"><T k="howCompressTo" vars={{ size: 20 }} /></h2>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-slate-700">
        <li><T k="steps20a" /></li>
        <li><T k="steps20b" /></li>
        <li><T k="steps20c" /></li>
        <li><T k="steps20d" /></li>
      </ol>
      <h2 className="mt-8 text-xl font-bold"><T k="tips20Heading" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><T k="tips20a" /></li>
        <li><T k="tips20b" /></li>
        <li><T k="tips20c" /></li>
        <li><T k="tips20d" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="relatedToolsGuides" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/compress-image-to-50kb" className="font-semibold text-pak"><T k="compressImageToSize" vars={{ size: 50 }} /></Link><T k="forMainPhotos" /></li>
        <li><Link href="/guides/compress-image-to-20kb-for-cnic" className="font-semibold text-pak">How to compress an image to 20 KB for a CNIC upload</Link>.</li>
        <li><Link href="/guides/compress-signature-to-20kb" className="font-semibold text-pak">How to compress a signature to 20 KB</Link>.</li>
        <li><Link href="/fpsc-photo-size" className="font-semibold text-pak"><T k="portalPhotoSize" vars={{ portal: "FPSC" }} /></Link><T k="fpscTypicalSuffix" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="questions" /></h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq20aQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq20aA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq20bQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq20bA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqUploadedServerQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqUploadedServerA" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faq20dQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faq20dA" /></p></details>
      </div>
      <p className="mt-6 text-sm text-slate-500"><T k="alwaysCheckShort" /></p>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress an image to 20 KB for a CNIC upload in Pakistan", href: "/guides/compress-image-to-20kb-for-cnic" },
        { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
        { label: "NADRA photo size: how to make a photo under 20 KB", href: "/guides/nadra-photo-size-20kb" },
        { label: "How to check a photo size in KB on your phone before you upload it", href: "/guides/check-photo-size-in-kb-on-phone" },
        { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
        { label: "Compress image to 100 KB", href: "/compress-image-to-100kb" },
        { label: "How to compress an image to 10 KB", href: "/guides/compress-image-to-10kb" }
      ]} />
    </div>
  );
}
