"use client";

import Image from "next/image";
import { useState } from "react";
import compass from "./art/bussola.webp";
import { airports, formatTime, groundLeg, legLabel, legs } from "./itinerary";
// Natural Earth 1:110m, public domain. Outlines are projected into the map's viewBox.
import outlines from "./route-map-outlines.json";

function project([longitude, latitude]: readonly [number, number]) {
  return { x: 34 + (longitude + 76) * 10.6, y: 22 + (7 - latitude) * 8.7 };
}

const points = Object.fromEntries(
  Object.entries(airports).map(([code, airport]) => [code, project(airport.coordinates)]),
);
const groundOrigin = project(groundLeg.from.coordinates);
const groundDestination = points[groundLeg.to];

const labelsOnLeft = new Set(["BEL"]);

export default function RouteMap() {
  const [selected, setSelected] = useState<number | "bus" | null>(null);
  const active = typeof selected === "number" ? legs[selected] : null;
  const groundSelected = selected === "bus";
  const groundMuted = active !== null;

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
          <path
            d={`M ${groundOrigin.x} ${groundOrigin.y} L ${groundDestination.x} ${groundDestination.y}`}
            className="map-track map-ground-track"
            data-muted={groundMuted}
          />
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
              data-muted={groundSelected ? code !== groundLeg.to : Boolean(active && active.from !== code && active.to !== code)}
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
          <g className="map-airport map-ground-origin" data-muted={groundMuted}>
            <circle cx={groundOrigin.x} cy={groundOrigin.y} r="4" />
            <text x={groundOrigin.x - 12} y={groundOrigin.y + 5} textAnchor="end">
              {groundLeg.from.city}
            </text>
          </g>
        </svg>
        <Image src={compass} alt="" className="route-map-compass" sizes="(min-width: 52rem) 144px, 25vw" />
      </div>
      <figcaption className="route-map-caption">
        <div className="map-leg-controls" role="group" aria-label="Destacar um trecho no mapa">
          <button
            className="map-ground-control"
            type="button"
            aria-pressed={groundSelected}
            onClick={() => setSelected(groundSelected ? null : "bus")}
          >
            <span>Ônibus</span>
            <span>{groundLeg.from.city} → {airports[groundLeg.to].city}</span>
          </button>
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
            : groundSelected
              ? `Trecho de ônibus · ${groundLeg.from.city}, ${groundLeg.from.state} → ${airports[groundLeg.to].city}, ${airports[groundLeg.to].state}`
              : `${groundLeg.from.city} → Pelotas → Guarulhos → Belém`}
        </p>
      </figcaption>
    </figure>
  );
}
