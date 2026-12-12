"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

export default function HeroWatchShowcase() {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--watch-tilt-x", `${vertical * -12}deg`);
    event.currentTarget.style.setProperty("--watch-tilt-y", `${horizontal * 14}deg`);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--watch-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--watch-tilt-y", "0deg");
  }

  return (
    <div className="hero-art">
      <div className="hero-showcase-depth">
        <div
          className="hero-image-frame"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <Image
            src="/images/products/field-watch.svg"
            alt="Illustration of the Everyday Field Watch"
            width={640}
            height={480}
            priority
          />
        </div>
      </div>
      <div className="floating-note"><span>01 / EDITOR’S PICK</span><strong>Good things, built to last.</strong></div>
      <span className="hero-sparkle sparkle-one">✳</span>
      <span className="hero-sparkle sparkle-two">✳</span>
    </div>
  );
}
