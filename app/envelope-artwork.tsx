import type { Ref } from "react";
import "./letter.css";

export default function EnvelopeArtwork({ artworkRef }: { artworkRef: Ref<HTMLSpanElement> }) {
  return (
    <span className="envelope-stage" aria-hidden="true">
      <span className="envelope" ref={artworkRef}>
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
