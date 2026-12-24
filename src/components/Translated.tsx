"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// Renders a translated string inside server components, so pages keep their
// metadata exports while headings and UI text follow the chosen language.
export function T({ k, vars }: { k: string; vars?: Record<string, string | number> }) {
  const { t } = useLanguage();
  return <>{t(k, vars)}</>;
}

function withLink(text: string, placeholder: string, link: React.ReactNode) {
  const parts = text.split(placeholder);
  if (parts.length < 2) return <>{text}</>;
  return (
    <>
      {parts[0]}
      {link}
      {parts.slice(1).join(placeholder)}
    </>
  );
}

export function MadeByText() {
  const { t } = useLanguage();
  return withLink(
    t("madeByText"),
    "{site}",
    <a href="https://ahsanali.cc" className="font-semibold text-pak hover:underline">ahsanali.cc</a>
  );
}

export function GuideTryToolText() {
  const { t } = useLanguage();
  return withLink(
    t("tryToolText"),
    "{home}",
    <Link href="/" className="font-semibold text-pak">{t("homePage")}</Link>
  );
}

export function Need50Text() {
  const { t } = useLanguage();
  return withLink(
    t("need50Text"),
    "{tool}",
    <Link href="/compress-image-to-20kb" className="font-semibold text-pak">{t("tool20kb")}</Link>
  );
}

export function FooterCredit() {
  const { t } = useLanguage();
  return withLink(
    t("builtByLine"),
    "{name}",
    <a href="https://ahsanali.cc" className="font-semibold text-pak hover:underline">Ahsan Ali</a>
  );
}

export function WrittenBy() {
  const { t } = useLanguage();
  return (
    <>
      {t("writtenBy")}{" "}
      <a href="https://ahsanali.cc" className="font-semibold text-pak hover:underline">Ahsan Ali</a>
    </>
  );
}

const PORTAL_NOTE_KEYS: Record<string, string> = {
  fpsc: "noteFpsc", ppsc: "notePpsc", spsc: "noteSpsc", kppsc: "noteKppsc",
  bpsc: "noteBpsc", nts: "noteNts", nadra: "noteNadra", hec: "noteHec",
  "bise-lahore": "noteBiseLahore", "bise-karachi": "noteBiseKarachi",
  uhs: "noteUhs", nust: "noteNust", lums: "noteLums", pu: "notePu", iba: "noteIba"
};

export function PortalNote({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const key = PORTAL_NOTE_KEYS[slug];
  return <>{key ? t(key) : ""}</>;
}

export function TranslatedLabel({ text }: { text: string }) {
  const { t } = useLanguage();
  const image = text.match(/^Compress image to (\d+) KB$/);
  if (image) return <>{t("compressImageToSize", { size: image[1] })}</>;
  const pdf = text.match(/^Compress PDF to (\d+) KB$/);
  if (pdf) return <>{t("compressPdfToSize", { size: pdf[1] })}</>;
  if (text === "Compress on the home page") return <>{t("compressHomePage")}</>;
  const portal = text.match(/^(.+) photo size$/);
  if (portal) return <>{t("portalPhotoSize", { portal: portal[1] })}</>;
  return <>{text}</>;
}
