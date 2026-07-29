"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { storeReferralCookie } from "@/lib/referral";

export default function ReferralCapture() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) storeReferralCookie(ref);
  }, [searchParams]);

  return null;
}
