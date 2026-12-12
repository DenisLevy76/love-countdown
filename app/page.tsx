import { pageMetadata, siteName } from "./site-metadata";
import Home from "./home";

export const metadata = pageMetadata(
  "/",
  siteName,
  "De Candiota a Belém, uma contagem regressiva e uma cartinha para o nosso reencontro.",
);

export default function HomePage() {
  return <Home />;
}
