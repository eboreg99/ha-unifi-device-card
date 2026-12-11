import { toNumber } from "./format";
import type { DeviceEntities } from "./types";

export interface PoeSummary {
  /** PoE-capable ports. */
  ports: number;
  /** Ports currently supplying power. */
  active: number;
  /** Total power in W, when the port power sensors are enabled. */
  watts?: number;
}

/**
 * A port counts as active when its PoE power sensor reads more than 0 W.
 * Without power sensors (they are disabled by default) we fall back to the
 * PoE switch being on, which means PoE is enabled on that port.
 */
export function poeSummary(
  entities: DeviceEntities,
  stateOf: (entityId: string) => string | undefined,
): PoeSummary | undefined {
  const ports = Math.max(entities.poe_power.length, entities.poe_switches.length);
  if (!ports) return undefined;

  const readings = entities.poe_power
    .map((id) => toNumber(stateOf(id)))
    .filter((v): v is number => v !== undefined);

  if (readings.length) {
    return {
      ports,
      active: readings.filter((w) => w > 0).length,
      watts: readings.reduce((a, b) => a + b, 0),
    };
  }
  return { ports, active: entities.poe_switches.filter((id) => stateOf(id) === "on").length };
}
