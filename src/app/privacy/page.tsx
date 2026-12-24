import type { Metadata } from "next";
import { T } from "@/components/Translated";

export const metadata: Metadata = {
  title: "Privacy - Files stay in your browser | PakCompress",
  description: "PakCompress works in your browser. Your photo and PDF never leave your device, and no account is needed.",
  alternates: { canonical: "/privacy" }
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="privacyHeading" /></h1>
      <p className="mt-4"><T k="privacyP1" /></p>
      <p className="mt-4"><T k="privacyP2" /></p>
      <p className="mt-4"><T k="privacyP3" /></p>
    </div>
  );
}
