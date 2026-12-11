import { describe, expect, it } from "vitest";

import { detectDeviceType, deviceTypeFromModel } from "../src/device-type";
import { discoverEntities, unifiDeviceIds } from "../src/discovery";
import { formatUptime, uptimeSeconds } from "../src/format";
import { poeSummary } from "../src/poe";
import { createMockHass } from "./fixtures";

describe("formatUptime", () => {
  it("formats like the sketch", () => {
    expect(formatUptime(2 * 604800 + 3 * 86400 + 18 * 3600 + 24 * 60 + 1)).toBe("2w 3d 18h 24m");
    expect(formatUptime(3 * 86400 + 18 * 3600 + 24 * 60 + 59)).toBe("3d 18h 24m");
  });

  it("keeps inner zero units and skips leading ones", () => {
    expect(formatUptime(604800 + 5)).toBe("1w 0d 0h 0m");
    expect(formatUptime(65)).toBe("1m");
    expect(formatUptime(0)).toBe("0m");
  });
});

describe("uptimeSeconds", () => {
  const now = Date.parse("2026-12-11T12:00:00Z");
  it("reads a boot timestamp", () => {
    expect(uptimeSeconds("2026-12-11T11:00:00+00:00", now)).toBe(3600);
  });
  it("reads plain seconds", () => {
    expect(uptimeSeconds("42", now)).toBe(42);
  });
  it("ignores unavailable", () => {
    expect(uptimeSeconds("unavailable", now)).toBeUndefined();
  });
});

describe("device type", () => {
  it.each([
    ["UDMA6A8", "udm"],
    ["UDMPRO", "udm"],
    ["UCGMAX", "gateway"],
    ["UAP6MP", "access_point"],
    ["U7PG2", "access_point"],
    ["UAL6", "access_point"],
    ["USL8LP", "switch"],
    ["USMINI", "switch"],
    ["US24P250", "switch"],
  ])("%s → %s", (model, type) => {
    expect(deviceTypeFromModel(model)).toBe(type);
  });

  it("falls back to entity heuristics", () => {
    expect(detectDeviceType("XYZ", { poe_power: [], poe_switches: [], latency: [], led: "light.x" })).toBe(
      "access_point",
    );
    expect(detectDeviceType(null, { poe_power: [], poe_switches: [], latency: [] })).toBe("other");
  });
});

describe("discoverEntities", () => {
  const hass = createMockHass();

  it("finds the UDM entities and prefers Cloudflare latency", () => {
    const e = discoverEntities(hass, "udm");
    expect(e).toMatchObject({
      state: "sensor.udm_state",
      clients: "sensor.udm_clients",
      uptime: "sensor.udm_uptime",
      restart: "button.udm_restart",
      cpu: "sensor.udm_cpu_utilization",
      memory: "sensor.udm_memory_utilization",
      led: "light.udm_led",
      poe_power: ["sensor.udm_port_8_poe_power"],
    });
    expect(e.latency[0]).toBe("sensor.udm_cloudflare_wan_latency");
  });

  it("collects PoE entities from port child devices", () => {
    const e = discoverEntities(hass, "sw");
    expect(e.poe_power).toHaveLength(4);
    expect(e.poe_switches).toHaveLength(4);
    expect(e.cpu).toBeUndefined();
  });

  it("applies overrides", () => {
    const e = discoverEntities(hass, "ap", { latency: "sensor.custom" });
    expect(e.latency).toEqual(["sensor.custom"]);
  });

  it("finds WLAN clients and QR code, but no restart or toggle", () => {
    const e = discoverEntities(hass, "wlan");
    expect(e).toMatchObject({
      clients: "sensor.vaelgard_clients",
      qr_code: "image.vaelgard_qr_code",
      wlan_enabled: "switch.vaelgard",
    });
    expect(e.restart).toBeUndefined();
    expect(e.led).toBeUndefined();
    expect(detectDeviceType("UniFi WLAN", e)).toBe("wlan");
  });

  it("lists top-level UniFi devices", () => {
    expect(unifiDeviceIds(hass).sort()).toEqual(["ap", "sw", "udm"]);
  });
});

describe("poeSummary", () => {
  const hass = createMockHass();
  const stateOf = (id: string) => hass.states[id]?.state;

  it("counts powered ports and sums watts", () => {
    // Switch fixture: 2.1 W, 0 W, 2.9 W, 0 W
    expect(poeSummary(discoverEntities(hass, "sw"), stateOf)).toEqual({ ports: 4, active: 2, watts: 5 });
  });

  it("falls back to PoE switches when power sensors are disabled", () => {
    const e = { ...discoverEntities(hass, "sw"), poe_power: [] };
    expect(poeSummary(e, stateOf)).toEqual({ ports: 4, active: 4 });
  });

  it("returns nothing without PoE", () => {
    expect(poeSummary(discoverEntities(hass, "ap"), stateOf)).toBeUndefined();
  });
});
