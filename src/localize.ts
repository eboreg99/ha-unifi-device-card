import type { DeviceType } from "./types";

type Strings = {
  device_type: Record<DeviceType, string>;
  state: Record<string, string>;
  clients_one: string;
  clients_other: string;
  restart: string;
  restart_confirm: string;
  poe_one: string;
  poe_other: string;
  latency: string;
  cpu: string;
  memory: string;
  led: string;
  qr_code: string;
  wlan_on: string;
  wlan_off: string;
  no_device: string;
  device_not_found: string;
  editor: Record<string, string>;
};

const de: Strings = {
  device_type: {
    udm: "UDM",
    gateway: "Gateway",
    access_point: "Access Point",
    switch: "Switch",
    wlan: "WLAN",
    other: "UniFi-Gerät",
  },
  state: {
    connected: "Verbunden",
    disconnected: "Getrennt",
    pending: "Ausstehend",
    firmware_mismatch: "Firmware-Konflikt",
    upgrading: "Wird aktualisiert",
    provisioning: "Wird provisioniert",
    heartbeat_missed: "Heartbeat verpasst",
    adopting: "Wird übernommen",
    deleting: "Wird gelöscht",
    inform_error: "Inform-Fehler",
    adoption_failed: "Übernahme fehlgeschlagen",
    isolated: "Isoliert",
    unavailable: "Nicht verfügbar",
    unknown: "Unbekannt",
  },
  clients_one: "{n} Client",
  clients_other: "{n} Clients",
  restart: "Restart",
  restart_confirm: "Wirklich neu starten?",
  poe_one: "PoE ({n} Port)",
  poe_other: "PoE ({n} Ports)",
  latency: "Latenz",
  cpu: "CPU",
  memory: "Speicher",
  led: "LED",
  qr_code: "QR-Code anzeigen",
  wlan_on: "Aktiviert",
  wlan_off: "Deaktiviert",
  no_device: "Bitte ein UniFi-Gerät auswählen.",
  device_not_found: "UniFi-Gerät nicht gefunden.",
  editor: {
    device_id: "UniFi-Gerät",
    name: "Name (optional)",
    icon: "Icon (optional)",
    device_type: "Gerätetyp (optional)",
    show_connection: "Verbindung anzeigen",
    show_uptime: "Uptime anzeigen",
    show_poe: "PoE anzeigen",
    show_latency: "Latenz anzeigen",
    show_system: "System anzeigen",
    show_led: "LED-Schalter anzeigen",
    show_qr_code: "WLAN-QR-Code anzeigen",
    confirm_restart: "Neustart bestätigen lassen",
  },
};

const en: Strings = {
  device_type: {
    udm: "UDM",
    gateway: "Gateway",
    access_point: "Access Point",
    switch: "Switch",
    wlan: "WLAN",
    other: "UniFi device",
  },
  state: {
    connected: "Connected",
    disconnected: "Disconnected",
    pending: "Pending",
    firmware_mismatch: "Firmware mismatch",
    upgrading: "Upgrading",
    provisioning: "Provisioning",
    heartbeat_missed: "Heartbeat missed",
    adopting: "Adopting",
    deleting: "Deleting",
    inform_error: "Inform error",
    adoption_failed: "Adoption failed",
    isolated: "Isolated",
    unavailable: "Unavailable",
    unknown: "Unknown",
  },
  clients_one: "{n} client",
  clients_other: "{n} clients",
  restart: "Restart",
  restart_confirm: "Really restart?",
  poe_one: "PoE ({n} port)",
  poe_other: "PoE ({n} ports)",
  latency: "Latency",
  cpu: "CPU",
  memory: "Memory",
  led: "LED",
  qr_code: "Show QR code",
  wlan_on: "Enabled",
  wlan_off: "Disabled",
  no_device: "Please select a UniFi device.",
  device_not_found: "UniFi device not found.",
  editor: {
    device_id: "UniFi device",
    name: "Name (optional)",
    icon: "Icon (optional)",
    device_type: "Device type (optional)",
    show_connection: "Show connection",
    show_uptime: "Show uptime",
    show_poe: "Show PoE",
    show_latency: "Show latency",
    show_system: "Show system",
    show_led: "Show LED switch",
    show_qr_code: "Show WLAN QR code",
    confirm_restart: "Confirm restart",
  },
};

const LANGUAGES: Record<string, Strings> = { de, en };

export function strings(language: string | undefined): Strings {
  const base = (language ?? "en").split("-")[0].toLowerCase();
  return LANGUAGES[base] ?? en;
}

export function plural(template: { one: string; other: string }, n: number, nText: string): string {
  return (n === 1 ? template.one : template.other).replace("{n}", nText);
}
