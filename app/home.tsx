import Image from "next/image";
import terminal from "./art/aeroporto.webp";
import witches from "./art/bruxinhos.png";
import witches2 from "./art/dasdasdaw.gif";
// import library from "./art/biblioteca.webp";
import flightSky from "./art/travessia.png";
import luggage from "./art/mala-de-viagem.webp";
import Countdown from "./countdown";
import FlightAwareLink from "./flight-aware-link";
import LetterEnvelope from "./letter-envelope";
import LetterScene, { letterMessagePages } from "./letter-scene";
import RouteMap from "./route-map";
import {
  airports,
  duration,
  formatTime,
  groundLeg,
  legs,
  localDate,
  shortDate,
} from "./itinerary";

const [firstLeg, lastLeg] = legs;

function JourneyItinerary() {
  return (
    <article className="itinerary" aria-labelledby="boarding-pass-title">
      <div className="itinerary-ground">
        <p className="itinerary-airline">Trecho de ônibus</p>
        <p>
          {groundLeg.from.city}, {groundLeg.from.state} → {airports[groundLeg.to].city}, {airports[groundLeg.to].state}
        </p>
      </div>
      <header className="itinerary-heading">
        <div>
          <p className="itinerary-airline">
            LATAM <span aria-hidden="true">·</span> Ida
          </p>
          <h3 id="boarding-pass-title">Cartão de embarque</h3>
        </div>
        <Image
          src={luggage}
          alt=""
          className="itinerary-luggage"
          sizes="(min-width: 60rem) 64px, 52px"
        />
      </header>
      <ol className="itinerary-days">
        {legs.map((leg) => (
          <li key={leg.number}>
            <div className="itinerary-leg-label">
              <strong>{leg.number}</strong>
              <span>
                <time dateTime={leg.departure}>
                  {shortDate.format(new Date(leg.departure))}
                </time>
                {" · "}
                {duration(leg.departure, leg.arrival)}
              </span>
            </div>
            <div className="itinerary-stops">
              {(
                [
                  ["from", leg.departure],
                  ["to", leg.arrival],
                ] as const
              ).map(([end, date]) => {
                const airport = airports[leg[end]];
                return (
                  <div key={end} className="itinerary-stop" data-end={end}>
                    <strong className="itinerary-airport-code">
                      {leg[end]}
                    </strong>
                    <p>
                      {airport.city}, {airport.state}
                    </p>
                    <small>{airport.name}</small>
                    <time dateTime={date}>{formatTime(date)}</time>
                  </div>
                );
              })}
              <span className="itinerary-constellation" aria-hidden="true">
                ✦
              </span>
            </div>
          </li>
        ))}
      </ol>
      <footer className="itinerary-footer">
        <dl className="journey-times">
          <div>
            <dt>Conexão</dt>
            <dd>
              <strong>{duration(firstLeg.arrival, lastLeg.departure)}</strong>
              <small>Troca de aeronave</small>
            </dd>
          </div>
          <div>
            <dt>Total aéreo</dt>
            <dd>
              <strong>{duration(firstLeg.departure, lastLeg.arrival)}</strong>
            </dd>
          </div>
        </dl>
        <FlightAwareLink />
      </footer>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#reencontro">
        Ir para o conteúdo
      </a>
      <header className="site-header" id="inicio">
        <div className="shell header-inner">
          <a className="wordmark" href="#inicio">
            <span className="wordmark-icon" aria-hidden="true">
              ☾
            </span>
            Até o nosso abraço
          </a>
          <nav aria-label="Navegação principal">
            {/* <a href="#memorias">Memórias</a> */}
            <a href="#viagem">A viagem</a>
            <a href="#carta">A carta</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="reencontro" aria-labelledby="hero-title">
          <div className="hero-backdrop" aria-hidden="true">
            <Image
              src={terminal}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                <span aria-hidden="true">✦</span> De Candiota a Belém
              </p>
              <h1 id="hero-title" tabIndex={-1}>
                Até o nosso <em>abraço.</em>
              </h1>
              <p className="hero-description">
                A saudade já tem hora pra acabar. Tô contando os segundos pra te
                abraçar de novo.
              </p>
              <Countdown arrival={lastLeg.arrival} />
              <p className="arrival">
                <span aria-hidden="true">✧</span>
                <time dateTime={lastLeg.arrival}>
                  {localDate.format(new Date(lastLeg.arrival))} <span>·</span>{" "}
                  {formatTime(lastLeg.arrival)} em Belém
                </time>
              </p>
              <a className="hero-link" href="#viagem">
                Ver a viagem <span aria-hidden="true">↓</span>
              </a>
            </div>
            <figure className="hero-art">
              <Image
                src={witches}
                alt="Nós dois, ilustrados com nossos chapéus de bruxinho, abraçados no aeroporto"
                sizes="(min-width: 64rem) 520px, (min-width: 44rem) 42vw, (min-width: 30rem) 335px, 76vw"
                preload
                quality={1}
              />
            </figure>

            {/* <figure className="hero-art">
              <Image
                src={witches2}
                alt="Nós dois, ilustrados com nossos chapéus de bruxinho, abraçados no aeroporto"
                sizes="(min-width: 64rem) 520px, (min-width: 44rem) 42vw, (min-width: 30rem) 335px, 76vw"
                preload
              />
            </figure> */}
          </div>
        </section>

        {/* <section
          className="memories"
          id="memorias"
          aria-labelledby="memories-title"
        >
          <div className="shell memories-layout">
            <div className="memory-copy">
              <p className="eyebrow">
                <span aria-hidden="true">✦</span> Do nosso jeito
              </p>
              <h2 id="memories-title">
                Entre páginas <em>e partidas.</em>
              </h2>
              <p>
                Teus livros e tuas rosas. Meus jogos e mais uma fase. Mesmo de
                longe, sempre encontramos um jeito de passar um pouquinho do dia
                juntos.
              </p>
            </div>
            <figure className="memory-art">
              <Image
                src={library}
                alt="Os dois bruxinhos juntos numa biblioteca, ela lendo entre rosas e ele jogando no console portátil"
                sizes="(min-width: 64rem) 710px, (min-width: 48rem) 58vw, 94vw"
              />
            </figure>
          </div>
        </section> */}

        <section
          className="journey"
          id="viagem"
          aria-labelledby="journey-title"
        >
          <Image src={flightSky} alt="" className="journey-art" sizes="100vw" />
          <div className="shell journey-stage">
            <div className="journey-title">
              <p className="eyebrow">
                <span aria-hidden="true">✦</span>
                <time dateTime={firstLeg.departure}>
                  {shortDate.format(new Date(firstLeg.departure))}
                </time>
                —
                <time dateTime={lastLeg.arrival}>
                  {shortDate.format(new Date(lastLeg.arrival))}
                </time>
              </p>
              <h2 id="journey-title">
                A tua viagem <em>até aqui.</em>
              </h2>
              <p>
                De ônibus de {groundLeg.from.city} até {airports[groundLeg.to].city}.
                De lá, dois voos até Belém.
              </p>
            </div>
            <div className="journey-layout">
              <RouteMap />
              <JourneyItinerary />
            </div>
          </div>
        </section>

        <section className="letter" id="carta" aria-labelledby="letter-title">
          <div className="shell letter-layout">
            <div className="letter-copy">
              <p className="eyebrow">
                <span aria-hidden="true">✦</span> Para você
              </p>
              <h2 id="letter-title">
                Uma carta <em>pra ti.</em>
              </h2>
              <p>Pra ler quando a saudade apertar.</p>
            </div>
            <LetterScene>
              <LetterEnvelope pages={letterMessagePages} />
            </LetterScene>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#inicio">
            <span className="wordmark-icon" aria-hidden="true">
              ☾
            </span>{" "}
            Até o nosso abraço
          </a>
          <p>
            Candiota <span aria-hidden="true">·</span> Belém
          </p>
          <a className="back-top" href="#inicio">
            Voltar ao início <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
