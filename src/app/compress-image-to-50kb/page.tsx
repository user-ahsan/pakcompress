import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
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
      <h1 className="text-3xl font-bold">Compress image to 50 KB online free</h1>
      <p className="mt-3 text-slate-700">Drop your photo, pick 50 KB, and download the result. Your file never leaves your browser. Use this size when a form in Pakistan asks for a photo under 50 KB.</p>
      <div className="mt-6"><Compressor defaultTarget={50} /></div>
      <h2 className="mt-8 text-xl font-bold">When you need 50 KB</h2>
      <p className="mt-2 text-slate-700">50 KB is the most common limit for a main candidate photo in Pakistan. FPSC, PPSC and NTS forms often ask for it, and so do university admissions, NADRA Pak-ID uploads, and many job portals. If your advertisement says 50 KB, this is the page to use. If it says 20 KB, that is usually the signature, not the photo, so use the <Link href="/compress-image-to-20kb" className="font-semibold text-pak">20 KB tool</Link> for the signature and this page for the photo.</p>
      <h2 className="mt-8 text-xl font-bold">How to compress to 50 KB</h2>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-slate-700">
        <li>Read the advertisement first and note three things: the KB limit, the pixel size if one is given, and the format, usually JPG.</li>
        <li>Crop the photo so your head and shoulders fill most of the frame, the way a passport photo looks.</li>
        <li>Drop the photo in the box above. The tool tries full size first, then steps the pixel size down if needed. It keeps the highest quality that fits under 50 KB.</li>
        <li>Download the file and check the size on your phone before you upload it to the form. Keep a copy named clearly, for example fpsc-photo-50kb.jpg, so you can reuse it for the next post.</li>
      </ol>
      <h2 className="mt-8 text-xl font-bold">Why forms reject a 50 KB photo</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li>The file is 52 KB, not 50 KB. Forms count strictly, so aim for 49 KB or under to leave room for rounding.</li>
        <li>The format is PNG or WebP, and the form only accepts JPG. This tool saves JPG.</li>
        <li>The pixel size is wrong. A KB limit and a pixel size are two different rules, and a form can reject a photo for either one.</li>
        <li>The photo is a screenshot of a photo, which adds blur and extra KB. Use the original photo from your camera roll.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Related tools and guides</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/fpsc-photo-size" className="font-semibold text-pak">FPSC photo size</Link>, typical photo, signature and PDF limits for FPSC forms.</li>
        <li><Link href="/guides/compress-photo-to-50kb-for-fpsc" className="font-semibold text-pak">How to compress a photo to 50 KB for FPSC</Link>.</li>
        <li><Link href="/guides/compress-photo-to-50kb-for-ppsc" className="font-semibold text-pak">How to compress a photo to 50 KB for PPSC</Link>.</li>
        <li><Link href="/compress-image-to-20kb" className="font-semibold text-pak">Compress image to 20 KB</Link>, for signatures and CNIC uploads.</li>
        <li><Link href="/compress-image-to-100kb" className="font-semibold text-pak">Compress image to 100 KB</Link>, for university and HEC forms that allow a larger photo.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Questions</h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold">What is 50 KB used for in Pakistan?</summary><p className="mt-2 text-sm text-slate-600">50 KB is the most common limit for a main candidate photo on FPSC, PPSC, NTS and university admission forms. Always read the limit on your own form first.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">How do I keep my face clear at 50 KB?</summary><p className="mt-2 text-sm text-slate-600">Crop tight, use a plain light background, and take the photo in good daylight. A clean source photo matters more than any setting.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">Is my photo uploaded to a server?</summary><p className="mt-2 text-sm text-slate-600">No. All work runs in your browser. Your file never leaves your device.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">What is the difference between 20 KB and 50 KB?</summary><p className="mt-2 text-sm text-slate-600">20 KB is for signatures and small ID photos. 50 KB is for a main candidate photo. Do not compress a main photo down to 20 KB unless the form asks for it.</p></details>
      </div>
      <p className="mt-6 text-sm text-slate-500">Always check the official advertisement for the form you want. Requirements change.</p>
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
