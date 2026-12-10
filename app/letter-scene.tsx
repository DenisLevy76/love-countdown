import Image from "next/image";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import library from "./art/biblioteca-da-carta.png";
import roses from "./art/rosas.webp";
import ink from "./art/tinteiro.webp";

const handwriting = localFont({
  src: "./fonts/kalam.woff2",
  variable: "--font-handwriting",
  weight: "400",
});

export function LetterBackdrop({ eager = false }: { eager?: boolean }) {
  return (
    <div className="letter-backdrop" aria-hidden="true">
      {/* <Image
        src={library}
        alt=""
        fill
        sizes="max(100vw, 150svh)"
        loading={eager ? "eager" : "lazy"}
      /> */}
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
        sizes="(width < 44rem) clamp(7rem, 33vw, 12rem), clamp(7rem, 26vw, 20rem)"
      />
      <Image
        src={roses}
        alt=""
        className="letter-roses"
        sizes="(width < 44rem) clamp(9.5rem, 48vw, 17rem), clamp(9rem, 37vw, 28rem)"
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
      Aquele momento de ver tantas pessoas saindo pela porta, enquanto meus
      olhos procuram pela única que realmente importa. Aquele nervosismo que faz
      o coração acelerar e o tempo parecer parado, como se a hora nunca fosse
      chegar.
    </p>
  </LetterPage>,
  <LetterPage key="chegada">
    <p>
      Até que, finalmente, você aparece. E, de repente, todas as outras pessoas
      parecem desaparecer. No meio de tanta gente, só consigo enxergar você. A
      pessoa que eu tanto esperava, que eu tanto queria ter por perto,
      finalmente vindo na minha direção. ❤️
    </p>
  </LetterPage>,
  <LetterPage key="abraço">
    <p>
      Vou estar te esperando em Belém, contando os segundos para te ver, te
      encher de beijinhos e te dar aquele abraço demorado, sem pressa de soltar.
      Poder te ter pertinho de mim, sem uma tela nos separando, sem precisar
      desejar que o tempo passe mais devagar a cada despedida.
    </p>
  </LetterPage>,
  <LetterPage key="carinho">
    <p>
      Mal posso esperar para transformar toda essa saudade em carinho,
      aproveitar os nossos momentos juntos e encontrar felicidade até nas
      pequenas coisas da rotina, simplesmente por ter você ao meu lado.
    </p>
    <p>
      Que delícia saber que, daqui a pouquinho, a distância vai dar lugar ao
      nosso abraço novamente.
    </p>
    <p className="signature">Te amo muito, minha vida! ❤️</p>
  </LetterPage>,
];
