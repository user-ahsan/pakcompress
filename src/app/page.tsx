import type { Metadata } from "next";
import Link from "next/link";
import { ToolTabs } from "@/components/ToolTabs";
import { TurnstileGate } from "@/components/TurnstileGate";
import { PORTAL_PRESETS } from "@/data/presets";
import { GUIDES } from "@/data/guides";
import { T, MadeByText, PortalNote } from "@/components/Translated";

export const metadata: Metadata = {
  title: "Compress Photo and PDF to Exact KB - Free, No Upload | PakCompress",
  description: "Compress a photo to 20 KB, 50 KB, 100 KB or 200 KB for FPSC, PPSC, NTS, NADRA, HEC and university forms in Pakistan. Works in your browser. No upload.",
  alternates: { canonical: "/" }
};

export default function Home() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Is my photo uploaded to a server?", acceptedAnswer: { "@type": "Answer", text: "No. Compression runs in your browser. Your file never leaves your device." } },
      { "@type": "Question", name: "What size should I use for FPSC?", acceptedAnswer: { "@type": "Answer", text: "FPSC forms often ask for a photo under 50 KB. Always check the official advertisement for the post you want." } },
      { "@type": "Question", name: "Can a PDF be compressed to 100 KB?", acceptedAnswer: { "@type": "Answer", text: "At times yes. Text-only PDFs often cannot shrink much. The tool tells you plainly when it cannot reach the target." } }
    ]
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PakCompress",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" }
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl"><T k="heroTitle" /></h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-700"><T k="heroSubtitle" /></p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-white px-3 py-1 border"><T k="badgeNoUpload" /></span>
            <span className="rounded-full bg-white px-3 py-1 border"><T k="badgeFreeBatch" /></span>
            <span className="rounded-full bg-white px-3 py-1 border"><T k="badgeWorksMobile" /></span>
            <span className="rounded-full bg-white px-3 py-1 border"><T k="badgeLanguages" /></span>
          </div>
          <div id="compress" className="mt-8 mx-auto max-w-3xl">
            <TurnstileGate><ToolTabs defaultMode="photo" /></TurnstileGate>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold"><T k="howItWorks" /></h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-4">
          <li className="rounded-xl border p-4"><p className="font-bold"><T k="step1Title" /></p><p className="text-sm text-slate-600"><T k="step1Text" /></p></li>
          <li className="rounded-xl border p-4"><p className="font-bold"><T k="step2Title" /></p><p className="text-sm text-slate-600"><T k="step2Text" /></p></li>
          <li className="rounded-xl border p-4"><p className="font-bold"><T k="step3Title" /></p><p className="text-sm text-slate-600"><T k="step3Text" /></p></li>
          <li className="rounded-xl border p-4"><p className="font-bold"><T k="step4Title" /></p><p className="text-sm text-slate-600"><T k="step4Text" /></p></li>
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold"><T k="popularSizes" /></h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[20, 50, 100, 200, 500].map((s) => (
            <Link key={s} href={`/compress-image-to-${s}kb`} className="rounded-lg border px-4 py-2 hover:border-pak hover:text-pak"><T k="compressImageToSize" vars={{ size: s }} /></Link>
          ))}
          {[100, 200, 500].map((s) => (
            <Link key={`pdf-${s}`} href={`/compress-pdf-to-${s}kb`} className="rounded-lg border px-4 py-2 hover:border-pak hover:text-pak"><T k="compressPdfToSize" vars={{ size: s }} /></Link>
          ))}
        </div>
        <h2 className="mt-10 text-2xl font-bold"><T k="portalsInPakistan" /></h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {PORTAL_PRESETS.map((p) => (
            <Link key={p.slug} href={`/${p.slug}-photo-size`} className="rounded-xl border p-4 hover:border-pak">
              <p className="font-bold">{p.name} - {p.fullName}</p>
              <p className="text-sm text-slate-600"><T k="portalPhotoUnder" vars={{ kb: p.photoKB }} /> <PortalNote slug={p.slug} /></p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold"><T k="guides" /></h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {GUIDES.slice(0, 12).map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-xl border p-4 hover:border-pak">
              <p className="font-bold">{g.title}</p>
              <p className="text-sm text-slate-600">{g.description}</p>
            </Link>
          ))}
        </div>
        <Link href="/guides" className="mt-4 inline-block font-semibold text-pak"><T k="seeAllGuides" /></Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold"><T k="resizePixelsHeading" /></h2>
        <p className="mt-2 text-slate-700"><T k="resizePixelsText" /></p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link href="/guides/resize-photo-to-413x531-pixels" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="resize413Title" /></p>
            <p className="text-sm text-slate-600"><T k="resize413Text" /></p>
          </Link>
          <Link href="/guides/resize-photo-to-200x200-pixels" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="resize200Title" /></p>
            <p className="text-sm text-slate-600"><T k="resize200Text" /></p>
          </Link>
          <Link href="/guides/resize-photo-to-200x250-pixels" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="resize200x250Title" /></p>
            <p className="text-sm text-slate-600"><T k="resize200x250Text" /></p>
          </Link>
          <Link href="/guides/resize-photo-to-300x300-pixels" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="resize300Title" /></p>
            <p className="text-sm text-slate-600"><T k="resize300Text" /></p>
          </Link>
          <Link href="/guides/resize-image-on-mobile-phone" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="resizePhoneTitle" /></p>
            <p className="text-sm text-slate-600"><T k="resizePhoneText" /></p>
          </Link>
          <Link href="/guides/check-photo-size-in-kb-on-phone" className="rounded-xl border p-4 hover:border-pak">
            <p className="font-bold"><T k="checkKbPhoneTitle" /></p>
            <p className="text-sm text-slate-600"><T k="checkKbPhoneText" /></p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold"><T k="madeByHeading" /></h2>
        <p className="mt-2 text-slate-700"><MadeByText /></p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold"><T k="questions" /></h2>
        <div className="mt-4 space-y-3">
          <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqUploadedQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqUploadedA" /></p></details>
          <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqFreeQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqFreeA" /></p></details>
          <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqPdfQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqPdfA" /></p></details>
          <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="faqExactQ" /></summary><p className="mt-2 text-sm text-slate-600"><T k="faqExactA" /></p></details>
        </div>
        <p className="mt-6 text-xs text-slate-500"><T k="portalLimitsDisclaimer" /></p>
      </section>
    </div>
  );
}
