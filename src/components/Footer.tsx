"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { FooterCredit } from "@/components/Translated";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-sand">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-pak">PakCompress</p>
          <p className="mt-2 text-sm text-slate-600">{t("footerTagline")}</p>
        </div>
        <div>
          <p className="font-semibold">{t("footerTools")}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/compress-image-to-20kb">{t("compressImageToSize", { size: 20 })}</Link></li>
            <li><Link href="/compress-image-to-50kb">{t("compressImageToSize", { size: 50 })}</Link></li>
            <li><Link href="/compress-image-to-100kb">{t("compressImageToSize", { size: 100 })}</Link></li>
            <li><Link href="/compress-pdf-to-200kb">{t("compressPdfToSize", { size: 200 })}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">{t("footerPortals")}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/fpsc-photo-size">{t("portalPhotoSize", { portal: "FPSC" })}</Link></li>
            <li><Link href="/ppsc-photo-size">{t("portalPhotoSize", { portal: "PPSC" })}</Link></li>
            <li><Link href="/nts-photo-size">{t("portalPhotoSize", { portal: "NTS" })}</Link></li>
            <li><Link href="/nadra-photo-size">{t("portalPhotoSize", { portal: "NADRA" })}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">{t("footerSite")}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/guides">{t("guides")}</Link></li>
            <li><Link href="/pricing">{t("pricing")}</Link></li>
            <li><Link href="/privacy">{t("footerPrivacy")}</Link></li>
            <li><Link href="/terms">{t("footerTerms")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500"><FooterCredit /></div>
    </footer>
  );
}
