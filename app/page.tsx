import Image from "next/image";
import together from "../public/imagem1.jpg";
import costumes from "../public/imagem2.jpg";
import kiss from "../public/imagem3.jpg";
import Countdown from "./countdown";
import FlightAwareLink from "./flight-aware-link";
import LetterEnvelope from "./letter-envelope";

const travel = {
  departure: "2027-01-22T18:20:00-03:00",
  connectionArrival: "2027-01-22T20:25:00-03:00",
  connectionDeparture: "2027-01-22T22:10:00-03:00",
  arrival: "2027-01-23T01:45:00-03:00",
};

const localTime = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Belem",
  timeStyle: "short",
});

const localDate = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Belem",
  dateStyle: "long",
});

const shortDate = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Belem",
  day: "numeric",
  month: "short",
});

function formatTime(date: string) {
  return localTime.format(new Date(date)).replace(":", "h");
}

function duration(start: string, end: string) {
  const minutes = (Date.parse(end) - Date.parse(start)) / 60000;
  return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`;
}

function Heart({ className = "" }: { className?: string }) {
  return (
    <span className={`heart ${className}`} aria-hidden="true">
      ♥
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header" id="inicio">
        <div className="shell header-inner">
          <a className="wordmark" href="#inicio">
            <span className="wordmark-mark">
              <Heart />
            </span>
            Até o nosso abraço
          </a>
          <nav aria-label="Navegação principal">
            <a href="#reencontro">Reencontro</a>
            <a href="#viagem">A viagem</a>
            <a href="#carta">Para você</a>
          </nav>
        </div>
      </header>

      <main>
        <section
          className="hero shell"
          id="reencontro"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">De Candiota a Belém</p>
            <h1 id="hero-title">
              Nosso <em>reencontro.</em>
            </h1>
            <p className="hero-description">
              A saudade já tem hora pra acabar. Tô contando os segundos pra te
              ter aqui e te abraçar de novo.
            </p>
            <h2 className="countdown-heading">Faltam para o nosso abraço</h2>
            <Countdown arrival={travel.arrival} />
            <p className="arrival">
              <span className="calendar-icon" aria-hidden="true" />
              <time dateTime={travel.arrival}>
                {localDate.format(new Date(travel.arrival))}{" "}
                <span className="arrival-local">
                  <span aria-hidden="true">· </span>
                  {formatTime(travel.arrival)}{" "}
                  <span className="arrival-zone">em Belém</span>
                </span>
              </time>
            </p>
            <a className="primary-link" href="#viagem">
              Ver a viagem <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-art">
            <div className="postcard-back" aria-hidden="true" />
            <span className="sparkle sparkle-left" aria-hidden="true" />
            <span className="sparkle sparkle-top" aria-hidden="true" />
            <span className="sparkle sparkle-small" aria-hidden="true" />
            <span className="art-heart" aria-hidden="true">
              ♡
            </span>
            <figure className="postcard">
              <div className="postcard-photo">
                <Image
                  src={together}
                  alt="Nós dois juntinhos, lado a lado"
                  fill
                  preload
                  fetchPriority="high"
                  quality={95}
                  sizes="(min-width: 75rem) 700px, (min-width: 48rem) 58vw, (min-width: 30rem) 540px, 135vw"
                />
              </div>
              <figcaption>Meu lugar é do seu lado.</figcaption>
            </figure>
            <div className="postmark" aria-hidden="true">
              <span>CANDIOTA</span>
              <Heart />
              <span>BELÉM</span>
            </div>
          </div>
        </section>

        <section
          className="journey"
          id="viagem"
          aria-labelledby="journey-title"
        >
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">
                <span aria-hidden="true">✈︎</span> Cartão de embarque
              </p>
              <h2 id="journey-title">
                A tua viagem <em>até aqui.</em>
              </h2>
            </div>
            <div className="ticket">
              <div className="ticket-top">
                <p>
                  LATAM <span>·</span> Ida
                </p>
                <p>
                  <time dateTime={travel.departure}>
                    {shortDate.format(new Date(travel.departure))}
                  </time>
                  {" → "}
                  <time dateTime={travel.arrival}>
                    {shortDate.format(new Date(travel.arrival))}
                  </time>
                </p>
              </div>

              <div className="ticket-route">
                <div className="ticket-stop">
                  <span className="eyebrow">Partida</span>
                  <h3>PET</h3>
                  <p className="stop-city">Pelotas, RS</p>
                  <p className="stop-airport">João Simões Lopes Neto</p>
                  <time dateTime={travel.departure}>
                    {formatTime(travel.departure)}
                  </time>
                </div>
                <div className="ticket-leg">
                  <p>Voo 4745</p>
                  <span className="route-line" aria-hidden="true">
                    ✈︎
                  </span>
                  <p>{duration(travel.departure, travel.connectionArrival)}</p>
                </div>
                <div className="ticket-stop">
                  <span className="eyebrow">Conexão</span>
                  <h3>GRU</h3>
                  <p className="stop-city">Guarulhos, SP</p>
                  <p className="stop-airport">Aeroporto de Guarulhos</p>
                  <p className="connection-times">
                    <time dateTime={travel.connectionArrival}>
                      {formatTime(travel.connectionArrival)}
                    </time>
                    <span aria-label="até"> → </span>
                    <time dateTime={travel.connectionDeparture}>
                      {formatTime(travel.connectionDeparture)}
                    </time>
                  </p>
                </div>
                <div className="ticket-leg">
                  <p>Voo 3226</p>
                  <span className="route-line" aria-hidden="true">
                    ✈︎
                  </span>
                  <p>{duration(travel.connectionDeparture, travel.arrival)}</p>
                </div>
                <div className="ticket-stop ticket-destination">
                  <span className="eyebrow">Chegada</span>
                  <h3>BEL</h3>
                  <p className="stop-city">Belém, PA</p>
                  <p className="stop-airport">Val de Cans</p>
                  <time dateTime={travel.arrival}>
                    {formatTime(travel.arrival)}
                  </time>
                </div>
              </div>

              <div className="ticket-bottom">
                <dl className="ticket-summary">
                  <div>
                    <dt>Conexão</dt>
                    <dd>
                      <strong>
                        {duration(
                          travel.connectionArrival,
                          travel.connectionDeparture,
                        )}
                      </strong>
                      <span>Troca de aeronave</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Tempo total</dt>
                    <dd>
                      <strong>
                        {duration(travel.departure, travel.arrival)}
                      </strong>
                    </dd>
                  </div>
                </dl>
                <FlightAwareLink switchAt={travel.connectionArrival} />
              </div>
            </div>
          </div>
        </section>

        <section
          className="letter shell"
          id="carta"
          aria-labelledby="letter-title"
        >
          <div className="letter-copy">
            <p className="eyebrow">
              <Heart /> Para você
            </p>
            <h2 id="letter-title">
              Uma carta <em>pra ti.</em>
            </h2>
            <LetterEnvelope>
              <div className="letter-body" tabIndex={0}>
                <h3 id="letter-greeting">Meu amor,</h3>
                <p>
                  Quando penso no nosso reencontro, imagino aquele segundo em
                  que a gente se vê no aeroporto e o resto fica baixinho. Tenho
                  saudade até das coisas mais simples, de rir contigo e ficar do
                  teu lado sem precisar dizer nada.
                </p>
                <p>
                  Vou estar te esperando em Belém. Tô contando os segundos pra
                  trocar a saudade por um abraço bem demorado.
                </p>
                <p className="signature">
                  Até já, meu amor. <Heart />
                </p>
              </div>
            </LetterEnvelope>
          </div>
          <div className="letter-photos">
            <figure className="snapshot snapshot-first">
              <div className="snapshot-photo">
                <Image
                  src={costumes}
                  alt="Nós dois de chapéu de bruxo, em frente ao espelho"
                  fill
                  quality={95}
                  sizes="(min-width: 75rem) 320px, (min-width: 48rem) 32vw, (min-width: 28rem) 280px, 58vw"
                />
              </div>
            </figure>
            <figure className="snapshot snapshot-second">
              <div className="snapshot-photo">
                <Image
                  src={kiss}
                  alt="Um beijo no teu rosto"
                  fill
                  quality={95}
                  sizes="(min-width: 75rem) 320px, (min-width: 48rem) 32vw, (min-width: 28rem) 280px, 58vw"
                />
              </div>
            </figure>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#inicio">
            <Heart /> Até o nosso abraço
          </a>
          <p>
            Pelotas <span aria-hidden="true">↔</span> Belém
          </p>
        </div>
      </footer>
    </>
  );
}
