import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
import { T, PortalNote } from "@/components/Translated";
export const metadata: Metadata = {
  title: "FPSC photo size - 50 KB limit (typical) | PakCompress",
  description: "Federal Public Service Commission forms often ask for a photo under 50 KB and a signature under 20 KB. Compress your photo to 50 KB in your browser, free, no upload. Always check the official advertisement.",
  alternates: { canonical: "/fpsc-photo-size" },
  openGraph: {
    title: "FPSC photo size - 50 KB limit (typical)",
    description: "FPSC forms often ask for a photo under 50 KB and a signature under 20 KB. Compress both in your browser, free, no upload.",
    type: "website"
  }
};
export default function Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is the FPSC photo size?", acceptedAnswer: { "@type": "Answer", text: "FPSC forms often ask for a photo under 50 KB and a signature under 20 KB. The exact limit is printed on the advertisement for each post, so read that page first. Do not use a limit from an old post." } },
      { "@type": "Question", name: "What pixel size does FPSC want?", acceptedAnswer: { "@type": "Answer", text: "It varies by advertisement. Some give a pixel size, some give only a KB limit. If your advertisement gives a pixel size, use that exact size. If it gives only a KB limit, keep the photo at passport proportions and let the tool fit it under 50 KB." } },
      { "@type": "Question", name: "What format should the FPSC photo be?", acceptedAnswer: { "@type": "Answer", text: "Usually JPG. This tool saves JPG, which is what FPSC forms normally accept." } },
      { "@type": "Question", name: "Is my photo uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. Compression runs in your browser. Your file never leaves your device." } }
    ]
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h1 className="text-3xl font-bold"><T k="portalPhotoSize" vars={{ portal: "FPSC" }} /></h1>
      <p className="mt-3 text-lg text-slate-700"><T k="portalLimitsLine" vars={{ fullName: "Federal Public Service Commission", photo: 50, signature: 20, pdf: 200 }} /></p>
      <p className="mt-2 text-slate-700"><PortalNote slug="fpsc" /></p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><T k="alwaysCheckAd" /></p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold"><T k="fpscTypicalLimits" /></h2>
      <table className="mt-3 w-full border-collapse text-left text-sm text-slate-700">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-4"><T k="tableFile" /></th>
            <th className="py-2 pr-4"><T k="tableTypicalLimit" /></th>
            <th className="py-2"><T k="tableTool" /></th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2 pr-4"><T k="candidatePhoto" /></td>
            <td className="py-2 pr-4"><T k="underKbJpg" vars={{ kb: 50 }} /></td>
            <td className="py-2"><Link href="/compress-image-to-50kb" className="font-semibold text-pak"><T k="compressImageToSize" vars={{ size: 50 }} /></Link></td>
          </tr>
          <tr className="border-b">
            <td className="py-2 pr-4"><T k="signature" /></td>
            <td className="py-2 pr-4"><T k="underKbJpg" vars={{ kb: 20 }} /></td>
            <td className="py-2"><Link href="/compress-image-to-20kb" className="font-semibold text-pak"><T k="compressImageToSize" vars={{ size: 20 }} /></Link></td>
          </tr>
          <tr>
            <td className="py-2 pr-4"><T k="pdfDocuments" /></td>
            <td className="py-2 pr-4"><T k="underKb" vars={{ kb: 200 }} /></td>
            <td className="py-2"><Link href="/compress-pdf-to-200kb" className="font-semibold text-pak"><T k="compressPdfToSize" vars={{ size: 200 }} /></Link></td>
          </tr>
        </tbody>
      </table>
      <h2 className="mt-8 text-xl font-bold"><T k="photoSizeForPortal" vars={{ portal: "FPSC" }} /></h2>
      <p className="mt-2 text-slate-700"><T k="fpscBody1" /></p>
      <p className="mt-2 text-slate-700"><T k="fpscBody2" /></p>
      <h2 className="mt-8 text-xl font-bold"><T k="commonMistakes" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><T k="fpscMistake1" /></li>
        <li><T k="fpscMistake2" /></li>
        <li><T k="fpscMistake3" /></li>
        <li><T k="fpscMistake4" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="guides" /></h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/guides/compress-photo-to-50kb-for-fpsc" className="font-semibold text-pak">How to compress a photo to 50 KB for FPSC</Link>.</li>
        <li><Link href="/guides/compress-signature-to-20kb" className="font-semibold text-pak">How to compress a signature to 20 KB</Link>.</li>
        <li><Link href="/ppsc-photo-size" className="font-semibold text-pak"><T k="portalPhotoSize" vars={{ portal: "PPSC" }} /></Link><T k="forPunjabForms" /></li>
        <li><Link href="/nts-photo-size" className="font-semibold text-pak"><T k="portalPhotoSize" vars={{ portal: "NTS" }} /></Link><T k="forNtsForms" /></li>
      </ul>
      <h2 className="mt-8 text-xl font-bold"><T k="questions" /></h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="fpscFaq1Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="fpscFaq1A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="fpscFaq2Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="fpscFaq2A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="fpscFaq3Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="fpscFaq3A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqUploadedServerQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqUploadedServerA" /></p></details>
      </div>
      <RelatedLinks title="Related guides and tools" links={[
        { label: "How to compress a photo to 50 KB for FPSC", href: "/guides/compress-photo-to-50kb-for-fpsc" },
        { label: "How to compress a signature to 20 KB", href: "/guides/compress-signature-to-20kb" },
        { label: "How to resize a photo to 413 by 531 pixels for a passport size photo", href: "/guides/resize-photo-to-413x531-pixels" },
        { label: "Compress image to 50 KB", href: "/compress-image-to-50kb" },
        { label: "Compress image to 20 KB", href: "/compress-image-to-20kb" },
        { label: "Compress PDF to 200 KB", href: "/compress-pdf-to-200kb" },
        { label: "PPSC photo size", href: "/ppsc-photo-size" },
        { label: "NTS photo size", href: "/nts-photo-size" }
      ]} />
    </div>
  );
}
