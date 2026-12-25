"use client";

import { motion } from "framer-motion";
import { birthday } from "@/config/birthday";
import { useStored } from "@/hooks/use-stored";
import { Chapter } from "../shared/chapter";
import { Reveal } from "../shared/reveal";
import { ShareButton } from "../shared/share-button";

const none: string[] = [];

export function Coupons() {
  const [redeemed, setRedeemed] = useStored<string[]>("coupons", none);

  return (
    <Chapter id="coupons" number="Chapter three" title="Love coupons" lede="Real ones. Redeem them whenever you like, and I'll keep my word.">
      <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
        {birthday.coupons.map((coupon, i) => {
          const used = redeemed.includes(coupon.title);
          return (
            <li key={coupon.title}>
              <Reveal delay={(i % 2) * 0.12} className="paper relative h-full rounded-2xl border-2 border-dashed border-[#c9789f] p-6 text-center shadow-lg">
                <h3 className="font-display text-2xl">{coupon.title}</h3>
                <p className="mt-2 font-script text-xl italic">{coupon.note}</p>
                {used ? (
                  <div className="mt-5 flex flex-col items-center gap-3">
                    <motion.p
                      initial={{ scale: 2, opacity: 0, rotate: -20 }}
                      animate={{ scale: 1, opacity: 1, rotate: -6 }}
                      className="rounded border-2 border-[#a8325f] px-3 py-1 text-xs font-semibold tracking-[0.25em] text-[#a8325f] uppercase"
                    >
                      Redeemed
                    </motion.p>
                    <ShareButton
                      label="Tell me"
                      text={`I'm redeeming my coupon: ${coupon.title} 💌`}
                      className="min-h-11 rounded-full bg-[#a8325f] px-5 text-sm text-white"
                    />
                    <button type="button" onClick={() => setRedeemed(redeemed.filter((t) => t !== coupon.title))} className="text-xs underline">
                      Undo
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRedeemed([...redeemed, coupon.title])}
                    className="mt-5 min-h-11 rounded-full border border-[#a8325f] px-6 text-sm text-[#a8325f] hover:bg-[#a8325f] hover:text-white"
                  >
                    Redeem
                  </button>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Chapter>
  );
}
