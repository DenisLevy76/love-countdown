"use client";

import { useEffect, useState } from "react";

const flights = [
  { callsign: "TAM4745", label: "Pelotas → Guarulhos" },
  { callsign: "TAM3226", label: "Guarulhos → Belém" },
];

const maxTimeout = 2_147_483_647;

export default function FlightAwareLink({ switchAt }: { switchAt: string }) {
  const [isSecondFlight, setIsSecondFlight] = useState(false);
  const flight = isSecondFlight ? flights[1] : flights[0];

  useEffect(() => {
    const cutoff = Date.parse(switchAt);
    let timeout = window.setTimeout(update, 0);

    function update() {
      window.clearTimeout(timeout);
      const remaining = cutoff - Date.now();
      setIsSecondFlight(remaining <= 0);

      if (remaining > 0) {
        timeout = window.setTimeout(update, Math.min(remaining, maxTimeout));
      }
    }

    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [switchAt]);

  return (
    <a
      className="ticket-tracking-link"
      href={`https://pt.flightaware.com/live/flight/${flight.callsign}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver voo ao vivo no FlightAware, ${flight.label} (nova aba)`}
    >
      <span className="ticket-tracking-link-text">
        Ver voo ao vivo
        <small>{flight.label}</small>
      </span>
      <span className="ticket-tracking-arrow" aria-hidden="true">↗</span>
    </a>
  );
}
