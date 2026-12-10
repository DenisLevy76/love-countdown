export const airports = {
  PET: { city: "Pelotas", state: "RS", name: "João Simões Lopes Neto", coordinates: [-52.33, -31.72] },
  GRU: { city: "Guarulhos", state: "SP", name: "Aeroporto de Guarulhos", coordinates: [-46.47, -23.44] },
  BEL: { city: "Belém", state: "PA", name: "Val de Cans", coordinates: [-48.48, -1.38] },
} as const;

export const groundLeg = {
  from: { city: "Candiota", state: "RS", coordinates: [-53.673, -31.558] },
  to: "PET",
} as const;

export const legs = [
  {
    number: "LA4745",
    callsign: "TAM4745",
    from: "PET",
    to: "GRU",
    departure: "2027-01-22T18:20:00-03:00",
    arrival: "2027-01-22T20:25:00-03:00",
  },
  {
    number: "LA3226",
    callsign: "TAM3226",
    from: "GRU",
    to: "BEL",
    departure: "2027-01-22T22:10:00-03:00",
    arrival: "2027-01-23T01:45:00-03:00",
  },
] as const;

const timeZone = "America/Belem";

export const localDate = new Intl.DateTimeFormat("pt-BR", { timeZone, dateStyle: "long" });
export const shortDate = new Intl.DateTimeFormat("pt-BR", { timeZone, day: "numeric", month: "short" });
const localTime = new Intl.DateTimeFormat("pt-BR", { timeZone, timeStyle: "short" });

export function formatTime(date: string) {
  return localTime.format(new Date(date)).replace(":", "h");
}

export function duration(start: string, end: string) {
  const minutes = (Date.parse(end) - Date.parse(start)) / 60_000;
  return `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`;
}

export function legLabel(leg: (typeof legs)[number]) {
  return `${airports[leg.from].city} → ${airports[leg.to].city}`;
}
