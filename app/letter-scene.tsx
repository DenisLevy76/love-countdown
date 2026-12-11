import Image from "next/image";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import belemWindow from "./art/janela-de-belem-mesa.webp";
import belemWindowMobile from "./art/janela-de-belem-mobile.jpg";
import coffeeAndBooks from "./art/cafe-e-livros.webp";
import ink from "./art/tinteiro-da-mesa.webp";

const handwriting = localFont({
  src: "./fonts/kalam.woff2",
  variable: "--font-handwriting",
  weight: "400",
});

export function LetterBackdrop({ eager = false }: { eager?: boolean }) {
  return (
    <div className="letter-backdrop" aria-hidden="true">
      <picture>
        <source
          media="(width < 44rem) and (orientation: portrait)"
          srcSet={belemWindowMobile.src}
        />
        <Image
          src={belemWindow}
          alt=""
          fill
          sizes="max(100vw, 196svh)"
          loading={eager ? "eager" : "lazy"}
        />
      </picture>
    </div>
  );
}

export default function LetterScene({ children }: { children: ReactNode }) {
  return (
    <div className="letter-scene">
      <Image
        src={ink}
        alt=""
        className="letter-ink"
        sizes="(width < 44rem) clamp(6.25rem, 29vw, 11rem), clamp(7rem, 23vw, 17rem)"
      />
      <Image
        src={coffeeAndBooks}
        alt=""
        className="letter-coffee scale-125"
        sizes="(width < 44rem) clamp(10rem, 55vw, 20rem), clamp(10rem, 42vw, 30rem)"
      />
      {children}
    </div>
  );
}

function LetterPage({ children }: { children: ReactNode }) {
  return (
    <div className={`letter-body ${handwriting.variable}`} tabIndex={0}>
      {children}
    </div>
  );
}

export const letterMessagePages = [
  <LetterPage key="reencontro">
    <h3>Meu amor,</h3>
    <p>nem acredito que vamos viver tudo isso de novo!</p>
    <p>
      Aquele momento de ver tantas pessoas saindo pela porta do desembarque,
      enquanto eu procuro pela única que realmente importa. Aquele nervosismo, o
      coração acelerado e o tempo parecer parado, como se a hora nunca fosse
      chegar.
    </p>
  </LetterPage>,
  <LetterPage key="chegada">
    <p>
      Até que, finalmente, você aparece. E, de repente, todas as outras pessoas
      parecem desaparecer. No meio de tanta gente, só consigo enxergar você. A
      pessoa que eu tanto tenho saudade, que eu tanto queria ter por perto,
      finalmente vindo na minha direção ❤️
    </p>
  </LetterPage>,
  <LetterPage key="abraço">
    <p>
      Estou te esperando em Belém, amor, contando os segundos para te ver, te
      encher de beijinhos e te dar aquele abraço demorado, sem pressa de soltar.
      Poder te ter pertinho de mim, sem uma tela nos separando de novo e sem
      precisar se preocupar com despedidas por um bom tempo.
    </p>
  </LetterPage>,
  <LetterPage key="carinho">
    <p>
      Mal posso esperar para te entregar pessoalmente cada beijo e carinho que
      estou guardando pra você, aproveitar os nossos momentos juntos e ser feliz
      compartilhando as pequenas coisas da rotina, simplesmente por ter você ao
      meu lado.
    </p>
    <p>
      Que delícia saber que, daqui a pouquinho nós vamos estar de conchinha de
      novo.
    </p>
    <p className="signature">Te amo muito, minha vida! ❤️</p>
  </LetterPage>,
];
