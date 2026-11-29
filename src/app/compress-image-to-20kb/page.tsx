import type { Metadata } from "next";
import Link from "next/link";
import RelatedLinks from "@/components/RelatedLinks";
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
      <h1 className="text-3xl font-bold">Compress image to 20 KB online free</h1>
      <p className="mt-3 text-slate-700">Drop your photo, pick 20 KB, and download the result. Your file never leaves your browser. Use this size when a form in Pakistan asks for a photo under 20 KB.</p>
      <div className="mt-6"><Compressor defaultTarget={20} /></div>
      <h2 className="mt-8 text-xl font-bold">When you need 20 KB</h2>
      <p className="mt-2 text-slate-700">20 KB is a tight limit, and it is almost always for a small image, not a full photo. The most common cases are a scanned signature, a CNIC upload, and the signature field on FPSC, PPSC and NTS forms. Some job portals also ask for a small candidate photo at 20 KB. If your form asks for a main photo, check the number again first. Many main photos are 50 KB, not 20 KB, and using the wrong target is the most common reason a form rejects an upload.</p>
      <h2 className="mt-8 text-xl font-bold">How to compress to 20 KB</h2>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-slate-700">
        <li>Crop the photo tight around your face, or around the signature, before you compress it. A tight crop is the single biggest quality win at 20 KB.</li>
        <li>Drop the cropped photo in the box above. The tool tries full size first, then steps the pixel size down if needed.</li>
        <li>It keeps the highest quality that fits under 20 KB. Download the file and check the size on your phone before you upload it to the form.</li>
        <li>If the result looks blurry, retake the photo against a plain wall in good light instead of pushing the quality lower. Patterned backgrounds cost a lot of KB.</li>
      </ol>
      <h2 className="mt-8 text-xl font-bold">Tips for a clear 20 KB photo</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li>Save as JPG. PNG has no quality setting, so it only gets smaller by shrinking pixels.</li>
        <li>Use a plain, light background. A busy room behind you can double the file size.</li>
        <li>Keep the face large in the frame. A small face in a big photo wastes KB on background.</li>
        <li>Check the final size in bytes, not just in KB. A file that reads 20 KB on one phone can read 21 KB on a form that counts 1 KB as 1,000 bytes.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Related tools and guides</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-700">
        <li><Link href="/compress-image-to-50kb" className="font-semibold text-pak">Compress image to 50 KB</Link>, for main photos on FPSC, PPSC and NTS forms.</li>
        <li><Link href="/guides/compress-image-to-20kb-for-cnic" className="font-semibold text-pak">How to compress an image to 20 KB for a CNIC upload</Link>.</li>
        <li><Link href="/guides/compress-signature-to-20kb" className="font-semibold text-pak">How to compress a signature to 20 KB</Link>.</li>
        <li><Link href="/fpsc-photo-size" className="font-semibold text-pak">FPSC photo size</Link>, typical photo, signature and PDF limits.</li>
      </ul>
      <h2 className="mt-8 text-xl font-bold">Questions</h2>
      <div className="mt-4 space-y-3">
        <details className="rounded-xl border p-4"><summary className="font-semibold">What is 20 KB used for in Pakistan?</summary><p className="mt-2 text-sm text-slate-600">A 20 KB limit is common for signatures and small ID photos, including CNIC uploads and the signature field on FPSC, PPSC and NTS forms. Always read the limit on your own form first.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">Will my photo still look clear at 20 KB?</summary><p className="mt-2 text-sm text-slate-600">Usually yes, if you crop tight first. A close crop needs far fewer pixels, so the tool can keep more quality at 20 KB.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">Is my photo uploaded to a server?</summary><p className="mt-2 text-sm text-slate-600">No. All work runs in your browser. Your file never leaves your device.</p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold">What if my photo cannot reach 20 KB?</summary><p className="mt-2 text-sm text-slate-600">Crop tighter, use a plain background, and save as JPG. If the tool still cannot reach 20 KB at usable quality, it steps the pixel size down and shows you the final size before you download.</p></details>
      </div>
      <p className="mt-6 text-sm text-slate-500">Always check the official advertisement for the form you want. Requirements change.</p>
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
