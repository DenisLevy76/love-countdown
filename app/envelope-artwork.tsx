import type { Ref } from "react";
import "./letter.css";

export function measureEnvelopeOpening(artwork: HTMLSpanElement, origin = { left: 0, top: 0 }) {
  // Measure the projected vertices so the paper matches the tilted pocket.
  const [leftPoint, tipPoint, rightPoint] = artwork.querySelectorAll(".envelope-opening-point");
  const left = leftPoint.getBoundingClientRect();
  const tip = tipPoint.getBoundingClientRect();
  const right = rightPoint.getBoundingClientRect();
  const top = left.top - origin.top;
  const clipPath = `polygon(
    0 0, 100% 0, 100% ${top}px,
    ${right.left - origin.left}px ${top}px, ${tip.left - origin.left}px ${tip.top - origin.top}px,
    ${left.left - origin.left}px ${top}px, 0 ${top}px
  )`;

  return {
    clipPath,
    top: left.top,
    width: right.left - left.left,
    center: tip.left,
    bottom: tip.top,
  };
}

export default function EnvelopeArtwork({ artworkRef }: { artworkRef: Ref<HTMLSpanElement> }) {
  return (
    <span className="envelope-stage" aria-hidden="true">
      <span className="envelope" ref={artworkRef}>
        <span className="envelope-opening-point" data-point="left" />
        <span className="envelope-opening-point" data-point="tip" />
        <span className="envelope-opening-point" data-point="right" />
        <span className="envelope-pocket" />
        <span className="envelope-flap">
          <span className="envelope-seal">
            <span className="heart">♥</span>
          </span>
        </span>
      </span>
    </span>
  );
}
