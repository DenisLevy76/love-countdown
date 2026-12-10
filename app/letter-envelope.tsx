"use client";

import { useRef, useState, type ReactNode } from "react";
import "./letter.css";

const easeOut = "cubic-bezier(.23, 1, .32, 1)";
const easeInOut = "cubic-bezier(.77, 0, .175, 1)";

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function LetterEnvelope({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const envelope = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLElement>(null);
  const fold = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const pocket = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const closing = useRef(false);

  function playPaperMotion(direction: PlaybackDirection) {
    if (
      !envelope.current ||
      !paper.current ||
      !fold.current ||
      !shade.current ||
      !pocket.current
    )
      return;

    const source = envelope.current.getBoundingClientRect();
    const destination = paper.current.getBoundingClientRect();
    const width = source.width * 0.86;
    const height = source.height * 0.72;
    const startX = source.left + (source.width - width) / 2;
    const startY = source.top + source.height * 0.14;
    const liftY = Math.min(
      startY - source.height * 0.25,
      Math.max(12, source.top - height - 8),
    );
    const scaleX = width / destination.width;
    const scaleY = height / destination.height;

    const foldedAt = (y: number) =>
      `translate3d(${startX - destination.left}px, ${y - destination.top}px, 0) scale(${scaleX}, ${scaleY})`;

    // Reproduce the front of the envelope above the moving sheet until it clears the pocket.
    Object.assign(pocket.current.style, {
      left: `${source.left}px`,
      top: `${source.top}px`,
      width: `${source.width}px`,
      height: `${source.height}px`,
    });

    const timing: KeyframeAnimationOptions = {
      duration: direction === "normal" ? 620 : 450,
      direction,
      fill: "both",
    };

    animations.current = [
      paper.current.animate(
        [
          { offset: 0, transform: foldedAt(startY), opacity: 0 },
          {
            offset: 0.22,
            transform: foldedAt(startY),
            opacity: 0,
            easing: easeOut,
          },
          {
            offset: 0.5,
            transform: foldedAt(liftY),
            opacity: 1,
            easing: easeInOut,
          },
          { offset: 1, transform: "none", opacity: 1 },
        ],
        timing,
      ),
      fold.current.animate(
        [
          { offset: 0, opacity: 1 },
          { offset: 0.59, opacity: 1, easing: easeOut },
          { offset: 0.9, opacity: 0 },
          { offset: 1, opacity: 0 },
        ],
        timing,
      ),
      shade.current.animate(
        [
          { offset: 0, opacity: 0 },
          { offset: 0.46, opacity: 0, easing: easeOut },
          { offset: 1, opacity: 1 },
        ],
        timing,
      ),
      pocket.current.animate(
        [
          { offset: 0, opacity: 1 },
          { offset: 0.49, opacity: 1, easing: easeOut },
          { offset: 0.62, opacity: 0 },
          { offset: 1, opacity: 0 },
        ],
        timing,
      ),
    ];
  }

  function openLetter() {
    const modal = dialog.current;
    if (!modal || modal.open) return;

    const scrollTop = window.scrollY;
    modal.showModal();
    window.scrollTo({ top: scrollTop, behavior: "instant" });
    setIsOpen(true);
    if (!reduceMotion()) playPaperMotion("normal");
  }

  async function closeLetter() {
    const modal = dialog.current;
    if (!modal?.open || closing.current) return;

    closing.current = true;
    if (!reduceMotion()) {
      const [opening] = animations.current;
      if (opening?.playState === "running" || opening?.pending) {
        animations.current.forEach((animation) => animation.reverse());
      } else {
        animations.current.forEach((animation) => animation.cancel());
        playPaperMotion("reverse");
      }

      await Promise.allSettled(
        animations.current.map((animation) => animation.finished),
      );
    }

    modal.close();
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    closing.current = false;
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div className="letter-envelope" data-open={isOpen}>
      <button
        className="envelope-trigger"
        type="button"
        aria-label="Abrir a carta"
        aria-haspopup="dialog"
        aria-controls="carta-aberta"
        ref={trigger}
        onClick={openLetter}
      >
        <span className="envelope-stage" aria-hidden="true">
          <span className="envelope" ref={envelope}>
            <span className="envelope-pocket" />
            <span className="envelope-flap">
              <span className="envelope-seal">
                <span className="heart">♥</span>
              </span>
            </span>
          </span>
        </span>
      </button>

      <dialog
        className="letter-dialog"
        id="carta-aberta"
        aria-labelledby="letter-greeting"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          void closeLetter();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) void closeLetter();
        }}
      >
        <div className="letter-shade" ref={shade} aria-hidden="true" />
        <div
          className="envelope-pocket letter-pocket-mask"
          ref={pocket}
          aria-hidden="true"
        />
        <article className="letter-paper" ref={paper}>
          <div className="letter-fold" ref={fold} aria-hidden="true">
            <span className="heart">♥</span>
          </div>
          <button
            className="letter-dismiss"
            type="button"
            aria-label="Fechar a carta"
            onClick={closeLetter}
          >
            <span aria-hidden="true">×</span>
          </button>
          {children}
        </article>
      </dialog>
    </div>
  );
}
