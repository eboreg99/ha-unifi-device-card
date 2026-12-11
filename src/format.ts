/**
 * Format a duration like the UniFi controller does: "2w 3d 18h 24m 01s".
 * Leading zero units are skipped, seconds are always two digits.
 */
export function formatUptime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "";
  let rest = Math.floor(totalSeconds);
  const weeks = Math.floor(rest / 604800);
  rest -= weeks * 604800;
  const days = Math.floor(rest / 86400);
  rest -= days * 86400;
  const hours = Math.floor(rest / 3600);
  rest -= hours * 3600;
  const minutes = Math.floor(rest / 60);
  const seconds = rest - minutes * 60;

  const parts: string[] = [];
  if (weeks) parts.push(`${weeks}w`);
  if (weeks || days) parts.push(`${days}d`);
  if (weeks || days || hours) parts.push(`${hours}h`);
  if (weeks || days || hours || minutes) parts.push(`${minutes}m`);
  parts.push(`${String(seconds).padStart(2, "0")}s`);
  return parts.join(" ");
}

/**
 * Seconds since boot from the state of a UniFi uptime sensor.
 * Home Assistant stores the boot time as an ISO timestamp; older or
 * template sensors may report plain seconds instead.
 */
export function uptimeSeconds(state: string | undefined, now: number = Date.now()): number | undefined {
  if (state === undefined || state === "" || state === "unknown" || state === "unavailable") return undefined;
  if (/^\d+(\.\d+)?$/.test(state)) return Number(state);
  const boot = Date.parse(state);
  if (Number.isNaN(boot)) return undefined;
  return Math.max(0, (now - boot) / 1000);
}

export function toNumber(state: string | undefined): number | undefined {
  if (state === undefined) return undefined;
  const n = Number(state);
  return state.trim() === "" || Number.isNaN(n) ? undefined : n;
}

export function formatNumber(value: number, language: string, maxFractionDigits = 0): string {
  return new Intl.NumberFormat(language, { maximumFractionDigits: maxFractionDigits }).format(value);
}
