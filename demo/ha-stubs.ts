// Tiny stand-ins for the Home Assistant elements the card uses, for the demo only.
import { mdiAccessPoint, mdiLan, mdiRouterNetwork, mdiSwitch, mdiWifi } from "@mdi/js";

const PATHS: Record<string, string> = {
  "mdi:router-network": mdiRouterNetwork,
  "mdi:access-point": mdiAccessPoint,
  "mdi:switch": mdiSwitch,
  "mdi:lan": mdiLan,
  "mdi:wifi": mdiWifi,
};

class HaIcon extends HTMLElement {
  set icon(value: string) {
    const size = "var(--mdc-icon-size, 24px)";
    this.innerHTML = `<svg viewBox="0 0 24 24" style="width:${size};height:${size};display:block"><path fill="currentColor" d="${PATHS[value] ?? mdiLan}"/></svg>`;
  }
}
customElements.define("ha-icon", HaIcon);
