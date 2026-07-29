"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Share2, Sparkles, Building2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/common/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ReferralLinkCard({ referralLink, referralCode }) {
  const [copied, setCopied] = useState(false);

  const code = referralCode || (referralLink ? referralLink.split("ref=")[1] : "");

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }

  const shareHref = buildWhatsAppLink(
    `Use my Apni Property referral code *${code}* when sending an enquiry on any property listing!`
  );

  return (
    <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-linear-to-r from-slate-900/90 via-slate-950/95 to-slate-900/90 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl min-w-0">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/15 opacity-60 blur-3xl"
      />

      {/* Header Badge */}
      <div className="relative flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Share2 className="h-4 w-4" />
          </span>
          <p className="text-xs font-black uppercase tracking-widest text-amber-400">
            Your Personal Referral Code
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
          <Sparkles className="h-3 w-3 text-amber-400" /> Contest Active
        </span>
      </div>

      {/* Referral Code Box + Quick Action Buttons */}
      <div className="relative mt-4 flex flex-col gap-3 sm:flex-row sm:items-center min-w-0">
        <div className="flex items-center justify-between gap-3 min-w-0 flex-1 rounded-2xl border border-amber-500/40 bg-slate-950/90 px-4 py-3.5 backdrop-blur-md shadow-inner">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Code:</span>
            <span className="font-mono text-base sm:text-lg font-black text-amber-300 tracking-wider truncate">
              {code}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 gap-2 w-full sm:w-auto">
          <Button
            type="button"
            onClick={handleCopyCode}
            variant="outline"
            className="flex-1 sm:flex-initial rounded-2xl border-white/20 bg-white/10 text-white hover:bg-white/20 text-xs font-bold py-3 px-4 shadow-md cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 mr-1 text-emerald-400" /> : <Copy className="h-4 w-4 mr-1 text-amber-400" />}
            {copied ? "Copied!" : "Copy Code"}
          </Button>

          <Button
            href={shareHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            className="flex-1 sm:flex-initial rounded-2xl font-bold py-3 px-4 text-xs shadow-lg shadow-emerald-500/20"
          >
            <WhatsAppIcon className="h-4 w-4 mr-1.5" />
            Share Code
          </Button>
        </div>
      </div>

      {/* How To Refer Instructions */}
      <div className="relative mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-md text-xs sm:text-sm text-slate-300">
        <p className="font-bold text-white flex items-center gap-1.5">
          💡 How to Refer Buyers & Earn Contest Points:
        </p>

        <ul className="flex flex-col gap-2.5 leading-relaxed text-slate-300 pl-1">
          <li className="flex items-start gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold mt-0.5">1</span>
            <span>
              <strong className="text-white">Share your Referral Code ({code}):</strong> Buyers can enter this code in the <em>"Referral Code (optional)"</em> field on any property enquiry form.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold mt-0.5">2</span>
            <span>
              <strong className="text-white">Share Property Direct Link:</strong> Visit any property detail page and click the <strong className="text-amber-300">"Refer This Property"</strong> button to copy or WhatsApp a pre-linked referral URL!
            </span>
          </li>
        </ul>

        <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">Want to share a specific property listing?</span>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 px-3.5 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/30 transition-all shadow-sm"
          >
            <Building2 className="h-3.5 w-3.5" />
            Browse Properties & Share Link
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
