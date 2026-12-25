"use client";

import { Send } from "lucide-react";
import { useState } from "react";

/** Opens the phone's share sheet; copies the text where that isn't available. */
export function ShareButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setStatus("Copied. Paste it to me!");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setStatus("Couldn't share. Take a screenshot for me.");
    }
  }

  return (
    <span className="inline-block">
      <button type="button" onClick={share} className={className}>
        <Send aria-hidden className="mr-2 inline size-3.5" />
        {label}
      </button>
      <span role="status" className="block text-xs">{status}</span>
    </span>
  );
}
