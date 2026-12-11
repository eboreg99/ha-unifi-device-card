/**
 * Minimal subset of the Home Assistant frontend types used by this card.
 * We deliberately avoid depending on `custom-card-helpers`, which lags behind
 * the frontend and does not know about `hass.devices` / `hass.entities`.
 */

export interface HassEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown> & {
    friendly_name?: string;
    device_class?: string;
    unit_of_measurement?: string;
  };
  last_changed: string;
  last_updated: string;
}

/** Entry of `hass.entities` (EntityRegistryDisplayEntry). */
export interface HassEntityRegistryEntry {
  entity_id: string;
  name?: string | null;
  device_id?: string | null;
  platform?: string;
  translation_key?: string;
  entity_category?: "config" | "diagnostic" | null;
  hidden?: boolean;
}

/** Entry of `hass.devices` (DeviceRegistryEntry). */
export interface HassDeviceRegistryEntry {
  id: string;
  name: string | null;
  name_by_user: string | null;
  model: string | null;
  model_id?: string | null;
  manufacturer: string | null;
  sw_version?: string | null;
  via_device_id?: string | null;
  area_id?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntityState>;
  entities: Record<string, HassEntityRegistryEntry>;
  devices: Record<string, HassDeviceRegistryEntry>;
  locale?: { language: string };
  language?: string;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
}

/** Device categories the card distinguishes. */
export type DeviceType = "udm" | "gateway" | "access_point" | "switch" | "wlan" | "other";

/** Which entity fills which slot of the card. */
export interface DeviceEntities {
  state?: string;
  clients?: string;
  uptime?: string;
  restart?: string;
  /** PoE power sensors of the device's ports (W). */
  poe_power: string[];
  /** PoE on/off switches of the device's ports. */
  poe_switches: string[];
  latency: string[];
  cpu?: string;
  memory?: string;
  temperature?: string;
  led?: string;
  /** WLAN QR code image (WLAN service devices). */
  qr_code?: string;
  /** WLAN on/off switch, shown read-only as status. */
  wlan_enabled?: string;
}

/** Entity slots that can be overridden in the card configuration. */
export type EntityOverrides = Partial<{
  state: string;
  clients: string;
  uptime: string;
  restart: string;
  latency: string;
  cpu: string;
  memory: string;
  led: string;
  qr_code: string;
}>;

export interface UnifiDeviceCardConfig {
  type: string;
  device_id?: string;
  name?: string;
  icon?: string;
  device_type?: DeviceType;
  show_connection?: boolean;
  show_uptime?: boolean;
  show_poe?: boolean;
  show_latency?: boolean;
  show_system?: boolean;
  show_led?: boolean;
  show_qr_code?: boolean;
  /** Ask for a second tap before restarting the device (default: true). */
  confirm_restart?: boolean;
  entities?: EntityOverrides;
}
