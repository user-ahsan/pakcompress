import type { Metadata } from "next";
import { T } from "@/components/Translated";

export const metadata: Metadata = {
  title: "Terms of use | PakCompress",
  description: "Terms for using PakCompress. The tool resizes and compresses files in your browser. Portal size limits shown are typical, not official rules.",
  alternates: { canonical: "/terms" }
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold"><T k="termsHeading" /></h1>
      <p className="mt-4"><T k="termsP1" /></p>
      <p className="mt-4"><T k="termsP2" /></p>
      <p className="mt-4"><T k="termsP3" /></p>
    </div>
  );
}
