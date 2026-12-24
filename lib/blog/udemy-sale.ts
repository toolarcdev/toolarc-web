export type UdemySaleObservation = { checkedAt: string } & (
  | { state: "not-on-sale" | "unavailable" }
  | {
      state: "confirmed";
      regularPrice: string;
      salePrice: string;
      discount: number;
      /** Optional exact end time explicitly published by Udemy. */
      endsAt?: string;
      /** Editorial display cutoff, never displayed as a sale deadline. */
      displayUntil: string;
    }
);

export type UdemySaleObservations = Readonly<Record<string, UdemySaleObservation>>;
export type ActiveUdemySale = Extract<UdemySaleObservation, { state: "confirmed" }>;

const DAY = 24 * 60 * 60 * 1000;

function parseTimestamp(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return NaN;
  return Date.parse(value);
}

export function getActiveUdemySale(
  observation: UdemySaleObservation | undefined,
  now: number,
): ActiveUdemySale | undefined {
  if (observation?.state !== "confirmed" || !Number.isFinite(now)) return;

  const checked = parseTimestamp(observation.checkedAt);
  const cutoff = parseTimestamp(observation.displayUntil);
  const ends = observation.endsAt === undefined ? Infinity : parseTimestamp(observation.endsAt);
  if (!(checked <= now && now < Math.min(cutoff, ends, checked + DAY))) return;
  return observation;
}

export function formatUdemySaleRemaining(endsAt: string | undefined, now: number): string | undefined {
  if (endsAt === undefined) return;
  const remaining = parseTimestamp(endsAt) - now;
  if (!Number.isFinite(remaining) || remaining <= 0) return;
  const minutes = Math.ceil(remaining / 60_000);
  if (minutes < 60) return `残り${minutes}分`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `残り${hours}時間${minutes % 60 ? `${minutes % 60}分` : ""}`;
  return `残り${Math.floor(hours / 24)}日${hours % 24 ? `${hours % 24}時間` : ""}`;
}
