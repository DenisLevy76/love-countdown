import type { Metadata } from "next";
import reunionDrawing from "../art/juntos-novamente.png";
import Home from "../home";
import { pageMetadata } from "../site-metadata";
import SurpriseReveal from "./surprise-reveal";

export const metadata: Metadata = {
  ...pageMetadata(
    "/surpresa",
    "Amor, uma cartinha pra você 💌",
    "Guardei uma surpresa nesse envelope. Abre quando puder, meu amor. ♥",
  ),
  robots: { index: false, follow: false },
};

export default function SurprisePage() {
  return (
    <SurpriseReveal>
      <Home
        extraPhoto={{
          src: reunionDrawing,
          alt: "Desenho de nós dois abraçados no aeroporto à noite, com chapéus de bruxinho",
        }}
      />
    </SurpriseReveal>
  );
}
