"use client";

import { useEffect, useState } from "react";
import { legLabel, legs } from "./itinerary";

const maxTimeout = 2_147_483_647;

export default function FlightAwareLink() {
  const [isSecondFlight, setIsSecondFlight] = useState(false);
  const flight = isSecondFlight ? legs[1] : legs[0];

  useEffect(() => {
    const cutoff = Date.parse(legs[0].arrival);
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
  }, []);

  return (
    <a
      className="flight-link"
      href={`https://pt.flightaware.com/live/flight/${flight.callsign}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver voo ao vivo no FlightAware, ${legLabel(flight)} (nova aba)`}
    >
      <span>
        Ver voo ao vivo
        <small>{legLabel(flight)} · FlightAware</small>
      </span>
      <span className="button-arrow" aria-hidden="true">↗</span>
    </a>
  );
}
