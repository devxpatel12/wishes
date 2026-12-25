"use client";

import { useState } from "react";
import { birthday } from "@/config/birthday";
import { ShareButton } from "../shared/share-button";

export function ReplyBox() {
  const [reply, setReply] = useState("");
  return (
    <div className="mx-auto mt-10 max-w-md">
      <p className="font-script text-2xl italic">Now tell me something back.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {birthday.replies.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReply(r)}
            aria-pressed={reply === r}
            className="min-h-11 rounded-full border border-blush/50 px-4 text-sm aria-pressed:bg-blush aria-pressed:text-midnight"
          >
            {r}
          </button>
        ))}
      </div>
      {reply && (
        <div className="mt-4">
          <ShareButton key={reply} label="Send it to me" text={`${reply} ❤️`} className="min-h-11 rounded-full bg-[#a8325f] px-6 text-sm text-white" />
        </div>
      )}
    </div>
  );
}
