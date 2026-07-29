"use client";

import { useState } from "react";
import { CldImage } from "next-cloudinary";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/cn";

export default function PropertyImage({
  src,
  alt,
  className,
  fallbackClassName,
  iconClassName = "h-8 w-8",
  ...props
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-slate-900 to-slate-950 text-slate-500",
          fallbackClassName
        )}
      >
        <ImageOff className={cn("opacity-30", iconClassName)} />
      </div>
    );
  }

  return (
    <CldImage
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        setFailed(true);
        // Returning false tells next-cloudinary we've handled the error
        // ourselves, so it skips its own console.error + retry check.
        return false;
      }}
      {...props}
    />
  );
}
