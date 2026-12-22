"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

interface AmbientVideoProps {
  mp4Src: string;
  webmSrc: string;
  posterSrc: string;
  alt: string;
  className?: string;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function AmbientVideo({
  mp4Src,
  webmSrc,
  posterSrc,
  alt,
  className = "absolute inset-0 h-full w-full object-cover",
}: AmbientVideoProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [videoFailed, setVideoFailed] = useState(false);

  if (reducedMotion || videoFailed) {
    return (
      <Image
        src={posterSrc}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={className}
      />
    );
  }

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={posterSrc}
      aria-label={alt}
      onError={() => setVideoFailed(true)}
      className={className}
    >
      <source src={webmSrc} type="video/webm" />
      <source src={mp4Src} type="video/mp4" />
    </video>
  );
}
