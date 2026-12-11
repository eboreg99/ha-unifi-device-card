// Development preview: renders the card against a mocked Home Assistant.
// Build with `npm run demo`, then open demo/index.html via a static server.
import "./ha-stubs";
import "../src/unifi-device-card";
import { createMockHass } from "../test/fixtures";

const lang = new URLSearchParams(location.search).get("lang") ?? "de";
const hass = createMockHass(Date.now(), lang);

const configs = [
  { type: "custom:unifi-device-card", device_id: "udm" },
  { type: "custom:unifi-device-card", device_id: "ap" },
  { type: "custom:unifi-device-card", device_id: "sw" },
  { type: "custom:unifi-device-card", device_id: "wlan" },
];

const root = document.getElementById("cards")!;
for (const config of configs) {
  const card = document.createElement("unifi-device-card") as HTMLElement & {
    setConfig(c: unknown): void;
    hass: unknown;
  };
  card.setConfig(config);
  card.hass = hass;
  root.appendChild(card);
}

// Re-assign hass after service calls so the LED toggle re-renders, like HA does.
const original = hass.callService;
hass.callService = async (...args) => {
  const result = await original(...args);
  for (const card of root.children) (card as unknown as { hass: unknown }).hass = { ...hass };
  return result;
};
