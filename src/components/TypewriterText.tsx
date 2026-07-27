"use client";

import { useEffect, useState } from "react";

export default function TypewriterText({
  text,
  className,
  typeSpeed = 90,
  eraseSpeed = 45,
  holdMs = 1800,
  pauseMs = 500,
}: {
  text: string;
  className?: string;
  typeSpeed?: number;
  eraseSpeed?: number;
  holdMs?: number;
  pauseMs?: number;
}) {
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "erasing" | "pausing">("typing");

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (display.length < text.length) {
        timeout = setTimeout(() => setDisplay(text.slice(0, display.length + 1)), typeSpeed);
      } else {
        timeout = setTimeout(() => setPhase("holding"), holdMs);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => setPhase("erasing"), 10);
    } else if (phase === "erasing") {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(text.slice(0, display.length - 1)), eraseSpeed);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 10);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("typing"), pauseMs);
    }

    return () => clearTimeout(timeout);
  }, [display, phase, text, typeSpeed, eraseSpeed, holdMs, pauseMs]);

  return (
    <span className={className}>
      {display}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-current align-middle" style={{ height: "0.9em" }} />
    </span>
  );
}
