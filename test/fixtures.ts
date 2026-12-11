import type { HassEntityState, HomeAssistant } from "../src/types";

/**
 * A fake Home Assistant with the three devices from the concept sketch,
 * shaped like the entities the UniFi Network integration creates.
 */
export function createMockHass(now = Date.now(), language = "de"): HomeAssistant & { calls: unknown[][] } {
  const states: Record<string, HassEntityState> = {};
  const entities: HomeAssistant["entities"] = {};
  const devices: HomeAssistant["devices"] = {};

  const device = (id: string, name: string, model: string, via?: string) => {
    devices[id] = {
      id,
      name,
      name_by_user: null,
      model,
      manufacturer: "Ubiquiti Networks",
      via_device_id: via ?? null,
    };
  };

  const entity = (
    entityId: string,
    deviceId: string,
    state: string,
    opts: { key?: string; device_class?: string; unit?: string } = {},
  ) => {
    entities[entityId] = {
      entity_id: entityId,
      device_id: deviceId,
      platform: "unifi",
      translation_key: opts.key,
    };
    states[entityId] = {
      entity_id: entityId,
      state,
      attributes: {
        ...(opts.device_class ? { device_class: opts.device_class } : {}),
        ...(opts.unit ? { unit_of_measurement: opts.unit } : {}),
      },
      last_changed: new Date(now).toISOString(),
      last_updated: new Date(now).toISOString(),
    };
  };

  const bootedAgo = (s: number) => new Date(now - s * 1000).toISOString();
  const d = 86400;

  // UDM
  device("udm", "UDM", "UDMA6A8");
  entity("sensor.udm_state", "udm", "connected", { key: "device_state", device_class: "enum" });
  entity("sensor.udm_clients", "udm", "2", { key: "device_clients" });
  entity("sensor.udm_uptime", "udm", bootedAgo(3 * d + 18 * 3600 + 24 * 60 + 1), { device_class: "timestamp" });
  entity("button.udm_restart", "udm", "unknown", { device_class: "restart" });
  entity("sensor.udm_cpu_utilization", "udm", "15.2", { key: "device_cpu_utilization", unit: "%" });
  entity("sensor.udm_memory_utilization", "udm", "64.8", { key: "device_memory_utilization", unit: "%" });
  entity("sensor.udm_google_wan_latency", "udm", "7", { key: "wan_latency", unit: "ms" });
  entity("sensor.udm_cloudflare_wan_latency", "udm", "5", { key: "wan_latency", unit: "ms" });
  entity("light.udm_led", "udm", "off", { key: "led_control" });
  device("udm_port_8", "UDM Port 8", "UDMA6A8", "udm");
  entity("sensor.udm_port_8_poe_power", "udm_port_8", "0", { key: "port_poe_power", unit: "W" });
  entity("switch.udm_port_8_poe", "udm_port_8", "on", { key: "poe_port_control" });

  // Access point
  device("ap", "EG U6-Pro", "UAP6MP");
  entity("sensor.eg_u6_pro_state", "ap", "connected", { key: "device_state", device_class: "enum" });
  entity("sensor.eg_u6_pro_clients", "ap", "19", { key: "device_clients" });
  entity("sensor.eg_u6_pro_uptime", "ap", bootedAgo(2 * 7 * d + 3 * d + 18 * 3600 + 24 * 60 + 1), {
    device_class: "timestamp",
  });
  entity("button.eg_u6_pro_restart", "ap", "unknown", { device_class: "restart" });
  entity("light.eg_u6_pro_led", "ap", "on", { key: "led_control" });

  // Switch with 4 PoE ports (ports are child devices)
  device("sw", "EG Switch", "USL8LP");
  entity("sensor.eg_switch_state", "sw", "connected", { key: "device_state", device_class: "enum" });
  entity("sensor.eg_switch_clients", "sw", "3", { key: "device_clients" });
  entity("sensor.eg_switch_uptime", "sw", bootedAgo(3 * d + 18 * 3600 + 24 * 60 + 1), { device_class: "timestamp" });
  entity("button.eg_switch_restart", "sw", "unknown", { device_class: "restart" });
  entity("light.eg_switch_led", "sw", "off", { key: "led_control" });
  const watts = ["2.1", "0", "2.9", "0"];
  for (let i = 1; i <= 4; i++) {
    device(`sw_port_${i}`, `EG Switch Port ${i}`, "USL8LP", "sw");
    entity(`sensor.eg_switch_port_${i}_poe_power`, `sw_port_${i}`, watts[i - 1], { key: "port_poe_power", unit: "W" });
    entity(`switch.eg_switch_port_${i}_poe`, `sw_port_${i}`, "on", { key: "poe_port_control" });
  }

  // WLAN (service device)
  device("wlan", "Vaelgard", "UniFi WLAN");
  entity("sensor.vaelgard_clients", "wlan", "17", { key: "wlan_clients" });
  entity("image.vaelgard_qr_code", "wlan", "2026-12-11T08:41:47+00:00", { key: "wlan_qr_code" });
  entity("switch.vaelgard", "wlan", "on", { key: "wlan_control" });
  entity("button.vaelgard_regenerate_password", "wlan", "unknown", { key: "wlan_regenerate_password" });

  const calls: unknown[][] = [];
  return {
    states,
    entities,
    devices,
    locale: { language },
    language,
    calls,
    callService: async (...args: unknown[]) => {
      calls.push(args);
      // Make the LED toggle visible in the demo.
      const [domain, service, data] = args as [string, string, { entity_id: string }];
      if (service === "toggle" && states[data.entity_id]) {
        states[data.entity_id] = {
          ...states[data.entity_id],
          state: states[data.entity_id].state === "on" ? "off" : "on",
        };
      }
      return domain;
    },
  };
}
