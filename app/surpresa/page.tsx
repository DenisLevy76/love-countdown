import type { Metadata } from "next";
import Home from "../home";
import SurpriseReveal from "./surprise-reveal";

const title = "Amor, uma cartinha pra você";
const description = "Abre quando puder, meu amor. ♥";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  robots: { index: false, follow: false },
};

export default function SurprisePage() {
  return <SurpriseReveal><Home /></SurpriseReveal>;
}
