import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
import { Compressor } from "@/components/Compressor";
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
      <h1 className="text-3xl font-bold">FPSC photo size</h1>
      <p className="mt-3 text-lg text-slate-700">Federal Public Service Commission. Typical photo limit: under 50 KB. Typical signature limit: under 20 KB. Typical PDF limit: under 200 KB.</p>
      <p className="mt-2 text-slate-700">FPSC online forms often ask for a photo under 50 KB and a signature under 20 KB.</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Always check the official advertisement, because requirements change from one post to the next. The limits on this page are typical limits, not official rules.</p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold">Typical FPSC limits</h2>
      <table className="mt-3 w-full border-collapse text-left text-sm text-slate-700">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-4">File</th>
            <th className="py-2 pr-4">Typical limit</th>
            <th className="py-2">Tool</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2 pr-4">Candidate photo</td>
            <td className="py-2 pr-4">Under 50 KB, JPG</td>
            <td className="py-2"><Link href="/compress-image-to-50kb" className="font-semibold text-pak">Compress image to 50 KB</Link></td>
          </tr>
          <tr className="border-b">
            <td className="py-2 pr-4">Signature</td>
            <td className="py-2 pr-4">Under 20 KB, JPG</td>
            <td className="py-2"><Link href="/compress-image-to-20kb" className="font-semibold text-pak">Compress image to 20 KB</Link></td>
          </tr>
          <tr>
            <td className="py-2 pr-4">PDF documents</td>
            <td className="py-2 pr-4">Under 200 KB</td>
            <td className="py-2"><Link href="/compress-pdf-to-200kb" className="font-semibold text-pak">Compress PDF to 200 KB</Link></td>
          </tr>
        </tbody>
      </table>
      <h2 className="mt-8 text-xl font-bold">Photo size for FPSC</h2>
      <p className="mt-2 text-slate-700">Read the advertisement first and note the KB limit, the pixel size if one is given, and the format. If the advertisement gives a pixel size, use that exact size. If it gives only a KB limit, keep the photo at passport proportions, with your head and shoulders filling most of the frame, and compress it to 50 KB with the tool above. Then download it and check the size on your phone before you upload it.</p>
      <p className="mt-2 text-slate-700">Do not reuse a limit from an old post. FPSC changes the limits from one advertisement to the next, and a photo that passed last year can fail this year. Keep a copy of the final photo and signature in a folder on your phone, named clearly, for example fpsc-photo-50kb.jpg and fpsc-sign-20kb.jpg, so you can reuse them for the next post if the limits are the same.</p>
      <h2 className="mt-8 text-xl font-bold">Common mistakes</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li>Compressing the main photo to 20 KB. That limit is usually for the signature, not the photo.</li>
        <li>Uploading a PNG. FPSC forms normally want JPG.</li>
        <li>Using a screenshot of a photo. It adds blur and extra KB. Use the original photo.</li>
        <li>Uploading a file that is 51 KB. Forms count strictly, so aim for 49 KB or under.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Guides</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/guides/compress-photo-to-50kb-for-fpsc" className="font-semibold text-pak">How to compress a photo to 50 KB for FPSC</Link>.</li>
        <li><Link href="/guides/compress-signature-to-20kb" className="font-semibold text-pak">How to compress a signature to 20 KB</Link>.</li>
        <li><Link href="/ppsc-photo-size" className="font-semibold text-pak">PPSC photo size</Link>, for Punjab Public Service Commission forms.</li>
        <li><Link href="/nts-photo-size" className="font-semibold text-pak">NTS photo size</Link>, for National Testing Service forms.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Questions</h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold">What is the FPSC photo size?</summary><p className="mt-2 text-sm text-slate-600">FPSC forms often ask for a photo under 50 KB and a signature under 20 KB. The exact limit is printed on the advertisement for each post, so read that page first.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">What pixel size does FPSC want?</summary><p className="mt-2 text-sm text-slate-600">It varies by advertisement. If your advertisement gives a pixel size, use that exact size. If it gives only a KB limit, keep the photo at passport proportions and let the tool fit it under 50 KB.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">What format should the FPSC photo be?</summary><p className="mt-2 text-sm text-slate-600">Usually JPG. This tool saves JPG, which is what FPSC forms normally accept.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">Is my photo uploaded to a server?</summary><p className="mt-2 text-sm text-slate-600">No. All work runs in your browser. Your file never leaves your device.</p></details>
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
