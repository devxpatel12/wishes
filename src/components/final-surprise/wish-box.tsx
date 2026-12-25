"use client";

import { useState } from "react";
import { useStored } from "@/hooks/use-stored";
import { ShareButton } from "../shared/share-button";

export function WishBox() {
  const [wish, setWish] = useStored("wish", "");
  const [draft, setDraft] = useState("");

  if (wish) {
    return (
      <div className="paper mx-auto mt-8 max-w-sm rounded-2xl p-6 shadow-lg">
        <p className="text-xs tracking-[0.25em] uppercase">Your wish, kept on this device</p>
        <p className="mt-3 font-script text-2xl break-words italic">“{wish}”</p>
        <div className="mt-4 flex flex-col items-center gap-2">
          <ShareButton label="Share it with me" text={`My birthday wish: ${wish}`} className="min-h-11 rounded-full bg-[#a8325f] px-5 text-sm text-white" />
          <button type="button" onClick={() => setWish("")} className="text-xs underline">
            Change my wish
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="mx-auto mt-8 max-w-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setWish(draft.trim());
      }}
    >
      <label htmlFor="wish" className="font-script text-2xl italic">
        Want to keep your wish here?
      </label>
      <textarea
        id="wish"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        maxLength={240}
        rows={2}
        placeholder="I wish…"
        className="mt-3 w-full rounded-2xl border border-blush/40 bg-midnight/70 p-4 text-base"
      />
      <button type="submit" disabled={!draft.trim()} className="mt-2 min-h-11 rounded-full border border-blush/60 px-6 text-sm disabled:opacity-40">
        Seal my wish
      </button>
    </form>
  );
}
