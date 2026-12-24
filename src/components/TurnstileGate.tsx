"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const SESSION_KEY = "pakcompress-turnstile-ok";

// Bot protection for the home page tool, Cloudflare Turnstile in managed mode.
// The server route decides whether protection is on. When the keys are not
// set yet, the tool opens as normal. A passed check is remembered for the
// browser session, so people are not challenged again and again.
export function TurnstileGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"checking" | "open" | "challenge" | "failed">("checking");
  const [siteKey, setSiteKey] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
      setState("open");
      return;
    }
    let cancelled = false;
    fetch("/api/turnstile")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (!data?.enabled || !data?.siteKey) {
          setState("open");
          return;
        }
        setSiteKey(data.siteKey);
        setState("challenge");
      })
      .catch(() => {
        if (!cancelled) setState("open");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (state !== "challenge" || !siteKey || renderedRef.current) return;
    const renderWidget = () => {
      if (!widgetRef.current || !window.turnstile || renderedRef.current) return;
      renderedRef.current = true;
      window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token: string) => {
          fetch("/api/turnstile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token })
          })
            .then((res) => res.json())
            .then((data) => {
              if (data?.ok) {
                window.sessionStorage.setItem(SESSION_KEY, "1");
                setState("open");
              } else {
                renderedRef.current = false;
                setState("failed");
              }
            })
            .catch(() => {
              renderedRef.current = false;
              setState("failed");
            });
        },
        "error-callback": () => {
          renderedRef.current = false;
          setState("failed");
        }
      });
    };
    if (window.turnstile) {
      renderWidget();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.onload = renderWidget;
    script.onerror = () => setState("failed");
    document.head.appendChild(script);
  }, [state, siteKey]);

  if (state === "open") {
    return <>{children}</>;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <p className="font-bold text-slate-800">One quick check before you start</p>
      <p className="mt-1 text-sm text-slate-600">
        This keeps bots off the free tool. Your photo still never leaves your browser.
      </p>
      {state === "checking" && <p className="mt-4 text-sm text-slate-500">Loading the check.</p>}
      {state === "challenge" && <div ref={widgetRef} className="mt-4 flex justify-center" />}
      {state === "failed" && (
        <div className="mt-4">
          <p className="text-sm text-red-700">The check did not pass. Please try again.</p>
          <button
            type="button"
            className="mt-3 rounded-lg bg-pak px-4 py-2 font-semibold text-white"
            onClick={() => {
              renderedRef.current = false;
              setState("challenge");
            }}
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
