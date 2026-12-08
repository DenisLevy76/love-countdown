"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Dias", seconds: 86400 },
  { label: "Horas", seconds: 3600, limit: 24 },
  { label: "Minutos", seconds: 60, limit: 60 },
  { label: "Segundos", seconds: 1, limit: 60 },
];

export default function Countdown({ arrival }: { arrival: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const target = Date.parse(arrival);
    let timeout = window.setTimeout(update, 0);

    function update() {
      const milliseconds = Math.max(0, target - Date.now());
      setRemaining(Math.ceil(milliseconds / 1000));

      if (milliseconds > 0) {
        timeout = window.setTimeout(update, milliseconds % 1000 || 1000);
      }
    }

    return () => window.clearTimeout(timeout);
  }, [arrival]);

  return (
    <div className="countdown">
      <div className="countdown-clock" role="timer" aria-label="Tempo até a chegada em Belém">
        {units.map(({ label, seconds, limit }) => {
          const value = remaining === null ? null : Math.floor(remaining / seconds);
          const display = value === null ? "–" : String(limit ? value % limit : value).padStart(2, "0");

          return (
            <div className="countdown-unit" key={label}>
              <span className="countdown-value">{display}</span>
              <span className="countdown-label">{label}</span>
            </div>
          );
        })}
      </div>
      <p className="countdown-message" role="status">
        {remaining === 0 ? "Chegou a hora do nosso abraço! ♥" : ""}
      </p>
    </div>
  );
}
