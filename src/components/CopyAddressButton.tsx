"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyAddressButtonProps {
  address: string;
  className?: string;
}

export function CopyAddressButton({
  address,
  className = "",
}: CopyAddressButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = address;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:border-champagne hover:text-champagne-dark ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-whatsapp" strokeWidth={1.8} />
          Address Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
          Copy Address
        </>
      )}
    </button>
  );
}
