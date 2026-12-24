import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { T } from "@/components/Translated";

export const metadata: Metadata = {
  title: "Pricing - Free Forever | PakCompress",
  description: "PakCompress is free forever. Every tool is free: single and batch photo compress, ZIP download, passport photo and A4 print sheet, and PDF to exact KB. No payment, no account.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing - Free Forever",
    description: "PakCompress is free forever. Batch compress, ZIP download, passport print sheet, and PDF to exact KB, all free, no account, no payment.",
    type: "website"
  }
};

export default function Pricing() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-pak">
        <ArrowLeft className="h-4 w-4" />
        <T k="backToHome" />
      </Link>
      <div className="mt-4 text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"><T k="freeForever" /></h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          <T k="pricingIntro" />
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <div className="flex flex-col justify-between rounded-2xl border-2 border-pak bg-white p-6 shadow-md sm:p-8">
          <div>
            <div className="inline-block rounded-full bg-pak px-3 py-1 text-xs font-bold text-white">
              <T k="freeForever" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink"><T k="freePlan" /></h2>
            <p className="mt-1 text-sm text-slate-500"><T k="pricingFor" /></p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-ink">Rs 0</span>
              <span className="text-sm font-medium text-slate-500"><T k="perForever" /></span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature1" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature2" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature3" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature4" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature5" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature6" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature7" /></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-pak" />
                <span><T k="feature8" /></span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href="/#compress"
              className="block w-full rounded-xl bg-pak py-3 text-center text-sm font-bold text-white hover:bg-pak-dark transition"
            >
              <T k="startFree" />
            </a>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        <T k="pricingNote" />
      </p>

      <h2 className="mt-12 text-center text-2xl font-bold"><T k="whatFreeHeading" /></h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-700">
        <T k="whatFreeText" />
      </p>
      <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
        <Link href="/compress-image-to-20kb" className="rounded-lg border px-4 py-2 font-semibold hover:border-pak hover:text-pak"><T k="compressImageToSize" vars={{ size: 20 }} /></Link>
        <Link href="/compress-image-to-50kb" className="rounded-lg border px-4 py-2 font-semibold hover:border-pak hover:text-pak"><T k="compressImageToSize" vars={{ size: 50 }} /></Link>
        <Link href="/fpsc-photo-size" className="rounded-lg border px-4 py-2 font-semibold hover:border-pak hover:text-pak"><T k="portalPhotoSize" vars={{ portal: "FPSC" }} /></Link>
        <Link href="/guides" className="rounded-lg border px-4 py-2 font-semibold hover:border-pak hover:text-pak"><T k="seeAllGuides" /></Link>
      </div>

      <h2 className="mt-12 text-center text-2xl font-bold"><T k="questions" /></h2>
      <div className="mx-auto mt-4 max-w-2xl space-y-3 text-left">
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="pricingFaq1Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="pricingFaq1A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="pricingFaq2Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="pricingFaq2A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="pricingFaq3Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="pricingFaq3A" /></p></details>
        <details className="rounded-xl border p-4"><summary className="font-semibold"><T k="pricingFaq4Q" /></summary><p className="mt-2 text-sm text-slate-600"><T k="pricingFaq4A" /></p></details>
      </div>
    </div>
  );
}
