"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import room from "./art/biblioteca-noturna.webp";
import couple from "./art/aniversario-dos-bruxinhos.webp";
import cake from "./art/bolo.webp";
import "./birthday.css";

export default function BirthdayGift() {
  const [phase, setPhase] = useState<"sealed" | "opening" | "open">("sealed");
  const trigger = useRef<HTMLButtonElement>(null);
  const greeting = useRef<HTMLHeadingElement>(null);
  const replaying = useRef(false);

  useEffect(() => {
    if (phase === "open") {
      greeting.current?.focus();
    } else if (phase === "sealed" && replaying.current) {
      replaying.current = false;
      trigger.current?.focus();
    }
  }, [phase]);

  function openGift(event: MouseEvent<HTMLButtonElement>) {
    const instant = event.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(instant ? "open" : "opening");
  }

  return (
    <main className="birthday" data-phase={phase}>
      <section
        className="birthday-intro"
        aria-labelledby="birthday-invite"
        hidden={phase === "open"}
        inert={phase === "opening"}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && event.animationName === "birthday-room-out") {
            setPhase("open");
          }
        }}
      >
        <Image className="birthday-room" src={room} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
        <div className="birthday-stage">
          <div className="birthday-invitation">
            <h1 id="birthday-invite">Um presente <em>pra ti.</em></h1>
            <time className="birthday-date" dateTime="12-23">23 de dezembro</time>
            <p>Tem uma surpresa aí dentro, meu amor.</p>
          </div>
          <div className="birthday-table">
            <button
              className="birthday-trigger"
              type="button"
              aria-controls="birthday-greeting"
              aria-expanded={phase !== "sealed"}
              disabled={phase === "opening"}
              ref={trigger}
              onClick={openGift}
            >
              <span className="birthday-package" aria-hidden="true">
                <span className="birthday-box-mouth" />
                <Image className="birthday-cake" src={cake} alt="" sizes="190px" loading="eager" />
                <span className="birthday-box" />
                <span className="birthday-lid">
                  <span className="birthday-bow" />
                </span>
              </span>
              <span className="birthday-open-label">Abrir meu presente <span aria-hidden="true">→</span></span>
            </button>
          </div>
        </div>
      </section>

      <section
        id="birthday-greeting"
        className="birthday-greeting"
        aria-labelledby="birthday-title"
        hidden={phase === "sealed"}
        inert={phase !== "open"}
      >
        <div className="birthday-portrait">
          <Image
            src={couple}
            alt="Nós dois de chapéu de bruxinho, juntinhos à luz da vela do teu bolo."
            fill
            sizes="(min-width: 52rem) 57vw, 100vw"
            loading="eager"
          />
        </div>
        <div className="birthday-wish">
          <h2 id="birthday-title" tabIndex={-1} ref={greeting}>Feliz aniversário, <em>meu amor.</em></h2>
          <time className="birthday-date" dateTime="12-23">23 de dezembro</time>
          <p>Se eu pudesse, estaria aí do teu lado pra te ver fechar os olhos e fazer um pedido. Por enquanto, fiz essa surpresa pra estar um pouquinho mais perto de ti.</p>
          <p>Que delícia poder comemorar a tua vida. Te amo, minha bruxinha.</p>
          <button
            className="birthday-replay"
            type="button"
            onClick={() => {
              replaying.current = true;
              setPhase("sealed");
            }}
          >
            Rever a surpresa
          </button>
        </div>
      </section>
    </main>
  );
}
