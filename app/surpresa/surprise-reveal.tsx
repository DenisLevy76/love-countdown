"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import EnvelopeArtwork from "../envelope-artwork";
import LetterScene, { LetterBackdrop } from "../letter-scene";
import "./surprise.css";

const easeOut = "cubic-bezier(.23, 1, .32, 1)";
const easeInOut = "cubic-bezier(.77, 0, .175, 1)";
const duration = 920;

export default function SurpriseReveal({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"sealed" | "opening" | "open">("sealed");
  const envelope = useRef<HTMLSpanElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const revealLayer = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);
  const animations = useRef<Animation[]>([]);

  useEffect(() => () => {
    animations.current.forEach(animation => animation.cancel());
    animations.current = [];
  }, []);

  useEffect(() => {
    if (phase !== "open") return;

    animations.current.forEach(animation => animation.cancel());
    animations.current = [];
    window.scrollTo({ top: 0, behavior: "instant" });
    reveal.current
      ?.querySelector<HTMLElement>("#hero-title")
      ?.focus({ preventScroll: true });
  }, [phase]);

  async function openEnvelope() {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const artwork = envelope.current;
    const windowLayer = reveal.current;
    const sheet = paper.current;
    const layer = revealLayer.current;
    if (
      !artwork ||
      !windowLayer?.animate ||
      !sheet ||
      !layer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("open");
      return;
    }

    const source = artwork.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    const foldPoint = Number(
      getComputedStyle(artwork).getPropertyValue("--envelope-pocket-point"),
    );
    const sheetWidth = source.width * .84;
    const sheetHeight = Math.min(source.height * .73, Math.max(0, source.top - 8));
    const left = Math.max(0, source.left + (source.width - sheetWidth) / 2);
    const tucked = source.top + source.height * (foldPoint + .02);
    const lifted = Math.max(4, source.top - sheetHeight - 4);
    const foldedAt = (top: number) => {
      const insets = [top, clientWidth - left - sheetWidth, clientHeight - top - sheetHeight, left]
        .map(value => `${Math.max(0, value)}px`)
        .join(" ");
      return `inset(${insets} round 4px)`;
    };

    // Mask the paper at the envelope's opening while the original pocket stays in the scene.
    const mouthCenter = source.left + source.width / 2;
    const pocketTip = source.top + source.height * foldPoint;
    const envelopeOpening = `polygon(
      0 0, 100% 0, 100% ${source.top}px,
      ${source.right}px ${source.top}px, ${mouthCenter}px ${pocketTip}px,
      ${source.left}px ${source.top}px, 0 ${source.top}px
    )`;

    const timing: KeyframeAnimationOptions = { duration, fill: "both" };
    setPhase("opening");
    const opening = [
      windowLayer.animate([
        { clipPath: foldedAt(tucked), offset: 0 },
        { clipPath: foldedAt(tucked), offset: .19, easing: easeOut },
        { clipPath: foldedAt(lifted), offset: .49, easing: easeInOut },
        { clipPath: "inset(0 round 0px)" },
      ], timing),
      sheet.animate([
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: .52, easing: easeOut },
        { opacity: 0, offset: .94 },
        { opacity: 0 },
      ], timing),
      layer.animate([
        { clipPath: envelopeOpening, offset: 0 },
        { clipPath: envelopeOpening, offset: .49 },
        { clipPath: "none", offset: .49 },
        { clipPath: "none" },
      ], timing),
    ];

    animations.current = opening;
    await Promise.allSettled(opening.map(animation => animation.finished));
    if (animations.current === opening) setPhase("open");
  }

  return (
    <div className="surprise" data-phase={phase}>
      {phase !== "open" && (
        <main
          className="surprise-intro"
          aria-label="Amor, uma cartinha pra você"
          inert={phase === "opening"}
        >
          <LetterBackdrop eager />
          <LetterScene>
            <div className="letter-envelope" data-open={phase === "opening"}>
              <button
                className="envelope-trigger"
                type="button"
                aria-label="Abrir a cartinha"
                aria-controls="surprise-site"
                aria-expanded={phase === "opening"}
                disabled={phase === "opening"}
                onClick={openEnvelope}
              >
                <EnvelopeArtwork artworkRef={envelope} />
              </button>
            </div>
          </LetterScene>
        </main>
      )}
      <div className="surprise-reveal-layer" ref={revealLayer}>
        <div
          className="surprise-reveal"
          id="surprise-site"
          ref={reveal}
          hidden={phase === "sealed"}
          inert={phase !== "open"}
        >
          <div className="surprise-paper" ref={paper} aria-hidden="true">
            <span>♥</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
