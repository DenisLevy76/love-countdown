"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import portrait from "../public/imagem1.jpg";
import costumes from "../public/imagem2.jpg";
import kiss from "../public/imagem3.jpg";
import EnvelopeArtwork from "./envelope-artwork";

const easeOut = "cubic-bezier(.23, 1, .32, 1)";
const easeInOut = "cubic-bezier(.77, 0, .175, 1)";

const photos = [
  { src: portrait, alt: "Nós dois juntinhos, lado a lado" },
  { src: costumes, alt: "Nós dois de chapéu de bruxo, em frente ao espelho" },
  { src: kiss, alt: "Um beijo no teu rosto" },
];

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function LetterEnvelope({ pages }: { pages: ReactNode[] }) {
  const sheetCount = pages.length + photos.length;
  const [isOpen, setIsOpen] = useState(false);
  const [activeSheet, setActiveSheet] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const envelope = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLElement>(null);
  const fold = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const paperLayer = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const animations = useRef<Animation[]>([]);
  const closing = useRef(false);
  const swipeStart = useRef<{ pointerId: number; x: number; y: number } | null>(null);

  function playPaperMotion(direction: PlaybackDirection) {
    if (
      !envelope.current ||
      !paper.current ||
      !fold.current ||
      !shade.current ||
      !paperLayer.current
    )
      return;

    const source = envelope.current.getBoundingClientRect();
    const layer = paperLayer.current.getBoundingClientRect();
    const destination = paper.current.getBoundingClientRect();
    const foldPoint = Number(
      getComputedStyle(envelope.current).getPropertyValue("--envelope-pocket-point"),
    );
    const width = source.width * 0.78;
    const height = source.height * 0.42;
    const startX = source.left + (source.width - width) / 2;
    const startY = source.top + source.height * (foldPoint + 0.02);
    const liftY = source.top - height - 8;
    const scaleX = width / destination.width;
    const scaleY = height / destination.height;

    const foldedAt = (y: number) =>
      `translate3d(${startX - destination.left}px, ${y - destination.top}px, 0) scale(${scaleX}, ${scaleY})`;

    // Follow the pocket's V so the middle of the sheet is visible before its sides clear.
    const mouthTop = source.top - layer.top;
    const mouthLeft = source.left - layer.left;
    const mouthRight = source.right - layer.left;
    const mouthCenter = (mouthLeft + mouthRight) / 2;
    const pocketTip = mouthTop + source.height * foldPoint;
    const envelopeOpening = `polygon(
      0 0, 100% 0, 100% ${mouthTop}px,
      ${mouthRight}px ${mouthTop}px, ${mouthCenter}px ${pocketTip}px,
      ${mouthLeft}px ${mouthTop}px, 0 ${mouthTop}px
    )`;
    const foldedOutline = "inset(0 round .3rem)";

    const timing: KeyframeAnimationOptions = {
      duration: direction === "normal" ? 620 : 450,
      direction,
      fill: "both",
    };

    animations.current = [
      paper.current.animate(
        [
          { offset: 0, transform: foldedAt(startY), clipPath: foldedOutline },
          {
            offset: 0.25,
            transform: foldedAt(startY),
            clipPath: foldedOutline,
            easing: easeOut,
          },
          {
            offset: 0.55,
            transform: foldedAt(liftY),
            clipPath: foldedOutline,
            easing: easeInOut,
          },
          { offset: 1, transform: "none", clipPath: "inset(-4rem round .3rem)" },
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
          { offset: 0.55, opacity: 0, easing: easeOut },
          { offset: 1, opacity: 1 },
        ],
        timing,
      ),
      paperLayer.current.animate(
        [
          { offset: 0, clipPath: envelopeOpening },
          { offset: 0.55, clipPath: envelopeOpening },
          { offset: 0.55, clipPath: "none" },
          { offset: 1, clipPath: "none" },
        ],
        timing,
      ),
    ];
  }

  function openLetter() {
    const modal = dialog.current;
    if (!modal || modal.open) return;

    const scrollTop = window.scrollY;
    setActiveSheet(0);
    modal.showModal();
    window.scrollTo({ top: scrollTop, behavior: "instant" });
    setIsOpen(true);
    if (!reduceMotion()) playPaperMotion("normal");
  }

  function turnSheet(direction: number) {
    if (closing.current) return;
    if (document.activeElement?.closest(".letter-sheet")) {
      next.current?.focus({ preventScroll: true });
    }
    setActiveSheet(
      (current) => (current + direction + sheetCount) % sheetCount,
    );
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch") return;
    swipeStart.current = event.isPrimary
      ? { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
      : null;
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    swipeStart.current = null;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
    turnSheet(dx < 0 ? 1 : -1);
  }

  function depth(sheet: number) {
    return Math.min((sheet - activeSheet + sheetCount) % sheetCount, 4);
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
    swipeStart.current = null;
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
        <EnvelopeArtwork artworkRef={envelope} />
      </button>

      <dialog
        className="letter-dialog"
        id="carta-aberta"
        aria-label="Carta e fotos"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          void closeLetter();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) void closeLetter();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          turnSheet(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className="letter-shade" ref={shade} aria-hidden="true" />
        <div className="letter-paper-layer" ref={paperLayer}>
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
            <div
              className="letter-pages"
              onPointerDown={startSwipe}
              onPointerUp={finishSwipe}
              onPointerCancel={() => { swipeStart.current = null; }}
            >
              {pages.map((page, index) => (
                <div
                  key={index}
                  className="letter-sheet"
                  data-depth={depth(index)}
                  inert={activeSheet !== index}
                >
                  {page}
                </div>
              ))}
              {photos.map(({ src, alt }, index) => (
                <figure
                  key={src.src}
                  className="letter-sheet letter-polaroid"
                  data-depth={depth(index + pages.length)}
                  inert={activeSheet !== index + pages.length}
                >
                  <div className="letter-polaroid-image">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(min-width: 34rem) 424px, calc(100vw - 5rem)"
                    />
                  </div>
                </figure>
              ))}
            </div>
            <div className="letter-pages-nav" role="group" aria-label="Trocar de folha">
              <button
                type="button"
                aria-label="Folha anterior"
                onClick={() => turnSheet(-1)}
              >
                ←
              </button>
              <p role="status" aria-atomic="true">
                {activeSheet < pages.length
                  ? `Carta ${activeSheet + 1} de ${pages.length}`
                  : `Foto ${activeSheet - pages.length + 1} de ${photos.length}`}
              </p>
              <span className="letter-swipe-hint">
                Deslize para os lados para virar a folha.
              </span>
              <button
                ref={next}
                type="button"
                aria-label="Próxima folha"
                onClick={() => turnSheet(1)}
              >
                →
              </button>
            </div>
          </article>
        </div>
      </dialog>
    </div>
  );
}
