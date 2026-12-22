"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function SafeImage({
  fallbackLabel,
  className,
  alt,
  ...props
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D1B2A] via-[#16263A] to-[#1B4D4E] p-6 text-center",
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div className="space-y-2">
          <div className="mx-auto h-8 w-8 rounded border border-[#A9844F]/50 flex items-center justify-center text-xs font-serif text-[#A9844F]">
            LM
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#EFECE6]/75">
            {fallbackLabel || alt}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
    />
  );
}
