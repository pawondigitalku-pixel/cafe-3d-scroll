"use client";

import { useState } from "react";

export default function CopyTemplate({
  text,
  copyLabel,
  copiedLabel,
}: {
  text: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Cadangan untuk browser tanpa izin clipboard
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex w-full items-center justify-center rounded-full bg-cocoa px-5 py-3 text-sm font-bold text-cream transition-colors hover:bg-cocoa/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa sm:w-auto"
    >
      <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
