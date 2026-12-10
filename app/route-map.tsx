"use client";

import Image from "next/image";
import { useState } from "react";
import compass from "./art/bussola.webp";
import { airports, formatTime, legLabel, legs } from "./itinerary";
// Natural Earth 1:110m, public domain. Outlines are projected into the map's viewBox.
import outlines from "./route-map-outlines.json";

const points = Object.fromEntries(
  Object.entries(airports).map(([code, airport]) => {
    const [longitude, latitude] = airport.coordinates;
    return [code, { x: 34 + (longitude + 76) * 10.6, y: 22 + (7 - latitude) * 8.7 }];
  }),
);

const labelsOnLeft = new Set(["BEL", "PET"]);

export default function RouteMap() {
  const [selected, setSelected] = useState<number | null>(null);
  const active = selected === null ? null : legs[selected];

  return (
    <figure className="route-map" aria-label="Mapa dos trechos da viagem">
      <div className="route-map-canvas">
        <div className="route-map-key"><span aria-hidden="true" /> Rota prevista</div>
        <svg viewBox="0 0 540 390" aria-hidden="true">
          <g className="map-neighbors">
            {Object.entries(outlines).map(([name, path]) =>
              name === "Brazil" ? null : <path key={name} d={path} />,
            )}
          </g>
          <path d={outlines.Brazil} className="map-brazil" />
          <text x="240" y="177" className="map-country">BRASIL</text>
          {legs.map((leg, index) => {
            const from = points[leg.from];
            const to = points[leg.to];
            const handleX = (from.x + to.x) / 2 + 28;
            const handleY = (from.y + to.y) / 2;
            return (
              <path
                key={leg.number}
                d={`M ${from.x} ${from.y} Q ${handleX} ${handleY} ${to.x} ${to.y}`}
                className="map-track"
                data-muted={selected !== null && selected !== index}
              />
            );
          })}
          {Object.entries(points).map(([code, point]) => (
            <g
              key={code}
              className="map-airport"
              data-muted={Boolean(active && active.from !== code && active.to !== code)}
            >
              <circle cx={point.x} cy={point.y} r="11" className="map-halo" />
              <circle cx={point.x} cy={point.y} r="5.5" className="map-pin" />
              <text
                x={point.x + (labelsOnLeft.has(code) ? -16 : 16)}
                y={point.y + 6}
                textAnchor={labelsOnLeft.has(code) ? "end" : "start"}
              >
                {code}
              </text>
            </g>
          ))}
        </svg>
        <Image src={compass} alt="" className="route-map-compass" sizes="(min-width: 52rem) 144px, 25vw" />
      </div>
      <figcaption className="route-map-caption">
        <div className="map-leg-controls" role="group" aria-label="Destacar um trecho no mapa">
          {legs.map((leg, index) => (
            <button
              key={leg.number}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(selected === index ? null : index)}
            >
              <span>{leg.number}</span>
              <span>{leg.from} → {leg.to}</span>
            </button>
          ))}
        </div>
        <p role="status">
          {active
            ? `${legLabel(active)} · ${formatTime(active.departure)} → ${formatTime(active.arrival)}`
            : "Pelotas → Guarulhos → Belém"}
        </p>
      </figcaption>
    </figure>
  );
}
