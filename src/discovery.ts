import type {
  DeviceEntities,
  EntityOverrides,
  HassEntityRegistryEntry,
  HomeAssistant,
} from "./types";

export const UNIFI_PLATFORM = "unifi";

/**
 * Preferred order when a gateway exposes several WAN latency monitors
 * ("Cloudflare WAN latency", "Google WAN latency", …).
 */
const LATENCY_PREFERENCE = ["cloudflare", "google", "microsoft"];

/**
 * Child devices (switch ports, PDU outlets) are registered by the UniFi
 * integration with `via_device_id` pointing at the parent device. Recent Home
 * Assistant versions put the PoE entities on those child devices.
 */
export function childDeviceIds(hass: HomeAssistant, deviceId: string): string[] {
  return Object.values(hass.devices ?? {})
    .filter((d) => d.via_device_id === deviceId)
    .map((d) => d.id);
}

function entitiesOf(hass: HomeAssistant, deviceIds: Set<string>): HassEntityRegistryEntry[] {
  return Object.values(hass.entities ?? {}).filter(
    (e) =>
      e.device_id != null &&
      deviceIds.has(e.device_id) &&
      (e.platform === undefined || e.platform === UNIFI_PLATFORM),
  );
}

const domainOf = (entityId: string) => entityId.split(".", 1)[0];

/**
 * Find the entities the card needs for one UniFi device.
 *
 * Matching uses the integration's `translation_key` where it has one and
 * falls back to device class / entity id suffix for the entities that are
 * named through their device class (uptime, restart, temperature).
 */
export function discoverEntities(
  hass: HomeAssistant,
  deviceId: string | undefined,
  overrides: EntityOverrides = {},
): DeviceEntities {
  const found: DeviceEntities = { poe_power: [], poe_switches: [], latency: [] };

  if (deviceId) {
    const children = childDeviceIds(hass, deviceId);
    const own = entitiesOf(hass, new Set([deviceId]));
    const all = entitiesOf(hass, new Set([deviceId, ...children]));

    for (const entry of own) {
      const id = entry.entity_id;
      const domain = domainOf(id);
      const key = entry.translation_key;
      const deviceClass = hass.states[id]?.attributes.device_class;

      if (domain === "sensor") {
        if (key === "device_state") found.state ??= id;
        else if (key === "device_clients" || key === "wlan_clients") found.clients ??= id;
        else if (key === "device_cpu_utilization") found.cpu ??= id;
        else if (key === "device_memory_utilization") found.memory ??= id;
        else if (key === "wan_latency") found.latency.push(id);
        else if (
          !key &&
          (deviceClass === "uptime" || deviceClass === "timestamp" || id.endsWith("_uptime"))
        )
          found.uptime ??= id;
        else if (!key && deviceClass === "temperature") found.temperature ??= id;
      } else if (domain === "button") {
        if (!key && (deviceClass === "restart" || id.endsWith("_restart"))) found.restart ??= id;
      } else if (domain === "light") {
        if (key === "led_control") found.led ??= id;
      } else if (domain === "switch") {
        if (key === "wlan_control") found.wlan_enabled ??= id;
      } else if (domain === "image") {
        if (key === "wlan_qr_code") found.qr_code ??= id;
      }
    }

    for (const entry of all) {
      const id = entry.entity_id;
      const domain = domainOf(id);
      if (domain === "sensor" && entry.translation_key === "port_poe_power") found.poe_power.push(id);
      if (domain === "switch" && entry.translation_key === "poe_port_control")
        found.poe_switches.push(id);
    }

    found.poe_power.sort(naturalCompare);
    found.poe_switches.sort(naturalCompare);
    found.latency.sort(compareLatency);
  }

  // Explicit configuration always wins.
  if (overrides.state) found.state = overrides.state;
  if (overrides.clients) found.clients = overrides.clients;
  if (overrides.uptime) found.uptime = overrides.uptime;
  if (overrides.restart) found.restart = overrides.restart;
  if (overrides.cpu) found.cpu = overrides.cpu;
  if (overrides.memory) found.memory = overrides.memory;
  if (overrides.led) found.led = overrides.led;
  if (overrides.qr_code) found.qr_code = overrides.qr_code;
  if (overrides.latency) found.latency = [overrides.latency];

  return found;
}

function compareLatency(a: string, b: string): number {
  const rank = (id: string) => {
    const wanRank = /_wan(\d)_/.exec(id)?.[1] ?? "1";
    const target = LATENCY_PREFERENCE.findIndex((t) => id.includes(t));
    return Number(wanRank) * 10 + (target === -1 ? 9 : target);
  };
  return rank(a) - rank(b) || a.localeCompare(b);
}

export function naturalCompare(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true });
}

/** UniFi devices known to Home Assistant, for the stub config. */
export function unifiDeviceIds(hass: HomeAssistant): string[] {
  const ids = new Set<string>();
  for (const e of Object.values(hass.entities ?? {})) {
    if (e.platform !== UNIFI_PLATFORM || !e.device_id) continue;
    const device = hass.devices?.[e.device_id];
    // Only top-level network devices (not ports or clients) have a restart button.
    if (device && !device.via_device_id && e.entity_id.startsWith("button.") && e.entity_id.endsWith("_restart"))
      ids.add(e.device_id);
  }
  return [...ids];
}
