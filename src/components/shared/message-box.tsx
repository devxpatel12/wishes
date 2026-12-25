"use client";

import { useState } from "react";
import { useStored } from "@/hooks/use-stored";
import { ShareButton } from "./share-button";

const button = "min-h-11 rounded-full px-6 text-sm";

/** She writes her own words. Once she has sent them, the box is put away. */
export function MessageBox({ label, send }: { label: string; send: string }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useStored("wish-sent", false);
  const message = text.trim();

  if (sent) {
    return (
      <div role="status">
        <p className="font-script text-2xl text-blush italic">Your wish is on its way to me.</p>
        {/* A web page can't tell whether she pressed send in WhatsApp, so leave a way back. */}
        <button type="button" onClick={() => setSent(false)} className="mt-2 min-h-11 px-3 text-xs underline underline-offset-4 opacity-70">
          It didn&apos;t send? Write it again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-sm">
      <label htmlFor="wish" className="font-script text-2xl italic">
        {label}
      </label>
      <textarea
        id="wish"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={500}
        rows={3}
        placeholder="Type here…"
        className="mt-3 w-full rounded-2xl border border-blush/40 bg-midnight/70 p-4 text-base"
      />
      {message ? (
        <ShareButton
          label={send}
          text={message}
          // Wait a moment so the link opens before it leaves the page.
          onClick={() => window.setTimeout(() => {
            setSent(true);
            setText("");
          }, 500)}
          className={`${button} bg-[#a8325f] text-white`}
        />
      ) : (
        <button type="button" disabled className={`${button} border border-blush/40 opacity-40`}>
          {send}
        </button>
      )}
    </div>
  );
}
