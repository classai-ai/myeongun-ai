"use client";

import { useEffect, useRef, useState } from "react";

type ObjectFit = "cover" | "contain" | "fill";

function toReverseSrc(src: string): string {
  return src.replace(/\.mp4$/i, "-reverse.mp4");
}

export function BackgroundVideo({
  src,
  reverseSrc,
  className = "",
  overlayClassName = "bg-black/50",
  objectFit = "cover",
}: {
  src: string;
  reverseSrc?: string;
  className?: string;
  overlayClassName?: string;
  objectFit?: ObjectFit;
}) {
  const forwardRef = useRef<HTMLVideoElement>(null);
  const reverseRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"forward" | "reverse">("forward");
  const reversed = reverseSrc ?? toReverseSrc(src);

  const fitClass =
    objectFit === "cover"
      ? "object-cover"
      : objectFit === "contain"
        ? "object-contain"
        : "object-fill";

  useEffect(() => {
    const forward = forwardRef.current;
    const reverse = reverseRef.current;
    if (!forward || !reverse) return;

    const setup = (video: HTMLVideoElement) => {
      video.muted = true;
      video.playsInline = true;
      video.loop = false;
      video.preload = "auto";
    };

    setup(forward);
    setup(reverse);

    const play = (video: HTMLVideoElement) => {
      video.currentTime = 0;
      video.play().catch(() => undefined);
    };

    const switchTo = (next: "forward" | "reverse") => {
      setPhase(next);
      if (next === "forward") {
        reverse.pause();
        play(forward);
      } else {
        forward.pause();
        play(reverse);
      }
    };

    const onForwardEnd = () => switchTo("reverse");
    const onReverseEnd = () => switchTo("forward");

    forward.addEventListener("ended", onForwardEnd);
    reverse.addEventListener("ended", onReverseEnd);

    const start = () => {
      setPhase("forward");
      reverse.pause();
      play(forward);
    };

    if (forward.readyState >= 2) {
      start();
    } else {
      forward.addEventListener("loadeddata", start, { once: true });
    }

    return () => {
      forward.removeEventListener("ended", onForwardEnd);
      reverse.removeEventListener("ended", onReverseEnd);
      forward.removeEventListener("loadeddata", start);
    };
  }, [src, reversed]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <video
        ref={forwardRef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-150 ${
          phase === "forward" ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      />
      <video
        ref={reverseRef}
        src={reversed}
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-150 ${
          phase === "reverse" ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      />
      {overlayClassName && (
        <div className={`absolute inset-0 ${overlayClassName}`} />
      )}
    </div>
  );
}
