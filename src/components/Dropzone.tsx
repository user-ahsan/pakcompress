"use client";
import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface DropzoneProps {
  accept: string;
  onFile: (f: File) => void;
  label: string;
  urduHelp?: string;
  fileLimits?: string;
}

export function Dropzone({
  accept,
  onFile,
  label,
  urduHelp,
  fileLimits
}: DropzoneProps) {
  const { t } = useLanguage();
  const help = urduHelp ?? t("dropDefaultHelp");
  const limits = fileLimits ?? t("dropDefaultLimits");
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-label={label}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files?.[0];
          if (f) onFile(f);
        }}
        className={`w-full rounded-2xl border-2 border-dashed p-8 text-center transition cursor-pointer ${
          drag ? "border-pak bg-pak-light shadow-md" : "border-slate-300 bg-white hover:border-pak hover:bg-slate-50/50"
        }`}
      >
        <div className="flex justify-center" aria-hidden="true">
          <UploadCloud className="h-12 w-12 text-pak stroke-[1.75]" />
        </div>
        <p className="mt-3 font-display text-lg font-bold text-ink">{label}</p>
        <p className="mt-1 text-sm text-slate-600">{help}</p>
        <p className="mt-2 text-xs font-medium text-slate-500">{limits}</p>
      </button>
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
    </div>
  );
}
