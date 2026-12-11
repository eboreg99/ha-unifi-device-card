import type { DeviceEntities, DeviceType } from "./types";

/**
 * The UniFi integration stores the short model code (e.g. "UDMA6A8",
 * "UAP6MP", "USL8LP") as the device model. The code tells us the family.
 */
const MODEL_PATTERNS: [RegExp, DeviceType][] = [
  // WLANs are service devices with the model "UniFi WLAN".
  [/^UniFiWLAN$/i, "wlan"],
  [/^(UDM|UDR|UDW)/i, "udm"],
  [/^(UCG|UXG|USG|UGW|EFG|UXBSDM)/i, "gateway"],
  [/^(USW|USL|USM|USF|USC|US[0-9]|USAGG|USXG|USPM|USPRP|USE|ECS)/i, "switch"],
  [/^(UA|UK|UHD|UFL|UBB|UDB|ULR|UMA|U[2-7])/i, "access_point"],
];

export function deviceTypeFromModel(model: string | null | undefined): DeviceType | undefined {
  if (!model) return undefined;
  const code = model.replace(/[\s-]/g, "");
  return MODEL_PATTERNS.find(([re]) => re.test(code))?.[1];
}

/** Model code first, entity heuristics as fallback. */
export function detectDeviceType(model: string | null | undefined, entities: DeviceEntities): DeviceType {
  const fromModel = deviceTypeFromModel(model);
  if (fromModel) return fromModel;
  if (entities.qr_code) return "wlan";
  if (entities.latency.length) return "gateway";
  if (entities.led) return "access_point";
  if (entities.poe_power.length || entities.poe_switches.length) return "switch";
  return "other";
}

export const DEVICE_ICONS: Record<DeviceType, string> = {
  udm: "mdi:router-network",
  gateway: "mdi:router-network",
  access_point: "mdi:access-point",
  switch: "mdi:switch",
  wlan: "mdi:wifi",
  other: "mdi:lan",
};
